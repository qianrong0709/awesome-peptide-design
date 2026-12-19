#!/usr/bin/env python3
"""Render the static HTML pages using only the Python standard library."""

import argparse
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from string import Template
import sys
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
TEMPLATES = ROOT / "templates"
PAGES = (
    ("home", "index.html", "概览", "多肽设计雷达 · Peptide Design Radar",
     "Peptide Design Radar — 连接序列、结构与功能的多肽设计文献地图。"),
    ("atlas", "atlas.html", "设计总览", "AI 设计总览 · 多肽设计雷达",
     "按研究任务、模型家族与证据组织 AI 多肽设计方法及对应文献。"),
    ("reviews", "reviews.html", "综述导读", "综述导读 · 多肽设计雷达",
     "从多肽 AI 设计综述与观点进入研究脉络，继续追踪原始研究证据。"),
    ("papers", "papers.html", "文献库", "文献库 · 多肽设计雷达",
     "搜索、筛选和比较多肽设计文献，保存待读条目并查看原始来源。"),
    ("about", "about.html", "收录方法", "收录方法 · 多肽设计雷达",
     "了解多肽设计雷达的主题范围、来源核查、阅读卡与文献证据记录方式。"),
)
SHARED_SCRIPTS = [
    "assets/site-config.js", "assets/i18n.js", "assets/catalog-core.js", "assets/app.js",
]
PAGE_SCRIPTS = {
    "home": ["assets/vendor/3Dmol-min.js", "assets/peptide-structure.js", "assets/hero.js", "assets/year-panel.js", "assets/exhibit.js"],
    "atlas": ["assets/atlas.js"],
    "reviews": ["assets/reviews.js"],
}
PAGE_STYLES = {"atlas": ["assets/atlas.css"], "reviews": ["assets/reviews.css"]}
VERSION = "20261214-jade"

def page_assets(page_id):
    styles = [f'  <link rel="stylesheet" href="{path}?v={VERSION}">' for path in PAGE_STYLES.get(page_id, [])]
    version = "20261220" if page_id == "atlas" else VERSION
    scripts = [f'  <script src="{path}?v={version}" defer></script>' for path in PAGE_SCRIPTS.get(page_id, [])]
    return "\n".join(styles + scripts) + "\n" if styles or scripts else ""



class PageStructure(HTMLParser):
    """Collect the small set of structural contracts shared by these pages."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.duplicate_ids = set()
        self.body_pages = []
        self.mains = []
        self.headings = []
        self.anchors = []
        self.references = []
        self.scripts = []
        self.nav_links = []
        self._in_main_nav = False

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicate_ids.add(element_id)
            self.ids.add(element_id)
        if tag == "body":
            self.body_pages.append(attrs.get("data-page"))
        if tag == "main":
            self.mains.append(element_id)
        if tag == "h1":
            self.headings.append(element_id)
        if tag == "nav" and attrs.get("aria-label") == "主导航":
            self._in_main_nav = True
        if tag == "a":
            self.anchors.append(attrs)
            if self._in_main_nav:
                self.nav_links.append(attrs)
        if tag == "script":
            self.scripts.append(urlsplit(attrs.get("src", "")).path)
        for attribute in ("href", "src"):
            if attrs.get(attribute):
                self.references.append((tag, attrs[attribute], attrs))

    def handle_endtag(self, tag):
        if tag == "nav":
            self._in_main_nav = False


def navigation(current_page):
    links = []
    for page_id, filename, label, _, _ in PAGES:
        if page_id in ('home','about'):
            continue
        active = ' active' if page_id == current_page else ''
        current = ' aria-current="page"' if page_id == current_page else ''
        links.append(f'<a class="nav-link{active}" href="{filename}"{current} data-i18n="nav.{page_id}">{label}</a>')
    return "".join(links)


def render_pages():
    shell = Template((TEMPLATES / "site-shell.html").read_text(encoding="utf-8"))
    rendered = {}
    for page_id, filename, _, title, description in PAGES:
        content = (TEMPLATES / "pages" / f"{page_id}.html").read_text(encoding="utf-8")
        overlays = ""
        if page_id == "papers":
            overlays = (TEMPLATES / "pages" / "papers-overlays.html").read_text(encoding="utf-8")
        page_shell = shell.template
        if page_id in ("home", "about"):
            page_shell = page_shell.replace(f'href="{filename}"', f'href="{filename}" aria-current="page"', 1)
        rendered[filename] = Template(page_shell).substitute(
            title=escape(title),
            description=escape(description, quote=True),
            page_id=page_id,
            nav_links=navigation(page_id),
            page_content=content,
            page_overlays=overlays,
            hero_script=page_assets(page_id),
        )
    redirect = (TEMPLATES / "pages" / "map.html").read_text(encoding="utf-8")
    rendered["map.html"] = Template(redirect).substitute(version=VERSION)
    return rendered


def validate_pages(rendered):
    parsed = {}
    for filename, source in rendered.items():
        page = PageStructure()
        page.feed(source)
        parsed[filename] = page

    legacy = parsed["map.html"]
    if legacy.scripts != ["assets/map-redirect.js"] or not (ROOT / "assets/map-redirect.js").is_file() or [a.get("href") for a in legacy.anchors] != ["atlas.html#landscape"]:
        raise ValueError("map.html: missing redirect or fallback link")
    for page_id, filename, _, _, _ in PAGES:
        page = parsed[filename]
        if page.duplicate_ids:
            raise ValueError(f"{filename}: duplicate IDs: {', '.join(sorted(page.duplicate_ids))}")
        if page.body_pages != [page_id] or page.mains != ["main-content"]:
            raise ValueError(f"{filename}: requires one body data-page={page_id!r} and main#main-content")
        if len(page.headings) != 1:
            raise ValueError(f"{filename}: requires one visible primary h1")
        skip = [link for link in page.anchors if "skip" in link.get("class", "").split()]
        if len(skip) != 1 or skip[0].get("href") != "#main-content":
            raise ValueError(f"{filename}: skip link must point to #main-content")
        if [link.get("href") for link in page.nav_links] != [item[1] for item in PAGES if item[0] not in ('home','about')]:
            raise ValueError(f"{filename}: primary navigation must link to all three research pages")
        for link in page.anchors:
            if link.get("href") in ("index.html", "about.html"):
                if (link.get("aria-current") == "page") != (link["href"] == filename):
                    raise ValueError(f"{filename}: wrong current-page marker")
        for link in page.nav_links:
            is_current = link.get("href") == filename
            if ("active" in link.get("class", "").split()) != is_current:
                raise ValueError(f"{filename}: primary navigation active state is incorrect")
            if link.get("aria-current") != ("page" if is_current else None):
                raise ValueError(f"{filename}: primary navigation aria-current is incorrect")
        expected_scripts = SHARED_SCRIPTS + PAGE_SCRIPTS.get(page_id, [])
        if page.scripts != expected_scripts:
            raise ValueError(f"{filename}: unexpected script order or non-home hero script")

        for tag, reference, attributes in page.references:
            url = urlsplit(reference)
            if url.scheme or url.netloc:
                approved_links = {"https://github.com/qianrong0709/awesome-peptide-design", "https://www.rcsb.org/structure/2MGO"}
                if (tag == "a" and reference in approved_links
                        and attributes.get("target") == "_blank"
                        and "noopener" in attributes.get("rel", "").split()):
                    continue
                raise ValueError(f"{filename}: unexpected remote resource or unapproved link: {reference}")
            target = (ROOT / unquote(url.path or filename)).resolve()
            try:
                target.relative_to(ROOT)
            except ValueError as exc:
                raise ValueError(f"{filename}: reference is outside project: {reference}") from exc
            target_page = parsed.get(target.name) if target.parent == ROOT else None
            if target_page is None and not target.is_file():
                raise ValueError(f"{filename}: missing local reference: {reference}")
            if url.fragment and target_page is not None and unquote(url.fragment) not in target_page.ids:
                raise ValueError(f"{filename}: missing fragment target: {reference}")
            if tag == "a" and url.path == "" and url.fragment in {"home", "library", "method"}:
                raise ValueError(f"{filename}: legacy single-page navigation: {reference}")

        required = {
            "home": {"home", "hero-stats", "peptide-viewer", "motion-toggle"},
            "papers": {"library", "paper-grid", "compare-tray", "detail-dialog", "compare-dialog", "toast"},
            "about": {"method", "about"},
            "atlas": {"design-atlas", "atlas-content", "landscape", "heatmap"},
            "reviews": {"reviews-hub", "review-list"},
        }
        all_sections = set.union(*required.values())
        if not required[page_id].issubset(page.ids):
            raise ValueError(f"{filename}: missing page-specific elements")
        if (all_sections - required[page_id]) & page.ids:
            raise ValueError(f"{filename}: contains elements belonging to another page")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="check generated pages without writing files")
    args = parser.parse_args()
    try:
        rendered = render_pages()
        validate_pages(rendered)
    except (OSError, ValueError, KeyError) as exc:
        print(f"Site build failed: {exc}", file=sys.stderr)
        return 1
    if args.check:
        stale = [filename for filename, source in rendered.items()
                 if not (ROOT / filename).is_file()
                 or (ROOT / filename).read_text(encoding="utf-8") != source]
        if stale:
            print("Out-of-date HTML: " + ", ".join(stale), file=sys.stderr)
            print("Run: python3 scripts/build_site.py", file=sys.stderr)
            return 1
        print("OK: five pages and map redirect match templates; IDs, navigation and local references are valid.")
        return 0
    for filename, source in rendered.items():
        (ROOT / filename).write_text(source, encoding="utf-8")
    print("Built: " + ", ".join(rendered) + ". IDs, navigation and local references are valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
