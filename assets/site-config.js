/* Peptide catalogue presentation; paper metadata lives in data/papers.json. */
window.SITE_CONFIG = {
  "name": "Peptide Design Radar",
  "dataUrl": "data/papers.json?v=20261203-p1",
  "storageKey": "peptide-design-radar:saved:v1",
  "accent": "#d3b2f0",
  "categories": {
    "discovery_mining": {
      "label_en": "Sequence mining and screening",
      "short_en": "Sequence mining",
      "description_en": "Which candidates can be found in natural sequences and libraries?",
      "short": "序列挖掘",
      "icon": "compass",
      "color": "#bdb0dc",
      "description": "从天然序列与文库中找到哪些候选？"
    },
    "property_prediction": {
      "label_en": "Function and property prediction",
      "short_en": "Properties",
      "description_en": "How are activity, stability and permeability assessed?",
      "short": "性质预测",
      "icon": "chart",
      "color": "#caa9b5",
      "description": "如何评价活性、稳定性与通透性？"
    },
    "structure_interactions": {
      "label_en": "Structure and interactions",
      "short_en": "Structure",
      "description_en": "How do sequences form structures and recognize targets?",
      "short": "结构互作",
      "icon": "layers",
      "color": "#9faed6",
      "description": "序列怎样形成结构并识别靶点？"
    },
    "optimization": {
      "label_en": "Modification and optimization",
      "short_en": "Optimization",
      "description_en": "How can existing peptides be improved across competing objectives?",
      "short": "改造优化",
      "icon": "route",
      "color": "#d9ba8b",
      "description": "如何在多个目标之间改造已有肽？"
    },
    "generation_design": {
      "label_en": "De novo and conditional design",
      "short_en": "De novo design",
      "description_en": "How are new sequences and backbones generated under constraints?",
      "short": "从头设计",
      "icon": "flask",
      "color": "#d1a6e4",
      "description": "如何生成满足条件的新序列与骨架？"
    },
    "experimental_feedback": {
      "label_en": "Experimental feedback and iteration",
      "short_en": "Feedback",
      "description_en": "How do experiments guide the next round of candidates?",
      "short": "实验反馈",
      "icon": "loop",
      "color": "#b0c8ae",
      "description": "实验结果怎样指导下一轮候选选择？"
    },
    "evaluation_resources": {
      "label_en": "Data resources and evaluation",
      "short_en": "Resources",
      "description_en": "Which datasets and evaluation settings support reliable comparisons?",
      "short": "资源评价",
      "icon": "target",
      "color": "#c6b48d",
      "description": "哪些数据和评价设置支撑可信比较？"
    }
  }
};
