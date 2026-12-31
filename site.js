(function(){
var pages=[].slice.call(document.querySelectorAll('.page')),home=document.getElementById('home');
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function show(first){
  var id=location.hash.slice(1),el=id&&document.getElementById(id);
  if(id==='main'){document.getElementById('main').focus();return;}
  var page=el?(el.closest('.page')||null):home;
  if(id==='contact')page=pages.filter(function(p){return !p.hidden})[0]||home;
  if(!page)page=home;
  var changed=page.hidden;
  function swap(){
    pages.forEach(function(p){p.hidden=p!==page});
    document.title=page===home?'Ksusha Gotham, visual designer':page.dataset.title+', Ksusha Gotham';
    document.querySelectorAll('.bar nav a').forEach(function(a){
      if(a.hash==='#'+id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    var target=el&&el!==page&&el!==home;
    if(target)el.scrollIntoView({behavior:changed||first?'instant':'auto'});
    else window.scrollTo({top:0,behavior:'instant'});
    if(changed&&!first&&page!==home){var h=page.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});}
    progress();
  }
  if(changed&&!first&&!still&&document.startViewTransition)document.startViewTransition(swap);else swap();
}
var bar=document.querySelector('.thread i');
function progress(){var m=document.documentElement.scrollHeight-innerHeight;bar.style.clipPath='inset(0 '+(100-(m>0?scrollY/m*100:0))+'% 0 0)';}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);
addEventListener('hashchange',function(){if(dlg.open)dlg.close();show(false)});

var btns=document.querySelectorAll('.filters button');
btns.forEach(function(b){b.addEventListener('click',function(){
  var f=b.dataset.f,n=0;
  btns.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  document.querySelectorAll('.wall figure').forEach(function(g){var on=f==='all'||g.dataset.kind===f;g.hidden=!on;if(on)n++});
  document.getElementById('count').textContent=n+' pieces shown';progress();
})});

var dlg=document.getElementById('big'),img=document.getElementById('bigimg'),cap=document.getElementById('bigcap'),set=[],at=0;
function draw(){var a=set[at],p=a.querySelector('img'),c=a.parentNode.querySelector('figcaption');img.src=a.getAttribute('href');img.alt=p.alt;cap.textContent=c?c.textContent:'';}
function step(d){at=(at+d+set.length)%set.length;draw();}
if(dlg.showModal){
  document.addEventListener('click',function(e){
    var a=e.target.closest('a.zoom');
    if(a){e.preventDefault();set=[].slice.call(a.closest('.page').querySelectorAll('figure:not([hidden]) a.zoom'));at=set.indexOf(a);draw();dlg.showModal();return;}
    var s=e.target.closest('[data-step]');if(s)step(+s.dataset.step);
    if(e.target===dlg||e.target.closest('[data-close]'))dlg.close();
  });
  dlg.addEventListener('keydown',function(e){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
}
if(still)document.querySelectorAll('video').forEach(function(v){v.pause()});
show(true);
})();
