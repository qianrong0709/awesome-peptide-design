# 字段与核查状态

唯一文献数据源为 `data/papers.json`，本地脚本校验，不调用远程 Schema 服务。`schema_version`、`updated_on`、`timezone`、`coverage`、`languages` 和 `categories` 描述整库版本、日期、计划范围、界面语言与分类；范围字段不代表已完成穷尽检索。

## 文献记录

| 字段 | 含义 |
|---|---|
| `id` | 稳定编号，如 `PEP-0001`；题名或年份修订时保持不变 |
| `short_name` / `title` | 导航简称 / 经来源核对的完整原始题名 |
| `authors` | 可选作者列表；未补齐时不能当作正式参考文献表 |
| `year` / `online_date` | 正式引用年份 / 正式版首次在线日期；未知日期为 `null` |
| `venue` / `publication_status` | 出处 / `published` 或 `preprint` |
| `doi` / `related_identifiers` | 规范 DOI，缺失为 `null` / 预印本、PubMed 等稳定标识与版本关联 |
| `primary_category` / `tags` | 唯一任务主类 / 可交叉查询的肽类、性质、对象与方法标签 |
| `relevance_note` | 原创收录理由，说明与多肽设计的联系 |
| `reading_question` | 全文阅读仍需回答的问题，不冒充已证实结论 |
| `translations.en.relevance_note` / `translations.en.reading_question` | 与中文一一对应的英文导读与阅读问题 |
| `sources` | 实际核查来源的 URL 与 `level`，注明真正可见的内容层级 |
| `metadata_verified_on` | 题录核查日期，使用 `Asia/Shanghai` 的日历日期 |
| `reading_status` | `metadata_only`、`abstract_checked` 或 `fulltext_reviewed` |
| `evidence_review_status` | `pending` 或 `reviewed` |
| `evidence_types` | 全文复核后提取的证据类型；未复核时为空数组 |
| `evidence_locators` | 对应原文章节、页码、图或表；未复核时为空数组 |

中英导读同步维护，保留问题、限定条件与证据边界；题名、作者、DOI 与标识不随语言翻译。界面搜索覆盖两种导读，浏览器 CSV 按当前语言导出。

## 阅读与证据状态

- `metadata_only`：已核对题录，不代表读过摘要或全文。
- `abstract_checked`：按摘要理解任务与收录理由，不代表已检查实验流程。
- `fulltext_reviewed`：已完成全文阅读；具体结论仍需对应原文位置。
- `pending`：证据类型待复核，`evidence_types`、`evidence_locators` 保持空数组。
- `reviewed`：需要全文复核状态和相应定位，按实际支持的证据分类。

证据类型为 `computational`（计算评价）、`retrospective_experimental_data`（回顾性实验数据）、`prospective_synthesis`（前瞻合成）、`prospective_bioassay`（前瞻生物测定）、`prospective_structural`（前瞻结构证据）、`iterative_wet_lab`（多轮实验反馈）。一个工作可以同时具有多种证据。

空数组表示尚未核查，不能解释为“没有实验”。摘要提到实验不能代替对样本量、对照、测定条件和结果分母的全文检查。

## 日期、标识与资源关系

有 DOI 时去掉 URL 前缀并使用小写；无已核实出版 DOI 时填 `null`，保留官方论文入口和稳定标识。正式版本优先，与预印本合并关联，不能把预印本 DOI 直接当作会议出版 DOI。

正式文献的 `year` 与 `online_date` 分别记录引用年份和正式版在线日期，不用预印本初稿日期替代。仅有预印本时按首次公开年份和日期记录。作者、卷期页码和版本在正式引用前再次核对。

数据库更新论文是文献记录，数据资源是另一种统计对象。DRAMP 4.0 与 5.0 可有各自论文记录，但属于同一资源系列；独立数据集数量须结合来源、版本和序列重叠单独判断。

## 多肽全文阅读字段

以下内容先在 [阅读卡](../templates/PAPER_NOTE.md) 中填写，**不是当前 JSON 已有的必填属性**；需要结构化扩展时同步修改生成器与前端。

| 阅读维度 | 需要记录的内容 |
|---|---|
| 对象 | 序列长度及分布、残基字母表、天然/非天然残基、末端与侧链修饰 |
| 拓扑与构象 | 线性、环化连接、二硫键、立体化学、结构来源和构象采样 |
| 靶点与任务 | 靶点、菌株或细胞、结合或功能终点、条件信号与适用边界 |
| 方法 | 候选来源、表示、预测器或生成器、约束、优化及选样策略 |
| 活性与安全性 | 活性、毒性/溶血、选择性、单位、阈值、实验体系和对照 |
| 可开发性 | 稳定性、蛋白酶条件、半衰期、溶解性、通透性与实际测量范围 |
| 划分与泄漏 | 去重、序列相似性阈值、同源或母肽家族、资源重叠、时间与靶点划分 |
| 预算与分母 | 生成、筛选、选择、合成成功、实际送测与达到成功标准的数量，逐阶段分列 |
| 证据 | 重复、误差、失败样本、基线、原文位置、可支持与不可推出的结论 |

迭代优化、主动学习和强化学习按实际功能区分；只有记录了实验结果影响后续轮次，才能认定存在多轮实验反馈。
