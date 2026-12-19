# 多肽设计文献目录

更新：2026-12-20（Asia/Shanghai）。共收录 104 篇文献。

本目录由 `data/papers.json` 生成。按一个主类登记、用多标签关联；不重复计算同一篇论文。
尚未完成系统检索；所有证据类型均应以各条目核查状态为准。空证据字段表示待核查，不表示没有实验。
年份按正式引用年份显示；首次在线年份不同的条目另行注明。

## 序列挖掘与候选筛选

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0011 · [HMD-AMP](https://doi.org/10.1038/s41551-026-01630-w) | 2026 · Nature Biomedical Engineering | 关注蛋白语言模型对远缘抗菌肽的识别能力，将序列空间外推与候选验证联系起来。 | 摘要级初筛；证据待复核 |
| PEP-0003 · [AMPSphere](https://doi.org/10.1016/j.cell.2024.05.013) | 2024 · Cell | 将全球宏基因组与微生物基因组转为大规模候选肽目录，展示天然序列空间挖掘如何衔接实验检验。 | 摘要级初筛；证据待复核 |
| PEP-0004 · [APEX](https://doi.org/10.1038/s41551-024-01201-x) | 2024 · Nature Biomedical Engineering | 以多任务活性预测挖掘灭绝生物蛋白组中的候选短肽，为比较不同来源的可探索序列空间提供实例。 | 摘要级初筛；证据待复核 |
| PEP-0044 · [AMP identification & design review](https://doi.org/10.1038/s44222-024-00152-x) | 2024 · Nature Reviews Bioengineering | 串联抗菌肽识别、性质预测和生成设计，适合建立从训练数据到候选验证的任务地图。 | 摘要级初筛；证据待复核 |
| PEP-0051 · [Ensemble AMP identification](https://doi.org/10.1007/s12539-024-00640-z) | 2024 · Interdisciplinary sciences, computational life sciences | 结合集成学习与预测性质对抗菌肽候选进行识别。 | 摘要级初筛；证据待复核 |
| PEP-0054 · [Active learning for pore-forming peptides](https://doi.org/10.1039/d4cp01404a) | 2024 · Physical chemistry chemical physics : PCCP | 以主动选样搜索短肽空间，连接膜破坏性质预测与实验检验。 | 摘要级初筛；证据待复核 |
| PEP-0056 · [panCleave](https://doi.org/10.1016/j.chom.2023.07.001) | 2023 · Cell host & microbe | 以蛋白酶切位点预测为入口挖掘古蛋白组中的候选肽。 | 摘要级初筛；证据待复核 |
| PEP-0001 · [AMPlify](https://doi.org/10.1186/s12864-022-08310-4) | 2022 · BMC Genomics | 以注意力模型排序基因组来源的候选短肽，是理解预测器怎样进入多肽发现流程的早期实例。 | 摘要级初筛；证据待复核 |

### PEP-0011 · HMD-AMP

**题名：** Uncovering evolutionarily remote and highly potent antimicrobial peptides with protein language models

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, protein-language-model, remote-homology, sequence-mining, out-of-distribution

**精读问题：** 远缘性如何定义，模型在低相似度区域的增益是否独立于训练数据重叠和候选选择？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41551-026-01630-w)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41776033/)

### PEP-0003 · AMPSphere

**题名：** Discovery of antimicrobial peptides in the global microbiome with machine learning

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, metagenomics, sequence-mining, microbiome, catalogue

**精读问题：** 目录中新颖候选的数量、经选择后验证的命中率和不同生境的覆盖范围，应该怎样分别解读？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/38843834/)

### PEP-0004 · APEX

**题名：** Deep-learning-enabled antibiotic discovery through molecular de-extinction

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, multitask-learning, proteome-mining, molecular-de-extinction

**精读问题：** 古蛋白组注释的不确定性、与现存序列的相似性以及预测误差会怎样影响发现结论？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41551-024-01201-x)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/38862735/)

### PEP-0044 · AMP identification & design review

**题名：** Machine learning for antimicrobial peptide identification and design

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, AMP, machine-learning, discovery, generative-model

**精读问题：** 分类、活性回归和从头生成各自解决什么问题？毒性、稳定性、数据划分与验证条件如何影响可比性？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s44222-024-00152-x)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/39850516/)

### PEP-0051 · Ensemble AMP identification

**题名：** Ensemble Machine Learning and Predicted Properties Promote Antimicrobial Peptide Identification

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, peptide-design

**精读问题：** 候选来源、同源去重和实际筛选分母分别怎样影响发现结论？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/38972032/)

### PEP-0054 · Active learning for pore-forming peptides

**题名：** An active machine learning discovery platform for membrane-disrupting and pore-forming peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, search_optimization, peptide-design

**精读问题：** 候选来源、同源去重和实际筛选分母分别怎样影响发现结论？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/38873737/)

### PEP-0056 · panCleave

**题名：** Molecular de-extinction of ancient antimicrobial peptides enabled by machine learning

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, peptide-design

**精读问题：** 候选来源、同源去重和实际筛选分母分别怎样影响发现结论？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/37516110/)

### PEP-0001 · AMPlify

**题名：** AMPlify: attentive deep learning model for discovery of novel antimicrobial peptides effective against WHO priority pathogens

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, attention, sequence-mining, genome-mining

**精读问题：** 预测分类性能与基因组挖掘候选的实际命中率之间，哪些筛选步骤起到了作用？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s12864-022-08310-4)

## 功能与性质预测

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0027 · [PEGASUS](https://doi.org/10.1021/acs.jmedchem.5c01836) | 2026（在线 2025-12-22） · Journal of Medicinal Chemistry | 结合代理测量与计算特征研究环肽通透性，并讨论通透性、极性与溶解度的共同约束。 | 摘要级初筛；证据待复核 |
| PEP-0048 · [Membrane-active peptide design review](https://doi.org/10.1021/acs.chemrev.6c00100) | 2026 · Chemical Reviews | 围绕膜活性肽把构象、性质、靶标相互作用与递送联系起来，适合扩展只关注序列生成的综述视角。 | 摘要级初筛；证据待复核 |
| PEP-0085 · [MCPerm](https://doi.org/10.1109/tcbbio.2025.3643437) | 2026 · IEEE transactions on computational biology and bioinformatics | 通过多模态对比学习整合环肽的序列、拓扑和几何表示。 | 摘要级初筛；证据待复核 |
| PEP-0094 · [AnOxFuse](https://doi.org/10.34133/csbj.0247) | 2026 · Computational and Structural Biotechnology Journal | 把分子指纹与肽序列语言模型结合，用抗氧化肽分类检验两种表示的互补性。 | 摘要级初筛；证据待复核 |
| PEP-0097 · [MFGCN-Pep](https://doi.org/10.1016/j.foodchem.2026.151971) | 2026 · Food Chemistry | 结合语言模型表示和自适应残基关系图，在多种肽功能分类任务上比较预测表现。 | 摘要级初筛；证据待复核 |
| PEP-0103 · [Peptide fingerprint baselines](https://doi.org/10.1093/bioinformatics/btag179) | 2026 · Bioinformatics | 跨多个数据集比较局部分子指纹和深度模型，提供肽功能预测的简单基线。 | 摘要级初筛；证据待复核 |
| PEP-0104 · [Uniform design · tetrapeptides](https://doi.org/10.1093/bioinformatics/btag036) | 2026 · Bioinformatics | 在完整四肽序列空间中研究均匀抽样，比较有限样本下多种理化性质的预测。 | 摘要级初筛；证据待复核 |
| PEP-0026 · [MultiCycPermea](https://doi.org/10.1186/s12915-025-02166-2) | 2025 · BMC Biology | 融合结构图像与序列信息预测环肽通透性，适合考察多模态表示的增益与边界。 | 摘要级初筛；证据待复核 |
| PEP-0035 · [PepLand](https://doi.org/10.1093/bib/bbaf367) | 2025 · Briefings in Bioinformatics | 从原子与片段表示出发，讨论天然和非天然多肽性质预测的通用表示与迁移。 | 摘要级初筛；证据待复核 |
| PEP-0057 · [LassoESM](https://doi.org/10.1038/s41467-025-63412-3) | 2025 · Nature communications | 针对套索肽的酶底物兼容性和功能预测学习专门表示。 | 摘要级初筛；证据待复核 |
| PEP-0088 · [PepBAN](https://doi.org/10.1021/acs.jcim.5c01713) | 2025 · Journal of chemical information and modeling | 以双线性注意力与域对抗学习建模肽与蛋白的相互作用预测。 | 摘要级初筛；证据待复核 |
| PEP-0006 · [PepNet](https://doi.org/10.1038/s42003-024-06911-1) | 2024 · Communications Biology | 用预训练蛋白语言模型提取短肽信息，同时预测抗菌与抗炎功能，可作为生成模型下游性质评估的阅读入口。 | 摘要级初筛；证据待复核 |
| PEP-0071 · [Permeability across barriers](https://doi.org/10.1021/acs.molpharmaceut.4c00478) | 2024 · Molecular pharmaceutics | 比较不同肽类型、表示与膜屏障下的通透性预测。 | 摘要级初筛；证据待复核 |
| PEP-0080 · [Multi_CycGT](https://doi.org/10.1021/acs.jmedchem.3c01611) | 2024 · Journal of medicinal chemistry | 整合图卷积与Transformer提取环肽通透性相关表示。 | 摘要级初筛；证据待复核 |
| PEP-0055 · [PeptideBERT](https://doi.org/10.1021/acs.jpclett.3c02398) | 2023 · The journal of physical chemistry letters | 用预训练表示连接溶血、溶解性和抗污附等性质预测。 | 摘要级初筛；证据待复核 |
| PEP-0069 · [UniDL4BioPep](https://doi.org/10.1093/bib/bbad135) | 2023 · Briefings in bioinformatics | 以预训练序列表示和统一架构比较多种肽活性分类任务。 | 摘要级初筛；证据待复核 |

### PEP-0027 · PEGASUS

**题名：** PEGASUS: Unlocking Polarity in Cell-Permeable Cyclic Peptides Using AI Models Built on Massively Parallel Biological Assays

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** cyclic-peptide, membrane-permeability, multimodal, solubility, proxy-assay

**精读问题：** 代理测量与真实细胞通透性的差距如何评价，模型能否迁移到新的环肽化学空间？

**核查来源：** [publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.jmedchem.5c01836)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41428990/)

### PEP-0048 · Membrane-active peptide design review

**题名：** Computational Platforms for Membrane-Active Peptide Therapeutic Design

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, membrane-active, structure-function, molecular-modeling, machine-learning, developability

**精读问题：** 哪些问题适合统计学习，哪些需要物理建模或实验约束？设计指标与体内暴露、递送之间仍有哪些断点？

**核查来源：** [publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.chemrev.6c00100)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42916407/)

### PEP-0085 · MCPerm

**题名：** A Multi-Modal Contrastive Learning Framework for Cyclic Peptide Permeability Prediction

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, language_models, peptide-design

**精读问题：** 训练与测试怎样隔离相近序列或结构，模型对新条件和修饰的适用域如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/41379908/)

### PEP-0094 · AnOxFuse

**题名：** AnOxFuse: Integrating Molecular Fingerprints and Peptide-Adapted Protein Language Representations for Antioxidant Peptide Prediction

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, language_models, fingerprints, antioxidant, added-2026-12-20

**精读问题：** 按序列相似度分组测试时，双分支模型相对单分支的优势是否保留？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/43080756)

### PEP-0097 · MFGCN-Pep

**题名：** Integrating multi-modal language models with graph structural learning for bioactive peptide prediction

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, language_models, graph-learning, added-2026-12-20

**精读问题：** 各任务使用相同的划分和基线吗，平均指标掩盖了哪些任务差异？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/43002939)

### PEP-0103 · Peptide fingerprint baselines

**题名：** Molecular fingerprints are strong models for peptide function prediction

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, molecular-fingerprints, benchmark, added-2026-12-20

**精读问题：** 统一数据划分和调参预算后，哪些任务仍受益于更复杂的表示？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/41981726)

### PEP-0104 · Uniform design · tetrapeptides

**题名：** Uniform design-embedded predictions of (tetra-)peptide physicochemical properties

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, uniform-design, tetrapeptides, added-2026-12-20

**精读问题：** 训练样本数相同时，均匀抽样和随机抽样的误差分布有何区别？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/41555497)

### PEP-0026 · MultiCycPermea

**题名：** MultiCycPermea: accurate and interpretable prediction of cyclic peptide permeability using a multimodal image-sequence model

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** cyclic-peptide, membrane-permeability, multimodal, interpretability

**精读问题：** 图像与序列信息各贡献了什么，分布外数据和性质突变对结论有何影响？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/40016695/)；[publisher_search_result](https://link.springer.com/article/10.1186/s12915-025-02166-2)

### PEP-0035 · PepLand

**题名：** PepLand: a large-scale pre-trained peptide representation model for a comprehensive landscape of both canonical and non-canonical amino acids

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** representation-learning, pretraining, non-canonical, GNN, permeability

**精读问题：** 片段划分怎样保留残基和修饰信息？各性质任务的划分方式与低数据迁移评价是否一致？

**核查来源：** [publisher_search_result](https://doi.org/10.1093/bib/bbaf367)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/40748324/)

### PEP-0057 · LassoESM

**题名：** LassoESM a tailored language model for enhanced lasso peptide property prediction

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** language_models, prediction_representation, peptide-design

**精读问题：** 训练与测试怎样隔离相近序列或结构，模型对新条件和修饰的适用域如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/41022741/)

### PEP-0088 · PepBAN

**题名：** PepBAN: A Deep Learning Framework with Bilinear Attention and Adversarial Learning for Peptide-Protein Interaction Prediction

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, language_models, peptide-design

**精读问题：** 训练与测试怎样隔离相近序列或结构，模型对新条件和修饰的适用域如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40854162/)

### PEP-0006 · PepNet

**题名：** PepNet: an interpretable neural network for anti-inflammatory and antimicrobial peptides prediction using a pre-trained protein language model

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, anti-inflammatory-peptide, protein-language-model, interpretability, sequence-classification

**精读问题：** 解释结果是否反映稳定的功能信号，模型对低同源序列和不同数据来源的泛化如何检验？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42003-024-06911-1)

### PEP-0071 · Permeability across barriers

**题名：** Predicting Peptide Permeability Across Diverse Barriers: A Systematic Investigation

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, peptide-design

**精读问题：** 训练与测试怎样隔离相近序列或结构，模型对新条件和修饰的适用域如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/39031123/)

### PEP-0080 · Multi_CycGT

**题名：** Multi_CycGT: A Deep Learning-Based Multimodal Model for Predicting the Membrane Permeability of Cyclic Peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, peptide-design

**精读问题：** 训练与测试怎样隔离相近序列或结构，模型对新条件和修饰的适用域如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/38270541/)

### PEP-0055 · PeptideBERT

**题名：** PeptideBERT: A Language Model Based on Transformers for Peptide Property Prediction

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** language_models, prediction_representation, peptide-design

**精读问题：** 训练与测试怎样隔离相近序列或结构，模型对新条件和修饰的适用域如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/37956397/)

### PEP-0069 · UniDL4BioPep

**题名：** UniDL4BioPep: a universal deep learning architecture for binary classification in peptide bioactivity

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** language_models, prediction_representation, peptide-design

**精读问题：** 训练与测试怎样隔离相近序列或结构，模型对新条件和修饰的适用域如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/37020337/)

## 结构与相互作用

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0030 · [HighFold4](https://doi.org/10.1093/bib/bbag505) | 2026 · Briefings in Bioinformatics | 在环肽结构预测中显式表达化学连接，区分闭环拓扑与具体连接化学的约束。 | 摘要级初筛；证据待复核 |
| PEP-0102 · [Cyclic conformer benchmark](https://doi.org/10.1039/d6md00676k) | 2026 · RSC Medicinal Chemistry | 分开评测环肽游离态与复合物中的构象预测，区分能否生成正确构象和能否选中它。 | 摘要级初筛；证据待复核 |
| PEP-0029 · [RAPiDock](https://doi.org/10.1038/s42256-025-01077-9) | 2025 · Nature Machine Intelligence | 面向蛋白—肽复合物的全原子扩散对接，连接结合姿势采样、物理约束与构象排序。 | 摘要级初筛；证据待复核 |
| PEP-0047 · [Cyclic peptide design methods chapter](https://doi.org/10.1016/bs.mie.2025.09.016) | 2025 · Methods in Enzymology | 这篇综述性书章围绕环肽构象约束和骨架采样整理计算设计方法，连接机器学习与Rosetta路线。 | 摘要级初筛；证据待复核 |
| PEP-0076 · [HighFold2](https://doi.org/10.1093/bib/bbaf202) | 2025 · Briefings in bioinformatics | 扩展环肽结构预测以容纳非天然残基表示。 | 摘要级初筛；证据待复核 |
| PEP-0077 · [HighFold3](https://doi.org/10.1093/bib/bbaf488) | 2025 · Briefings in bioinformatics | 研究非天然氨基酸环肽的结构预测能力与化学表示约束。 | 摘要级初筛；证据待复核 |
| PEP-0082 · [NCPepFold](https://doi.org/10.1021/acs.jctc.5c00139) | 2025 · Journal of chemical theory and computation | 用环化位置与多粒度表示建模非天然环肽结构。 | 摘要级初筛；证据待复核 |
| PEP-0018 · [PepFlow · ensembles](https://doi.org/10.1038/s42256-024-00860-4) | 2024 · Nature Machine Intelligence | 以序列条件生成模型采样全原子肽构象集合，提供单一静态结构之外的阅读视角。 | 摘要级初筛；证据待复核 |
| PEP-0073 · [HighFold](https://doi.org/10.1093/bib/bbae215) | 2024 · Briefings in bioinformatics | 把首尾环化与二硫键约束引入环肽及其复合物结构预测。 | 摘要级初筛；证据待复核 |

### PEP-0030 · HighFold4

**题名：** HighFold4: extending AlphaFold3 to accurate cyclic peptide conformation prediction via custom chemical connectivity

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** cyclic-peptide, structure-prediction, chemical-connectivity, noncanonical-amino-acids

**精读问题：** 正确闭环是否同时意味着正确手性和构象，非天然残基与不同连接方式应怎样分层评价？

**核查来源：** [publisher_search_result](https://academic.oup.com/bib/article/27/5/bbag505/8796214)

### PEP-0102 · Cyclic conformer benchmark

**题名：** Benchmarking AI-driven protocols for cyclic peptide conformer prediction and ranking

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** structure_conditioning, cyclic-peptides, conformers, benchmark, added-2026-12-20

**精读问题：** 所有候选中的最佳构象与排名第一的构象，误差相差多少？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/42866365)

### PEP-0029 · RAPiDock

**题名：** Protein–peptide docking with a rational and accurate diffusion generative model

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** peptide-protein-docking, diffusion, all-atom, noncanonical-amino-acids

**精读问题：** 候选姿势采样成功与最终排序成功有何差异，对修饰残基和未知结合位点如何评价？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-025-01077-9)

### PEP-0047 · Cyclic peptide design methods chapter

**题名：** Computational cyclic peptide design machine learning & Rosetta based methods

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, book-chapter, cyclic-peptide, Rosetta, machine-learning, conformational-sampling

**精读问题：** 环化与非天然残基如何改变采样和设计约束？不同路线对结构可行性的验证标准是否一致？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/41266039/)

### PEP-0076 · HighFold2

**题名：** Predicting the structures of cyclic peptides containing unnatural amino acids by HighFold2

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** structure_conditioning, peptide-design

**精读问题：** 结构或对接基准怎样划分，非天然残基、环化和未知靶点下的误差如何评估？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40350698/)

### PEP-0077 · HighFold3

**题名：** Accurate structure prediction of cyclic peptides containing unnatural amino acids using HighFold3

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** structure_conditioning, peptide-design

**精读问题：** 结构或对接基准怎样划分，非天然残基、环化和未知靶点下的误差如何评估？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40975836/)

### PEP-0082 · NCPepFold

**题名：** NCPepFold: Accurate Prediction of Noncanonical Cyclic Peptide Structures via Cyclization Optimization with Multigranular Representation

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** structure_conditioning, peptide-design

**精读问题：** 结构或对接基准怎样划分，非天然残基、环化和未知靶点下的误差如何评估？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40255206/)

### PEP-0018 · PepFlow · ensembles

**题名：** Direct conformational sampling from peptide energy landscapes through hypernetwork-conditioned diffusion

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** conformational-ensemble, diffusion, hypernetwork, cyclic-peptide

**精读问题：** 生成集合如何覆盖不同能量区域，宏环约束下的集合质量应怎样独立评价？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-024-00860-4)

### PEP-0073 · HighFold

**题名：** HighFold: accurately predicting structures of cyclic peptides and complexes with head-to-tail and disulfide bridge constraints

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** structure_conditioning, peptide-design

**精读问题：** 结构或对接基准怎样划分，非天然残基、环化和未知靶点下的误差如何评估？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/38706323/)

## 改造与多目标优化

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0012 · [ApexGO](https://doi.org/10.1038/s42256-026-01237-5) | 2026 · Nature Machine Intelligence | 在连续肽潜空间中结合生成模型与贝叶斯优化，对已有模板作定向改造，适合比较生成与优化任务的区别。 | 摘要级初筛；证据待复核 |
| PEP-0075 · [CycDiff-DPO](https://doi.org/10.1039/d6sc01722c) | 2026 · Chemical science | 把预测通透性偏好引入靶点结合大环肽的扩散设计。 | 摘要级初筛；证据待复核 |
| PEP-0022 · [PepINVENT](https://doi.org/10.1039/d4sc07642g) | 2025 · Chemical Science | 以化学表示处理天然与非天然氨基酸，并将生成模型接入目标导向的肽优化。 | 摘要级初筛；证据待复核 |
| PEP-0053 · [CIT-8 sequence optimization](https://doi.org/10.1172/jci185430) | 2025 · The Journal of clinical investigation | 将已有肽的截短、替换与机器学习序列优化相连。 | 摘要级初筛；证据待复核 |
| PEP-0059 · [ML-guided directed evolution](https://doi.org/10.1016/j.jare.2024.02.016) | 2025（在线 2024-03-01） · Journal of advanced research | 以机器学习和遗传算法指导已有抗菌肽的定向改造。 | 摘要级初筛；证据待复核 |
| PEP-0078 · [MOFormer](https://doi.org/10.1093/bib/bbaf376) | 2025 · Briefings in bioinformatics | 用条件Transformer和Pareto多目标准则组织抗菌肽设计。 | 摘要级初筛；证据待复核 |
| PEP-0091 · [C2PO](https://doi.org/10.1186/s13321-025-01109-x) | 2025 · Journal of Cheminformatics | 以化学修饰搜索优化环肽的预测通透性，并约束陌生化学结构。 | 摘要级初筛；证据待复核 |
| PEP-0005 · [deepAMP](https://doi.org/10.1038/s41467-024-51933-2) | 2024 · Nature Communications | 把肽语言模型预训练与特定模板优化连在一起，并报告两轮候选设计与验证，适合研究定向改造的评价方式。 | 摘要级初筛；证据待复核 |
| PEP-0062 · [Quantum latent-space optimization](https://doi.org/10.1021/acsmedchemlett.2c00487) | 2023 · ACS medicinal chemistry letters | 在离散潜空间中结合多目标评分与量子退火优化。 | 摘要级初筛；证据待复核 |
| PEP-0063 · [AI-expert self-assembly](https://doi.org/10.1038/s41557-022-01055-3) | 2022 · Nature chemistry | 连接蒙特卡洛树搜索、随机森林和模拟，探索自组装短肽。 | 摘要级初筛；证据待复核 |

### PEP-0012 · ApexGO

**题名：** A generative artificial intelligence approach for peptide antibiotic optimization

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, transformer-VAE, Bayesian-optimization, latent-space, template-optimization

**精读问题：** 优化如何同时保持模板关联、控制改动并提高实测性能，预测分数与实验收益是否一致？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-026-01237-5)

### PEP-0075 · CycDiff-DPO

**题名：** Design of permeability-optimized target-binding macrocycles via direct preference optimization

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** diffusion_flow, structure_conditioning, search_optimization, peptide-design

**精读问题：** 优化了哪些目标，计算评分、实验测量与候选选择预算如何分开比较？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/41982931/)

### PEP-0022 · PepINVENT

**题名：** PepINVENT: generative peptide design beyond natural amino acids

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** noncanonical-amino-acids, reinforcement-learning, masked-completion, multi-objective

**精读问题：** 优化所得的性质提升有多少依赖代理评分，化学有效性与可合成性如何分别检查？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlehtml/2025/sc/d4sc07642g)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/40248248/)

### PEP-0053 · CIT-8 sequence optimization

**题名：** Antimicrobial peptide developed with machine learning sequence optimization targets drug resistant Staphylococcus aureus in mice

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, peptide-design

**精读问题：** 优化了哪些目标，计算评分、实验测量与候选选择预算如何分开比较？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40261713/)

### PEP-0059 · ML-guided directed evolution

**题名：** Machine learning and genetic algorithm-guided directed evolution for the development of antimicrobial peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, search_optimization, peptide-design

**精读问题：** 优化了哪些目标，计算评分、实验测量与候选选择预算如何分开比较？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/38431124/)

### PEP-0078 · MOFormer

**题名：** MOFormer: navigating the antimicrobial peptide design space with Pareto-based multi-objective transformer

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** language_models, search_optimization, peptide-design

**精读问题：** 优化了哪些目标，计算评分、实验测量与候选选择预算如何分开比较？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/41206110/)

### PEP-0091 · C2PO

**题名：** C2PO: an ML-powered optimizer of the membrane permeability of cyclic peptides through chemical modification

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, search_optimization, peptide-design

**精读问题：** 优化了哪些目标，计算评分、实验测量与候选选择预算如何分开比较？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41219827/)

### PEP-0005 · deepAMP

**题名：** A Foundation Model Identifies Broad-Spectrum Antimicrobial Peptides against Drug-Resistant Bacterial Infection

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, peptide-language-model, transfer-learning, sequence-optimization, two-round-design

**精读问题：** 第二轮设计如何利用第一轮信息，模型优化与后续实验筛选的贡献能否分开衡量？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-024-51933-2)

### PEP-0062 · Quantum latent-space optimization

**题名：** Quantum Annealing Designs Nonhemolytic Antimicrobial Peptides in a Discrete Latent Space

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** vae, search_optimization, peptide-design

**精读问题：** 优化了哪些目标，计算评分、实验测量与候选选择预算如何分开比较？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/37197452/)

### PEP-0063 · AI-expert self-assembly

**题名：** Machine learning overcomes human bias in the discovery of self-assembling peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, search_optimization, peptide-design

**精读问题：** 优化了哪些目标，计算评分、实验测量与候选选择预算如何分开比较？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/36316409/)

## 从头生成与条件设计

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0013 · [ARCADIAMP](https://doi.org/10.1038/s41467-026-75030-8) | 2026 · Nature Communications | 将离散扩散、迭代学习与活性和毒性筛选结合，展示面向多个候选属性的生成与优先排序框架。 | 摘要级初筛；证据待复核 |
| PEP-0015 · [MAC-AMP](https://openreview.net/pdf?id=iW1zfncsbc) | 2026 · ICLR 2026 | 把多目标肽序列设计组织为多智能体评议与强化学习循环，可与VAE和扩散模型的评分及控制机制比较。 | 摘要级初筛；证据待复核 |
| PEP-0021 · [PepMLM](https://doi.org/10.1038/s41587-025-02761-2) | 2026（在线 2025-08-13） · Nature Biotechnology | 从靶蛋白序列出发设计线性结合肽，适合与依赖靶点三维结构的方法对照阅读。 | 摘要级初筛；证据待复核 |
| PEP-0023 · [HFGuidedDesign](https://doi.org/10.1039/d6sc02631a) | 2026 · Chemical Science | 在离散序列扩散过程中引入结构反馈，把环肽生成与复合物评价相连接。 | 摘要级初筛；证据待复核 |
| PEP-0040 · [Generative AI for peptide drugs · review](https://doi.org/10.1039/d5cc04998a) | 2026（在线 2025-12-05） · Chemical Communications | 将生成架构、相互作用建模、筛选和递送联系起来，适合比较序列设计与结构感知设计的共同约束。 | 摘要级初筛；证据待复核 |
| PEP-0050 · [Generative peptide discovery perspective](https://doi.org/10.1016/j.cclet.2026.113345) | 2026 · Chinese Chemical Letters | 这篇短篇概述（Short communication）按结构、序列与功能组织生成策略，重点讨论环肽、D肽和拓扑约束。 | 摘要级初筛；证据待复核 |
| PEP-0093 · [Keap1–Nrf2 · prospective study](https://doi.org/10.1021/acs.jcim.6c03049) | 2026 · Journal of Chemical Information and Modeling | 在获得实验结果前固定筛选流程，并测量全部入选候选，可用来比较结构评分与实验读数。 | 摘要级初筛；证据待复核 |
| PEP-0100 · [D-Flow](https://doi.org/10.1109/jbhi.2026.3683934) | 2026 · IEEE Journal of Biomedical and Health Informatics | 以全原子流匹配研究 D 肽设计，适合对照序列相似性、结构恢复与计算评分的含义。 | 摘要级初筛；证据待复核 |
| PEP-0007 · [AMPGen](https://doi.org/10.1038/s42003-025-08282-7) | 2025 · Communications Biology | 将进化信息条件、扩散生成和多阶段候选评分结合，用于缺乏稳定结构的功能短肽设计。 | 摘要级初筛；证据待复核 |
| PEP-0008 · [AVP hybrid generator](https://doi.org/10.1038/s41598-025-11328-9) | 2025 · Scientific Reports | 把对抗生成与序列分类器组合到抗病毒肽场景，适合比较功能端点变化时生成与筛选框架的可迁移性。 | 摘要级初筛；证据待复核 |
| PEP-0009 · [ProteoGPT](https://doi.org/10.1038/s41564-025-02114-4) | 2025 · Nature Microbiology | 以共享预训练语言模型连接天然序列挖掘和非天然候选生成，便于比较两条发现路径及其筛选偏差。 | 摘要级初筛；证据待复核 |
| PEP-0010 · [DLFea4AMPGen](https://doi.org/10.1038/s41467-025-64378-y) | 2025 · Nature Communications | 依据模型归因提取功能相关片段并构造候选子空间，提供不同于端到端序列生成的设计思路。 | 摘要级初筛；证据待复核 |
| PEP-0016 · [RFpeptides](https://doi.org/10.1038/s41589-025-01929-w) | 2025 · Nature Chemical Biology | 将扩散骨架生成扩展到靶点结合大环肽，并以结合实验和复合物结构连接设计与验证。 | 摘要级初筛；证据待复核 |
| PEP-0017 · [AfCycDesign](https://doi.org/10.1038/s41467-025-59940-7) | 2025 · Nature Communications | 通过环状相对位置编码，把结构预测、序列重设计与从头环肽设计放入同一框架。 | 摘要级初筛；证据待复核 |
| PEP-0039 · [Target-specific peptide design · review](https://doi.org/10.1016/j.drudis.2025.104300) | 2025 · Drug Discovery Today | 从蛋白相互作用界面与肽柔性出发，梳理靶点特异性肽结合物生成，连接结构条件与候选设计。 | 摘要级初筛；证据待复核 |
| PEP-0045 · [AI methods for AMPs review](https://doi.org/10.1111/1751-7915.70072) | 2025 · Microbial Biotechnology | 把蛋白语言模型、图神经网络和结构引导策略放入抗菌肽发现与设计框架，补充模型家族之间的联系与局限。 | 摘要级初筛；证据待复核 |
| PEP-0058 · [AMPGP](https://doi.org/10.1021/acs.jcim.5c00647) | 2025 · Journal of chemical information and modeling | 将注意力生成对抗网络与多通道预测连接，用于抗菌肽候选发现。 | 摘要级初筛；证据待复核 |
| PEP-0060 · [DL design of 15-residue AMPs](https://doi.org/10.1089/adt.2025.011) | 2025 · Assay and drug development technologies | 围绕固定短肽长度探索深度学习辅助的设计与候选验证。 | 摘要级初筛；证据待复核 |
| PEP-0064 · [Latent diffusion AMP design](https://doi.org/10.1126/sciadv.adp7171) | 2025 · Science advances | 以潜空间扩散和模拟辅助筛选提出多样化抗菌与抗真菌候选。 | 摘要级初筛；证据待复核 |
| PEP-0074 · [RFdiffusion short-peptide case study](https://doi.org/10.1016/j.csbj.2025.02.032) | 2025 · Computational and structural biotechnology journal | 以特定靶点的短肽结合物案例研究扩散骨架与序列设计的衔接。 | 摘要级初筛；证据待复核 |
| PEP-0019 · [PepFlow · co-design](https://proceedings.mlr.press/v235/li24o.html) | 2024 · ICML 2024 · PMLR 235 | 联合建模残基类型、骨架与侧链，研究靶点条件下的全原子肽设计。 | 摘要级初筛；证据待复核 |
| PEP-0020 · [PepGLAD](https://doi.org/10.52202/079017-2379) | 2024 · NeurIPS 2024 | 将全原子残基压缩到几何潜空间，在结合位点条件下进行肽序列与结构共设计。 | 摘要级初筛；证据待复核 |
| PEP-0061 · [AP_Sin / AP_Gen](https://doi.org/10.1007/s12539-024-00612-3) | 2024 · Interdisciplinary sciences, computational life sciences | 将活性识别器与新序列生成结合，构成从预测到设计的阅读入口。 | 摘要级初筛；证据待复核 |
| PEP-0070 · [HYDRA](https://doi.org/10.1021/acs.jcim.4c01020) | 2024 · Journal of chemical information and modeling | 将受体条件扩散生成与结合评分优化结合，用于肽结合物设计。 | 摘要级初筛；证据待复核 |
| PEP-0072 · [Feedback GAN AMP design](https://doi.org/10.3390/ijms25105506) | 2024 · International journal of molecular sciences | 比较分类器反馈如何影响生成对抗网络的肽候选分布；不等同实验闭环。 | 摘要级初筛；证据待复核 |
| PEP-0079 · [Small-data cyclic inhibitor design](https://doi.org/10.1021/acscentsci.4c01428) | 2024 · ACS central science | 连接共进化信息、随机森林与蒙特卡洛搜索，在小数据条件下设计环肽。 | 摘要级初筛；证据待复核 |
| PEP-0086 · [Multi-CGAN](https://doi.org/10.1021/acs.jcim.3c01881) | 2024（在线 2023-12-22） · Journal of chemical information and modeling | 从单性质标注数据学习多性质条件下的抗菌肽生成。 | 摘要级初筛；证据待复核 |
| PEP-0087 · [AVP-GPT](https://doi.org/10.3390/v16111673) | 2024 · Viruses | 用自回归序列模型和任务迁移探索抗病毒肽候选。 | 摘要级初筛；证据待复核 |
| PEP-0089 · [DiffPepBuilder](https://doi.org/10.1021/acs.jcim.4c00975) | 2024 · Journal of chemical information and modeling | 以几何扩散联合设计靶点结合肽的序列与结构。 | 摘要级初筛；证据待复核 |
| PEP-0090 · [ProT-Diff](https://doi.org/10.1002/advs.202406305) | 2024 · Advanced Science | 在蛋白语言表示空间中结合扩散生成与候选筛选。 | 摘要级初筛；证据待复核 |
| PEP-0002 · [HydrAMP](https://doi.org/10.1038/s41467-023-36994-z) | 2023 · Nature Communications | 用条件变分自编码器将序列表示与抗菌属性分开，兼顾从头生成和模板类似物生成。 | 摘要级初筛；证据待复核 |
| PEP-0067 · [AMPTrans-lstm](https://doi.org/10.1016/j.csbj.2022.12.029) | 2023（在线 2022-12-19） · Computational and structural biotechnology journal | 将预训练、迁移学习和序列转换结合用于功能性肽生成。 | 摘要级初筛；证据待复核 |
| PEP-0081 · [Generative calcineurin modulators](https://doi.org/10.1371/journal.pcbi.1010874) | 2023 · PLoS computational biology | 以天然相互作用伙伴为线索，将生成模型与调节性肽结合物设计相连。 | 摘要级初筛；证据待复核 |
| PEP-0046 · [Deep generative models review](https://doi.org/10.1039/d1dd00024a) | 2022 · Digital Discovery | 作为生成式多肽设计的早期方法导读，帮助区分序列表示、潜空间、生成架构与性质条件。 | 摘要级初筛；证据待复核 |
| PEP-0052 · [Nonhemolytic ACP discovery](https://doi.org/10.1002/cmdc.202200291) | 2022 · ChemMedChem | 结合生成、遗传搜索与活性及溶血分类，探索抗癌肽候选。 | 摘要级初筛；证据待复核 |

### PEP-0013 · ARCADIAMP

**题名：** Discovery of potent low-toxicity antimicrobial peptides through diffusion modeling

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, discrete-diffusion, iterative-learning, protein-language-model, multi-objective

**精读问题：** 迭代训练改变了哪些序列分布，活性、毒性和新颖性的权衡能否在独立实验中保持？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-026-75030-8)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42414289/)

### PEP-0015 · MAC-AMP

**题名：** MAC-AMP: A Closed-Loop Multi-Agent Collaboration System for Multi-Objective Antimicrobial Peptide Design

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, LLM-agent, multi-agent, reinforcement-learning, multi-objective, computational-feedback

**精读问题：** 模拟评议反馈是否改善独立评价指标，怎样区分模型内闭环与新实验数据驱动的学习？

**核查来源：** [publisher_search_result](https://openreview.net/pdf?id=iW1zfncsbc)；[abstract_page](https://arxiv.org/abs/2602.14926)

### PEP-0021 · PepMLM

**题名：** Target sequence-conditioned design of peptide binders using masked language modeling

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** linear-peptide, target-conditioned, protein-language-model, masked-modeling

**精读问题：** 仅用靶点序列的条件设计如何检验特异性，序列相似性划分会怎样改变泛化结论？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41587-025-02761-2)

### PEP-0023 · HFGuidedDesign

**题名：** HFGuidedDesign: de novo design of cyclic peptide binders via structure-guided discrete diffusion

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** cyclic-peptide, discrete-diffusion, structure-guidance, target-conditioned

**精读问题：** 结构预测器的反馈是否引入评价偏倚，生成优势能否在独立靶点和实验中保持？

**核查来源：** [article_page](https://pmc.ncbi.nlm.nih.gov/articles/PMC13334703/)

### PEP-0040 · Generative AI for peptide drugs · review

**题名：** Peptide-based drug design using generative AI

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, therapeutic-peptides, generative-models, structure-aware, screening, delivery

**精读问题：** 不同生成架构怎样编码条件，溶解性、免疫原性和毒性等限制在设计流程的哪个阶段被处理？

**核查来源：** [article_page](https://pmc.ncbi.nlm.nih.gov/articles/PMC13060724/)；[publisher_search_result](https://pubs.rsc.org/en/content/articlepdf/2026/cc/d5cc04998a)

### PEP-0050 · Generative peptide discovery perspective

**题名：** Opportunities and challenges of artificial intelligence-driven peptide discovery

**文献类型：** 观点与展望

**发表状态：** 正式发表

**标签：** perspective, short-communication, generative-model, cyclic-peptide, D-peptide, topology-constrained

**精读问题：** 哪些条件由模型直接编码，哪些依赖生成后筛选？非天然残基和D肽的支持范围是否经独立验证？

**核查来源：** [publisher_search_result](https://www.sciencedirect.com/science/article/pii/S1001841726009848)

### PEP-0093 · Keap1–Nrf2 · prospective study

**题名：** Prospective Execution of a Generative Peptide Design Workflow at the Keap1-Nrf2 Interface

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** structure_conditioning, prospective-evaluation, peptide-design, added-2026-12-20

**精读问题：** 哪些中间筛选结果得到保留，哪些分子有配对的实验数据？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/43124681)

### PEP-0100 · D-Flow

**题名：** D-Flow: Multimodal Flow Matching for D-Peptide Design

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** diffusion_flow, structure_conditioning, D-peptides, added-2026-12-20

**精读问题：** 基准中的哪些指标衡量参考结构恢复，哪些只反映模型评分？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/41984615)

### PEP-0007 · AMPGen

**题名：** AMPGen: an evolutionary information-reserved and diffusion-driven generative model for de novo design of antimicrobial peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, diffusion, evolutionary-information, conditional-generation, multi-stage-screening

**精读问题：** 最终表现有多少来自生成器本身，又有多少来自理化筛选、判别器和靶向评分？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42003-025-08282-7)

### PEP-0008 · AVP hybrid generator

**题名：** A hybrid framework of generative deep learning for antiviral peptide discovery

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** antiviral-peptide, WGAN-GP, BiLSTM, applicability-domain, computational-screening

**精读问题：** 计算预测的新候选是否落在分类器适用域内，哪些结论仍需要独立活性实验支持？

**核查来源：** [article_page](https://www.nature.com/articles/s41598-025-11328-9)

### PEP-0009 · ProteoGPT

**题名：** A generative artificial intelligence approach for the discovery of antimicrobial peptides against multidrug-resistant bacteria

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, protein-language-model, autoregressive-generation, sequence-mining, multi-stage-screening

**精读问题：** 在统一筛选条件下，挖掘与生成分别带来怎样的序列新颖性、功能覆盖和候选验证差异？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41564-025-02114-4)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41044364/)

### PEP-0010 · DLFea4AMPGen

**题名：** DLFea4AMPGen de novo design of antimicrobial peptides by integrating features learned from deep learning models

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, feature-attribution, SHAP, sequence-subspace, multifunctional-peptide

**精读问题：** 高贡献片段在新组合中是否仍保留功能，候选子空间的大小与选择方式怎样影响验证结果？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-025-64378-y)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41093853/)

### PEP-0016 · RFpeptides

**题名：** Accurate de novo design of high-affinity protein-binding macrocycles using deep learning

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** cyclic-peptide, target-conditioned, diffusion, sequence-structure-codesign

**精读问题：** 环化编码如何影响骨架多样性，计算筛选与实验命中之间还存在哪些差距？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41589-025-01929-w)

### PEP-0017 · AfCycDesign

**题名：** Cyclic peptide structure prediction and design using AlphaFold2

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** cyclic-peptide, AlphaFold2, sequence-structure-codesign, structure-prediction

**精读问题：** 结构置信度能在多大程度上反映真实折叠，设计对环化方式与非天然残基有何限制？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-025-59940-7)

### PEP-0039 · Target-specific peptide design · review

**题名：** Artificial intelligence in peptide-based drug design

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, therapeutic-peptides, PPI, target-conditioned, deep-generative-models

**精读问题：** 靶点信息如何进入生成模型，结构匹配与真实结合及功能证据之间还存在哪些差距？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/39842504/)；[publisher_search_result](https://www.sciencedirect.com/science/article/pii/S1359644625000133)

### PEP-0045 · AI methods for AMPs review

**题名：** AI Methods for Antimicrobial Peptides: Progress and Challenges

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, AMP, protein-language-model, GNN, structure-guided, evaluation

**精读问题：** 表示、任务标签与学习目标如何组合？新架构的优势是否能在相同数据和独立验证条件下保留？

**核查来源：** [publisher_search_result](https://enviromicro-journals.onlinelibrary.wiley.com/doi/full/10.1111/1751-7915.70072)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/39754551/)；[article_search_result](https://pmc.ncbi.nlm.nih.gov/articles/PMC11702388/)

### PEP-0058 · AMPGP

**题名：** AMPGP: Discovering Highly Effective Antimicrobial Peptides via Deep Learning

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** adversarial, prediction_representation, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40825014/)

### PEP-0060 · DL design of 15-residue AMPs

**题名：** Deep Learning Accelerates the Development of Antimicrobial Peptides Comprising 15 Amino Acids

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40139786/)

### PEP-0064 · Latent diffusion AMP design

**题名：** Artificial intelligence using a latent diffusion model enables the generation of diverse and potent antimicrobial peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** diffusion_flow, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/39908380/)

### PEP-0074 · RFdiffusion short-peptide case study

**题名：** RoseTTAFold diffusion-guided short peptide design: a case study of binders against Keap1/Nrf2

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** diffusion_flow, structure_conditioning, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40123800/)

### PEP-0019 · PepFlow · co-design

**题名：** Full-Atom Peptide Design based on Multi-modal Flow Matching

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** target-conditioned, flow-matching, sequence-structure-codesign, all-atom

**精读问题：** 序列、骨架和侧链的联合生成相较分步设计改变了哪些误差来源？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v235/li24o.html)

### PEP-0020 · PepGLAD

**题名：** Full-Atom Peptide Design with Geometric Latent Diffusion

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** target-conditioned, latent-diffusion, sequence-structure-codesign, all-atom

**精读问题：** 结合位点的几何归一化是否能帮助模型泛化到训练集之外的受体形状？

**核查来源：** [conference_paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/88ad9774ffcb7a272457e9396f793a07-Abstract-Conference.html)

### PEP-0061 · AP_Sin / AP_Gen

**题名：** Machine Learning Accelerates De Novo Design of Antimicrobial Peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/38416364/)

### PEP-0070 · HYDRA

**题名：** Hybrid Diffusion Model for Stable, Affinity-Driven, Receptor-Aware Peptide Generation

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** diffusion_flow, structure_conditioning, search_optimization, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/39193724/)

### PEP-0072 · Feedback GAN AMP design

**题名：** De Novo Antimicrobial Peptide Design with Feedback Generative Adversarial Networks

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** adversarial, prediction_representation, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/38791544/)

### PEP-0079 · Small-data cyclic inhibitor design

**题名：** Combination of Coevolutionary Information and Supervised Learning Enables Generation of Cyclic Peptide Inhibitors with Enhanced Potency from a Small Data Set

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, search_optimization, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/39735311/)

### PEP-0086 · Multi-CGAN

**题名：** Multi-CGAN: Deep Generative Model-Based Multiproperty Antimicrobial Peptide Design

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** adversarial, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/38135439/)

### PEP-0087 · AVP-GPT

**题名：** Antiviral Peptide-Generative Pre-Trained Transformer (AVP-GPT): A Deep Learning-Powered Model for Antiviral Peptide Design with High-Throughput Discovery and Exceptional Potency

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** language_models, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/39599788/)

### PEP-0089 · DiffPepBuilder

**题名：** Target-Specific De Novo Peptide Binder Design with DiffPepBuilder

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** diffusion_flow, structure_conditioning, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/39266056/)

### PEP-0090 · ProT-Diff

**题名：** ProT-Diff: A Modularized and Efficient Strategy for De Novo Generation of Antimicrobial Peptide Sequences by Integrating Protein Language and Diffusion Models

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** language_models, diffusion_flow, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/39319609/)

### PEP-0002 · HydrAMP

**题名：** Discovering highly potent antimicrobial peptides with deep generative model HydrAMP

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, conditional-VAE, latent-space, analogue-generation

**精读问题：** 条件控制、潜空间变化和候选预筛选各自贡献了多少改进，如何与模板相似性区分？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-023-36994-z)

### PEP-0067 · AMPTrans-lstm

**题名：** Application of a deep generative model produces novel and diverse functional peptides against microbial resistance

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** language_models, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/36618982/)

### PEP-0081 · Generative calcineurin modulators

**题名：** Funneling modulatory peptide design with generative models: Discovery and characterization of disruptors of calcineurin protein-protein interactions

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/36730443/)

### PEP-0046 · Deep generative models review

**题名：** Deep generative models for peptide design

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, generative-model, VAE, GAN, representation, foundational

**精读问题：** 生成表示是否可还原为有效多肽，模型学习的分布与功能优化目标又怎样连接？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlelanding/2022/dd/d1dd00024a)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/35769205/)

### PEP-0052 · Nonhemolytic ACP discovery

**题名：** Machine Learning Guided Discovery of Non-Hemolytic Membrane Disruptive Anticancer Peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** language_models, search_optimization, peptide-design

**精读问题：** 条件怎样进入生成过程，候选多样性、可开发性与实际功能分别如何验证？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/35880810/)

## 实验反馈与闭环筛选

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0031 · [CycloPepper](https://doi.org/10.1038/s41467-026-69441-w) | 2026 · Nature Communications | 把环化结果作为可学习的设计约束，用标准化数据与独立验证连接计算候选和实验可实现性。 | 摘要级初筛；证据待复核 |
| PEP-0066 · [GPR α/β-peptide feedback](https://doi.org/10.1039/d4sc06689h) | 2025 · Chemical science | 以高斯过程不确定性指导选样，并用迭代实验测量探索非天然肽选择性。 | 摘要级初筛；证据待复核 |

### PEP-0031 · CycloPepper

**题名：** CycloPepper: a machine learning platform for predicting cyclization outcomes and optimizing synthesis of therapeutic cyclopeptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** cyclic-peptide, cyclization-outcome, machine-learning, prospective-validation

**精读问题：** 训练数据对环肽长度与化学类型的覆盖如何限制预测，外部验证是否接近实际设计场景？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-026-69441-w)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/41690919/)

### PEP-0066 · GPR α/β-peptide feedback

**题名：** Machine learning-driven discovery of highly selective antifungal peptides containing non-canonical β-amino acids

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, search_optimization, peptide-design

**精读问题：** 新增实验结果更新了哪一步，选样策略、每轮预算与停止条件如何报告？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/40028619/)

## 数据资源与评价

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| PEP-0014 · [AMP Challenge](https://doi.org/10.1186/s13059-026-04316-3) | 2026 · Genome Biology | 提出统一盲测以检验计算指标与实测肽功能之间的联系；这是一篇挑战赛计划说明，尚非完成的模型排名。 | 题录已核对；证据待复核 |
| PEP-0033 · [DRAMP 5.0](https://doi.org/10.1093/nar/gkag989) | 2026 · Nucleic Acids Research | 以序列与结构联合记录连接非天然残基、化学修饰和AI设计数据整理；是DRAMP数据库的后续更新论文。 | 摘要级初筛；证据待复核 |
| PEP-0036 · [PepBenchmark](https://proceedings.iclr.cc/paper_files/paper/2026/hash/56a225639da77e8f7c0409f6d5ba996b-Abstract-Conference.html) | 2026 · ICLR 2026 | 将数据整理、预处理和模型评价放在同一框架内，作为比较多肽预测研究的基准入口。 | 摘要级初筛；证据待复核 |
| PEP-0041 · [Data-driven peptide therapeutic design · review](https://doi.org/10.1093/bib/bbag220) | 2026 · Briefings in Bioinformatics | 综合传统机器学习、生成模型、强化学习和语言模型，用于对照序列与结构两条设计路线及其数据需求。 | 摘要级初筛；证据待复核 |
| PEP-0042 · [Therapeutic peptide AI evidence · review](https://doi.org/10.3390/biom16101445) | 2026 · Biomolecules | 按肽类别、分子表示与验证深度审视AI设计，适合在综述写作中建立方法与转化证据分开的比较维度。 | 摘要级初筛；证据待复核 |
| PEP-0043 · [Disease-first peptide translation · review](https://doi.org/10.2147/dddt.s652879) | 2026 · Drug Design, Development and Therapy | 以疾病需求和可开发性约束反推设计空间，帮助把生成序列、实验候选与治疗应用三个层级分开讨论。 | 摘要级初筛；证据待复核 |
| PEP-0049 · [AMP database comparison review](https://doi.org/10.1016/j.peptides.2026.171523) | 2026 · Peptides | 比较APD、CAMP、DBAASP、dbAMP与DRAMP的收录范围、注释与访问方式，为模型数据来源的选择提供导读。 | 摘要级初筛；证据待复核 |
| PEP-0083 · [Generative model comparison](https://doi.org/10.1186/s13040-026-00558-w) | 2026 · BioData mining | 比较多种自编码和序列生成模型；题名虽概括领域，原文属于比较研究。 | 摘要级初筛；证据待复核 |
| PEP-0084 · [GPCR binder-design assessment](https://doi.org/10.1371/journal.pone.0355549) | 2026 · PloS one | 评价生成式肽设计方法在GPCR结合物任务中的适用性。 | 摘要级初筛；证据待复核 |
| PEP-0092 · [VIPER](https://doi.org/10.1021/acs.jcim.6c02581) | 2026 · Journal of Chemical Information and Modeling | 整理非天然氨基酸和修饰单体的虚拟库，为比较肽单体化学空间提供参照。 | 摘要级初筛；证据待复核 |
| PEP-0095 · [Propedia 26](https://doi.org/10.1093/nar/gkag1025) | 2026 · Nucleic Acids Research | 区分肽与单条或多条蛋白链形成的复合物，并补充界面接触和预测性质等注释。 | 摘要级初筛；证据待复核 |
| PEP-0096 · [ADMETatlas](https://doi.org/10.1093/nar/gkag1147) | 2026 · Nucleic Acids Research | 将每项性质测量与受测分子形式、单位和实验背景关联，便于追溯同一序列的不同读数。 | 摘要级初筛；证据待复核 |
| PEP-0098 · [Computational peptide design · review](https://doi.org/10.1021/acsomega.6c10380) | 2026 · ACS Omega | 综述多肽计算设计面临的共性问题，尤其关注实验背景缺失和跨研究评价标准不一致。 | 摘要级初筛；证据待复核 |
| PEP-0099 · [MONDE·T](https://doi.org/10.1002/pro.70809) | 2026 · Protein Science | 整理结构数据库中出现的非标准氨基酸、封端基和连接基，便于追溯组件的结构出处。 | 摘要级初筛；证据待复核 |
| PEP-0101 · [ProPepBA](https://doi.org/10.1093/nar/gkag1046) | 2026 · Nucleic Acids Research | 汇总常规肽和化学修饰肽的实验亲和力，把读数与序列、结构和热力学背景关联起来。 | 摘要级初筛；证据待复核 |
| PEP-0025 · [Cyclic permeability benchmark](https://doi.org/10.1186/s13321-025-01083-4) | 2025 · Journal of Cheminformatics | 系统比较环肽通透性预测的表示、模型和数据划分，帮助建立比单一分数更完整的评价。 | 摘要级初筛；证据待复核 |
| PEP-0032 · [DRAMP 4.0](https://doi.org/10.1093/nar/gkae1046) | 2025（在线 2024-11-11） · Nucleic Acids Research | 整理稳定性、溶血和细胞毒性注释，为多目标多肽设计提供数据来源；与后续5.0版本分别记录更新内容。 | 摘要级初筛；证据待复核 |
| PEP-0034 · [dbAMP 3.0](https://doi.org/10.1093/nar/gkae1019) | 2025（在线 2024-11-14） · Nucleic Acids Research | 提供活性与结构注释的资源入口，适合检查实验标签与计算预测字段在训练数据中的边界。 | 摘要级初筛；证据待复核 |
| PEP-0065 · [Standard-to-modified extrapolation](https://doi.org/10.1186/s13321-025-01115-z) | 2025 · Journal of cheminformatics | 检查标准肽训练模型迁移到修饰肽时的表示与划分问题。 | 摘要级初筛；证据待复核 |
| PEP-0028 · [Permeability applicability domain](https://doi.org/10.1039/d4dd00056k) | 2024 · Digital Discovery | 以共形预测和外部数据讨论环肽性质模型的适用域，补充点预测之外的不确定性视角。 | 摘要级初筛；证据待复核 |
| PEP-0037 · [Autonomous peptide discovery · review](https://doi.org/10.1093/bib/bbae275) | 2024 · Briefings in Bioinformatics | 把分类、数值预测、生成和验证连接为设计流程，适合作为建立AI多肽设计全局框架的起点。 | 摘要级初筛；证据待复核 |
| PEP-0038 · [AI peptide drug discovery · perspective review](https://doi.org/10.3390/biom14101303) | 2024 · Biomolecules | 以叙述性综述梳理AI参与多肽设计、筛选和优化的方式，适合入门后再定位具体方法论文。 | 摘要级初筛；证据待复核 |
| PEP-0068 · [CREMP](https://doi.org/10.1038/s41597-024-03698-y) | 2024 · Scientific data | 为大环肽构象与转子状态学习提供可追溯的计算构象集合。 | 摘要级初筛；证据待复核 |
| PEP-0024 · [CycPeptMPDB](https://doi.org/10.1021/acs.jcim.2c01573) | 2023 · Journal of Chemical Information and Modeling | 汇集环肽结构与实验通透性数据，为性质预测的数据来源和任务定义提供入口。 | 摘要级初筛；证据待复核 |

### PEP-0014 · AMP Challenge

**题名：** AMP Challenge: towards a standardized, community-wide benchmark for AI-driven antimicrobial peptide design

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** AMP, benchmark, blinded-evaluation, standardization, correspondence

**精读问题：** 共同测试怎样控制候选选择、实验条件与阴性结果缺失造成的偏差，最终结果何时可用？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s13059-026-04316-3)

### PEP-0033 · DRAMP 5.0

**题名：** DRAMP 5.0: an update integrating sequence and structure in a novel FASTS format for AI-driven design of antimicrobial peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** database, AMP, non-canonical, representation, FASTS

**精读问题：** 序列与化学结构的对应如何校验，修饰信息和实验条件能否支持跨数据源建模？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42876369/)；[publisher_search_result](https://academic.oup.com/nar/advance-article/doi/10.1093/nar/gkag989/8916835)

### PEP-0036 · PepBenchmark

**题名：** PepBenchmark: A Standardized Benchmark for Peptide Machine Learning

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** benchmark, dataset, non-canonical, data-splitting, representation

**精读问题：** 负样本构造、近重复去除及数据划分怎样改变模型排名？不同任务是否适用同一种评价协议？

**核查来源：** [conference_search_result](https://proceedings.iclr.cc/paper_files/paper/2026/hash/56a225639da77e8f7c0409f6d5ba996b-Abstract-Conference.html)；[conference_search_result](https://openreview.net/forum?id=NskQgtSdll)

### PEP-0041 · Data-driven peptide therapeutic design · review

**题名：** Contemporary data-driven innovations in peptide-based therapeutic design

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, therapeutic-peptides, machine-learning, reinforcement-learning, language-models, structure-aware

**精读问题：** 不同学习范式各解决什么任务，数据稀缺与验证缺口是否会改变方法之间的可比较性？

**核查来源：** [article_page](https://academic.oup.com/bib/article/27/3/bbag220/8687186)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42153319/)

### PEP-0042 · Therapeutic peptide AI evidence · review

**题名：** Artificial Intelligence for Therapeutic Peptide Discovery and Development

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, therapeutic-peptides, representation, data-quality, developability, evidence-framework

**精读问题：** 方法学可靠性和转化深度应怎样分别记录，基准完整性与前瞻性证据需要哪些明确条件？

**核查来源：** [article_page](https://www.mdpi.com/2218-273X/16/10/1445)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42939699/)

### PEP-0043 · Disease-first peptide translation · review

**题名：** From AI-Generated Sequences to Therapeutic Peptide Candidates: A Disease-First Perspective on Computational Design, Developability, and Application

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, therapeutic-peptides, target-conditioned, multi-objective, developability, translation

**精读问题：** 适应证、递送和安全要求怎样在生成之前限定设计问题，哪些后续实验才能支持候选继续开发？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/43081133/)

### PEP-0049 · AMP database comparison review

**题名：** Antimicrobial peptide databases: A detailed comparison and complementary features

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, AMP, database, data-quality, interoperability, data-curation

**精读问题：** 不同数据库怎样记录活性条件、修饰与重复序列？整合训练集时哪些字段必须保留和统一？

**核查来源：** [publisher_search_result](https://www.sciencedirect.com/science/article/pii/S0196978126000604)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42790680/)

### PEP-0083 · Generative model comparison

**题名：** Generative models for antimicrobial peptide design: auto-encoders and beyond

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** vae, language_models, peptide-design

**精读问题：** 数据来源、表示、划分与适用域怎样影响方法比较和外部泛化？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/42106831/)

### PEP-0084 · GPCR binder-design assessment

**题名：** Assessment of generative de novo peptide design methods for G protein-coupled receptors

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** structure_conditioning, peptide-design

**精读问题：** 数据来源、表示、划分与适用域怎样影响方法比较和外部泛化？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/42658811/)

### PEP-0092 · VIPER

**题名：** Expanding Chemical Diversity through a Virtual Peptide Monomer Library

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** monomer-library, noncanonical, enumeration, added-2026-12-20

**精读问题：** 实有单体和枚举单体分别占多少，去重时如何处理立体异构体？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/43171543)

### PEP-0095 · Propedia 26

**题名：** Propedia 26: an expanded and updated database of protein-peptide interactions for machine learning applications

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** interaction-database, interfaces, multichain, added-2026-12-20

**精读问题：** 如何识别重复界面，哪些注释源自结构，哪些来自模型推断？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/43053322)

### PEP-0096 · ADMETatlas

**题名：** ADMETatlas: an online database of peptide ADMET evidence toward peptide therapeutic development

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** ADMET, measurements, provenance, added-2026-12-20

**精读问题：** 同一序列的不同制剂或修饰形式能否作为独立记录检索？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/43021686)

### PEP-0098 · Computational peptide design · review

**题名：** Solving the Computational Peptide Design Puzzle: Challenges and Opportunities

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, metadata, benchmarking, added-2026-12-20

**精读问题：** 不同应用中，哪些元数据是跨研究比较所必需的？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/43065951)

### PEP-0099 · MONDE·T

**题名：** MONDE·T: A database and interactive webserver for non-standard amino acids and peptide components in the PDB

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** PDB, noncanonical, peptide-components, added-2026-12-20

**精读问题：** 如何区分某个组件出现的结构条数与独立分子种数？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/42867160)

### PEP-0101 · ProPepBA

**题名：** ProPepBA: a binding affinity database for canonical and chemically modified protein-peptide interactions

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** binding-affinity, modifications, thermodynamics, added-2026-12-20

**精读问题：** 同一复合物的多次测量如何标识，跨方法读数是否可直接比较？

**核查来源：** [abstract_page](https://europepmc.org/article/MED/42952447)

### PEP-0025 · Cyclic permeability benchmark

**题名：** Systematic benchmarking of 13 AI methods for predicting cyclic peptide membrane permeability

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** benchmark, cyclic-peptide, membrane-permeability, data-splits

**精读问题：** 模型排序在随机划分、骨架划分与不同任务形式下是否一致？

**核查来源：** [publisher_search_result](https://link.springer.com/article/10.1186/s13321-025-01083-4)

### PEP-0032 · DRAMP 4.0

**题名：** DRAMP 4.0: an open-access data repository dedicated to the clinical translation of antimicrobial peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** database, AMP, stability, hemolysis

**精读问题：** 活性、稳定性和毒性记录的测定条件怎样统一？不同版本与其他数据库间的重复如何处理？

**核查来源：** [publisher_search_result](https://academic.oup.com/nar/article/53/D1/D403/7889245)；[article_search_result](https://pmc.ncbi.nlm.nih.gov/articles/PMC11701585/)

### PEP-0034 · dbAMP 3.0

**题名：** dbAMP 3.0: updated resource of antimicrobial activity and structural annotation of peptides in the post-pandemic era

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** database, AMP, structure-annotation, activity, data-quality

**精读问题：** 实测活性、预测结构、毒性和稳定性预测怎样区分？数据集划分如何避免同源或跨库重复泄漏？

**核查来源：** [publisher_search_result](https://academic.oup.com/nar/article/53/D1/D364/7900191)

### PEP-0065 · Standard-to-modified extrapolation

**题名：** How to build machine learning models able to extrapolate from standard to modified peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** prediction_representation, peptide-design

**精读问题：** 数据来源、表示、划分与适用域怎样影响方法比较和外部泛化？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/41310881/)

### PEP-0028 · Permeability applicability domain

**题名：** A methodology to correctly assess the applicability domain of cell membrane permeability predictors for cyclic peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** cyclic-peptide, membrane-permeability, uncertainty, conformal-prediction

**精读问题：** 跨化学空间应用时校准假设何时失效，重新校准能恢复哪些保证？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlelanding/2024/dd/d4dd00056k)

### PEP-0037 · Autonomous peptide discovery · review

**题名：** Peptide-based drug discovery through artificial intelligence: towards an autonomous design of therapeutic peptides

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, therapeutic-peptides, prediction, generative-models, validation-pipeline

**精读问题：** 分类器、亲和力预测器和生成器分别承担什么任务，文中提出的自动化流程哪些环节仍需实验支持？

**核查来源：** [publisher_search_result](https://academic.oup.com/bib/article/25/4/bbae275/7690345)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/38856172/)

### PEP-0038 · AI peptide drug discovery · perspective review

**题名：** Future Perspective: Harnessing the Power of Artificial Intelligence in the Generation of New Peptide Drugs

**文献类型：** 综述

**发表状态：** 正式发表

**标签：** review, therapeutic-peptides, screening, optimization, responsible-ai

**精读问题：** 综述中的设计、筛选和优化案例各依赖什么数据，应用展望与已经完成的验证应怎样区分？

**核查来源：** [article_page](https://www.mdpi.com/2218-273X/14/10/1303)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/39456236/)

### PEP-0068 · CREMP

**题名：** CREMP: Conformer-rotamer ensembles of macrocyclic peptides for machine learning

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** peptide-design

**精读问题：** 数据来源、表示、划分与适用域怎样影响方法比较和外部泛化？

**核查来源：** [pubmed_api_metadata_and_abstract](https://pubmed.ncbi.nlm.nih.gov/39122750/)

### PEP-0024 · CycPeptMPDB

**题名：** CycPeptMPDB: A Comprehensive Database of Membrane Permeability of Cyclic Peptides

**文献类型：** 研究与资源

**发表状态：** 正式发表

**标签：** database, cyclic-peptide, membrane-permeability, HELM

**精读问题：** 不同测量体系、重复分子及化学表示如何影响训练集整理与结果可比性？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/36930969/)；[publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.jcim.2c01573)
