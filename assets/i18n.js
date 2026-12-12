/* Local bilingual interface; no external requests or translation services. */
(function () {
  'use strict';
  var dictionaries = {
  "zh": {
    "nav.home": "概览",
    "nav.atlas": "设计总览",
    "nav.reviews": "综述导读",
    "papers.type": "文献类型",
    "papers.allTypes": "全部类型",
    "papers.researchType": "研究与资源",
    "papers.reviewType": "综述",
    "papers.perspectiveType": "观点与展望",
    "nav.map": "文献地图",
    "nav.papers": "文献库",
    "nav.about": "收录方法",
    "site.homeLabel": "多肽设计雷达首页",
    "site.brand": "多肽设计",
    "site.subtitle": "PEPTIDE DESIGN RADAR",
    "site.footerBrand": "多肽设计雷达",
    "site.skip": "跳到主要内容",
    "site.mainNav": "主导航",
    "site.language": "网站语言",
    "site.switchZh": "切换为中文",
    "site.switchEn": "切换为英文",
    "footer.nav": "项目链接",
    "footer.about": "关于",
    "footer.updated": "更新于 {date}",
    "noscript.message": "启用 JavaScript 以浏览交互地图，或直接查看 <a href=\"docs/PAPERS.md\">文献目录</a>。",
    "home.explore": "开始探索文献",
    "home.map": "查看文献地图",
    "home.representation": "序列",
    "home.generation": "结构",
    "home.exploration": "功能",
    "home.feedback": "设计",
    "home.paperCount": "收录文献",
    "home.dimensions": "研究维度",
    "home.years": "发表年份跨度",
    "home.updated": "最近核对",
    "home.livingMap": "持续生长的文献地图",
    "home.continue": "继续探索",
    "home.title": "从序列出发，<br>探索多肽设计。",
    "home.description": "连接序列、结构与功能。把分散的论文，<br class=\"desktop-break\">整理成一张不断生长的多肽研究地图。",
    "home.pause": "暂停动态",
    "exhibit.tabs": "首页展示",
    "exhibit.molecule": "分子结构",
    "exhibit.research": "研究进展",
    "exhibit.name": "催产素",
    "exhibit.residues": "9 个残基",
    "exhibit.viewer": "催产素三维原子结构，可拖动旋转",
    "exhibit.loading": "正在载入分子结构…",
    "exhibit.styles": "分子显示方式",
    "exhibit.sticks": "球棍",
    "exhibit.spheres": "空间填充",
    "exhibit.hint": "拖动旋转，滚轮缩放",
    "exhibit.elements": "元素颜色",
    "home.stats": "文献库统计",
    "home.portalMap": "按研究主题与发表年份，查看现有收录的分布。",
    "home.portalAtlas": "从研究任务、模型家族与证据看 AI 多肽设计。",
    "home.portalReviews": "先看全景，再追踪一个研究问题的原始证据。",
    "home.portalPapers": "搜索、筛选和比较文献，整理自己的待读清单。",
    "home.portalAbout": "了解主题范围、来源核查与阅读证据的记录方式。",
    "map.allPapers": "浏览全部文献",
    "map.count": "收录数",
    "map.scope": "仅统计当前收录文献，每篇按一个主类计数。",
    "map.blank": "空白不代表该领域没有研究。",
    "map.title": "看见研究的脉络",
    "map.description": "从一个问题进入，看见多肽设计研究之间的连接。",
    "map.matrix": "主题 × 发表年份",
    "map.hint": "点击方格，查看对应文献。",
    "map.heatmapLabel": "按主题与发表年份统计的文献热图",
    "map.loading": "正在读取文献数据…",
    "papers.cards": "卡片",
    "papers.list": "列表",
    "papers.saved": "我的待读",
    "papers.reset": "重置全部筛选",
    "papers.export": "导出 CSV",
    "papers.title": "你的下一个阅读入口",
    "papers.description": "从研究问题出发，连接方法、证据与尚未回答的问题。",
    "papers.view": "显示方式",
    "papers.cardsView": "卡片视图",
    "papers.listView": "列表视图",
    "papers.filters": "文献筛选",
    "papers.topics": "研究主题",
    "papers.year": "发表年份",
    "papers.allYears": "全部年份",
    "papers.reading": "核查进度",
    "papers.allReading": "全部进度",
    "papers.abstractChecked": "已核对摘要",
    "papers.metadataChecked": "已核对元数据",
    "papers.fulltextRead": "已读全文",
    "papers.search": "搜索论文",
    "papers.searchPlaceholder": "搜索论文、肽类、方法或 DOI…",
    "papers.sort": "排序",
    "papers.yearDesc": "年份 ↓",
    "papers.yearAsc": "年份 ↑",
    "papers.nameAsc": "名称 A–Z",
    "papers.loading": "正在加载…",
    "papers.note": "按正式出版年份展示；首次在线日期可在详情中查看。收录说明与阅读问题不替代全文结论。",
    "about.scope": "阅读完整收录范围",
    "about.step1": "主题明确，按问题归类",
    "about.body1": "围绕多肽设计中的研究问题，覆盖序列挖掘、性质预测、结构互作、改造优化、从头生成、实验反馈和资源评价。模型类型与肽类作为交叉标签。",
    "about.step2": "先核对来源，再加入目录",
    "about.body2": "核对题名、DOI、年份与出版页面；预印本和正式版本合并记录。优先收录近五年的工作，重点补充近三年的研究，并保留必要的基础论文。",
    "about.step3": "把摘要理解和全文证据分开",
    "about.body3": "每篇文献显示核查进度。摘要理解与全文证据分别记录，阅读卡保留原始来源、研究问题与方法边界。",
    "about.step4": "一份数据，持续更新",
    "about.body4": "文献目录和网站共用一份结构化记录，随阅读逐步补充。待读标记仅保存在当前浏览器。",
    "about.back": "回到文献库",
    "about.title": "让收录有依据",
    "about.description": "为持续阅读和综述写作积累可以追溯的资料。",
    "about.path": "来源 → 问题 → 证据",
    "about.introTitle": "记录论文，<br>也记录它的边界。",
    "about.intro": "以研究问题分类，以原始来源核对，以阅读卡连接证据与局限。",
    "about.band": "从一段序列，走向更多可能。",
    "compare.selected": "篇待比较",
    "detail.label": "论文阅读入口",
    "compare.label": "文献比较",
    "compare.limit": "最多 3 篇",
    "compare.clear": "清空",
    "compare.open": "比较文献 ↗",
    "detail.close": "关闭详情",
    "compare.close": "关闭比较"
  },
  "en": {
    "nav.home": "Home",
    "nav.atlas": "Design atlas",
    "nav.reviews": "Reviews",
    "papers.type": "Article type",
    "papers.allTypes": "All types",
    "papers.researchType": "Research & resources",
    "papers.reviewType": "Review",
    "papers.perspectiveType": "Perspective",
    "nav.map": "Research map",
    "nav.papers": "Papers",
    "nav.about": "About",
    "site.homeLabel": "Peptide Design Radar home",
    "site.brand": "Peptide Design",
    "site.subtitle": "LITERATURE RADAR",
    "site.footerBrand": "Peptide Design Radar",
    "site.skip": "Skip to main content",
    "site.mainNav": "Main navigation",
    "site.language": "Site language",
    "site.switchZh": "Switch to Chinese",
    "site.switchEn": "Switch to English",
    "footer.nav": "Project links",
    "footer.about": "About",
    "footer.updated": "Updated {date}",
    "noscript.message": "Enable JavaScript to use the interactive map, or open the <a href=\"docs/PAPERS.md\">paper catalogue</a>.",
    "home.explore": "Explore papers",
    "home.map": "View the research map",
    "home.representation": "Sequence",
    "home.generation": "Structure",
    "home.exploration": "Function",
    "home.feedback": "Design",
    "home.paperCount": "Papers",
    "home.dimensions": "Research themes",
    "home.years": "Publication years",
    "home.updated": "Last updated",
    "home.livingMap": "A growing map of research",
    "home.continue": "Keep exploring",
    "home.title": "From sequences,<br>to peptide design.",
    "home.description": "Connect sequence, structure and function.<br class=\"desktop-break\">Explore a growing map of peptide design research.",
    "home.pause": "Pause animation",
    "exhibit.tabs": "Explore",
    "exhibit.molecule": "Molecule",
    "exhibit.research": "Research",
    "exhibit.name": "Oxytocin",
    "exhibit.residues": "9 residues",
    "exhibit.viewer": "Oxytocin atomic structure; drag to rotate",
    "exhibit.loading": "Loading the molecular structure…",
    "exhibit.styles": "Molecular representation",
    "exhibit.sticks": "Ball & stick",
    "exhibit.spheres": "Space filling",
    "exhibit.hint": "Drag to rotate; scroll to zoom",
    "exhibit.elements": "Element colors",
    "home.stats": "Catalogue statistics",
    "home.portalMap": "Browse the collection by research theme and publication year.",
    "home.portalAtlas": "Read AI peptide design through tasks, model families and evidence.",
    "home.portalReviews": "Start with the landscape, then follow a question to original studies.",
    "home.portalPapers": "Search, filter and compare papers. Build your reading list.",
    "home.portalAbout": "Read about the scope, source checks and evidence records.",
    "map.allPapers": "Browse all papers",
    "map.count": "Papers",
    "map.scope": "Counts cover this collection; each paper has one primary theme.",
    "map.blank": "Empty cells do not imply an absence of research.",
    "map.title": "See how the research connects",
    "map.description": "Start with a question and discover connections across peptide design research.",
    "map.matrix": "Research theme × publication year",
    "map.hint": "Select a cell to browse its papers.",
    "map.heatmapLabel": "Paper counts by research theme and publication year",
    "map.loading": "Loading the collection…",
    "papers.cards": "Cards",
    "papers.list": "List",
    "papers.saved": "Reading list",
    "papers.reset": "Reset filters",
    "papers.export": "Export CSV",
    "papers.title": "Find your next paper",
    "papers.description": "Connect research questions with methods, evidence and open problems.",
    "papers.view": "View mode",
    "papers.cardsView": "Card view",
    "papers.listView": "List view",
    "papers.filters": "Paper filters",
    "papers.topics": "Research themes",
    "papers.year": "Publication year",
    "papers.allYears": "All years",
    "papers.reading": "Review status",
    "papers.allReading": "All statuses",
    "papers.abstractChecked": "Abstract checked",
    "papers.metadataChecked": "Metadata checked",
    "papers.fulltextRead": "Full text reviewed",
    "papers.search": "Search papers",
    "papers.searchPlaceholder": "Search papers, peptides, methods or DOI…",
    "papers.sort": "Sort",
    "papers.yearDesc": "Newest first",
    "papers.yearAsc": "Oldest first",
    "papers.nameAsc": "Name A–Z",
    "papers.loading": "Loading…",
    "papers.note": "Years follow formal publication records. First-online dates appear in the details. Reading notes do not replace the full paper.",
    "about.scope": "Read the full scope",
    "about.step1": "Organize around research questions",
    "about.body1": "The collection follows questions in peptide design: sequence mining, property prediction, structure and interactions, modification and optimization, de novo generation, experimental feedback, and resources and evaluation. Model families and peptide types are cross-cutting tags.",
    "about.step2": "Check sources before adding papers",
    "about.body2": "Titles, DOIs, years and publication pages are checked. Preprints and formal publications share one record. Recent work from the last five years is prioritized, especially the last three years, alongside necessary foundations.",
    "about.step3": "Distinguish abstracts from full-text evidence",
    "about.body3": "Each paper shows its review status. Abstract-level notes and full-text evidence are recorded separately, with original sources, research questions and methodological limits.",
    "about.step4": "Maintain one shared collection",
    "about.body4": "The website and catalogue share one collection, expanded through ongoing reading. Reading-list selections stay in the current browser.",
    "about.back": "Back to papers",
    "about.title": "A collection grounded in sources",
    "about.description": "Traceable references for ongoing reading and review writing.",
    "about.path": "Sources → questions → evidence",
    "about.introTitle": "Read the paper.<br>Understand its limits.",
    "about.intro": "Organized by research question, checked against original sources, and connected through evidence and limitations.",
    "about.band": "From a sequence to new possibilities.",
    "compare.selected": "selected",
    "detail.label": "Paper details",
    "compare.label": "Compare papers",
    "compare.limit": "Up to 3 papers",
    "compare.clear": "Clear",
    "compare.open": "Compare papers ↗",
    "detail.close": "Close paper details",
    "compare.close": "Close comparison"
  }
};

  var storageKey = 'peptide-design-radar:language:v1';
  var current;
  function valid(value) { return value === 'zh' || value === 'en'; }
  function storedLanguage() {
    try { var value = localStorage.getItem(storageKey); return valid(value) ? value : null; }
    catch (_) { return null; }
  }
  function urlLanguage() {
    var value = new URLSearchParams(location.search).get('lang');
    return valid(value) ? value : null;
  }
  current = urlLanguage() || storedLanguage() || 'zh';
  document.documentElement.lang = current === 'en' ? 'en' : 'zh-CN';
  if (urlLanguage()) {
    try { localStorage.setItem(storageKey, current); } catch (_) {}
  }
  function t(key, params) {
    var value = dictionaries[current][key];
    if (value == null) value = dictionaries.zh[key];
    if (value == null) return key;
    return value.replace(/\{([A-Za-z0-9_]+)\}/g, function (match, name) {
      return params && Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match;
    });
  }
  var metadata = {
    home: {
      zh: ['多肽设计雷达 · Peptide Design Radar', 'Peptide Design Radar — 连接序列、结构与功能的多肽设计文献地图。'],
      en: ['Peptide Design Radar', 'A literature map of peptide design, connecting sequence, structure and function.']
    },
    atlas: {
      zh: ['AI 设计总览 · 多肽设计雷达', '按任务、模型家族和证据浏览 AI 多肽设计方法与论文。'],
      en: ['Design atlas · Peptide Design Radar', 'Explore AI peptide design by task, model family and evidence.']
    },
    reviews: {
      zh: ['综述导读 · 多肽设计雷达', '多肽 AI 设计综述、观点与原始证据的阅读入口。'],
      en: ['Reviews · Peptide Design Radar', 'Reading entrances to peptide AI reviews, perspectives and original evidence.']
    },
    map: {
      zh: ['文献地图 · 多肽设计雷达', '按研究主题与发表年份浏览多肽设计文献，寻找新的阅读入口。'],
      en: ['Research map · Peptide Design Radar', 'Browse peptide design research by theme and publication year.']
    },
    papers: {
      zh: ['文献库 · 多肽设计雷达', '搜索、筛选和比较多肽设计文献，保存待读条目并查看原始来源。'],
      en: ['Papers · Peptide Design Radar', 'Search, filter and compare peptide design papers. Save a reading list and check original sources.']
    },
    about: {
      zh: ['收录方法 · 多肽设计雷达', '了解多肽设计雷达的主题范围、来源核查、阅读卡与文献证据记录方式。'],
      en: ['About · Peptide Design Radar', 'Read about the collection scope, source checks and evidence review process.']
    }
  };
  function apply() {
    document.documentElement.lang = current === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      element.textContent = t(element.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
      // HTML translations are local, fixed editorial copy. They contain no user input.
      element.innerHTML = t(element.getAttribute('data-i18n-html'));
    });
    ['aria-label', 'placeholder', 'title', 'content'].forEach(function (attribute) {
      document.querySelectorAll('[data-i18n-' + attribute + ']').forEach(function (element) {
        element.setAttribute(attribute, t(element.getAttribute('data-i18n-' + attribute)));
      });
    });
    document.querySelectorAll('[data-language-choice]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-language-choice') === current));
    });
    if (document.body && metadata[document.body.dataset.page]) {
      var values = metadata[document.body.dataset.page][current];
      document.title = values[0];
      var description = document.querySelector('meta[name="description"]');
      if (description) description.setAttribute('content', values[1]);
    }
    document.querySelectorAll('a[href]').forEach(function (anchor) {
      var href = anchor.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;
      try {
        var url = new URL(href, location.href);
        if (url.origin !== location.origin || !/\.html$/i.test(url.pathname)) return;
        url.searchParams.set('lang', current);
        // Keep relative paths so the same files work locally and on project Pages.
        anchor.setAttribute('href', href.split(/[?#]/)[0] + url.search + url.hash);
      } catch (_) {}
    });
  }
  function setLanguage(language, options) {
    if (!valid(language)) return;
    var changed = current !== language;
    current = language;
    if (!options || options.persist !== false) {
      try { localStorage.setItem(storageKey, current); } catch (_) {}
    }
    if (!options || options.updateURL !== false) {
      var url = new URL(location.href);
      url.searchParams.set('lang', current);
      history.replaceState(history.state, '', url.href);
    }
    apply();
    if (changed) window.dispatchEvent(new CustomEvent('radar-language-change', { detail: { language: current } }));
  }
  function register(values) {
    ['zh', 'en'].forEach(function (language) {
      if (values && values[language]) Object.keys(values[language]).forEach(function (key) {
        if (typeof values[language][key] === 'string') dictionaries[language][key] = values[language][key];
      });
    });
  }
  window.RadarI18n = { lang: function () { return current; }, t: t, apply: apply, setLanguage: setLanguage, register: register };
  function initialize() {
    apply();
    document.addEventListener('click', function (event) {
      var button = event.target.closest && event.target.closest('[data-language-choice]');
      if (button) setLanguage(button.getAttribute('data-language-choice'));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize);
  else initialize();
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      // A page restored from history follows the preference most recently selected.
      setLanguage(storedLanguage() || current, { persist: false });
    }
  });
  window.addEventListener('storage', function (event) {
    if (event.key === storageKey || event.key === null) {
      setLanguage(valid(event.newValue) ? event.newValue : (storedLanguage() || 'zh'), { persist: false });
    }
  });
})();
