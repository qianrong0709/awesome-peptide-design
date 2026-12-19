/* Run: node scripts/check_site.cjs — no network, packages or test fixtures. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const core = require(path.join(root, 'assets/catalog-core.js'));
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data/papers.json'), 'utf8'));
const state = { query: '', category: '', year: '', reading: '', tag: '', savedOnly: false, sort: 'year-desc' };
const filter = (changes = {}, saved = new Set()) => core.filterPapers(catalog.papers, { ...state, ...changes }, saved);
assert.equal(filter().length, catalog.papers.length);
assert.ok(catalog.papers.length >= 30, 'Initial collection contains reviewed public records');
assert.deepEqual(filter({ query: 'PepLand', category: 'property_prediction', year: '2025' }).map(p => p.short_name), ['PepLand']);
assert.deepEqual(filter({ query: '10.1039/d4sc07642g' }).map(p => p.short_name), ['PepINVENT']);
assert.deepEqual(filter({ query: 'arxiv:2604.10531' }).map(p => p.short_name), ['PepBenchmark']);
assert.equal(filter({ reading: 'metadata_only' })[0].short_name, 'AMP Challenge');
assert.equal(filter({ year: '2020' }).length, 0);
const savedPaper = catalog.papers.find(p => p.short_name === 'RFpeptides');
assert.deepEqual(filter({ savedOnly: true }, new Set([savedPaper.id])).map(p => p.short_name), ['RFpeptides']);
assert.equal(filter({ sort: 'year-asc' })[0].year, 2022);
const matrix = core.counts(catalog.papers, Object.keys(catalog.categories), Array.from({ length: 5 }, (_, i) => 2022 + i));
assert.equal(Object.values(matrix).flatMap(Object.values).reduce((a, b) => a + b, 0), catalog.papers.length);
const csv = core.toCSV(filter({ query: 'AMPlify', year: '2022', articleType: 'research' }), catalog.categories);
assert.ok(csv.startsWith('\ufeff'));
assert.equal(csv.split('\r\n').length, 3); // Header + AMPlify + final newline.
assert.ok(csv.includes('10.1186/s12864-022-08310-4'));
assert.ok(!csv.includes('10.1039/d4sc07642g'));
const benchmark = catalog.papers.find(p => p.short_name === 'PepBenchmark');
assert.equal(core.sourceURL(benchmark), benchmark.sources[0].url);
assert.equal(core.sourceURL(savedPaper), 'https://doi.org/10.1038/s41589-025-01929-w');
assert.equal(benchmark.publication_status, 'published');
assert.ok(core.toCSV([benchmark], catalog.categories).includes('published'));
for (const paper of catalog.papers) {
  assert.ok(paper.translations.en.relevance_note && paper.translations.en.reading_question, 'Complete English notes: ' + paper.id);
}
const englishCSV = core.toCSV([catalog.papers[0]], { discovery_mining: 'Sequence mining and screening' }, 'en');
assert.ok(englishCSV.includes('Publication year'));
assert.ok(englishCSV.includes(catalog.papers[0].translations.en.relevance_note));
assert.ok(!/[\u4e00-\u9fff]/.test(englishCSV), 'English CSV has no Chinese interface text');
assert.deepEqual(filter({ query: 'negative sampling', category: 'evaluation_resources' }).filter(p => p.short_name === 'PepBenchmark').map(p => p.short_name), ['PepBenchmark']);
const escaped = core.toCSV([{ ...catalog.papers[0], title: '=1+1', relevance_note: 'a,"b"' }], catalog.categories);
assert.ok(escaped.includes('"\'=1+1"'));
assert.ok(escaped.includes('"a,""b"""'));
const reviews = filter({ articleType: 'review' });
const perspectives = filter({ articleType: 'perspective' });
const research = filter({ articleType: 'research' });
assert.ok(reviews.length >= 10 && perspectives.length >= 1);
assert.equal(reviews.length + perspectives.length + research.length, catalog.papers.length);
const originalIds = Array.from({length: 91}, (_, i) => i + 1).filter(n => n <= 36 || n > 50);
assert.deepEqual(research.filter(p => Number(p.id.slice(4)) <= 91).map(p => Number(p.id.slice(4))).sort((a,b) => a-b), originalIds);
assert.equal(filter({ tag: 'added-2026-12-20' }).length, 13);
assert.ok(reviews.some(p => p.id === 'PEP-0098'));
assert.ok(reviews.some(p => p.doi === '10.1038/s44222-024-00152-x'));
assert.ok(!research.some(p => p.tags.includes('review')));
assert.ok(core.toCSV(reviews, catalog.categories, 'en').includes('Article type'));
const atlas = JSON.parse(fs.readFileSync(path.join(root, 'data/atlas.json'), 'utf8'));
assert.deepEqual(new Set(atlas.tasks.map(x => x.id)), new Set(Object.keys(catalog.categories)));
for (const family of atlas.families) {
  assert.equal(family.paper_ids.length, new Set(family.paper_ids).size);
  for (const id of family.paper_ids) assert.ok(research.some(p => p.id === id), 'Family mapping references research/resource ID: ' + id);
}
const pages = { 'index.html': ['home', 'hero-stats'], 'papers.html': ['papers', 'paper-grid'], 'about.html': ['about', 'method'], 'atlas.html': ['atlas', 'design-atlas'], 'reviews.html': ['reviews', 'reviews-hub'] };
for (const [filename, [pageName, mainId]] of Object.entries(pages)) {
  const html = fs.readFileSync(path.join(root, filename), 'utf8');
  assert.ok(html.includes('data-page="' + pageName + '"'), 'Missing page identity: ' + filename);
  assert.ok(html.includes('id="' + mainId + '"'), 'Missing page content: ' + filename);
  const mainLinks = Array.from(html.matchAll(/<a class="nav-link[^"]*" href="([^"]+)"/g), match => match[1]);
  assert.deepEqual(mainLinks, ['atlas.html', 'reviews.html', 'papers.html']);
  assert.equal(html.includes('id="heatmap"'), pageName === 'atlas');
  const active = Array.from(html.matchAll(/<a[^>]*aria-current="page"[^>]*>/g));
  assert.equal(active.length, 1, 'One current navigation link per page');
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), m => m[1]);
  assert.equal(ids.length, new Set(ids).size, 'Unique IDs: ' + filename);
  for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
    if (match[1].startsWith('data:')) continue;
    const target = new URL(match[1].replace(/&amp;/g, '&'), 'http://local.test/' + filename);
    if (target.origin !== 'http://local.test') {
      assert.ok(['https://github.com/qianrong0709/awesome-peptide-design', 'https://www.rcsb.org/structure/2MGO'].includes(target.href), 'Only explicit repository and structure source links are external');
      continue;
    }
    assert.ok(fs.existsSync(path.join(root, decodeURIComponent(target.pathname))), 'Missing local asset: ' + match[1]);
  }
  assert.equal(html.includes('src="assets/hero.js?v=20261214-jade"'), pageName === 'home', 'Only home loads peptide animation');
  assert.equal(html.includes('src="assets/peptide-structure.js?v=20261214-jade"'), pageName === 'home', 'Only home loads the local structure');
  if (pageName !== 'home') assert.ok(!html.includes('id="home"'), 'Home content is not hidden in subpages');
}
const legacy = fs.readFileSync(path.join(root, 'map.html'), 'utf8');
assert.ok(legacy.includes('atlas.html#landscape') && !legacy.includes('id="heatmap"'));
console.log('OK: catalogue operations, three main links, integrated map, legacy redirect and local assets.');
