/* Local 3Dmol.js: deposited PDB 2MGO model 1, atoms and bonds.
 * Only the view rotates. Structure and renderer assets stay on this origin. */
(function () {
  'use strict';
  var stage=document.getElementById('peptide-viewer');
  if(!stage) return;
  var root=document.documentElement;
  var panel=document.getElementById('molecule-panel');
  var toggle=document.getElementById('motion-toggle');
  var status=document.getElementById('molecule-status');
  var viewer=null,ready=false,visible=true,inView=true,paused=false,dragging=false;
  var frame=0,last=null,budget=0,angle=0,currentStyle='sticks';
  var motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  var colors={C:'#d7d5de',N:'#6e9ce8',O:'#e67d76',S:'#e5bf65'};
  function en(){return window.RadarI18n && window.RadarI18n.lang()==='en';}
  function text(zh,english){return en()?english:zh;}
  function canMove(){return ready&&visible&&inView&&!paused&&!dragging&&!motion.matches&&!document.hidden;}
  function control(){
    root.dataset.motion=canMove()?'running':'paused';
    toggle.disabled=!ready||motion.matches;
    toggle.querySelector('use').setAttribute('href',paused||motion.matches?'#i-play':'#i-pause');
    toggle.title=motion.matches?text('已减弱动态','Reduced motion'):(paused?text('继续旋转','Resume rotation'):text('暂停旋转','Pause rotation'));
    toggle.setAttribute('aria-label',toggle.title);
  }
  function tick(time){
    frame=0;
    if(!canMove()){last=null;budget=0;return;}
    var dt=last===null?0:Math.min((time-last)/1000,0.08);last=time;budget+=dt;
    if(budget>=1/30){var delta=budget;budget=0;angle+=delta*4;viewer.rotate(delta*4,'y');stage.dataset.rotation=angle.toFixed(2);}
    frame=requestAnimationFrame(tick);
  }
  function playback(){
    control();
    if(canMove()){if(!frame)frame=requestAnimationFrame(tick);}
    else{if(frame)cancelAnimationFrame(frame);frame=0;last=null;budget=0;}
  }
  function style(name){
    if(!viewer)return;
    currentStyle=name;
    Object.keys(colors).forEach(function(elem){
      var paint=name==='spheres'?{sphere:{scale:0.96,color:colors[elem]}}:
        {stick:{radius:0.16,color:colors[elem]},sphere:{scale:0.30,color:colors[elem]}};
      viewer.setStyle({elem:elem},paint);
    });
    stage.dataset.representation=name;
    document.querySelectorAll('[data-molecule-style]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.moleculeStyle===name));});
    viewer.render();
  }
  try{
    if(!window.$3Dmol||!window.PEPTIDE_MOLECULE)throw new Error('Local renderer or structure missing');
    viewer=window.$3Dmol.createViewer(stage,{backgroundColor:'#10131e',backgroundAlpha:0,antialias:true,disableFog:true});
    var model=viewer.addModel(window.PEPTIDE_MOLECULE.pdb,'pdb');
    var atoms=model.selectedAtoms({});
    if(atoms.length!==69)throw new Error('Unexpected structure atom count');
    stage.dataset.atomCount=String(atoms.length);
    stage.dataset.structure='2MGO:A:1';
    stage.dataset.renderer='3dmol';
    viewer.setProjection('orthographic');
    style('sticks');
    viewer.zoomTo();viewer.rotate(16,'x');viewer.rotate(-12,'y');viewer.rotate(45,'z');viewer.zoom(1.48);viewer.render();
    status.hidden=true;ready=true;
  }catch(error){
    stage.dataset.unavailable='true';
    status.hidden=false;status.removeAttribute('data-i18n');
    status.textContent=text('当前浏览器暂时无法显示三维结构，可切换到研究进展。','The 3D view is unavailable in this browser. Explore the research view instead.');
  }
  function resize(){if(ready&&visible){viewer.resize();viewer.render();}}
  toggle.addEventListener('click',function(){paused=!paused;playback();});
  document.querySelectorAll('[data-molecule-style]').forEach(function(button){button.addEventListener('click',function(){style(button.dataset.moleculeStyle);});});
  stage.addEventListener('pointerdown',function(){dragging=true;playback();},{passive:true});
  window.addEventListener('pointerup',function(){if(dragging){dragging=false;playback();}},{passive:true});
  window.addEventListener('pointercancel',function(){dragging=false;playback();},{passive:true});
  stage.addEventListener('webglcontextlost',function(){ready=false;playback();},true);
  document.addEventListener('visibilitychange',playback);
  window.addEventListener('pagehide',function(){visible=false;playback();});
  window.addEventListener('pageshow',function(){visible=!panel.hidden;resize();playback();});
  window.addEventListener('radar-language-change',function(){
    control();
    if(!ready)status.textContent=text('当前浏览器暂时无法显示三维结构，可切换到研究进展。','The 3D view is unavailable in this browser. Explore the research view instead.');
  });
  if(motion.addEventListener)motion.addEventListener('change',playback);else if(motion.addListener)motion.addListener(playback);
  if('ResizeObserver'in window)new ResizeObserver(resize).observe(stage);
  if('IntersectionObserver'in window)new IntersectionObserver(function(entries){inView=entries[0].isIntersecting;playback();},{threshold:0.05}).observe(stage);
  window.addEventListener('resize',resize,{passive:true});
  window.PeptideMolecule={setVisible:function(value){visible=!!value;panel.hidden=!visible;resize();playback();}};
  playback();
}());
