# 多肽设计文献目录

更新：2026-12-03（Asia/Shanghai）。共收录 36 篇文献。

本目录由 `data/papers.json` 生成。按一个主类登记、用多标签关联；不重复计算同一篇论文。
尚未完成系统检索；所有证据类型均应以各条目核查状态为准。空证据字段表示待核查，不表示没有实验。
年份按正式引用年份显示；首次在线年份不同的条目另行注明。

## 序列挖掘与候选筛选

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0011 · [HMD-AMP](https://doi.org/10.1038/s41551-026-01630-w) | 2026 · Nature Biomedical Engineering | 关注蛋白语言模型对远缘抗菌肽的识别能力，将序列空间外推与候选验证联系起来。 | 摘要级初筛；证据待复核 |
| PEP-0003 · [AMPSphere](https://doi.org/10.1016/j.cell.2024.05.013) | 2024 · Cell | 将全球宏基因组与微生物基因组转为大规模候选肽目录，展示天然序列空间挖掘如何衔接实验检验。 | 摘要级初筛；证据待复核 |
| PEP-0004 · [APEX](https://doi.org/10.1038/s41551-024-01201-x) | 2024 · Nature Biomedical Engineering | 以多任务活性预测挖掘灭绝生物蛋白组中的候选短肽，为比较不同来源的可探索序列空间提供实例。 | 摘要级初筛；证据待复核 |
| PEP-0001 · [AMPlify](https://doi.org/10.1186/s12864-022-08310-4) | 2022 · BMC Genomics | 以注意力模型排序基因组来源的候选短肽，是理解预测器怎样进入多肽发现流程的早期实例。 | 摘要级初筛；证据待复核 |

### PEP-0011 · HMD-AMP

**题名：** Uncovering evolutionarily remote and highly potent antimicrobial peptides with protein language models

**发表状态：** 正式发表

**标签：** AMP, protein-language-model, remote-homology, sequence-mining, out-of-distribution

**精读问题：** 远缘性如何定义，模型在低相似度区域的增益是否独立于训练数据重叠和候选选择？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41551-026-01630-w)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41776033/)

### PEP-0003 · AMPSphere

**题名：** Discovery of antimicrobial peptides in the global microbiome with machine learning

**发表状态：** 正式发表

**标签：** AMP, metagenomics, sequence-mining, microbiome, catalogue

**精读问题：** 目录中新颖候选的数量、经选择后验证的命中率和不同生境的覆盖范围，应该怎样分别解读？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/38843834/)

### PEP-0004 · APEX

**题名：** Deep-learning-enabled antibiotic discovery through molecular de-extinction

**发表状态：** 正式发表

**标签：** AMP, multitask-learning, proteome-mining, molecular-de-extinction

**精读问题：** 古蛋白组注释的不确定性、与现存序列的相似性以及预测误差会怎样影响发现结论？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41551-024-01201-x)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/38862735/)

### PEP-0001 · AMPlify

**题名：** AMPlify: attentive deep learning model for discovery of novel antimicrobial peptides effective against WHO priority pathogens

**发表状态：** 正式发表

**标签：** AMP, attention, sequence-mining, genome-mining

**精读问题：** 预测分类性能与基因组挖掘候选的实际命中率之间，哪些筛选步骤起到了作用？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s12864-022-08310-4)

## 功能与性质预测

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0027 · [PEGASUS](https://doi.org/10.1021/acs.jmedchem.5c01836) | 2026（在线 2025-12-22） · Journal of Medicinal Chemistry | 结合代理测量与计算特征研究环肽通透性，并讨论通透性、极性与溶解度的共同约束。 | 摘要级初筛；证据待复核 |
| PEP-0026 · [MultiCycPermea](https://doi.org/10.1186/s12915-025-02166-2) | 2025 · BMC Biology | 融合结构图像与序列信息预测环肽通透性，适合考察多模态表示的增益与边界。 | 摘要级初筛；证据待复核 |
| PEP-0035 · [PepLand](https://doi.org/10.1093/bib/bbaf367) | 2025 · Briefings in Bioinformatics | 从原子与片段表示出发，讨论天然和非天然多肽性质预测的通用表示与迁移。 | 摘要级初筛；证据待复核 |
| PEP-0006 · [PepNet](https://doi.org/10.1038/s42003-024-06911-1) | 2024 · Communications Biology | 用预训练蛋白语言模型提取短肽信息，同时预测抗菌与抗炎功能，可作为生成模型下游性质评估的阅读入口。 | 摘要级初筛；证据待复核 |

### PEP-0027 · PEGASUS

**题名：** PEGASUS: Unlocking Polarity in Cell-Permeable Cyclic Peptides Using AI Models Built on Massively Parallel Biological Assays

**发表状态：** 正式发表

**标签：** cyclic-peptide, membrane-permeability, multimodal, solubility, proxy-assay

**精读问题：** 代理测量与真实细胞通透性的差距如何评价，模型能否迁移到新的环肽化学空间？

**核查来源：** [publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.jmedchem.5c01836)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41428990/)

### PEP-0026 · MultiCycPermea

**题名：** MultiCycPermea: accurate and interpretable prediction of cyclic peptide permeability using a multimodal image-sequence model

**发表状态：** 正式发表

**标签：** cyclic-peptide, membrane-permeability, multimodal, interpretability

**精读问题：** 图像与序列信息各贡献了什么，分布外数据和性质突变对结论有何影响？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/40016695/)；[publisher_search_result](https://link.springer.com/article/10.1186/s12915-025-02166-2)

### PEP-0035 · PepLand

**题名：** PepLand: a large-scale pre-trained peptide representation model for a comprehensive landscape of both canonical and non-canonical amino acids

**发表状态：** 正式发表

**标签：** representation-learning, pretraining, non-canonical, GNN, permeability

**精读问题：** 片段划分怎样保留残基和修饰信息？各性质任务的划分方式与低数据迁移评价是否一致？

**核查来源：** [publisher_search_result](https://doi.org/10.1093/bib/bbaf367)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/40748324/)

### PEP-0006 · PepNet

**题名：** PepNet: an interpretable neural network for anti-inflammatory and antimicrobial peptides prediction using a pre-trained protein language model

**发表状态：** 正式发表

**标签：** AMP, anti-inflammatory-peptide, protein-language-model, interpretability, sequence-classification

**精读问题：** 解释结果是否反映稳定的功能信号，模型对低同源序列和不同数据来源的泛化如何检验？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42003-024-06911-1)

## 结构与相互作用

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0030 · [HighFold4](https://doi.org/10.1093/bib/bbag505) | 2026 · Briefings in Bioinformatics | 在环肽结构预测中显式表达化学连接，区分闭环拓扑与具体连接化学的约束。 | 摘要级初筛；证据待复核 |
| PEP-0029 · [RAPiDock](https://doi.org/10.1038/s42256-025-01077-9) | 2025 · Nature Machine Intelligence | 面向蛋白—肽复合物的全原子扩散对接，连接结合姿势采样、物理约束与构象排序。 | 摘要级初筛；证据待复核 |
| PEP-0018 · [PepFlow · ensembles](https://doi.org/10.1038/s42256-024-00860-4) | 2024 · Nature Machine Intelligence | 以序列条件生成模型采样全原子肽构象集合，提供单一静态结构之外的阅读视角。 | 摘要级初筛；证据待复核 |

### PEP-0030 · HighFold4

**题名：** HighFold4: extending AlphaFold3 to accurate cyclic peptide conformation prediction via custom chemical connectivity

**发表状态：** 正式发表

**标签：** cyclic-peptide, structure-prediction, chemical-connectivity, noncanonical-amino-acids

**精读问题：** 正确闭环是否同时意味着正确手性和构象，非天然残基与不同连接方式应怎样分层评价？

**核查来源：** [publisher_search_result](https://academic.oup.com/bib/article/27/5/bbag505/8796214)

### PEP-0029 · RAPiDock

**题名：** Protein–peptide docking with a rational and accurate diffusion generative model

**发表状态：** 正式发表

**标签：** peptide-protein-docking, diffusion, all-atom, noncanonical-amino-acids

**精读问题：** 候选姿势采样成功与最终排序成功有何差异，对修饰残基和未知结合位点如何评价？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-025-01077-9)

### PEP-0018 · PepFlow · ensembles

**题名：** Direct conformational sampling from peptide energy landscapes through hypernetwork-conditioned diffusion

**发表状态：** 正式发表

**标签：** conformational-ensemble, diffusion, hypernetwork, cyclic-peptide

**精读问题：** 生成集合如何覆盖不同能量区域，宏环约束下的集合质量应怎样独立评价？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-024-00860-4)

## 改造与多目标优化

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0012 · [ApexGO](https://doi.org/10.1038/s42256-026-01237-5) | 2026 · Nature Machine Intelligence | 在连续肽潜空间中结合生成模型与贝叶斯优化，对已有模板作定向改造，适合比较生成与优化任务的区别。 | 摘要级初筛；证据待复核 |
| PEP-0022 · [PepINVENT](https://doi.org/10.1039/d4sc07642g) | 2025 · Chemical Science | 以化学表示处理天然与非天然氨基酸，并将生成模型接入目标导向的肽优化。 | 摘要级初筛；证据待复核 |
| PEP-0005 · [deepAMP](https://doi.org/10.1038/s41467-024-51933-2) | 2024 · Nature Communications | 把肽语言模型预训练与特定模板优化连在一起，并报告两轮候选设计与验证，适合研究定向改造的评价方式。 | 摘要级初筛；证据待复核 |

### PEP-0012 · ApexGO

**题名：** A generative artificial intelligence approach for peptide antibiotic optimization

**发表状态：** 正式发表

**标签：** AMP, transformer-VAE, Bayesian-optimization, latent-space, template-optimization

**精读问题：** 优化如何同时保持模板关联、控制改动并提高实测性能，预测分数与实验收益是否一致？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-026-01237-5)

### PEP-0022 · PepINVENT

**题名：** PepINVENT: generative peptide design beyond natural amino acids

**发表状态：** 正式发表

**标签：** noncanonical-amino-acids, reinforcement-learning, masked-completion, multi-objective

**精读问题：** 优化所得的性质提升有多少依赖代理评分，化学有效性与可合成性如何分别检查？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlehtml/2025/sc/d4sc07642g)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/40248248/)

### PEP-0005 · deepAMP

**题名：** A Foundation Model Identifies Broad-Spectrum Antimicrobial Peptides against Drug-Resistant Bacterial Infection

**发表状态：** 正式发表

**标签：** AMP, peptide-language-model, transfer-learning, sequence-optimization, two-round-design

**精读问题：** 第二轮设计如何利用第一轮信息，模型优化与后续实验筛选的贡献能否分开衡量？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-024-51933-2)

## 从头生成与条件设计

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0013 · [ARCADIAMP](https://doi.org/10.1038/s41467-026-75030-8) | 2026 · Nature Communications | 将离散扩散、迭代学习与活性和毒性筛选结合，展示面向多个候选属性的生成与优先排序框架。 | 摘要级初筛；证据待复核 |
| PEP-0015 · [MAC-AMP](https://openreview.net/pdf?id=iW1zfncsbc) | 2026 · ICLR 2026 | 把多目标肽序列设计组织为多智能体评议与强化学习循环，可与VAE和扩散模型的评分及控制机制比较。 | 摘要级初筛；证据待复核 |
| PEP-0021 · [PepMLM](https://doi.org/10.1038/s41587-025-02761-2) | 2026（在线 2025-08-13） · Nature Biotechnology | 从靶蛋白序列出发设计线性结合肽，适合与依赖靶点三维结构的方法对照阅读。 | 摘要级初筛；证据待复核 |
| PEP-0023 · [HFGuidedDesign](https://doi.org/10.1039/d6sc02631a) | 2026 · Chemical Science | 在离散序列扩散过程中引入结构反馈，把环肽生成与复合物评价相连接。 | 摘要级初筛；证据待复核 |
| PEP-0007 · [AMPGen](https://doi.org/10.1038/s42003-025-08282-7) | 2025 · Communications Biology | 将进化信息条件、扩散生成和多阶段候选评分结合，用于缺乏稳定结构的功能短肽设计。 | 摘要级初筛；证据待复核 |
| PEP-0008 · [AVP hybrid generator](https://doi.org/10.1038/s41598-025-11328-9) | 2025 · Scientific Reports | 把对抗生成与序列分类器组合到抗病毒肽场景，适合比较功能端点变化时生成与筛选框架的可迁移性。 | 摘要级初筛；证据待复核 |
| PEP-0009 · [ProteoGPT](https://doi.org/10.1038/s41564-025-02114-4) | 2025 · Nature Microbiology | 以共享预训练语言模型连接天然序列挖掘和非天然候选生成，便于比较两条发现路径及其筛选偏差。 | 摘要级初筛；证据待复核 |
| PEP-0010 · [DLFea4AMPGen](https://doi.org/10.1038/s41467-025-64378-y) | 2025 · Nature Communications | 依据模型归因提取功能相关片段并构造候选子空间，提供不同于端到端序列生成的设计思路。 | 摘要级初筛；证据待复核 |
| PEP-0016 · [RFpeptides](https://doi.org/10.1038/s41589-025-01929-w) | 2025 · Nature Chemical Biology | 将扩散骨架生成扩展到靶点结合大环肽，并以结合实验和复合物结构连接设计与验证。 | 摘要级初筛；证据待复核 |
| PEP-0017 · [AfCycDesign](https://doi.org/10.1038/s41467-025-59940-7) | 2025 · Nature Communications | 通过环状相对位置编码，把结构预测、序列重设计与从头环肽设计放入同一框架。 | 摘要级初筛；证据待复核 |
| PEP-0019 · [PepFlow · co-design](https://proceedings.mlr.press/v235/li24o.html) | 2024 · ICML 2024 · PMLR 235 | 联合建模残基类型、骨架与侧链，研究靶点条件下的全原子肽设计。 | 摘要级初筛；证据待复核 |
| PEP-0020 · [PepGLAD](https://doi.org/10.52202/079017-2379) | 2024 · NeurIPS 2024 | 将全原子残基压缩到几何潜空间，在结合位点条件下进行肽序列与结构共设计。 | 摘要级初筛；证据待复核 |
| PEP-0002 · [HydrAMP](https://doi.org/10.1038/s41467-023-36994-z) | 2023 · Nature Communications | 用条件变分自编码器将序列表示与抗菌属性分开，兼顾从头生成和模板类似物生成。 | 摘要级初筛；证据待复核 |

### PEP-0013 · ARCADIAMP

**题名：** Discovery of potent low-toxicity antimicrobial peptides through diffusion modeling

**发表状态：** 正式发表

**标签：** AMP, discrete-diffusion, iterative-learning, protein-language-model, multi-objective

**精读问题：** 迭代训练改变了哪些序列分布，活性、毒性和新颖性的权衡能否在独立实验中保持？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-026-75030-8)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42414289/)

### PEP-0015 · MAC-AMP

**题名：** MAC-AMP: A Closed-Loop Multi-Agent Collaboration System for Multi-Objective Antimicrobial Peptide Design

**发表状态：** 正式发表

**标签：** AMP, LLM-agent, multi-agent, reinforcement-learning, multi-objective, computational-feedback

**精读问题：** 模拟评议反馈是否改善独立评价指标，怎样区分模型内闭环与新实验数据驱动的学习？

**核查来源：** [publisher_search_result](https://openreview.net/pdf?id=iW1zfncsbc)；[abstract_page](https://arxiv.org/abs/2602.14926)

### PEP-0021 · PepMLM

**题名：** Target sequence-conditioned design of peptide binders using masked language modeling

**发表状态：** 正式发表

**标签：** linear-peptide, target-conditioned, protein-language-model, masked-modeling

**精读问题：** 仅用靶点序列的条件设计如何检验特异性，序列相似性划分会怎样改变泛化结论？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41587-025-02761-2)

### PEP-0023 · HFGuidedDesign

**题名：** HFGuidedDesign: de novo design of cyclic peptide binders via structure-guided discrete diffusion

**发表状态：** 正式发表

**标签：** cyclic-peptide, discrete-diffusion, structure-guidance, target-conditioned

**精读问题：** 结构预测器的反馈是否引入评价偏倚，生成优势能否在独立靶点和实验中保持？

**核查来源：** [article_page](https://pmc.ncbi.nlm.nih.gov/articles/PMC13334703/)

### PEP-0007 · AMPGen

**题名：** AMPGen: an evolutionary information-reserved and diffusion-driven generative model for de novo design of antimicrobial peptides

**发表状态：** 正式发表

**标签：** AMP, diffusion, evolutionary-information, conditional-generation, multi-stage-screening

**精读问题：** 最终表现有多少来自生成器本身，又有多少来自理化筛选、判别器和靶向评分？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42003-025-08282-7)

### PEP-0008 · AVP hybrid generator

**题名：** A hybrid framework of generative deep learning for antiviral peptide discovery

**发表状态：** 正式发表

**标签：** antiviral-peptide, WGAN-GP, BiLSTM, applicability-domain, computational-screening

**精读问题：** 计算预测的新候选是否落在分类器适用域内，哪些结论仍需要独立活性实验支持？

**核查来源：** [article_page](https://www.nature.com/articles/s41598-025-11328-9)

### PEP-0009 · ProteoGPT

**题名：** A generative artificial intelligence approach for the discovery of antimicrobial peptides against multidrug-resistant bacteria

**发表状态：** 正式发表

**标签：** AMP, protein-language-model, autoregressive-generation, sequence-mining, multi-stage-screening

**精读问题：** 在统一筛选条件下，挖掘与生成分别带来怎样的序列新颖性、功能覆盖和候选验证差异？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41564-025-02114-4)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41044364/)

### PEP-0010 · DLFea4AMPGen

**题名：** DLFea4AMPGen de novo design of antimicrobial peptides by integrating features learned from deep learning models

**发表状态：** 正式发表

**标签：** AMP, feature-attribution, SHAP, sequence-subspace, multifunctional-peptide

**精读问题：** 高贡献片段在新组合中是否仍保留功能，候选子空间的大小与选择方式怎样影响验证结果？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-025-64378-y)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41093853/)

### PEP-0016 · RFpeptides

**题名：** Accurate de novo design of high-affinity protein-binding macrocycles using deep learning

**发表状态：** 正式发表

**标签：** cyclic-peptide, target-conditioned, diffusion, sequence-structure-codesign

**精读问题：** 环化编码如何影响骨架多样性，计算筛选与实验命中之间还存在哪些差距？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41589-025-01929-w)

### PEP-0017 · AfCycDesign

**题名：** Cyclic peptide structure prediction and design using AlphaFold2

**发表状态：** 正式发表

**标签：** cyclic-peptide, AlphaFold2, sequence-structure-codesign, structure-prediction

**精读问题：** 结构置信度能在多大程度上反映真实折叠，设计对环化方式与非天然残基有何限制？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-025-59940-7)

### PEP-0019 · PepFlow · co-design

**题名：** Full-Atom Peptide Design based on Multi-modal Flow Matching

**发表状态：** 正式发表

**标签：** target-conditioned, flow-matching, sequence-structure-codesign, all-atom

**精读问题：** 序列、骨架和侧链的联合生成相较分步设计改变了哪些误差来源？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v235/li24o.html)

### PEP-0020 · PepGLAD

**题名：** Full-Atom Peptide Design with Geometric Latent Diffusion

**发表状态：** 正式发表

**标签：** target-conditioned, latent-diffusion, sequence-structure-codesign, all-atom

**精读问题：** 结合位点的几何归一化是否能帮助模型泛化到训练集之外的受体形状？

**核查来源：** [conference_paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/88ad9774ffcb7a272457e9396f793a07-Abstract-Conference.html)

### PEP-0002 · HydrAMP

**题名：** Discovering highly potent antimicrobial peptides with deep generative model HydrAMP

**发表状态：** 正式发表

**标签：** AMP, conditional-VAE, latent-space, analogue-generation

**精读问题：** 条件控制、潜空间变化和候选预筛选各自贡献了多少改进，如何与模板相似性区分？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-023-36994-z)

## 实验反馈与闭环筛选

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0031 · [CycloPepper](https://doi.org/10.1038/s41467-026-69441-w) | 2026 · Nature Communications | 把环化结果作为可学习的设计约束，用标准化数据与独立验证连接计算候选和实验可实现性。 | 摘要级初筛；证据待复核 |

### PEP-0031 · CycloPepper

**题名：** CycloPepper: a machine learning platform for predicting cyclization outcomes and optimizing synthesis of therapeutic cyclopeptides

**发表状态：** 正式发表

**标签：** cyclic-peptide, cyclization-outcome, machine-learning, prospective-validation

**精读问题：** 训练数据对环肽长度与化学类型的覆盖如何限制预测，外部验证是否接近实际设计场景？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-026-69441-w)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41690919/)

## 数据资源与评价

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0014 · [AMP Challenge](https://doi.org/10.1186/s13059-026-04316-3) | 2026 · Genome Biology | 提出统一盲测以检验计算指标与实测肽功能之间的联系；这是一篇挑战赛计划说明，尚非完成的模型排名。 | 题录已核对；证据待复核 |
| PEP-0033 · [DRAMP 5.0](https://doi.org/10.1093/nar/gkag989) | 2026 · Nucleic Acids Research | 以序列与结构联合记录连接非天然残基、化学修饰和AI设计数据整理；是DRAMP数据库的后续更新论文。 | 摘要级初筛；证据待复核 |
| PEP-0036 · [PepBenchmark](https://proceedings.iclr.cc/paper_files/paper/2026/hash/56a225639da77e8f7c0409f6d5ba996b-Abstract-Conference.html) | 2026 · ICLR 2026 | 将数据整理、预处理和模型评价放在同一框架内，作为比较多肽预测研究的基准入口。 | 摘要级初筛；证据待复核 |
| PEP-0025 · [Cyclic permeability benchmark](https://doi.org/10.1186/s13321-025-01083-4) | 2025 · Journal of Cheminformatics | 系统比较环肽通透性预测的表示、模型和数据划分，帮助建立比单一分数更完整的评价。 | 摘要级初筛；证据待复核 |
| PEP-0032 · [DRAMP 4.0](https://doi.org/10.1093/nar/gkae1046) | 2025（在线 2024-11-11） · Nucleic Acids Research | 整理稳定性、溶血和细胞毒性注释，为多目标多肽设计提供数据来源；与后续5.0版本分别记录更新内容。 | 摘要级初筛；证据待复核 |
| PEP-0034 · [dbAMP 3.0](https://doi.org/10.1093/nar/gkae1019) | 2025（在线 2024-11-14） · Nucleic Acids Research | 提供活性与结构注释的资源入口，适合检查实验标签与计算预测字段在训练数据中的边界。 | 摘要级初筛；证据待复核 |
| PEP-0028 · [Permeability applicability domain](https://doi.org/10.1039/d4dd00056k) | 2024 · Digital Discovery | 以共形预测和外部数据讨论环肽性质模型的适用域，补充点预测之外的不确定性视角。 | 摘要级初筛；证据待复核 |
| PEP-0024 · [CycPeptMPDB](https://doi.org/10.1021/acs.jcim.2c01573) | 2023 · Journal of Chemical Information and Modeling | 汇集环肽结构与实验通透性数据，为性质预测的数据来源和任务定义提供入口。 | 摘要级初筛；证据待复核 |

### PEP-0014 · AMP Challenge

**题名：** AMP Challenge: towards a standardized, community-wide benchmark for AI-driven antimicrobial peptide design

**发表状态：** 正式发表

**标签：** AMP, benchmark, blinded-evaluation, standardization, correspondence

**精读问题：** 共同测试怎样控制候选选择、实验条件与阴性结果缺失造成的偏差，最终结果何时可用？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s13059-026-04316-3)

### PEP-0033 · DRAMP 5.0

**题名：** DRAMP 5.0: an update integrating sequence and structure in a novel FASTS format for AI-driven design of antimicrobial peptides

**发表状态：** 正式发表

**标签：** database, AMP, non-canonical, representation, FASTS

**精读问题：** 序列与化学结构的对应如何校验，修饰信息和实验条件能否支持跨数据源建模？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42876369/)；[publisher_search_result](https://academic.oup.com/nar/advance-article/doi/10.1093/nar/gkag989/8916835)

### PEP-0036 · PepBenchmark

**题名：** PepBenchmark: A Standardized Benchmark for Peptide Machine Learning

**发表状态：** 正式发表

**标签：** benchmark, dataset, non-canonical, data-splitting, representation

**精读问题：** 负样本构造、近重复去除及数据划分怎样改变模型排名？不同任务是否适用同一种评价协议？

**核查来源：** [conference_search_result](https://proceedings.iclr.cc/paper_files/paper/2026/hash/56a225639da77e8f7c0409f6d5ba996b-Abstract-Conference.html)；[conference_search_result](https://openreview.net/forum?id=NskQgtSdll)

### PEP-0025 · Cyclic permeability benchmark

**题名：** Systematic benchmarking of 13 AI methods for predicting cyclic peptide membrane permeability

**发表状态：** 正式发表

**标签：** benchmark, cyclic-peptide, membrane-permeability, data-splits

**精读问题：** 模型排序在随机划分、骨架划分与不同任务形式下是否一致？

**核查来源：** [publisher_search_result](https://link.springer.com/article/10.1186/s13321-025-01083-4)

### PEP-0032 · DRAMP 4.0

**题名：** DRAMP 4.0: an open-access data repository dedicated to the clinical translation of antimicrobial peptides

**发表状态：** 正式发表

**标签：** database, AMP, stability, hemolysis

**精读问题：** 活性、稳定性和毒性记录的测定条件怎样统一？不同版本与其他数据库间的重复如何处理？

**核查来源：** [publisher_search_result](https://academic.oup.com/nar/article/53/D1/D403/7889245)；[article_search_result](https://pmc.ncbi.nlm.nih.gov/articles/PMC11701585/)

### PEP-0034 · dbAMP 3.0

**题名：** dbAMP 3.0: updated resource of antimicrobial activity and structural annotation of peptides in the post-pandemic era

**发表状态：** 正式发表

**标签：** database, AMP, structure-annotation, activity, data-quality

**精读问题：** 实测活性、预测结构、毒性和稳定性预测怎样区分？数据集划分如何避免同源或跨库重复泄漏？

**核查来源：** [publisher_search_result](https://academic.oup.com/nar/article/53/D1/D364/7900191)

### PEP-0028 · Permeability applicability domain

**题名：** A methodology to correctly assess the applicability domain of cell membrane permeability predictors for cyclic peptides

**发表状态：** 正式发表

**标签：** cyclic-peptide, membrane-permeability, uncertainty, conformal-prediction

**精读问题：** 跨化学空间应用时校准假设何时失效，重新校准能恢复哪些保证？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlelanding/2024/dd/d4dd00056k)

### PEP-0024 · CycPeptMPDB

**题名：** CycPeptMPDB: A Comprehensive Database of Membrane Permeability of Cyclic Peptides

**发表状态：** 正式发表

**标签：** database, cyclic-peptide, membrane-permeability, HELM

**精读问题：** 不同测量体系、重复分子及化学表示如何影响训练集整理与结果可比性？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/36930969/)；[publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.jcim.2c01573)
