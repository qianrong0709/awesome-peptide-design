/* Local catalogue-derived annual slices. No third-party requests or generated metrics. */
(function () {
  'use strict';
  var YEARS = [2022, 2023, 2024, 2025, 2026];
  // Editorial reading entrances, not rankings. 2022 currently has only one record.
  var ENTRANCES = {
    2022: ['PEP-0001'],
    2023: ['PEP-0002', 'PEP-0024'],
    2024: ['PEP-0003', 'PEP-0019'],
    2025: ['PEP-0016', 'PEP-0022'],
    2026: ['PEP-0021', 'PEP-0036']
  };
  var panel, plot, topics, reading, playButton, playLabel, playIcon, yearLabel, countLabel, allLink, status;
  var catalog = null, selectedYear = 2026, visible = false, inView = true;
  var playing = false, hovering = false, focused = false, pageActive = true;
  var timer = null, started = false;
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hoverMedia = window.matchMedia('(hover: hover) and (pointer: fine)');

  function lang() {
    return window.RadarI18n && window.RadarI18n.lang() === 'en' ? 'en' : 'zh';
  }
  function L(zh, en) { return lang() === 'en' ? en : zh; }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function categories() { return catalog ? Object.keys(catalog.categories) : []; }
  function config(key) { return (window.SITE_CONFIG && window.SITE_CONFIG.categories && window.SITE_CONFIG.categories[key]) || {}; }
  function topicName(key, short) {
    var presentation = config(key);
    if (lang() === 'en') return (short && presentation.short_en) || presentation.label_en || key;
    return (short && presentation.short) || catalog.categories[key] || key;
  }
  function records(year) { return catalog ? catalog.papers.filter(function (paper) { return paper.year === year; }) : []; }
  function topicCounts(year) {
    var counts = {};
    categories().forEach(function (key) { counts[key] = 0; });
    records(year).forEach(function (paper) { if (counts[paper.primary_category] !== undefined) counts[paper.primary_category] += 1; });
    return counts;
  }
  function localLink(query) {
    var url = new URL('papers.html', document.baseURI);
    url.searchParams.set('lang', lang());
    Object.keys(query).forEach(function (key) { url.searchParams.set(key, query[key]); });
    return url.pathname.split('/').pop() + url.search;
  }
  function announce(text) { if (status) status.textContent = text; }
  function canPlay() {
    return !!(playing && catalog && visible && inView && !panel.hidden &&
      !panel.closest('[hidden]') && !document.hidden && pageActive && !hovering && !focused && !motion.matches);
  }
  function updatePlayControl() {
    if (!playButton) return;
    playButton.disabled = !catalog || motion.matches;
    playButton.setAttribute('aria-pressed', String(playing && !motion.matches));
    playIcon.textContent = playing && !motion.matches ? 'Ⅱ' : '▶';
    playLabel.textContent = motion.matches ? L('减弱动态', 'Reduced motion') :
      (playing ? L('停止播放', 'Stop playback') : L('播放年份', 'Play years'));
    playButton.title = motion.matches ? L('跟随系统减弱动态设置。', 'Respects the system reduced-motion preference.') :
      L('每四秒切换年份；阅读或离开面板时暂停。', 'Changes year every four seconds; pauses while reading or away.');
  }
  function updatePlayback() {
    if (timer !== null) { window.clearTimeout(timer); timer = null; }
    updatePlayControl();
    if (canPlay()) {
      timer = window.setTimeout(function () {
        timer = null;
        if (!canPlay()) { updatePlayback(); return; }
        selectedYear = YEARS[(YEARS.indexOf(selectedYear) + 1) % YEARS.length];
        renderSelection(false);
        updatePlayback();
      }, 4000);
    }
  }
  function setVisible(next) {
    visible = !!next;
    if (panel) {
      panel.hidden = !visible;
      if (!visible) {
        // Explicit tab switches stop playback rather than silently restarting later.
        playing = false;
        hovering = false;
        focused = false;
      }
      updatePlayback();
    }
  }
  window.PeptideYearPanel = { setVisible: setVisible };

  function renderPlot() {
    plot.replaceChildren();
    var maxCount = Math.max.apply(null, YEARS.map(function (year) { return records(year).length; }).concat([1]));
    YEARS.forEach(function (year) {
      var total = records(year).length, counts = topicCounts(year);
      var button = el('button', 'year-plot-button');
      button.type = 'button';
      button.dataset.year = String(year);
      var count = el('span', 'year-plot-count', String(total));
      count.setAttribute('aria-hidden', 'true');
      var track = el('span', 'year-plot-track');
      track.setAttribute('aria-hidden', 'true');
      var fill = el('span', 'year-plot-fill');
      fill.style.setProperty('--year-share', String(total / maxCount));
      categories().forEach(function (key) {
        if (!counts[key]) return;
        var segment = el('span', 'year-plot-segment');
        segment.style.setProperty('--year-part', String(counts[key]));
        segment.style.setProperty('--year-color', config(key).color || '#d3b2f0');
        fill.appendChild(segment);
      });
      track.appendChild(fill);
      button.append(count, track, el('span', 'year-plot-year', String(year)));
      button.addEventListener('click', function () {
        selectedYear = year;
        // A direct choice takes precedence over the automated tour.
        playing = false;
        renderSelection(true);
        updatePlayback();
      });
      plot.appendChild(button);
    });
  }
  function entrances(year) {
    var group = records(year);
    var chosen = (ENTRANCES[year] || []).map(function (id) {
      return group.find(function (paper) { return paper.id === id; });
    }).filter(Boolean);
    // If records change, keep at most two real, distinct entries in stable ID order.
    group.slice().sort(function (a, b) { return a.id.localeCompare(b.id); }).forEach(function (paper) {
      if (chosen.length < 2 && !chosen.some(function (item) { return item.id === paper.id; })) chosen.push(paper);
    });
    return chosen.slice(0, 2);
  }
  function renderSelection(shouldAnnounce) {
    if (!catalog) return;
    var total = records(selectedYear).length, counts = topicCounts(selectedYear);
    yearLabel.textContent = String(selectedYear);
    countLabel.textContent = L(total + ' 篇', total + (total === 1 ? ' paper' : ' papers'));
    Array.prototype.forEach.call(plot.querySelectorAll('[data-year]'), function (button) {
      var year = Number(button.dataset.year), count = records(year).length;
      button.setAttribute('aria-pressed', String(year === selectedYear));
      button.setAttribute('aria-label', L(year + ' 年，本库收录 ' + count + ' 篇', year + ': ' + count + (count === 1 ? ' paper indexed' : ' papers indexed')));
    });
    topics.replaceChildren();
    categories().forEach(function (key) {
      var item = el('span', 'year-topic');
      item.dataset.count = String(counts[key]);
      item.title = topicName(key, false) + ': ' + counts[key];
      var swatch = el('i');
      swatch.setAttribute('aria-hidden', 'true');
      swatch.style.setProperty('--year-color', config(key).color || '#d3b2f0');
      item.append(swatch, el('span', '', topicName(key, true)), el('span', 'year-topic-count', String(counts[key])));
      topics.appendChild(item);
    });
    reading.replaceChildren();
    entrances(selectedYear).forEach(function (paper) {
      var link = el('a', 'year-reading-link');
      link.href = localLink({ year: String(selectedYear), q: paper.short_name });
      link.append(el('span', 'year-reading-name', paper.short_name), el('span', 'year-reading-meta', topicName(paper.primary_category, true) + ' · ' + paper.year));
      link.setAttribute('aria-label', paper.short_name + ', ' + topicName(paper.primary_category, false) + ', ' + paper.year);
      reading.appendChild(link);
    });
    if (total < 2) reading.appendChild(el('p', 'year-reading-empty', total === 1 ? L('这一年暂收录一篇', 'One paper indexed for this year') : L('这一年尚无收录', 'No papers indexed for this year')));
    allLink.href = localLink({ year: String(selectedYear) });
    if (shouldAnnounce) announce(L(selectedYear + ' 年，本库收录 ' + total + ' 篇。', selectedYear + ': ' + total + (total === 1 ? ' paper indexed.' : ' papers indexed.')));
    else announce('');
  }
  function translate() {
    if (!panel) return;
    document.getElementById('year-panel-title').textContent = L('按年份浏览本库文献', 'Browse indexed papers by year');
    document.getElementById('year-scope').textContent = L('本库收录', 'Indexed here');
    plot.setAttribute('aria-label', L('选择发表年份', 'Choose a publication year'));
    topics.setAttribute('aria-label', L('所选年份的主题分布', 'Research themes in the selected year'));
    reading.setAttribute('aria-label', L('阅读入口', 'Reading entrances'));
    allLink.replaceChildren(document.createTextNode(L('查看这一年', 'View this year') + ' '));
    var arrow = el('span', '', '↗'); arrow.setAttribute('aria-hidden', 'true'); allLink.appendChild(arrow);
    if (catalog) renderSelection(false);
    updatePlayControl();
  }
  function init() {
    if (started) return;
    panel = document.getElementById('peptide-year-panel');
    if (!panel) return;
    started = true;
    plot = document.getElementById('year-plot'); topics = document.getElementById('year-topics');
    reading = document.getElementById('year-reading'); playButton = document.getElementById('year-play');
    playLabel = document.getElementById('year-play-label'); playIcon = playButton.querySelector('.year-play-icon');
    yearLabel = document.getElementById('year-current'); countLabel = document.getElementById('year-current-count');
    allLink = document.getElementById('year-all'); status = document.getElementById('year-panel-status');
    panel.hidden = !visible;
    translate();
    playButton.addEventListener('click', function () {
      if (!catalog || motion.matches) return;
      playing = !playing;
      // The explicit play control is exempt from reading-hover/focus suspension.
      // Moving from it into chart or paper content suspends the tour normally.
      if (playing) { hovering = false; focused = false; }
      updatePlayback();
    });
    panel.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'touch' || !hoverMedia.matches) return;
      hovering = true; updatePlayback();
    });
    panel.addEventListener('pointerover', function (event) {
      if (event.pointerType === 'touch' || !hoverMedia.matches) return;
      var next = !playButton.contains(event.target);
      if (next !== hovering) { hovering = next; updatePlayback(); }
    });
    panel.addEventListener('pointerleave', function () { hovering = false; updatePlayback(); });
    panel.addEventListener('focusin', function (event) { focused = !playButton.contains(event.target); updatePlayback(); });
    panel.addEventListener('focusout', function () {
      // Focus may move to another control inside the same panel.
      window.setTimeout(function () { focused = panel.contains(document.activeElement) && !playButton.contains(document.activeElement); updatePlayback(); }, 0);
    });
    document.addEventListener('visibilitychange', updatePlayback);
    window.addEventListener('pagehide', function () { pageActive = false; updatePlayback(); });
    window.addEventListener('pageshow', function () { pageActive = true; updatePlayback(); });
    window.addEventListener('radar-language-change', function () { translate(); updatePlayback(); });
    var onMotionChange = function () { if (motion.matches) playing = false; updatePlayback(); };
    if (motion.addEventListener) motion.addEventListener('change', onMotionChange); else if (motion.addListener) motion.addListener(onMotionChange);
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; updatePlayback(); }, { threshold: 0.05 });
      observer.observe(panel);
    }
    // Also catches a parent tab panel being hidden without a setVisible call.
    if ('MutationObserver' in window) {
      var visibilityObserver = new MutationObserver(function () { updatePlayback(); });
      var ancestor = panel;
      while (ancestor && ancestor !== document.documentElement) {
        visibilityObserver.observe(ancestor, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
        ancestor = ancestor.parentElement;
      }
    }
    var url = new URL((window.SITE_CONFIG && window.SITE_CONFIG.dataUrl) || 'data/papers.json', document.baseURI);
    if (url.origin !== window.location.origin) { announce(L('文献数据暂不可用。', 'The catalogue is unavailable.')); return; }
    fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' }).then(function (response) {
      if (!response.ok) throw new Error('Catalogue unavailable');
      return response.json();
    }).then(function (data) {
      if (!data || !Array.isArray(data.papers) || !data.categories) throw new Error('Invalid catalogue');
      catalog = data;
      renderPlot(); translate(); updatePlayback();
    }).catch(function () {
      countLabel.textContent = L('数据暂不可用', 'Data unavailable');
      announce(L('文献数据暂不可用，可进入文献库浏览。', 'The catalogue is unavailable; open the paper library to continue.'));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
}());
