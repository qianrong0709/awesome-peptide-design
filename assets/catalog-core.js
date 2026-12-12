/* Shared, side-effect-free catalogue operations. Also usable by local Node checks. */
(function (root) {
  'use strict';
  function sourceURL(paper) {
    return paper.doi ? 'https://doi.org/' + paper.doi : paper.sources[0].url;
  }
  function filterPapers(papers, state, saved) {
    const tokens = (state.query || '').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const result = papers.filter(function (p) {
      if (state.articleType && (p.article_type || 'research') !== state.articleType) return false;
      if (state.category && p.primary_category !== state.category) return false;
      if (state.year && String(p.year) !== String(state.year)) return false;
      if (state.reading && p.reading_status !== state.reading) return false;
      if (state.tag && !p.tags.includes(state.tag)) return false;
      if (state.savedOnly && !saved.has(p.id)) return false;
      const english = p.translations && p.translations.en || {};
      const haystack = [p.id, p.article_type || 'research', p.title, p.short_name, p.doi, p.venue, p.relevance_note, p.reading_question, english.relevance_note, english.reading_question, ...p.tags, ...(p.related_identifiers || []), ...(p.authors || [])].join(' ').toLocaleLowerCase();
      return tokens.every(function (token) { return haystack.includes(token); });
    });
    return result.sort(function (a, b) {
      if (state.sort === 'year-asc') return a.year - b.year || a.id.localeCompare(b.id);
      if (state.sort === 'name') return a.short_name.localeCompare(b.short_name, 'en');
      return b.year - a.year || a.id.localeCompare(b.id);
    });
  }
  function counts(papers, categoryIds, years) {
    const matrix = {};
    categoryIds.forEach(function (id) {
      matrix[id] = {};
      years.forEach(function (year) { matrix[id][year] = 0; });
    });
    papers.forEach(function (p) {
      if (matrix[p.primary_category] && Object.prototype.hasOwnProperty.call(matrix[p.primary_category], p.year)) matrix[p.primary_category][p.year] += 1;
    });
    return matrix;
  }
  function csvValue(value) {
    let text = String(value == null ? '' : value);
    if (/^[\s]*[=+@-]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }
  function toCSV(papers, categories, language) {
    const english = language === 'en';
    const headers = english ?
      ['ID', 'Short name', 'Title', 'Article type', 'Authors', 'Publication year', 'First online date', 'Venue', 'Publication status', 'DOI', 'Category', 'Tags', 'Inclusion note', 'Reading question', 'Review status', 'Full-text evidence status', 'Sources'] :
      ['ID', '名称', '题名', '文献类型', '作者', '出版年份', '首次在线日期', '期刊', '发表状态', 'DOI', '主类', '标签', '收录说明', '阅读问题', '核查进度', '全文证据状态', '来源'];
    const rows = [headers];
    papers.forEach(function (p) {
      const translation = english && p.translations && p.translations.en || {};
      rows.push([p.id, p.short_name, p.title, p.article_type || 'research', (p.authors || []).join('; '), p.year, p.online_date || '', p.venue, p.publication_status, p.doi, categories[p.primary_category] || p.primary_category, p.tags.join('; '), translation.relevance_note || p.relevance_note, translation.reading_question || p.reading_question, p.reading_status, p.evidence_review_status, p.sources.map(function (s) { return s.url; }).join('; ')]);
    });
    return '\ufeff' + rows.map(function (row) { return row.map(csvValue).join(','); }).join('\r\n') + '\r\n';
  }
  const api = { filterPapers: filterPapers, counts: counts, toCSV: toCSV, sourceURL: sourceURL };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CatalogCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
