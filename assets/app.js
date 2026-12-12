(function () {
  'use strict';
  const config = window.SITE_CONFIG;
  const core = window.CatalogCore;
  const i18n = window.RadarI18n;
  const L = function (zh, en) { return i18n.lang() === 'en' ? en : zh; };
  const localized = function (paper, key) { return i18n.lang() === 'en' && paper.translations && paper.translations.en ? paper.translations.en[key] : paper[key]; };
  function readingLabel(status) { return L({ metadata_only: '已核对元数据', abstract_checked: '已核对摘要', fulltext_reviewed: '已读全文' }[status], { metadata_only: 'Metadata checked', abstract_checked: 'Abstract checked', fulltext_reviewed: 'Full text reviewed' }[status]) || status; }
  function articleType(p) { return p.article_type || 'research'; }
  function articleTypeLabel(type) { return L({ research: '研究与资源', review: '综述', perspective: '观点与展望' }[type], { research: 'Research & resources', review: 'Review', perspective: 'Perspective' }[type]) || type; }
  function categoryLabel(id) { return i18n.lang() === 'en' ? (config.categories[id] || {}).label_en || id : categories[id]; }
  const $ = function (selector) { return document.querySelector(selector); };
  const escape = function (value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const safeURL = function (value) { try { const u = new URL(value); return u.protocol === 'https:' ? escape(u.href) : '#'; } catch (_) { return '#'; } };
  const sourceURL = function (paper) { return safeURL(core.sourceURL(paper)); };
  const icon = function (name) { return '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>'; };
  const readingLabels = { metadata_only: '已核对元数据', abstract_checked: '已核对摘要', fulltext_reviewed: '已读全文' };
  const page = document.body.dataset.page || 'home';
  const params = new URLSearchParams(location.search);
  const legacyRoutes = { landscape: 'map.html', library: 'papers.html', method: 'about.html', about: 'about.html' };
  function redirectLegacyHome() {
    if (page !== 'home') return false;
    const oldParams = new URLSearchParams(location.search);
    const legacyTarget = legacyRoutes[location.hash.slice(1)];
    const hasPaperFilters = ['q', 'category', 'year', 'reading', 'tag', 'saved', 'sort', 'view', 'type', 'paper'].some(function (key) { return oldParams.has(key); });
    if (!legacyTarget && !hasPaperFilters) return false;
    const target = new URL(legacyTarget || 'papers.html', location.href);
    target.search = location.search;
    location.replace(target.href);
    return true;
  }
  if (redirectLegacyHome()) return;
  if (page === 'home') window.addEventListener('hashchange', redirectLegacyHome);
  const state = { articleType: params.get('type') || '', query: params.get('q') || '', category: params.get('category') || '', year: params.get('year') || '', reading: params.get('reading') || '', tag: params.get('tag') || '', savedOnly: params.get('saved') === '1', sort: params.get('sort') || 'year-desc', view: params.get('view') === 'list' ? 'list' : 'cards' };
  let activeDetailId = null, failed = false;
  let catalog, papers = [], categories = {}, current = [], saved = new Set(), compare = new Set(), storageAvailable = true, toastTimer;

  function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.hidden = true; }, 2800); }
  function categoryConfig(id) { const topic = config.categories[id] || { short: categories[id] || id, color: '#71866d', description: '' }; return Object.assign({}, topic, { short: L(topic.short, topic.short_en || topic.short), description: L(topic.description, topic.description_en || topic.description) }); }
  function topicStyle(id) { const color = categoryConfig(id).color; return /^#[0-9a-f]{6}$/i.test(color) ? '--topic-color:' + color : ''; }
  function loadSaved() {
    try { const value = JSON.parse(localStorage.getItem(config.storageKey) || '[]'); if (Array.isArray(value)) saved = new Set(value.filter(function (id) { return papers.some(function (p) { return p.id === id; }); })); }
    catch (_) { storageAvailable = false; }
  }
  function persistSaved() { try { localStorage.setItem(config.storageKey, JSON.stringify(Array.from(saved))); } catch (_) { storageAvailable = false; } }
  function replaceContents(container, html) {
    const focused = document.activeElement;
    const buttons = Array.from(container.querySelectorAll('button'));
    const index = buttons.indexOf(focused);
    const attribute = index < 0 ? null : ['data-category', 'data-save', 'data-compare', 'data-detail', 'data-tag', 'data-remove', 'data-reset'].find(function (name) { return focused.hasAttribute(name); });
    const value = attribute ? focused.getAttribute(attribute) : null;
    const card = index < 0 ? null : focused.closest('[data-paper-id]');
    const cardIndex = card ? Array.from(container.querySelectorAll('[data-paper-id]')).indexOf(card) : -1;
    container.innerHTML = html;
    if (index < 0) return;
    const replacements = Array.from(container.querySelectorAll('button'));
    let next = attribute ? replacements.find(function (button) {
      const parent = button.closest('[data-paper-id]');
      return button.getAttribute(attribute) === value && (!card || (parent && parent.dataset.paperId === card.dataset.paperId));
    }) : null;
    if (!next && card) {
      const cards = container.querySelectorAll('[data-paper-id]');
      const nextCard = cards[Math.min(cardIndex, cards.length - 1)];
      next = nextCard ? nextCard.querySelector('[' + attribute + ']') : container.querySelector('[data-reset]');
    }
    if (!next && attribute === 'data-remove') next = replacements[Math.min(index, replacements.length - 1)];
    (next || $('#search')).focus({ preventScroll: true });
  }
  function restoreURL() {
    const restored = new URLSearchParams(location.search);
    state.articleType = restored.get('type') || '';
    if (!['research', 'review', 'perspective'].includes(state.articleType)) state.articleType = '';
    state.query = restored.get('q') || '';
    state.category = restored.get('category') || '';
    state.year = restored.get('year') || '';
    state.reading = restored.get('reading') || '';
    state.tag = restored.get('tag') || '';
    state.savedOnly = restored.get('saved') === '1';
    state.sort = restored.get('sort') || 'year-desc';
    state.view = restored.get('view') === 'list' ? 'list' : 'cards';
    if (!categories[state.category]) state.category = '';
    if (state.year && !/^\d{4}$/.test(state.year)) state.year = '';
    if (!['year-desc', 'year-asc', 'name'].includes(state.sort)) state.sort = 'year-desc';
    if (state.reading && !readingLabels[state.reading]) state.reading = '';
    if (state.year && !Array.from($('#year-filter').options).some(function (option) { return option.value === state.year; })) {
      const option = document.createElement('option'); option.value = state.year; option.textContent = state.year; $('#year-filter').appendChild(option);
    }
    update();
  }
  function syncURL() {
    const url = new URL(location.href);
    ['q', 'category', 'year', 'reading', 'tag', 'saved', 'sort', 'view', 'type'].forEach(function (key) { url.searchParams.delete(key); });
    if (state.articleType) url.searchParams.set('type', state.articleType);
    if (state.query) url.searchParams.set('q', state.query);
    ['category', 'year', 'reading', 'tag'].forEach(function (key) { if (state[key]) url.searchParams.set(key, state[key]); });
    if (state.savedOnly) url.searchParams.set('saved', '1');
    if (state.sort !== 'year-desc') url.searchParams.set('sort', state.sort);
    if (state.view === 'list') url.searchParams.set('view', 'list');
    history.replaceState(null, '', url);
  }
  function renderStats() {
    const years = papers.map(function (p) { return p.year; });
    const span = years.length ? Math.min(...years) + '—' + Math.max(...years) : '—';
    if ($('#hero-stats')) $('#hero-stats').innerHTML = '<div><strong>' + String(papers.length).padStart(2, '0') + '</strong><span>' + L('收录文献', 'Papers indexed') + '</span></div><div><strong>' + String(Object.keys(categories).length).padStart(2, '0') + '</strong><span>' + L('研究维度', 'Research themes') + '</span></div><div><strong>' + span + '</strong><span>' + L('发表年份跨度', 'Publication years') + '</span></div><div><strong>' + escape(catalog.updated_on.slice(5).replace('-', '.')) + '</strong><span>' + escape(catalog.updated_on.slice(0, 4)) + ' ' + L('最近更新', 'Last updated') + '</span></div>';
    if ($('#footer-update')) $('#footer-update').textContent = L('更新于 ', 'Updated ') + catalog.updated_on;
  }
  function paperURL(filters) {
    const query = new URLSearchParams({ lang: i18n.lang() });
    Object.keys(filters).forEach(function (key) { if (filters[key] !== '' && filters[key] != null) query.set(key, filters[key]); });
    return 'papers.html' + (query.size ? '?' + query.toString() : '');
  }
  function renderMap() {
    const ids = Object.keys(categories);
    const values = papers.map(function (p) { return p.year; });
    const min = values.length ? Math.min(...values) : Number(catalog.updated_on.slice(0, 4));
    const max = values.length ? Math.max(...values) : min;
    const years = Array.from({ length: max - min + 1 }, function (_, i) { return min + i; });
    const counts = core.counts(papers, ids, years);
    $('#heatmap').style.setProperty('--year-count', years.length);
    let html = '<span class="heat-year">' + L('研究主题 / 年份', 'Theme / year') + '</span>' + years.map(function (year) { return '<span class="heat-year">' + year + '</span>'; }).join('');
    ids.forEach(function (id) {
      html += '<span class="heat-row-label" style="' + topicStyle(id) + '"><i></i>' + escape(categoryLabel(id)) + '</span>';
      years.forEach(function (year) {
        const n = counts[id][year];
        const label = L('查看' + categoryLabel(id) + '，' + year + ' 年，' + n + ' 篇文献', categoryLabel(id) + ', ' + year + ', ' + n + (n === 1 ? ' paper' : ' papers'));
        html += '<a class="heat-cell" href="' + escape(paperURL({ category: id, year: year })) + '" data-category="' + escape(id) + '" data-year="' + year + '" data-count="' + Math.min(n, 2) + '" aria-label="' + escape(label) + '" title="' + escape(label) + '">' + (n || '·') + '</a>';
      });
    });
    $('#heatmap').innerHTML = html;
    $('#topic-grid').innerHTML = ids.map(function (id) {
      const topic = categoryConfig(id), n = papers.filter(function (p) { return p.primary_category === id; }).length;
      return '<a class="topic-card" href="' + escape(paperURL({ category: id })) + '" style="' + topicStyle(id) + '"><span class="topic-top"><span class="topic-symbol" aria-hidden="true">' + icon(topic.icon || 'compass') + '</span><span class="topic-count">' + String(n).padStart(2, '0') + L(' 篇', n === 1 ? ' paper' : ' papers') + '</span></span><strong>' + escape(categoryLabel(id)) + '</strong><p>' + escape(topic.description) + '</p><span class="topic-arrow" aria-hidden="true">' + icon('arrow-up-right') + '</span></a>';
    }).join('');
  }
  function renderFilters() {
    function button(id, label, count) { return '<button class="category-filter" type="button" data-category="' + escape(id) + '" style="' + topicStyle(id) + '" aria-pressed="' + (state.category === id) + '"><span><i class="filter-dot"></i>' + escape(label) + '</span><span>' + String(count).padStart(2, '0') + '</span></button>'; }
    replaceContents($('#category-filters'), button('', L('全部文献', 'All papers'), papers.length) + Object.keys(categories).map(function (id) { return button(id, categoryConfig(id).short, papers.filter(function (p) { return p.primary_category === id; }).length); }).join(''));
    $('#year-filter option[value=""]').textContent = L('全部年份', 'All years');
    $('#year-filter').value = state.year;
    $('#reading-filter').value = state.reading;
    $('#type-filter').value = state.articleType;
    if ($('#search').value !== state.query) $('#search').value = state.query;
    $('#sort').value = state.sort;
    $('#saved-filter').setAttribute('aria-pressed', state.savedOnly);
    $('#saved-count').textContent = saved.size;
    $('#view-cards').setAttribute('aria-pressed', state.view === 'cards');
    $('#view-list').setAttribute('aria-pressed', state.view === 'list');
    const filters = [];
    if (state.articleType) filters.push(['articleType', articleTypeLabel(state.articleType)]);
    if (state.category) filters.push(['category', categoryLabel(state.category)]);
    if (state.year) filters.push(['year', state.year + L(' 年', '')]);
    if (state.reading) filters.push(['reading', readingLabel(state.reading)]);
    if (state.tag) filters.push(['tag', state.tag]);
    if (state.savedOnly) filters.push(['savedOnly', L('我的待读', 'Reading list')]);
    if (state.query) filters.push(['query', L('搜索：', 'Search: ') + state.query]);
    replaceContents($('#active-filters'), filters.map(function (entry) { return '<button type="button" class="filter-chip" data-remove="' + entry[0] + '" aria-label="' + L('移除筛选：', 'Remove filter: ') + escape(entry[1]) + '">' + escape(entry[1]) + icon('close') + '</button>'; }).join(''));
  }
  function paperCard(p) {
    const tags = p.tags.slice(0, 3).map(function (tag) { return '<button type="button" class="tag" data-tag="' + escape(tag) + '">' + escape(tag) + '</button>'; }).join('') + (p.tags.length > 3 ? '<button type="button" class="tag tag-more" data-detail="' + escape(p.id) + '" aria-label="' + escape(L('查看 ' + p.short_name + ' 的完整标签', 'View all tags for ' + p.short_name)) + '">' + L('另 ' + (p.tags.length - 3) + ' 项', '+' + (p.tags.length - 3) + ' more') + '</button>' : '');
    const saveAction = saved.has(p.id) ? L('移出待读', 'Remove from reading list') : L('加入待读', 'Save to reading list');
    return '<article class="paper-card" data-paper-id="' + escape(p.id) + '" style="' + topicStyle(p.primary_category) + '"><div class="paper-top"><span class="paper-category">' + escape(categoryLabel(p.primary_category)) + '</span><button class="save-button" type="button" data-save="' + escape(p.id) + '" aria-pressed="' + saved.has(p.id) + '" aria-label="' + escape(saveAction + ': ' + p.short_name) + '" title="' + escape(saveAction) + '">' + icon(saved.has(p.id) ? 'bookmark-filled' : 'bookmark') + '</button></div><h3 class="paper-title"><button type="button" data-detail="' + escape(p.id) + '">' + escape(p.short_name) + '</button></h3><p class="paper-subtitle">' + escape(p.title) + '</p><div class="paper-meta"><span class="article-kind">' + escape(articleTypeLabel(articleType(p))) + '</span><span>' + p.year + '</span><span>' + escape(p.venue) + '</span>' + (p.publication_status === 'preprint' ? '<span>' + L('预印本', 'Preprint') + '</span>' : '') + '</div><p class="paper-description">' + escape(localized(p, 'relevance_note')) + '</p><div class="paper-tags">' + tags + '</div><div class="paper-bottom"><span><i class="status-dot"></i>' + escape(readingLabel(p.reading_status)) + '</span><div class="paper-actions"><button type="button" data-compare="' + escape(p.id) + '" aria-pressed="' + compare.has(p.id) + '" aria-label="' + escape((compare.has(p.id) ? L('取消比较：', 'Remove from comparison: ') : L('加入比较：', 'Add to comparison: ')) + p.short_name) + '">' + icon(compare.has(p.id) ? 'check' : 'plus') + (compare.has(p.id) ? L('已选', 'Selected') : L('比较', 'Compare')) + '</button><button type="button" class="detail-button" data-detail="' + escape(p.id) + '" aria-label="' + escape(L('阅读入口：', 'Read paper: ') + p.short_name) + '">' + L('阅读入口', 'Read paper') + ' ' + icon('arrow-up-right') + '</button></div></div></article>';
  }
  function renderResults() {
    current = core.filterPapers(papers, state, saved);
    const resultCount = L('显示 ' + current.length + ' / ' + papers.length + ' 篇文献', 'Showing ' + current.length + ' of ' + papers.length + ' papers');
    if ($('#result-count').textContent !== resultCount) $('#result-count').textContent = resultCount;
    const grid = $('#paper-grid');
    grid.classList.toggle('list-view', state.view === 'list');
    replaceContents(grid, current.length ? current.map(paperCard).join('') : '<div class="empty-state"><span aria-hidden="true">' + icon('compass') + '</span><h3>' + L('这里还没有匹配的文献', 'No matching papers') + '</h3><p>' + (state.savedOnly ? L('可先返回全部文献，再用卡片上的待读按钮保存论文。', 'Browse all papers and save a few to your reading list.') : L('试试其他关键词、分类或年份。', 'Try another keyword, theme or year.')) + '</p><button type="button" data-reset>' + L('清除筛选，返回全部文献', 'Clear filters and view all papers') + ' ' + icon('arrow-right') + '</button></div>');
  }
  function renderTray() { $('#compare-tray').hidden = compare.size === 0; $('#compare-count').textContent = compare.size; $('#open-compare').disabled = compare.size < 2; }
  function update() { renderFilters(); renderResults(); renderTray(); syncURL(); document.querySelectorAll('.heat-cell').forEach(function (cell) { const active = cell.dataset.category === state.category && cell.dataset.year === String(state.year); cell.classList.toggle('is-active', active); cell.setAttribute('aria-pressed', active); }); }
  function toLibrary() { $('#library').scrollIntoView({ behavior: 'instant' }); }
  function reset() { state.articleType = ''; state.query = ''; state.category = ''; state.year = ''; state.reading = ''; state.tag = ''; state.savedOnly = false; update(); }
  function openDetail(id) {
    const p = papers.find(function (paper) { return paper.id === id; });
    if (!p) return;
    activeDetailId = id;
    const detailURL = new URL(location.href); detailURL.searchParams.set('paper', id); history.replaceState(null, '', detailURL);
    const dialog = $('#detail-dialog'), wasOpen = dialog.open, scroll = dialog.scrollTop;
    const focusedURL = document.activeElement && dialog.contains(document.activeElement) ? document.activeElement.href : null;
    const yearLabel = p.publication_status === 'published' ? L('正式发表年份', 'Publication year') : L('预印本年份', 'Preprint year');
    const online = p.online_date ? '<time datetime="' + escape(p.online_date) + '">' + escape(p.online_date) + '</time>' : L('待补充', 'Not recorded');
    const sources = p.sources.map(function (source, index) {
      const host = new URL(source.url).hostname;
      return '<a href="' + safeURL(source.url) + '" target="_blank" rel="noopener noreferrer">' + L('来源 ', 'Source ') + (index + 1) + ' · ' + escape(host) + ' ' + icon('arrow-up-right') + '</a>';
    }).join('');
    const evidence = articleType(p) !== 'research' ? L('综述与观点用于建立问题框架。涉及具体方法或实验结论时，请继续核对其引用的原始研究。', 'Reviews and perspectives frame the questions. Follow their citations to the original studies when assessing methods or experimental claims.') : p.evidence_review_status === 'reviewed' ? L('全文证据已复核；请结合阅读卡中的证据位置与适用范围理解。', 'Full-text evidence reviewed. Consult the reading card for evidence locations and scope.') : L('全文证据待复核。当前记录用于定位与阅读，尚未提取确定的实验结论；此状态不代表论文没有实验。', 'Full-text evidence is awaiting review. This entry is a reading guide; experimental conclusions have not been independently extracted. This status does not mean the paper has no experiments.');
    $('#detail-content').innerHTML = '<div class="detail-body"><h2 id="detail-heading">' + escape(p.title) + '</h2><p class="detail-full-title">' + L('简称：', 'Index name: ') + escape(p.short_name) + ' · ' + escape(categoryLabel(p.primary_category)) + '</p><div class="detail-metadata"><p>' + escape(articleTypeLabel(articleType(p))) + (p.publication_format === 'book_chapter' ? L(' · 综述性书章', ' · Review chapter') : '') + '</p><p>' + yearLabel + ': <time datetime="' + p.year + '">' + p.year + '</time> · ' + escape(p.venue) + '</p><p>' + L('首次在线：', 'First online: ') + online + '</p><p>' + escape(readingLabel(p.reading_status)) + ' · ' + L('元数据核对：', 'Metadata checked: ') + '<time datetime="' + escape(p.metadata_verified_on) + '">' + escape(p.metadata_verified_on) + '</time></p></div><div class="detail-block"><h3>' + L('为什么收录', 'Why it is included') + '</h3><p>' + escape(localized(p, 'relevance_note')) + '</p></div><div class="question-box"><h3>' + L('带着这个问题阅读', 'A question for your reading') + '</h3><p>' + escape(localized(p, 'reading_question')) + '</p></div><div class="paper-tags">' + p.tags.map(function (tag) { return '<span class="tag">' + escape(tag) + '</span>'; }).join('') + '</div><div class="evidence-note">' + evidence + '</div><div class="source-links"><a href="' + sourceURL(p) + '" target="_blank" rel="noopener noreferrer">' + L('原始论文', 'Original paper') + ' ' + icon('arrow-up-right') + '</a>' + sources + '</div><div class="detail-doi">' + (p.doi ? 'DOI / ' + escape(p.doi) : L('标识 / ', 'Identifiers / ') + escape(p.related_identifiers.join(' · '))) + '</div></div>';
    if (!wasOpen) dialog.showModal();
    if (focusedURL) { const link = Array.from(dialog.querySelectorAll('a[href]')).find(a => a.href === focusedURL); if (link) link.focus({ preventScroll: true }); }
    dialog.scrollTop = wasOpen ? scroll : 0;
  }
  function openComparison() {
    if (compare.size < 2) return;
    const dialog = $('#compare-dialog'), wasOpen = dialog.open, scroll = dialog.scrollTop;
    const focusedURL = document.activeElement && dialog.contains(document.activeElement) ? document.activeElement.href : null;
    const previousTable = dialog.querySelector('.comparison-scroll');
    const horizontalScroll = previousTable ? previousTable.scrollLeft : 0;
    const tableFocused = document.activeElement === previousTable;
    const selected = Array.from(compare).map(function (id) { return papers.find(function (p) { return p.id === id; }); });
    const fields = [
      [L('文献类型', 'Article type'), function (p) { return articleTypeLabel(articleType(p)); }],
      [L('题名', 'Title'), function (p) { return p.title; }],
      [L('发表年份', 'Publication year'), function (p) { return p.year + (p.online_date ? L('（首次在线 ', ' (first online ') + p.online_date + L('）', ')') : ''); }],
      [L('研究主题', 'Research theme'), function (p) { return categoryLabel(p.primary_category); }],
      [L('出处', 'Venue'), function (p) { return p.venue; }],
      [L('发表状态', 'Publication status'), function (p) { return p.publication_status === 'preprint' ? L('预印本', 'Preprint') : L('正式发表', 'Published'); }],
      [L('收录理由', 'Why included'), function (p) { return localized(p, 'relevance_note'); }],
      [L('阅读问题', 'Reading question'), function (p) { return localized(p, 'reading_question'); }],
      [L('方法标签', 'Method tags'), function (p) { return p.tags.join(' · '); }],
      [L('核查进度', 'Review status'), function (p) { return readingLabel(p.reading_status); }],
      [L('全文证据', 'Full-text evidence'), function (p) { return p.evidence_review_status === 'reviewed' ? L('已复核，详见阅读卡', 'Reviewed; see reading card') : L('待复核', 'Awaiting review'); }]
    ];
    $('#compare-content').innerHTML = '<div class="comparison-body"><h2 id="compare-heading">' + L('把研究放在一起看。', 'Compare the research.') + '</h2><div class="comparison-scroll" tabindex="0" role="region" aria-label="' + L('文献比较表，可横向滚动', 'Paper comparison, scroll horizontally') + '"><table class="comparison-table"><caption class="sr-only">' + L('已选 ' + selected.length + ' 篇文献比较', 'Comparing ' + selected.length + ' selected papers') + '</caption><thead><tr><th scope="col">' + L('比较维度', 'Dimension') + '</th>' + selected.map(function (p) { return '<th scope="col">' + escape(p.short_name) + '</th>'; }).join('') + '</tr></thead><tbody>' + fields.map(function (entry) { return '<tr><th scope="row">' + entry[0] + '</th>' + selected.map(function (p) { return '<td>' + escape(entry[1](p)) + '</td>'; }).join('') + '</tr>'; }).join('') + '<tr><th scope="row">' + L('原始来源', 'Original source') + '</th>' + selected.map(function (p) { return '<td><a href="' + sourceURL(p) + '" target="_blank" rel="noopener noreferrer">' + L('查看论文', 'View paper') + ' ' + icon('arrow-up-right') + '</a></td>'; }).join('') + '</tr></tbody></table></div><p class="comparison-note">' + L('比较表展示当前编目与阅读导向。性能、预算、数据划分和实验结果需完成全文复核后再补充。', 'This comparison reflects the index and reading guides. Performance, budgets, data splits and experimental outcomes require full-text review.') + '</p></div>';
    if (!wasOpen) dialog.showModal();
    if (focusedURL) { const link = Array.from(dialog.querySelectorAll('a[href]')).find(a => a.href === focusedURL); if (link) link.focus({ preventScroll: true }); }
    const newTable = dialog.querySelector('.comparison-scroll');
    if (tableFocused) newTable.focus({ preventScroll: true });
    newTable.scrollLeft = horizontalScroll;
    dialog.scrollTop = wasOpen ? scroll : 0;
  }
  function setUpEvents() {
    document.addEventListener('click', function (event) {
      const target = event.target.closest('button');
      if (!target) return;
      if (target.hasAttribute('data-category')) {
        state.category = target.dataset.category;
        update();
      } else if (target.hasAttribute('data-save')) {
        loadSaved();
        const id = target.dataset.save; if (saved.has(id)) saved.delete(id); else saved.add(id);
        persistSaved(); update(); if (!storageAvailable) showToast(L('浏览器未允许存储，待读标记仅在本次浏览中保留。', 'Browser storage is unavailable. Your reading list will last for this visit only.'));
      } else if (target.hasAttribute('data-detail')) openDetail(target.dataset.detail);
      else if (target.hasAttribute('data-tag')) { state.tag = target.dataset.tag; update(); }
      else if (target.hasAttribute('data-compare')) {
        const id = target.dataset.compare;
        if (compare.has(id)) compare.delete(id); else if (compare.size < 3) compare.add(id); else { showToast(L('最多比较 3 篇，请先取消一篇。', 'Compare up to 3 papers. Remove one before adding another.')); return; }
        renderResults(); renderTray();
      } else if (target.hasAttribute('data-remove')) { const key = target.dataset.remove; state[key] = key === 'savedOnly' ? false : ''; update(); }
      else if (target.hasAttribute('data-reset') || target.id === 'reset-filters') { reset(); if (target.hasAttribute('data-reset')) { toLibrary(); $('#search').focus({ preventScroll: true }); } }
    });
    $('#search').addEventListener('input', function (event) { state.query = event.target.value; update(); });
    $('#year-filter').addEventListener('change', function (event) { state.year = event.target.value; update(); });
    $('#type-filter').addEventListener('change', function (event) { state.articleType = event.target.value; update(); });
    $('#reading-filter').addEventListener('change', function (event) { state.reading = event.target.value; update(); });
    $('#sort').addEventListener('change', function (event) { state.sort = event.target.value; update(); });
    $('#saved-filter').addEventListener('click', function () { state.savedOnly = !state.savedOnly; update(); });
    $('#view-cards').addEventListener('click', function () { state.view = 'cards'; update(); });
    $('#view-list').addEventListener('click', function () { state.view = 'list'; update(); });
    $('#clear-compare').addEventListener('click', function () { compare.clear(); renderResults(); renderTray(); ($('#paper-grid [data-compare]') || $('#search')).focus(); });
    $('#open-compare').addEventListener('click', openComparison);
    window.addEventListener('popstate', restoreURL);
    window.addEventListener('hashchange', restoreURL);
    window.addEventListener('storage', function (event) { if (event.key === config.storageKey || event.key === null) { loadSaved(); update(); } });
    $('#export-csv').addEventListener('click', function () {
      const url = URL.createObjectURL(new Blob([core.toCSV(current, Object.fromEntries(Object.keys(categories).map(id => [id, categoryLabel(id)])), i18n.lang())], { type: 'text/csv;charset=utf-8' }));
      const link = document.createElement('a'); link.href = url; link.download = 'peptide-design-' + catalog.updated_on + '-' + i18n.lang() + '.csv'; document.body.appendChild(link); link.click(); link.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); showToast(L('已导出当前 ' + current.length + ' 篇文献。', 'Exported ' + current.length + ' papers.'));
    });
    document.querySelectorAll('dialog').forEach(function (dialog) {
      if (dialog.id === 'detail-dialog') dialog.addEventListener('close', function () { const url = new URL(location.href); url.searchParams.delete('paper'); history.replaceState(null, '', url); activeDetailId = null; });
      dialog.querySelector('.dialog-close').addEventListener('click', function () { dialog.close(); });
      dialog.addEventListener('click', function (event) { const rect = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close(); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest('input,textarea,select,[contenteditable="true"]') && !document.querySelector('dialog[open]')) { event.preventDefault(); toLibrary(); $('#search').focus({ preventScroll: true }); }
    });
    window.addEventListener('pageshow', function (event) { if (event.persisted) { loadSaved(); restoreURL(); } });
  }
  async function init() {
    try {
      const response = await fetch(config.dataUrl, { cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      catalog = await response.json();
      if (!Array.isArray(catalog.papers) || !catalog.categories || !catalog.updated_on) throw new Error('Invalid catalogue');
      papers = catalog.papers; categories = catalog.categories;
      renderStats();
      if (page === 'map') renderMap();
      if (page === 'papers') {
        const paperYears = papers.map(function (p) { return p.year; });
        const maxYear = paperYears.length ? Math.max(...paperYears) : Number(catalog.updated_on.slice(0, 4));
        const minYear = paperYears.length ? Math.min(...paperYears) : maxYear;
        const years = Array.from({ length: maxYear - minYear + 1 }, function (_, index) { return maxYear - index; });
        $('#year-filter').innerHTML = '<option value="">' + L('全部年份', 'All years') + '</option>' + years.map(function (year) { return '<option value="' + year + '">' + year + '</option>'; }).join('');
        loadSaved(); setUpEvents(); restoreURL();
        const deepPaper = params.get('paper');
        if (deepPaper) openDetail(deepPaper);
      }
    } catch (error) {
      failed = true;
      renderLoadError();
      console.error('Catalogue failed to load:', error);
    }
  }
  function renderLoadError() {
    if ($('#result-count')) $('#result-count').textContent = L('文献数据未能加载', 'Could not load the catalogue');
    if ($('#paper-grid')) $('#paper-grid').innerHTML = '<div class="empty-state"><span aria-hidden="true">' + icon('compass') + '</span><h3>' + L('文献数据暂时未能读取', 'The catalogue is unavailable') + '</h3><p>' + L('请刷新重试，或查看', 'Refresh to try again, or open the') + ' <a href="docs/PAPERS.md">' + L('文献目录', 'paper index') + '</a>' + L('。', '.') + '</p><button type="button" data-reload>' + L('重新加载', 'Reload') + '</button></div>';
    if ($('#heatmap')) $('#heatmap').innerHTML = '<p>' + L('文献数据未能读取，请刷新页面重试。', 'Could not load the catalogue. Refresh to try again.') + '</p>';
    const retry = document.querySelector('[data-reload]');
    if (retry) retry.addEventListener('click', function () { location.reload(); });
    if ($('#hero-stats')) $('#hero-stats').textContent = L('文献统计暂时不可用，请刷新页面。', 'Statistics are unavailable. Refresh to try again.');
  }
  window.addEventListener('radar-language-change', function () {
    if (failed) { renderLoadError(); return; }
    if (!catalog) return;
    renderStats();
    if (page === 'map') renderMap();
    if (page === 'papers') {
      update();
      if ($('#toast')) $('#toast').hidden = true;
      if ($('#detail-dialog').open) openDetail(activeDetailId);
      if ($('#compare-dialog').open) openComparison();
    }
    i18n.apply();
  });
  if ($('#result-count')) $('#result-count').textContent = L('正在加载…', 'Loading…');
  init();
})();
