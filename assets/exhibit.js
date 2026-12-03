/* Default to the molecular structure; the curated research view is optional. */
(function(){
  'use strict';
  var buttons=Array.from(document.querySelectorAll('[data-exhibit]'));
  if(!buttons.length)return;
  var current='molecule';
  function select(name,updateURL){
    current=name==='research'?'research':'molecule';
    buttons.forEach(function(button){var active=button.dataset.exhibit===current;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;});
    if(window.PeptideMolecule)window.PeptideMolecule.setVisible(current==='molecule');
    if(window.PeptideYearPanel)window.PeptideYearPanel.setVisible(current==='research');
    if(updateURL){var url=new URL(location.href);url.searchParams.set('exhibit',current);history.replaceState(null,'',url);}
  }
  buttons.forEach(function(button,index){
    button.addEventListener('click',function(){select(button.dataset.exhibit,true);});
    button.addEventListener('keydown',function(event){
      var next;
      if(event.key==='ArrowRight'||event.key==='ArrowLeft')next=(index+1)%buttons.length;
      else if(event.key==='Home')next=0;else if(event.key==='End')next=buttons.length-1;else return;
      event.preventDefault();buttons[next].focus();select(buttons[next].dataset.exhibit,true);
    });
  });
  window.addEventListener('popstate',function(){select(new URL(location.href).searchParams.get('exhibit'),false);});
  select(new URL(location.href).searchParams.get('exhibit'),false);
}());
