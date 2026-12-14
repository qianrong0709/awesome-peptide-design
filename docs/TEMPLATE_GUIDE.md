# 多肽文献网站的维护与复用

站点使用本地 HTML、CSS、JavaScript 和 Python 标准库。文献数据、页面模板与视觉样式分开维护，没有前端打包步骤或远程字体依赖。

## 文件职责

| 文件 | 用途 |
|---|---|
| `data/papers.json` | 唯一文献数据源、分类中文名、核查状态与中英导读 |
| `data/search-log.json` | 实际执行的检索与来源记录 |
| `assets/site-config.js` | 品牌、数据地址、待读命名空间与分类展示配置 |
| `assets/i18n.js` | 双语静态文案、语言记忆、页面标题和描述 |
| `assets/catalog-core.js` / `assets/app.js` | 搜索、筛选、热图、详情、比较、待读与导出 |
| `assets/styles.css` | 午夜蓝、薄荷青、淡紫和暖金的配色及响应式样式 |
| `assets/hero.js` | 本地 3Dmol.js 原子结构展示 |
| `templates/site-shell.html` | 共用 head、图标、导航、语言按钮与页脚 |
| `templates/pages/` | 首页、设计总览、综述导读、地图、文献库、收录方法内容及文献库对话框 |
| `scripts/build_site.py` | 页面元信息、模板组合与静态结构检查 |
| `scripts/build_catalog.py` | 文献校验、Markdown 目录及 CSV 生成 |

根目录的六个 HTML、`docs/PAPERS.md` 和 `data/papers.csv` 由脚本生成，应修改对应源文件。文献卡片从数据读取，无须逐项写入 HTML。

## 修改文献

1. 先按 DOI、正式来源、归一化题名和版本标识查重；编号使用稳定的 `PEP-0001` 形式，修订题名时不改变编号。
2. 填写实际核查的书目信息、一个主类、标签、来源与核查日期。已核实 DOI 使用规范小写，无 DOI 时使用 `null`，不编造标识。
3. 同步维护中文 `relevance_note`、`reading_question` 和 `translations.en` 的对应英文。题名、作者与 DOI 保持原文。
4. 阅读和证据状态按实际完成程度更新；全文字段与图表位置可先在 [阅读卡](../templates/PAPER_NOTE.md) 中积累。
5. 更新 `updated_on`，运行生成和检查。

```sh
python3 scripts/build_catalog.py
python3 scripts/build_catalog.py --check
python3 scripts/build_site.py
python3 scripts/build_site.py --check
node scripts/check_site.cjs
python3 scripts/serve.py
```

本地地址为 [http://127.0.0.1:8766/](http://127.0.0.1:8766/)。资源更新文章保留版本关系；多个版本不等于多个独立数据集。

## 双语与浏览器状态

`?lang=zh`、`?lang=en` 优先于浏览器记忆，默认中文。语言键为 `peptide-design-radar:language:v1`，待读键为 `peptide-design-radar:saved:v1`，两者独立。页面跳转保留语言，切换语言保留筛选与待读。

静态文字在模板使用 `data-i18n`、`data-i18n-html` 或属性标记，词条在 `assets/i18n.js` 维护；同时更新模板的中文回退文案。动态文字在 `app.js` 使用 `L(zh, en)`；分类英文来自配置，文献英文来自 `translations.en`。搜索覆盖中英导读，CSV 按当前语言导出列头及导读，并保留原始题录。

不要给由脚本即时更新的结果数量或动画按钮绑定固定翻译文本，以免切换语言覆盖实时状态。

## 页面与动画约定

五个内容页面的 `body[data-page]` 分别为 `home`、`atlas`、`reviews`、`papers`、`about`。`map.html` 仅兼容旧链接，跳转到 `atlas.html#landscape`。每个内容页保留唯一 `main#main-content`、主标题、真实 HTML 导航和正确的 `aria-current`。共用 shell 按顺序加载配置、双语、数据核心和应用脚本，仅首页加载动画。

站点使用单一主题 `data-theme="jade"`。背景为 `#10131e`，卡片为 `#1d2334`，正文为 `#f6f7fc`。薄荷青 `#78e1ce` 标记操作和链接，淡紫 `#c0adff` 标记当前视图，暖金 `#ffd091` 标记待读和文献总数。首页的真实分子视图采用 PDB 2MGO 链 A、第 1 个 NMR 模型，由本地 3Dmol.js 渲染；另一页签根据本地文献记录显示年度切片。源结构、渲染器及许可均在 `assets/`，不依赖远程加载。

保留动画暂停按钮、系统减弱动态、不可见与离屏暂停、30fps 绘制限制及设备像素比上限。改动时同时验证静止画面和移动端布局。

## 复用为其他主题

在未经云同步的本地目录复制公开模板。完整替换文献、来源与版本关系；调整分类键后同步更新数据与配置，不能仅更换题名。逐项修改品牌、元信息、双语文案、范围、阅读卡、图标与视觉，并为语言和待读设置新的命名空间。

页面生成器对外链和本地资源有校验。更换公开仓库时同步更新 shell 页脚与 `build_site.py` 的允许链接；修改资源缓存版本时同步所有相关引用，避免新旧文件混用。当前公开仓库为 [awesome-peptide-design](https://github.com/qianrong0709/awesome-peptide-design)。

## 检查与公开边界

`build_site.py --check` 检查模板输出、唯一 ID、导航、片段目标和脚本分配；文献生成器检查数据字段、标识和证据状态。浏览器另行检查中文与英文、五页跳转、旧地图链接重定向、筛选、详情、比较、待读、CSV、暂停与移动端。

站点目录只放可公开的题录、原创导读和必要界面文件。全文 PDF、未公开研究、实验数据和私人笔记放在站点目录以外；`.gitignore` 不控制服务器访问，也不阻止系统同步。检索与生成不会自动发布，公开前审阅实际待发布文件。

原子视图的交互与播放在 `assets/hero.js`，年度面板在 `assets/year-panel.js`、`assets/year-panel.css`，页签控制在 `assets/exhibit.js`。只在首页加载分子渲染器与这些交互脚本。

## 设计总览与综述导读

`templates/pages/atlas.html`、`assets/atlas.js` 与 `assets/atlas.css` 使用 `data/atlas.json` 的双语任务与显式方法映射；所有论文 ID 须存在于主文献数据中。`templates/pages/reviews.html` 与 `assets/reviews.js/css` 从主数据筛选综述和观点，不维护另一份题录。新增原始研究时同步审查适用的方法映射；不要自动把任务标签当作模型架构。
