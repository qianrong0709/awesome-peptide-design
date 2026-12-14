(function(){
  'use strict';
  var root=document.getElementById('reviews-hub');if(!root)return;
  var papers=[],scope=new URL(location.href).searchParams.get('scope')||'all',query='',failed=false;
  var scopes={all:['全部','All'],landscape:['全景与转化','Landscape'],antimicrobial:['膜活性与抗菌肽','Membrane-active & AMPs'],generative:['生成与模型','Generative models'],cyclic:['环肽与结构','Cycles & structure'],evaluation:['资源与评价','Data & evaluation']};
  function en(){return window.RadarI18n.lang()==='en';}function L(a,b){return en()?b:a;}function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function link(id){return 'papers.html?lang='+window.RadarI18n.lang()+'&paper='+encodeURIComponent(id);}
  function render(){
    var search=document.getElementById('review-search');search.placeholder=L('搜索综述、主题或 DOI…','Search reviews, topics or DOI…');
    document.getElementById('review-scopes').setAttribute('aria-label',L('综述主题','Review topics'));
    var holder=document.getElementById('review-scopes'),focused=document.activeElement&&document.activeElement.dataset.reviewScope;
    holder.innerHTML=Object.keys(scopes).map(function(k){return '<button type="button" data-review-scope="'+k+'" aria-pressed="'+(scope===k)+'">'+scopes[k][en()?1:0]+'</button>';}).join('');
    if(focused){var b=holder.querySelector('[data-review-scope="'+focused+'"]');if(b)b.focus({preventScroll:true});}
    var tokens=query.trim().toLowerCase().split(/\s+/).filter(Boolean),selected=papers.filter(function(p){var text=[p.title,p.short_name,p.doi,p.venue,p.relevance_note,p.translations.en.relevance_note].concat(p.tags).join(' ').toLowerCase();return(scope==='all'||(p.review_scope||'landscape')===scope)&&tokens.every(function(t){return text.includes(t);});});
    document.getElementById('review-count').textContent=failed?L('数据暂不可用','Catalogue unavailable'):L(selected.length+' 篇',selected.length+(selected.length===1?' paper':' papers'));
    document.getElementById('review-list').innerHTML=selected.map(function(p){
      var kind=p.publication_format==='book_chapter'?L('综述性书章','Review chapter'):p.article_type==='perspective'?L('观点','Perspective'):'';
      var meta=[p.year,p.venue,kind].filter(Boolean).map((v,i)=>i?esc(v):'<time>'+esc(v)+'</time>').join(' · ');
      return `<article class="review-row">
        <h2><a href="${link(p.id)}">${esc(p.title)} <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg></a></h2>
        <p class="paper-meta">${meta}</p>
        <p class="review-description">${esc(en()?p.translations.en.relevance_note:p.relevance_note)}</p>
      </article>`;
    }).join('')||'<p class="review-empty">'+(failed?L('综述暂时无法加载。','Reviews unavailable.'):L('没有匹配的综述。','No matching reviews.'))+'</p>';
    window.RadarI18n.apply();
  }
  document.getElementById('review-scopes').addEventListener('click',function(e){var b=e.target.closest('[data-review-scope]');if(!b)return;scope=b.dataset.reviewScope;var u=new URL(location.href);if(scope==='all')u.searchParams.delete('scope');else u.searchParams.set('scope',scope);history.replaceState(null,'',u);render();});
  document.getElementById('review-search').addEventListener('input',function(e){query=e.target.value;render();});
  window.addEventListener('radar-language-change',render);
  if(!scopes[scope])scope='all';
  render();fetch(window.SITE_CONFIG.dataUrl,{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('Catalogue unavailable');return r.json();}).then(function(d){papers=d.papers.filter(function(p){return ['review','perspective'].includes(p.article_type);}).sort(function(a,b){return b.year-a.year||a.id.localeCompare(b.id);});render();}).catch(function(){failed=true;render();});
}());
