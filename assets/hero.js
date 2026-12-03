/* A shaded backbone surface from public PDB 1L2Y, chain A, NMR model 1.
 * The coordinates stay fixed; the camera rotates. This is not a folding or MD simulation. */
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
    if (canvasUnavailable) unavailable(); else updateMotionControl();
  });
  var ctx;
  try { ctx = canvas.getContext('2d', { alpha: true }); }
  catch (_) { unavailable(); return; }
  if (!ctx || !window.PEPTIDE_STRUCTURE) { unavailable(); return; }

  var width = 0, height = 0, scale = 0, dpr = 1, frame = 0;
  var previousTime = null, renderBudget = 0, renderInterval = 1 / 30, elapsed = 0;
  var inView = true, userPaused = false;
  var pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reducedMotion = motionQuery.matches;
  var TAU = Math.PI * 2;
  function add(a,b) { return [a[0]+b[0],a[1]+b[1],a[2]+b[2]]; }
  function sub(a,b) { return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]; }
  function mul(a,s) { return [a[0]*s,a[1]*s,a[2]*s]; }
  function dot(a,b) { return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; }
  function cross(a,b) { return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]; }
  function unit(a) { return mul(a,1/(Math.hypot(a[0],a[1],a[2])||1)); }
  function mix(a,b,t) { return a.map(function(v,i){return v+(b[i]-v)*t;}); }
  function smooth(a,b,x) { var t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t); }
  function spline(points,t) {
    var position=Math.min(points.length-1,Math.max(0,t*(points.length-1)));
    var i=Math.min(points.length-2,Math.floor(position)), u=position-i;
    var p0=points[Math.max(0,i-1)],p1=points[i],p2=points[i+1],p3=points[Math.min(points.length-1,i+2)];
    return p1.map(function(v,k){return 0.5*((2*v)+(-p0[k]+p2[k])*u+(2*p0[k]-5*v+4*p2[k]-p3[k])*u*u+(-p0[k]+3*v-3*p2[k]+p3[k])*u*u*u);});
  }
  var structure=window.PEPTIDE_STRUCTURE;
  var center=structure.ca.reduce(function(a,b){return add(a,b);},[0,0,0]).map(function(v){return v/structure.ca.length;});
  var backbone=structure.ca.map(function(p){return sub(p,center);});
  var carbonyl=structure.oxygen.map(function(p){return sub(p,center);});
  var vertices=[],normals=[],faces=[],centers=[];
  var steps=304, sides=12;
  var previousWidth=null;
  for(var i=0;i<=steps;i+=1) {
    var t=i/steps,p=spline(backbone,t);
    var tangent=unit(sub(spline(backbone,Math.min(1,t+0.001)),spline(backbone,Math.max(0,t-0.001))));
    var oxygenDirection=sub(spline(carbonyl,t),p);
    var ribbonWidth=unit(sub(oxygenDirection,mul(tangent,dot(tangent,oxygenDirection))));
    if(previousWidth) {
      // Transport the previous frame before gently aligning it with carbonyl orientation.
      var transported=unit(sub(previousWidth,mul(tangent,dot(tangent,previousWidth))));
      if(dot(transported,ribbonWidth)<0) ribbonWidth=mul(ribbonWidth,-1);
      ribbonWidth=unit(mix(transported,ribbonWidth,0.16));
    }
    previousWidth=ribbonWidth;
    var ribbonNormal=unit(cross(tangent,ribbonWidth));
    var helix=1-smooth(0.38,0.50,t);
    var endTaper=0.35+0.65*Math.min(smooth(0,0.04,t),1-smooth(0.96,1,t));
    var halfWidth=(0.43+0.82*helix)*endTaper;
    var thickness=(0.34-0.16*helix)*endTaper;
    centers.push(p);
    for(var j=0;j<sides;j+=1) {
      var a=j*TAU/sides,co=Math.cos(a),si=Math.sin(a);
      vertices.push(add(p,add(mul(ribbonWidth,co*halfWidth),mul(ribbonNormal,si*thickness))));
      normals.push(unit(add(mul(ribbonWidth,co/halfWidth),mul(ribbonNormal,si/thickness))));
    }
  }
  for(var row=0;row<steps;row+=1) for(var side=0;side<sides;side+=1) {
    var next=(side+1)%sides;
    faces.push({ids:[row*sides+side,row*sides+next,(row+1)*sides+next,(row+1)*sides+side],t:(row+0.5)/steps});
  }
  var modelRadius=Math.max.apply(null,vertices.map(function(p){return Math.hypot(p[0],p[1],p[2]);}));
  var light=unit([-0.4,-0.65,1]);
  function rotate(p,yaw,pitch) {
    var roll=-0.34,rx=p[0]*Math.cos(roll)-p[1]*Math.sin(roll),ry=p[0]*Math.sin(roll)+p[1]*Math.cos(roll);
    var x=rx*Math.cos(yaw)+p[2]*Math.sin(yaw),z=-rx*Math.sin(yaw)+p[2]*Math.cos(yaw);
    return [x,ry*Math.cos(pitch)-z*Math.sin(pitch),ry*Math.sin(pitch)+z*Math.cos(pitch)];
  }
  function drawScene() {
    if(!width||!height) return;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,width,height);
    var yaw=0.36+Math.sin(elapsed*(TAU/48))*0.46+pointer.x*0.12;
    var pitch=-0.36+Math.sin(elapsed*(TAU/64))*0.10+pointer.y*0.08;
    var projected=vertices.map(function(p){
      var r=rotate(p,yaw,pitch),perspective=1/(1-r[2]/(modelRadius*7));
      return {x:width*0.5+r[0]*scale*perspective,y:height*0.45+r[1]*scale*perspective,z:r[2]};
    });
    var rotatedNormals=normals.map(function(p){return rotate(p,yaw,pitch);});
    var ordered=faces.map(function(f){return {face:f,z:f.ids.reduce(function(sum,id){return sum+projected[id].z;},0)/4};});
    ordered.sort(function(a,b){return a.z-b.z;});
    ctx.lineJoin='round';
    ordered.forEach(function(item){
      var f=item.face,normal=unit(f.ids.reduce(function(sum,id){return add(sum,rotatedNormals[id]);},[0,0,0]));
      var diffuse=Math.max(0,dot(normal,light));
      var rim=Math.pow(1-Math.abs(normal[2]),3)*0.11;
      var specular=Math.pow(Math.max(0,dot(normal,unit([-0.2,-0.3,1]))),22)*0.25;
      var depth=0.85+0.15*(item.z/modelRadius+1)/2;
      var brightness=(0.32+diffuse*0.64+rim)*depth;
      var gold=smooth(0.60,0.82,f.t);
      var color=mix([205,162,235],[224,192,137],gold).map(function(v){return Math.min(255,Math.round(v*brightness+255*specular));});
      ctx.fillStyle='rgb('+color.join(',')+')';
      ctx.strokeStyle=ctx.fillStyle;
      ctx.lineWidth=0.45;
      ctx.beginPath();
      f.ids.forEach(function(id,k){var p=projected[id];if(k)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);});
      ctx.closePath();ctx.fill();ctx.stroke();
    });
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
    scale = Math.min(width, height * 0.94) / (modelRadius * 2.60);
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
