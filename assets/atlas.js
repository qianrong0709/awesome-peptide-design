/* Local editorial atlas: explicit route memberships, primary tasks and reading questions. */
(function () {
  'use strict';
  var root=document.getElementById('design-atlas');
  if(!root)return;
  var hasFailed=false;
  var data=null,catalog=null,papers=[],paperById=new Map(),selectedTask='',selectedFamily='';
  var routeMembers=new Map();
  var params=new URLSearchParams(location.search);
  var diagramOrder=['discovery_mining','generation_design','property_prediction','optimization','structure_interactions','experimental_feedback','evaluation_resources'];
  var expanded=false;
  var ui={
    taskView:['研究任务','Tasks'],mapView:['文献地图','Map'],matrixView:['技术矩阵','Methods'],
    tasksTitle:['研究任务','Research tasks'],papersTitle:['相关文献','Related papers'],
    openLibrary:['该主题全部文献','All papers on this topic'],matrixTitle:['技术路线矩阵','Method matrix'],
    matrixCaption:['研究任务与技术路线的交叉计数，同一研究可采用多种方法。','Studies by task and method. A study can use several methods.'],
    routes:['技术路线说明','Method definitions'],guide:['综述写作与证据评估','Review writing and evidence'],
    compareTitle:['比较维度','What to compare'],outline:['综述提纲','Review outline'],
    evidenceTitle:['证据层级','Levels of evidence'],readingTitle:['推荐阅读','Suggested reading']
  };
  function language(){return window.RadarI18n&&window.RadarI18n.lang()==='en'?'en':'zh';}
  function L(zh,en){return language()==='en'?en:zh;}
  function B(value){if(!value)return '';return typeof value==='string'?value:value[language()]||value.zh||value.en||'';}
  function $(selector){return root.querySelector(selector);}
  function node(tag,className,text){var el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;}
  function countText(n){return L(n+' 篇',n+(n===1?' paper':' papers'));}
  function localURL(path,filters){var query=new URLSearchParams({lang:language()});Object.keys(filters||{}).forEach(function(k){if(filters[k])query.set(k,filters[k]);});return path+'?'+query.toString();}
  function paperURL(p){return localURL('papers.html',{paper:p.id});}
  function sourceURL(p){var value=p.doi?'https://doi.org/'+p.doi:(p.sources&&p.sources[0]&&p.sources[0].url);try{var u=new URL(value);return u.protocol==='https:'?u.href:null;}catch(_){return null;}}
  function taskById(id){return data.tasks.find(function(t){return t.id===id;});}
  function familyById(id){return data.families.find(function(f){return f.id===id;});}
  function taskName(id){var t=taskById(id);return t?B(t.label):id;}
  function taskRecords(id){return papers.filter(function(p){return p.primary_category===id;});}
  function familyRecords(id,task){var members=routeMembers.get(id)||new Set();return papers.filter(function(p){return members.has(p.id)&&(!task||p.primary_category===task);});}
  function studies(){return selectedFamily?familyRecords(selectedFamily,selectedTask):taskRecords(selectedTask);}
  function syncURL(){var url=new URL(location.href);url.searchParams.set('task',selectedTask);if(selectedFamily)url.searchParams.set('family',selectedFamily);else url.searchParams.delete('family');history.replaceState(null,'',url);}
  function preserveFocus(render){var active=document.activeElement;var id=active&&root.contains(active)?active.id:'';render();if(id){var replacement=document.getElementById(id);if(replacement&&replacement!==active)replacement.focus({preventScroll:true});}}
  // Views live in the URL so the map and matrix can be bookmarked.
  var viewLinks=Array.from(root.querySelectorAll('.atlas-views a'));
  function showView() {
    var selected=viewLinks.find(link=>link.hash===location.hash)||viewLinks[0];
    viewLinks.forEach(function(link){
      var active=link===selected;
      if(active)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
      $(link.hash).closest('section').hidden=!active;
    });
  }
  function navigateView(hash) {
    if(location.hash!==hash){
      var url=new URL(location.href);url.hash=hash;
      history.pushState(null,'',url);
    }
    showView();
  }
  viewLinks.forEach(function(link){
    link.addEventListener('click',function(event){
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
      event.preventDefault();navigateView(link.hash);
    });
  });
  window.addEventListener('hashchange',showView);
  showView();
  function choose(task,family,scroll){
    expanded=false;selectedTask=task;selectedFamily=family||'';
    if(scroll)navigateView('#atlas-workbench');
    syncURL();preserveFocus(renderWorkbench);renderMatrix();
    if(scroll){
      $('#atlas-task-'+task).focus({preventScroll:true});
      root.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    }
  }
  function heatLevel(n) {
    return n<=5 ? n : n<9 ? 6 : n<12 ? 7 : 8;
  }
  function topicColor(task) {
    return window.SITE_CONFIG.categories[task.id]?.color || task.color;
  }
  function renderMap(){
    var records=catalog.papers;
    var dates=records.map(p=>p.year);
    var first=Math.min(...dates),last=Math.max(...dates);
    var years=Array.from({length:last-first+1},(_,i)=>first+i);
    var counts=window.CatalogCore.counts(records,diagramOrder,years);
    var grid=$('#heatmap');
    grid.style.setProperty('--year-count',years.length);
    grid.replaceChildren(node('span','heat-year',L('研究主题','Topic')));
    years.forEach(year=>grid.appendChild(node('span','heat-year',String(year))));
    diagramOrder.forEach(function(id){
      var task=taskById(id);
      var label=node('a','heat-row-label',B(task.nav_label||task.label));
      label.href=localURL('papers.html',{category:id});label.title=B(task.label);
      grid.appendChild(label);
      years.forEach(function(year){
        var n=counts[id][year];
        var cell=node(n?'a':'span','heat-cell',n?String(n):'–');
        cell.dataset.count=String(n);cell.dataset.heat=String(heatLevel(n));
        cell.dataset.category=id;cell.dataset.year=String(year);
        if(n)cell.href=localURL('papers.html',{category:id,year:year});
        cell.setAttribute('aria-label',B(task.label)+' · '+year+' · '+countText(n));
        grid.appendChild(cell);
      });
    });
    $('#map-count').textContent=L('全部文献 · '+records.length+' 篇','All papers · '+records.length);
  }
  function staticCopy(){
    root.querySelectorAll('[data-atlas-ui]').forEach(function(el){var pair=ui[el.dataset.atlasUi];if(pair)el.textContent=L(pair[0],pair[1]);});
    if(!data)return;
    root.querySelectorAll('[data-atlas-copy]').forEach(function(el){el.textContent=B(data[el.dataset.atlasCopy]);});
    $('#atlas-task-nav').setAttribute('aria-label',L('研究任务','Research tasks'));
    $('#atlas-family-filters').setAttribute('aria-label',L('技术路线筛选','Technical route filters'));
    root.querySelector('.atlas-matrix-scroll').setAttribute('aria-label',L('可横向滚动的技术路线矩阵','Horizontally scrollable technical-route matrix'));
  }
  function renderTasks(){
    $('#task-count').textContent=L('研究与资源 · '+papers.length+' 篇','Research & resources · '+papers.length);
    var nav=$('#atlas-task-nav');nav.replaceChildren();
    diagramOrder.forEach(function(id){var task=taskById(id);if(!task)return;var button=node('button','atlas-task-button');button.type='button';button.id='atlas-task-'+id;button.dataset.task=id;button.setAttribute('aria-pressed',String(id===selectedTask));button.setAttribute('aria-controls','atlas-task-panel atlas-paper-list');button.style.setProperty('--atlas-topic',topicColor(task));button.append(node('span','atlas-task-name',B(task.nav_label||task.label)),node('span','atlas-task-count',String(taskRecords(id).length)));button.addEventListener('click',function(){choose(id,'',false);});nav.appendChild(button);});
  }
  function renderTaskDetail(){
    var task=taskById(selectedTask),panel=$('#atlas-task-panel');
    var keepOpen=panel.dataset.task===selectedTask && !!panel.querySelector('details[open]');
    panel.dataset.task=selectedTask;panel.replaceChildren();panel.style.setProperty('--atlas-topic',topicColor(task));
    var title=node('h3','',B(task.question));title.id='atlas-task-title';
    var io=node('dl','atlas-io');
    [[L('输入','Input'),task.inputs],[L('输出','Output'),task.outputs]].forEach(function(pair){var group=node('div','');group.append(node('dt','',pair[0]),node('dd','',B(pair[1])));io.appendChild(group);});
    var focus=node('p','atlas-task-focus',B(task.comparison_focus));
    var extra=node('details','atlas-extra');
    extra.open=keepOpen;
    extra.append(node('summary','',L('比较重点与局限','Comparison and limitations')),focus,node('p','atlas-task-boundary',B(task.boundary)));
    panel.append(title,io,extra);
    $('#atlas-category-link').href=localURL('papers.html',{category:selectedTask,type:'research'});
  }
  function renderFamilyFilters(){
    var select=$('#atlas-family-filters');
    select.replaceChildren(new Option(L('全部技术路线','All methods'),''));
    data.families.forEach(function(family){
      var total=familyRecords(family.id,selectedTask).length;
      if(total||selectedFamily===family.id) select.add(new Option(B(family.label)+' ('+total+')',family.id));
    });
    select.value=selectedFamily;
    select.onchange=function(){choose(selectedTask,select.value,false);};
  }
  function renderPapers(){
    var group=studies().slice().sort(function(a,b){return b.year-a.year||a.short_name.localeCompare(b.short_name);});
    var label=taskName(selectedTask)+(selectedFamily?' / '+B(familyById(selectedFamily).label):'');
    $('#atlas-result-status').textContent=label+L('：显示 '+countText(group.length),' — '+countText(group.length));
    var list=$('#atlas-paper-list');list.replaceChildren();
    var more=$('#atlas-more');
    more.hidden=group.length<=5;
    more.setAttribute('aria-expanded',String(expanded));
    more.textContent=expanded?L('收起','Show less'):L('展开其余 '+(group.length-5)+' 篇','Show '+(group.length-5)+' more');
    more.onclick=function(){expanded=!expanded;renderPapers();if(!expanded)$('#atlas-paper-list').scrollIntoView({block:'start'});};
    if(!group.length){var empty=node('div','atlas-empty');empty.appendChild(node('p','',L('本库暂未配置这个组合的研究条目，可清除技术路线筛选查看整个任务。','No study is mapped to this combination here. Clear the route filter to browse the task.')));var reset=node('button','',L('查看此任务的全部文献','Show all papers for this task'));reset.type='button';reset.id='atlas-empty-reset';reset.addEventListener('click',function(){choose(selectedTask,'',false);});empty.appendChild(reset);list.appendChild(empty);return;}
    group.slice(0,expanded?group.length:5).forEach(function(paper){var item=node('article','atlas-paper-entry');item.dataset.paperId=paper.id;
      var year=node('div','atlas-paper-year',String(paper.year));
      var body=node('div','atlas-paper-body'),heading=node('h4',''),link=node('a','',paper.title);link.href=paperURL(paper);heading.appendChild(link);
      body.append(heading,node('p','atlas-paper-meta',paper.venue+(paper.publication_status==='preprint'?L(' · 预印本',' · Preprint'):'')));
      var source=sourceURL(paper);var entry=node('a','atlas-paper-source','↗');entry.href=source||paperURL(paper);if(source){entry.target='_blank';entry.rel='noopener noreferrer';}entry.setAttribute('aria-label',L('打开 '+paper.short_name+' 的原始来源','Open the original source for '+paper.short_name));
      item.append(year,body,entry);list.appendChild(item);
    });
  }
  function renderWorkbench(){renderTasks();renderTaskDetail();renderFamilyFilters();renderPapers();}
  function kindName(kind){return kind==='control'?L('设计策略','Design strategy'):L('模型与表示','Models and representations');}
  function renderMatrix(){
    var table=$('#atlas-matrix');var caption=table.querySelector('caption');table.replaceChildren();if(caption)table.appendChild(caption);
    var head=node('thead',''),header=node('tr','');var corner=node('th','',L('技术路线 / 主要任务','Technical route / primary task'));corner.scope='col';header.appendChild(corner);
    data.tasks.forEach(function(task){var th=node('th','',B(task.nav_label||task.label));th.scope='col';th.title=B(task.label);th.setAttribute('aria-label',B(task.label));header.appendChild(th);});head.appendChild(header);table.appendChild(head);
    var body=node('tbody','');
    data.families.forEach(function(family){var row=node('tr',''),heading=node('th','');heading.scope='row';var route=node('button','',B(family.label));route.id='atlas-route-'+family.id;route.type='button';route.title=B(family.description);route.addEventListener('click',function(){choose(selectedTask,family.id,true);});heading.appendChild(route);row.appendChild(heading);
      data.tasks.forEach(function(task){var td=node('td',''),n=familyRecords(family.id,task.id).length;
        if(n){var cell=node('button','atlas-matrix-cell',String(n));cell.dataset.heat=String(heatLevel(n));cell.id='atlas-cell-'+family.id+'-'+task.id;cell.type='button';cell.setAttribute('aria-pressed',String(family.id===selectedFamily&&task.id===selectedTask));cell.setAttribute('aria-label',B(family.label)+' / '+B(task.label)+' / '+countText(n));cell.title=L('查看对应文献','Explore these papers');cell.addEventListener('click',function(){choose(task.id,family.id,true);});td.appendChild(cell);}else{var blank=node('span','atlas-matrix-empty','—');blank.setAttribute('aria-label',L('本库暂无明确映射','No explicit mapping in this collection'));td.appendChild(blank);}row.appendChild(td);
      });body.appendChild(row);
    });table.appendChild(body);
    var mapped=new Set();routeMembers.forEach(function(set){set.forEach(function(id){if(paperById.has(id)&&papers.some(function(p){return p.id===id;}))mapped.add(id);});});
    $('#atlas-mapping-count').textContent=L('已整理 '+mapped.size+' 篇的技术路线','Technical routes mapped for '+mapped.size+' papers');
  }
  function renderRouteDescriptions(){var box=$('#atlas-route-explanation');box.replaceChildren();data.families.forEach(function(family){var item=node('div','atlas-route-description'),title=node('h3','',B(family.label));title.appendChild(node('span','',kindName(family.kind)));item.append(title,node('p','',B(family.description)));box.appendChild(item);});}
  function renderComparison(){var box=$('#atlas-comparison-list');box.replaceChildren();data.comparison_dimensions.forEach(function(dimension){var row=node('div','atlas-comparison-row');row.append(node('dt','',B(dimension.label)),node('dd','',B(dimension.question)));box.appendChild(row);});}
  function renderEvidence(){var box=$('#atlas-evidence-grid');box.replaceChildren();data.evidence_levels.forEach(function(level){var item=node('div','atlas-evidence-item');item.append(node('h3','',B(level.label)),node('p','',B(level.question)));box.appendChild(item);});}
  function renderReading(){var box=$('#atlas-reading-paths');box.replaceChildren();data.reading_paths.forEach(function(path){var row=node('div','atlas-reading-path'),intro=node('div',''),links=node('div','atlas-reading-papers');intro.append(node('h3','',B(path.label)),node('p','',B(path.description)));
      if(path.target==='reviews'){var reviewLink=node('a','',L('浏览综述导读','Explore review guides'));reviewLink.href=localURL('reviews.html');links.appendChild(reviewLink);}else{(path.paper_ids||[]).forEach(function(id,index){var paper=paperById.get(id);if(!paper)return;if(index){var separator=node('span','atlas-reading-separator','→');separator.setAttribute('aria-hidden','true');links.appendChild(separator);}var link=node('a','',paper.title);link.href=paperURL(paper);link.setAttribute('aria-label',paper.short_name+' / '+paper.year+' / '+taskName(paper.primary_category));links.appendChild(link);});}
      row.append(intro,links);box.appendChild(row);
    });}
  function renderAll(){preserveFocus(function(){staticCopy();renderWorkbench();renderMap();renderMatrix();renderRouteDescriptions();renderComparison();renderEvidence();renderReading();});}
  function error(){hasFailed=true;var box=$('#atlas-loading');box.hidden=false;box.replaceChildren(node('p','',L('设计图谱暂时无法载入，可先进入文献库。','The design atlas could not load. Continue with the paper library.')));var link=node('a','',L('打开文献库','Open the paper library'));link.href=localURL('papers.html');box.appendChild(link);}
  function sameOriginJSON(path){var url=new URL(path,document.baseURI);if(url.origin!==location.origin)throw new Error('Atlas data must be same-origin');url.searchParams.set('v','20261214-jade');return fetch(url.href,{cache:'no-cache',credentials:'same-origin'}).then(function(r){if(!r.ok)throw new Error('Atlas data unavailable');return r.json();});}
  staticCopy();$('#atlas-loading').textContent=L('正在整理设计图谱…','Loading the design atlas…');
  Promise.all([sameOriginJSON('data/atlas.json'),sameOriginJSON((window.SITE_CONFIG&&window.SITE_CONFIG.dataUrl)||'data/papers.json')]).then(function(result){
    data=result[0];catalog=result[1];
    if(!data||!Array.isArray(data.tasks)||!Array.isArray(data.families)||!catalog||!Array.isArray(catalog.papers))throw new Error('Invalid atlas data');
    paperById=new Map(catalog.papers.map(function(p){return[p.id,p];}));
    papers=catalog.papers.filter(function(p){return !p.article_type||p.article_type==='research';});
    data.families.forEach(function(family){routeMembers.set(family.id,new Set(family.paper_ids||[]));});
    selectedTask=taskById(params.get('task'))?params.get('task'):data.default_task;
    selectedFamily=familyById(params.get('family'))?params.get('family'):'';
    renderAll();$('#atlas-loading').hidden=true;$('#atlas-content').hidden=false;
  }).catch(function(){error();});
  window.addEventListener('radar-language-change',function(){if(data&&catalog)renderAll();else if(hasFailed){staticCopy();error();}else{staticCopy();$('#atlas-loading').textContent=L('正在整理设计图谱…','Loading the design atlas…');}});
  window.addEventListener('popstate',function(){showView();if(!data)return;var p=new URLSearchParams(location.search);expanded=false;selectedTask=taskById(p.get('task'))?p.get('task'):data.default_task;selectedFamily=familyById(p.get('family'))?p.get('family'):'';renderAll();});
}());
