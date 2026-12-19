![Peptide Design Radar](.github/cover.jpg)

# Peptide Design Radar · 多肽设计雷达

[![Catalog and site](https://github.com/qianrong0709/awesome-peptide-design/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/qianrong0709/awesome-peptide-design/actions/workflows/checks.yml) · [Contributing](CONTRIBUTING.md)

连接序列、结构与功能的多肽设计文献库，为持续阅读和综述写作整理研究入口。

[浏览网站](https://qianrong0709.github.io/awesome-peptide-design/) · [文献目录](docs/PAPERS.md) · [结构化数据](data/papers.json) · [检索记录](data/search-log.json)

A bilingual literature atlas for peptide design. Browse by design task, peptide type and experimental evidence.

## 按问题开始阅读

| 想解决的问题 | 推荐入口 | 阅读时先确认 |
| --- | --- | --- |
| 已有一条天然肽，如何优化？ | [设计总览](https://qianrong0709.github.io/awesome-peptide-design/atlas.html)中的改造与多目标优化 | 是否与母肽在相同实验条件下比较 |
| 已知靶点，如何从头设计？ | [文献库](https://qianrong0709.github.io/awesome-peptide-design/papers.html)中的从头生成与条件设计 | 推理时需要序列、结构还是已知结合界面 |
| 如何判断设计是否有效？ | [综述导读](https://qianrong0709.github.io/awesome-peptide-design/reviews.html)与实验反馈研究 | 区分预测分数、实测结合亲和力和细胞功能读数 |

[查看 2026-12-20 新增的 13 篇论文](https://qianrong0709.github.io/awesome-peptide-design/papers.html?tag=added-2026-12-20)。现收录 **104 条**，包括 89 条研究与资源、14 条综述（含综述性书章）和 1 条观点。本次补充环肽构象评测、修饰肽数据资源、性质预测基线和计算设计综述。新增条目均已核对题录和摘要，全文证据待复核。

首批以 **2022—2026 年**为范围，优先补充 **2024—2026 年**研究，必要时保留早期基础工作。实时收录数量和年份分布见网站与数据。目录按公开来源进行定向整理，尚不构成系统、穷尽检索；题录、摘要与全文复核状态分别记录。

## 收录什么

按研究任务组织七类入口：序列挖掘与候选筛选、功能与性质预测、结构与相互作用、改造与多目标优化、从头生成与条件设计、实验反馈与闭环筛选、数据资源与评价。

线性肽、环肽、修饰肽、非天然残基和不同功能类型使用交叉标签。蛋白质或小蛋白研究只有在其方法和评价与多肽设计直接相关时纳入，并注明对象边界。详细标准见 [收录范围](docs/SCOPE.md)。

## 网站功能

- 主导航包括[设计总览](https://qianrong0709.github.io/awesome-peptide-design/atlas.html)、[综述导读](https://qianrong0709.github.io/awesome-peptide-design/reviews.html)和[文献库](https://qianrong0709.github.io/awesome-peptide-design/papers.html)。[文献地图](https://qianrong0709.github.io/awesome-peptide-design/atlas.html#landscape)已并入设计总览，按主题与年份浏览全部文献。
- 中文 / English 切换，覆盖导航、筛选、详情、文献导读和阅读问题；支持跨语言搜索。
- 午夜蓝背景搭配薄荷青、淡紫与暖金。首页可切换真实原子结构与年度文献视图，遵循系统减弱动态设置。
- 主题与年份热图直接进入文献筛选结果。
- 关键词、主题、年份与核查进度筛选；待读、详情、最多三篇比较及 CSV 导出。
- 语言和待读保存在当前浏览器，无账号与云端同步。

`?lang=zh` 或 `?lang=en` 可指定语言，URL 参数优先于浏览器记忆，默认中文。题名、作者、DOI 等原始书目信息保持原文。页面不加载第三方字体、CDN、跟踪脚本或远程图像；原始论文通过读者主动点击的链接访问。

## 本地运行与维护

需要 Python 3；生成器与服务器仅使用标准库：

```sh
python3 scripts/serve.py
```

打开 [http://127.0.0.1:8766/](http://127.0.0.1:8766/)，也可在 macOS 双击 `Start.command`。端口被占用时使用 `python3 scripts/serve.py --port 8767`。

`data/papers.json` 是唯一文献数据源；页面结构在 `templates/` 维护。修改后运行：

```sh
python3 scripts/build_catalog.py
python3 scripts/build_catalog.py --check
python3 scripts/build_site.py
python3 scripts/build_site.py --check
node scripts/check_site.cjs
```

根目录 HTML、`docs/PAPERS.md` 与 `data/papers.csv` 为生成文件。网站可由 GitHub Pages 从 `main` 分支根目录托管；仓库地址为 [qianrong0709/awesome-peptide-design](https://github.com/qianrong0709/awesome-peptide-design)。

## 阅读与贡献

- [范围与纳入标准](docs/SCOPE.md)
- [综述问题框架](docs/REVIEW_OUTLINE.md)
- [检索与更新流程](docs/SEARCH_PROTOCOL.md)
- [字段与核查状态](docs/DATA_DICTIONARY.md)
- [模板维护指南](docs/TEMPLATE_GUIDE.md)
- [阅读卡模板](templates/PAPER_NOTE.md)
- [贡献说明](CONTRIBUTING.md)

每篇文献指定一个主类，其他任务、肽类与模型使用标签。预印本和正式版本合并关联；资源的更新论文可以分别记录，但不据此增加独立数据集数量。证据“待复核”表示尚未提取相应证据，不能解读为论文没有实验。

热图描述本库收录分布，不能推断整个领域的研究数量。正式引用前仍需核对作者、卷期页码与版本。仓库仅保存公开题录、来源链接和简短原创导读；论文图文版权归原作者和出版方。未公开研究、实验数据、私人阅读笔记与全文 PDF 保存在站点目录以外的本机位置。

## 首页交互展示

首页默认展示真实肽分子，保留研究进展作为可切换的阅读视图。球棍为默认表示，也可切换到空间填充。

首页两个页签分别展示：

- 分子结构：采用 [PDB 2MGO](https://www.rcsb.org/structure/2MGO) 沉积的催产素链 A、NMR 模型 1，以 3Dmol.js 绘制原子与化学键，可拖动旋转、缩放并切换球棍与空间填充。保留沉积重原子坐标，氢原子未显示；这是固定结构的交互展示，不是动力学模拟。旋转在暂停、离屏、隐藏页面或系统减弱动态时停止。
- 研究进展：根据 `data/papers.json` 中的实际记录显示 2022—2026 年的收录分布、主题组成和阅读入口。可点选年份或主动播放；切换页签时停止播放，不把本库数量解读为领域总量或文献排名。

分子渲染器、结构数据和文献数据均从本站读取，不会自动请求远程结构服务。

## AI 设计总览与综述阅读

[设计总览](https://qianrong0709.github.io/awesome-peptide-design/atlas.html) 将七类研究任务与模型、表示和设计策略分开组织。任务可直接展开输入、输出、边界及本库论文；交叉矩阵使用 `data/atlas.json` 中显式记录的论文编号，一篇工作可以涉及多个技术路线。该框架用于组织阅读，不是唯一通用分类，也不是性能排名。

[综述导读](https://qianrong0709.github.io/awesome-peptide-design/reviews.html) 收录近年总体与专项综述、观点和综述性书章，提供主题筛选、问题导读及原始来源入口。文献库可按研究与资源、综述、观点三类筛选；`papers.html?paper=PEP-0037` 可直接打开稳定编号的详情。

2026-12-12 增补 14 条：13 条综述（其中一篇为综述性书章）和 1 条观点概述。原有 36 条研究与资源记录保留原编号及各自核对日期，总计 50 条。新增条目已核对题录与摘要，尚未完成全文证据复核。检索与日期冲突处理见 `data/search-log.json` 的增量记录。

## 2026-12-12 原始研究扩充

本轮新增 41 篇研究文献（33 篇发表于 2024—2026 年），合计 91 条：77 条研究与资源、13 条综述（含一篇综述性书章）和 1 条观点。新增论文同步进入任务归类与显式技术路线映射。题录、摘要和版本经过初筛，全文证据仍待复核；不代表穷尽检索。
