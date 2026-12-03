/* A local, abstract peptide motif: an open backbone and a cyclic path. */
(function () {
  'use strict';

  var canvas = document.getElementById('space-canvas');
  if (!canvas) return;
  var root = document.documentElement;
  var motionToggle = document.getElementById('motion-toggle');
  var canvasUnavailable = false;

  function label(zh, en) {
    return window.RadarI18n && window.RadarI18n.lang() === 'en' ? en : zh;
  }

  function unavailable() {
    canvasUnavailable = true;
    canvas.setAttribute('data-canvas-unavailable', 'true');
    root.dataset.motion = 'paused';
    if (!motionToggle) return;
    motionToggle.disabled = true;
    motionToggle.textContent = label('动态不可用', 'Animation unavailable');
    motionToggle.setAttribute('aria-pressed', 'true');
    motionToggle.title = label('当前浏览器无法绘制动态。', 'This browser cannot draw the animation.');
  }
  window.addEventListener('radar-language-change', function () {
    if (canvasUnavailable) unavailable();
    else updateMotionControl();
  });

  var ctx;
  try { ctx = canvas.getContext('2d', { alpha: true }); }
  catch (_) { unavailable(); return; }
  if (!ctx) { unavailable(); return; }

  var TAU = Math.PI * 2;
  var palette = {
    lilac: [211, 178, 240],
    gold: [225, 193, 141],
    rose: [188, 137, 180],
    ivory: [242, 237, 246]
  };
  var width = 0;
  var height = 0;
  var scale = 0;
  var dpr = 1;
  var frame = 0;
  var previousTime = null;
  var renderBudget = 0;
  var renderInterval = 1 / 30;
  var elapsed = 0;
  var inView = true;
  var userPaused = false;
  var pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reducedMotion = motionQuery.matches;

  function rgba(color, alpha) {
    return 'rgba(' + color.join(',') + ',' + alpha + ')';
  }
  function transform(p, yaw, tilt) {
    var x = p.x * Math.cos(yaw) + p.z * Math.sin(yaw);
    var z = -p.x * Math.sin(yaw) + p.z * Math.cos(yaw);
    var y = p.y * Math.cos(tilt) - z * Math.sin(tilt);
    z = p.y * Math.sin(tilt) + z * Math.cos(tilt);
    var perspective = 5.8 / (5.8 - z);
    return {
      x: width * 0.5 + x * scale * perspective,
      y: height * 0.47 + y * scale * perspective,
      z: z,
      perspective: perspective,
      depth: Math.max(0, Math.min(1, (z + 1.6) / 3.2))
    };
  }
  function turn(p, angle) {
    return { x: p.x * Math.cos(angle) - p.y * Math.sin(angle), y: p.x * Math.sin(angle) + p.y * Math.cos(angle), z: p.z };
  }
  function backboneAt(t) {
    return turn({ x: (t - 0.5) * 2.9, y: Math.sin(t * TAU * 1.8 + 0.2) * 0.46 - 0.15,
      z: Math.cos(t * TAU * 1.8 + 0.2) * 0.48 }, -0.45);
  }
  function ringAt(t) {
    var angle = t * TAU;
    return { x: 0.54 + Math.cos(angle) * 0.58, y: 0.66 + Math.sin(angle) * 0.40,
      z: -0.25 + Math.sin(angle) * 0.34 };
  }

  // Deterministic geometry is created once; no molecular data or assets are fetched.
  var backbone = [];
  var ring = [];
  var branches = [];
  var dust = [];
  for (var n = 0; n <= 42; n += 1) backbone.push(backboneAt(n / 42));
  for (var r = 0; r < 16; r += 1) ring.push(ringAt(r / 16));
  for (var b = 3; b < 41; b += 5) {
    var t = b / 42;
    var base = backbone[b];
    var direction = turn({ x: 0.045, y: Math.sin(t * TAU * 1.8 + 0.2) * 0.22, z: Math.cos(t * TAU * 1.8 + 0.2) * 0.22 }, -0.45);
    branches.push({ base: base, tip: { x: base.x + direction.x, y: base.y + direction.y, z: base.z + direction.z } });
  }
  for (var d = 0; d < 50; d += 1) {
    var a = d * 2.399963;
    var radius = 0.8 + (d % 7) * 0.12;
    dust.push({ x: Math.cos(a) * radius * 1.06, y: Math.sin(a) * radius * 0.83,
      z: Math.sin(d * 1.37) * 0.5, size: d % 6 === 0 ? 1.5 : 0.8 });
  }

  function bead(p, color, radius, alpha, halo) {
    if (halo) {
      ctx.fillStyle = rgba(color, alpha * 0.045);
      ctx.beginPath(); ctx.arc(p.x, p.y, radius * 4.2, 0, TAU); ctx.fill();
      ctx.fillStyle = rgba(color, alpha * 0.10);
      ctx.beginPath(); ctx.arc(p.x, p.y, radius * 2.2, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = rgba(color, alpha);
    ctx.beginPath(); ctx.arc(p.x, p.y, radius, 0, TAU); ctx.fill();
    if (radius > 2.3) {
      ctx.fillStyle = rgba(palette.ivory, alpha * 0.65);
      ctx.beginPath(); ctx.arc(p.x - radius * 0.18, p.y - radius * 0.23, radius * 0.30, 0, TAU); ctx.fill();
    }
  }
  function segment(a, b, color, alpha, lineWidth) {
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = rgba(color, alpha);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }

  function drawScene() {
    if (!width || !height) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    var yaw = 0.22 + elapsed * 0.052 + pointer.x * 0.17;
    var tilt = -0.1 + pointer.y * 0.11;
    var glow = ctx.createRadialGradient(width * 0.5, height * 0.47, 0, width * 0.5, height * 0.47, scale * 1.65);
    glow.addColorStop(0, rgba(palette.lilac, 0.045));
    glow.addColorStop(0.65, rgba(palette.rose, 0.018));
    glow.addColorStop(1, rgba(palette.lilac, 0));
    ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);

    dust.forEach(function (point) {
      var p = transform(point, yaw * 0.2, tilt);
      bead(p, point.size > 1 ? palette.gold : palette.lilac, point.size, 0.10 + p.depth * 0.13, false);
    });

    // Paint bonds and nodes from back to front so depth stays clear while rotating.
    var paths = [
      { nodes: backbone.map(function (p) { return transform(p, yaw, tilt); }), color: palette.lilac, closed: false },
      { nodes: ring.map(function (p) { return transform(p, yaw * 0.58 - 0.2, tilt + 0.15); }), color: palette.gold, closed: true }
    ];
    var layers = [];
    paths.forEach(function (path, pathIndex) {
      path.nodes.forEach(function (p, i) {
        var next = path.nodes[i + 1] || (path.closed ? path.nodes[0] : null);
        if (next) layers.push({ z: (p.z + next.z) * 0.5, a: p, b: next, color: path.color, line: true, cyclic: path.closed });
        layers.push({ z: p.z, point: p, color: pathIndex === 0 && (i === 0 || i === 42) ? palette.gold : path.color,
          end: !path.closed && (i === 0 || i === 42), cyclic: path.closed, highlight: i % 7 === 0 });
      });
    });
    branches.forEach(function (branch) {
      var a = transform(branch.base, yaw, tilt);
      var b = transform(branch.tip, yaw, tilt);
      layers.push({ z: (a.z + b.z) * 0.5, a: a, b: b, color: palette.rose, line: true, branch: true });
      layers.push({ z: b.z, point: b, color: palette.rose, branch: true });
    });
    layers.sort(function (a, b) { return a.z - b.z; });
    layers.forEach(function (layer) {
      if (layer.line) {
        var depth = (layer.a.depth + layer.b.depth) * 0.5;
        segment(layer.a, layer.b, layer.color, layer.branch ? 0.23 : 0.18 + depth * 0.42, layer.branch ? 0.85 : 1.35);
      } else {
        var p = layer.point;
        var radius = (layer.branch ? 1.65 : layer.end ? 4.2 : layer.cyclic ? 2.9 : 3.2) * p.perspective;
        bead(p, layer.color, radius, (layer.branch ? 0.24 : 0.35) + p.depth * 0.53, layer.end || layer.highlight);
      }
    });

    // One restrained highlight follows the open path without changing its geometry.
    var progress = (elapsed * 0.025 + 0.28) % 1;
    var active = transform(backboneAt(progress), yaw, tilt);
    bead(active, palette.ivory, 2.3 * active.perspective, 0.64, true);
  }

  function canAnimate() {
    return !userPaused && !reducedMotion && inView && !document.hidden && width > 0 && height > 0;
  }

  function updateMotionControl() {
    // Keep the motion state synchronized when the hero is off screen.
    root.dataset.motion = canAnimate() ? 'running' : 'paused';
    if (!motionToggle) return;
    motionToggle.disabled = reducedMotion;
    motionToggle.setAttribute('aria-pressed', String(userPaused || reducedMotion));
    motionToggle.textContent = reducedMotion ? label('已减弱动态', 'Reduced motion') :
      (userPaused ? label('继续动态', 'Resume animation') : label('暂停动态', 'Pause animation'));
    motionToggle.title = reducedMotion ? label('跟随系统减弱动态设置，画面保持静止。', 'The animation stays still to respect your system reduced-motion setting.') :
      (userPaused ? label('继续肽链动态。', 'Resume the peptide animation.') : label('暂停肽链动态。', 'Pause the peptide animation.'));
  }

  function tick(time) {
    frame = 0;
    if (!canAnimate()) {
      previousTime = null;
      renderBudget = 0;
      return;
    }
    var delta = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, 0.05);
    previousTime = time;
    elapsed += delta;
    var easing = 1 - Math.exp(-delta * 6);
    pointer.x += (pointer.targetX - pointer.x) * easing;
    pointer.y += (pointer.targetY - pointer.y) * easing;
    // Keep time continuous while limiting expensive canvas painting to 30 fps.
    renderBudget += delta;
    if (renderBudget >= renderInterval) {
      renderBudget %= renderInterval;
      drawScene();
    }
    frame = window.requestAnimationFrame(tick);
  }

  function updatePlayback() {
    updateMotionControl();
    if (canAnimate()) {
      if (!frame) frame = window.requestAnimationFrame(tick);
    } else {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = null;
      renderBudget = 0;
      // Pausing retains a complete composition, including a first reduced frame.
      if (inView && !document.hidden) drawScene();
    }
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    width = Math.max(0, rect.width);
    height = Math.max(0, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    scale = Math.min(width / 3.65, height / 2.85);
    var pixelWidth = Math.round(width * dpr);
    var pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    // Sizing clears a canvas. Always restore its static image before playback.
    if (inView && !document.hidden) drawScene();
    updatePlayback();
  }

  canvas.addEventListener('pointermove', function (event) {
    if (!canAnimate() || !pointerQuery.matches || event.pointerType === 'touch') return;
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.targetX = (event.clientX - rect.left) / rect.width - 0.5;
    pointer.targetY = (event.clientY - rect.top) / rect.height - 0.5;
  }, { passive: true });

  if (motionToggle) {
    motionToggle.addEventListener('click', function () {
      if (reducedMotion) return;
      userPaused = !userPaused;
      // Native button activation gives mouse, touch and keyboard instant feedback.
      updatePlayback();
    });
  }
  canvas.addEventListener('pointerleave', function () {
    pointer.targetX = 0;
    pointer.targetY = 0;
  }, { passive: true });

  function onMotionChange(event) {
    reducedMotion = event.matches;
    pointer.x = pointer.y = pointer.targetX = pointer.targetY = 0;
    updatePlayback();
  }
  if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
  else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);

  document.addEventListener('visibilitychange', updatePlayback);
  // Resize remains useful for device-pixel-ratio changes, too.
  window.addEventListener('resize', resize, { passive: true });
  if ('ResizeObserver' in window) {
    var resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
  }
  if ('IntersectionObserver' in window) {
    var intersectionObserver = new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      updatePlayback();
    }, { threshold: 0 });
    intersectionObserver.observe(canvas);
  }

  resize();
}());
