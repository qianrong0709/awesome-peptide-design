#!/usr/bin/env python3
"""Validate the local literature index and render Markdown/CSV, without network I/O."""
import argparse
import csv
import datetime as dt
import io
import json
from pathlib import Path
import re
import sys
import unicodedata
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
READING = {
    "metadata_only": "题录已核对",
    "abstract_checked": "摘要级初筛",
    "fulltext_reviewed": "全文已复核",
}
EVIDENCE = {
    "computational", "retrospective_experimental_data", "prospective_synthesis",
    "prospective_bioassay", "prospective_structural", "iterative_wet_lab",
}
FIELDS = [
    "id", "short_name", "title", "year", "online_date", "venue",
    "publication_status", "doi", "related_identifiers", "primary_category",
    "tags", "relevance_note", "reading_question", "sources", "metadata_verified_on",
    "reading_status", "evidence_review_status", "evidence_types", "evidence_locators",
]
CSV_FIELDS = FIELDS + ["article_type", "review_scope", "authors"]


def normalized_title(title):
    return "".join(character for character in unicodedata.normalize("NFKC", title).casefold()
                   if character.isalnum())


def source_url(paper):
    return f"https://doi.org/{paper['doi']}" if paper["doi"] else paper["sources"][0]["url"]


def validate(data):
    if data.get("schema_version") != 1 or not isinstance(data.get("categories"), dict):
        raise ValueError("Unsupported schema or missing categories")
    dt.date.fromisoformat(data["updated_on"])
    if not isinstance(data.get("papers"), list):
        raise ValueError("papers must be a list")
    ids, dois, titles = set(), set(), set()
    for p in data["papers"]:
        missing = set(FIELDS) - p.keys()
        if missing:
            raise ValueError(f"{p.get('id', '?')}: missing fields {sorted(missing)}")
        if p.get("article_type", "research") not in ("research", "review", "perspective"):
            raise ValueError("Invalid article type")
        pid = p["id"]
        if not re.fullmatch(r"PEP-\d{4}", pid) or pid in ids:
            raise ValueError(f"Invalid or duplicate ID: {pid}")
        ids.add(pid)
        doi = p["doi"]
        if doi is not None:
            if not isinstance(doi, str) or not re.fullmatch(r"10\.\d{4,9}/\S+", doi):
                raise ValueError(f"{pid}: invalid DOI")
            if doi != doi.lower().strip() or doi in dois:
                raise ValueError(f"{pid}: DOI must be normalized and unique")
            dois.add(doi)
        for key in ("short_name", "title", "venue", "relevance_note", "reading_question"):
            if not isinstance(p[key], str) or not p[key].strip():
                raise ValueError(f"{pid}: {key} must be non-empty text")
        title = normalized_title(p["title"])
        if not title or title in titles:
            raise ValueError(f"{pid}: normalized title must be non-empty and unique")
        titles.add(title)
        if "en" in data.get("languages", []):
            english = p.get("translations", {}).get("en", {})
            for key in ("relevance_note", "reading_question"):
                value = english.get(key)
                if not isinstance(value, str) or not value.strip() or re.search(r"[\u4e00-\u9fff]", value):
                    raise ValueError(f"{pid}: complete English {key} is required")
        if type(p["year"]) is not int or not 1800 <= p["year"] <= 2100:
            raise ValueError(f"{pid}: invalid year")
        for key in ("metadata_verified_on", "online_date"):
            if p[key] is not None:
                dt.date.fromisoformat(p[key])
        if not p["metadata_verified_on"]:
            raise ValueError(f"{pid}: missing metadata verification date")
        if p["primary_category"] not in data["categories"]:
            raise ValueError(f"{pid}: unknown category")
        if p["publication_status"] not in ("published", "preprint"):
            raise ValueError(f"{pid}: invalid publication status")
        if p["reading_status"] not in READING:
            raise ValueError(f"{pid}: invalid reading status")
        for key in ("tags", "related_identifiers", "evidence_types", "evidence_locators"):
            if not isinstance(p[key], list) or not all(isinstance(v, str) for v in p[key]):
                raise ValueError(f"{pid}: {key} must be a string list")
        if doi is None and not any(identifier.strip() for identifier in p["related_identifiers"]):
            raise ValueError(f"{pid}: a paper without a DOI needs a related identifier")
        if "authors" in p and (not isinstance(p["authors"], list)
                                or not all(isinstance(author, str) and author.strip() for author in p["authors"])):
            raise ValueError(f"{pid}: authors must be a string list when supplied")
        if p["evidence_review_status"] not in ("pending", "reviewed"):
            raise ValueError(f"{pid}: invalid evidence review status")
        if not set(p["evidence_types"]) <= EVIDENCE:
            raise ValueError(f"{pid}: invalid evidence type")
        if p["evidence_review_status"] == "pending" and (p["evidence_types"] or p["evidence_locators"]):
            raise ValueError(f"{pid}: unreviewed evidence must remain unclassified")
        if p["evidence_review_status"] == "reviewed":
            if p["reading_status"] != "fulltext_reviewed" or not p["evidence_locators"]:
                raise ValueError(f"{pid}: reviewed evidence needs full-text review and source locations")
        if not isinstance(p["sources"], list) or not p["sources"]:
            raise ValueError(f"{pid}: verification source required")
        for source in p["sources"]:
            parsed = urlsplit(source["url"])
            if parsed.scheme != "https" or not parsed.netloc or not source.get("level"):
                raise ValueError(f"{pid}: invalid source URL or level")


def cell(value):
    return str(value).replace("|", "\\|").replace("\n", " ")


def csv_value(value):
    text = json.dumps(value, ensure_ascii=False) if isinstance(value, list) else str(value if value is not None else "")
    return "'" + text if re.match(r"^\s*[=+@-]", text) else text


def render(data):
    papers = data["papers"]
    text = [
        "# 多肽设计文献目录", "",
        f"更新：{data['updated_on']}（{data['timezone']}）。共收录 {len(papers)} 篇文献。",
        "", "本目录由 `data/papers.json` 生成。按一个主类登记、用多标签关联；不重复计算同一篇论文。",
        "尚未完成系统检索；所有证据类型均应以各条目核查状态为准。空证据字段表示待核查，不表示没有实验。",
        "年份按正式引用年份显示；首次在线年份不同的条目另行注明。", "",
    ]
    for key, label in data["categories"].items():
        text += [f"## {label}", ""]
        group = sorted((p for p in papers if p["primary_category"] == key), key=lambda p: (-p["year"], p["id"]))
        if not group:
            text += ["待系统补充。", ""]
            continue
        text += ["| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |", "|---|---|---|---|"]
        for p in group:
            online = p["online_date"]
            year = str(p["year"])
            if online and int(online[:4]) != p["year"]:
                year += f"（在线 {online}）"
            publication = " · **预印本**" if p["publication_status"] == "preprint" else ""
            text.append(f"| {p['id']} · [{cell(p['short_name'])}]({source_url(p)}) | {year} · {cell(p['venue'])}{publication} | {cell(p['relevance_note'])} | {READING[p['reading_status']]}；证据{'待复核' if p['evidence_review_status'] == 'pending' else '已复核'} |")
        text.append("")
        for p in group:
            text += [f"### {p['id']} · {p['short_name']}", "", f"**题名：** {p['title']}", "",
                     f"**文献类型：** {dict(research='研究与资源', review='综述', perspective='观点与展望').get(p.get('article_type', 'research'))}", "", f"**发表状态：** {'预印本（未经同行评议）' if p['publication_status'] == 'preprint' else '正式发表'}", "",
                     f"**标签：** {', '.join(p['tags'])}", "", f"**精读问题：** {p['reading_question']}", "",
                     "**核查来源：** " + "；".join(f"[{source['level']}]({source['url']})" for source in p["sources"]), ""]
    stream = io.StringIO(newline="")
    writer = csv.DictWriter(stream, fieldnames=CSV_FIELDS, lineterminator="\n")
    writer.writeheader()
    for paper in sorted(papers, key=lambda p: p["id"]):
        writer.writerow({key: csv_value(paper.get(key)) for key in CSV_FIELDS})
    return {ROOT / "docs/PAPERS.md": "\n".join(text), ROOT / "data/papers.csv": stream.getvalue()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Validate data and compare generated outputs without writing")
    args = parser.parse_args()
    data = json.loads((ROOT / "data/papers.json").read_text(encoding="utf-8"))
    validate(data)
    outputs = render(data)
    stale = []
    for path, content in outputs.items():
        if args.check:
            if not path.exists() or path.read_text(encoding="utf-8") != content:
                stale.append(str(path.relative_to(ROOT)))
        else:
            path.write_text(content, encoding="utf-8")
    if stale:
        raise ValueError("Generated files need updating: " + ", ".join(stale))
    print(f"OK: {len(data['papers'])} papers, unique IDs/DOIs, valid classification and review states; "
          + ("generated files match." if args.check else "Markdown and CSV generated locally."))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, KeyError, TypeError, OSError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
