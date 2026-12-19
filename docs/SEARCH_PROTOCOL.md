# 检索与更新流程

本流程服务于多肽设计文献的持续整理。首批时间范围为 2022—2026 年，优先 2024—2026 年；必要的早期基础工作另行标注。实际执行过的查询、日期与来源以 [检索日志](../data/search-log.json) 为准；下面的关键词是可继续扩展的检索方案，不代表各来源已经完整执行。

## 候选来源与查询组

从 PubMed、arXiv、bioRxiv、ChemRxiv、出版社及正式会议页面发现候选，也可使用公开综述、参考文献和引用链查漏。第三方清单提供线索，不能代替原始论文核查。

以下为通用组合，按数据库实际语法调整，不能假定每个平台支持相同布尔表达式。

| 主题 | 可用关键词组合 |
|---|---|
| 总体设计 | peptide AND (design OR discovery) AND ("machine learning" OR "deep learning") |
| 序列挖掘 | (peptide OR "antimicrobial peptide") AND (mining OR metagenomic OR screening) |
| 性质预测 | peptide AND (activity OR toxicity OR stability OR permeability) AND (prediction OR benchmark) |
| 结构互作 | (peptide OR "cyclic peptide") AND (conformation OR "structure prediction" OR "binding design") |
| 改造优化 | peptide AND (optimization OR modification OR "noncanonical amino acid") AND (learning OR design) |
| 从头生成 | peptide AND ("de novo" OR generative OR diffusion OR "language model") AND design |
| 实验反馈 | peptide AND ("active learning" OR "Bayesian optimization" OR "closed loop") |
| 资源评价 | peptide AND (database OR dataset OR benchmark OR leakage OR "homology split") |

按需要追加 cyclic、disulfide、cell-penetrating、antimicrobial、binder 等对象词。结合序列与结构论文的题名、方法名及作者公开资源进行回溯，避免仅靠标题中的 peptide 过滤相关工作。

## 每次更新

1. 记录检索日期、来源、原样查询、时间范围、翻页范围与可获得的结果数。不可得的命中数填 `null`，不把本次入选数当作数据库总命中数。
2. 依据题名与摘要判断任务、对象及纳入理由，记录排除原因；不把摘要中的成功表述直接转写成已核实性能结论。
3. 在正式论文页、出版社、会议页或其他权威记录核对题名、DOI、年份与版本。受限页面只能看到题录时，来源层级按实际可见内容记录。
4. 按 DOI 和稳定标识去重；无 DOI 时结合正式链接、归一化题名与版本关系人工核查。指定唯一主类并补充肽类、性质与模型标签。
5. 同步填写中文导读、阅读问题及英文对应字段。导读说明为什么收录，阅读问题说明还需要核查什么。
6. 全文阅读后补充对象、数据划分、实验设置、结果分母和原文位置，再更新阅读与证据状态。PDF 仅在本机转换和处理；私人笔记不写入拟发布目录。
7. 运行本地目录、页面生成与检查，审阅新增差异后再发布适合公开的文件。

## 版本、资源与日期

- 预印本和正式版通常对应同一项工作，优先正式版，并把其他标识写入 `related_identifiers`。确有独立贡献的后续研究须说明边界。
- `year` 使用正式引用年份，`online_date` 使用正式版首次在线日期；未知填 `null`。仅收录预印本时按首次公开日期记录。
- 同一论文跨主题用标签，不复制记录。数据库的更新论文可分别收录，但文献数量与独立资源数量分开统计；DRAMP 4.0 / 5.0 等同系列版本还需核对数据重叠。
- 来源链接和元数据核查不能代替全文证据复核，亦不证明已完成作者、卷期页码的最终引用检查。

## 增量与查漏

可人工每周处理新增论文、每月回顾主题和年份缺口。定期检查正式发表版本、撤稿或更正、失效来源，以及资源之间的序列重复与实验标签冲突。这是维护建议，不表示已经配置后台抓取、自动检索或自动发布。

若以后用于系统综述，应另外预先确定数据库、完整可复现查询、筛选流程、排除理由和检索截止日期，并报告覆盖限制；当前定向目录不能替代该过程。

## 2026-12-12 综述增补

本轮定向补充总体与专项综述，原样查询和日期/DOI冲突说明保存在 `data/search-log.json` 的 updates 中。13 条综述（含 1 篇综述性书章）与 1 条观点概述按 DOI 与规范题名去重后纳入。题录及摘要核对不等于完成全文评议，也不表示本轮重核了原有全部研究。

## 2026-12-20 定向增补

从 Europe PMC 公开检索结果中筛选，按 DOI、PubMed 编号和题名查重。[新增 13 篇](https://qianrong0709.github.io/awesome-peptide-design/papers.html?tag=added-2026-12-20)，更新后共 104 条。检索式和取回范围见 `data/search-log.json` 的 `updates`。不同检索结果可能重叠，仅筛选部分结果。在线日期采用明确的电子发表日期，未提供时留空。本轮核对新增论文的题录与摘要，未做全文证据复核。
