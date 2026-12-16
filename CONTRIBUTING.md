# 文献补充规则

1. 先按 DOI 和相关版本标识查重。
2. 提供完整题名、年份、原始来源、唯一主类和一句收录理由。
3. 区分题录核验、摘要阅读与全文复核。
4. 任何实验成功、命中率或性能优势的描述，必须标明原文位置与适用设置。
5. 预印本升级为期刊/会议版本时优先更新原记录，保留版本关系。
6. 修改 `data/papers.json` 后运行本地生成和 `--check`。

欢迎通过 Issue 或 Pull Request 补充公开文献。请仅提交题录、原始来源链接与可公开的导读；不要上传论文 PDF、未公开研究材料、个人笔记或实验数据。

## Contributing

Search existing issues first. For a bug, include the DOI, peptide type, task, language and filters used. For a larger change, describe the intended workflow before implementing it.

Identify the design task, peptide class and evidence level. Distinguish predicted affinity from measured activity.

### Local checks

Run from the repository root with Python 3.11.

```sh
python scripts/build_catalog.py --check
python scripts/build_site.py --check
```

Edit data/papers.json first, then regenerate both languages with the same commands without --check.

Submit a focused pull request with the commands you ran, results and remaining limitations. Use only redistributable examples. Do not attach private research data or credentials.
