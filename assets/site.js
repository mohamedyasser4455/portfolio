(function(){
var d=document;d.documentElement.classList.add('js');
var lb=d.getElementById('lb'),im=lb.querySelector('img'),cp=lb.querySelector('p'),set=[],cur=0;
function show(i){cur=(i+set.length)%set.length;var c=set[cur];im.src=c.dataset.full;cp.textContent=c.querySelector('figcaption').innerText.replace(/\n/g,' — ')+'  ('+(cur+1)+' / '+set.length+')';}
function open(c){set=[].slice.call(d.querySelectorAll('.card[data-g="'+c.dataset.g+'"]'));show(set.indexOf(c));lb.classList.add('on');}
d.querySelectorAll('.card[data-full]').forEach(function(c){c.addEventListener('click',function(){open(c)});c.addEventListener('keydown',function(e){if(e.key==='Enter')open(c)})});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('x'))lb.classList.remove('on')});
lb.querySelector('.p').addEventListener('click',function(){show(cur-1)});lb.querySelector('.n').addEventListener('click',function(){show(cur+1)});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
d.querySelectorAll('.chip').forEach(function(b){b.addEventListener('click',function(){d.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on')});b.classList.add('on');var f=b.dataset.f;
 d.querySelectorAll('[data-tags]').forEach(function(el){var ok=f==='all'||el.dataset.tags.split(' ').indexOf(f)>-1;el.classList.toggle('hide',!ok);if(ok)el.classList.add('in')})})});
var bg=d.querySelector('.burger'),ln=d.querySelector('nav .links');bg.addEventListener('click',function(){var o=ln.classList.toggle('open');bg.setAttribute('aria-expanded',o)});ln.addEventListener('click',function(e){if(e.target.tagName==='A')ln.classList.remove('open')});
var tt=d.querySelector('.totop');window.addEventListener('scroll',function(){tt.classList.toggle('on',window.scrollY>700)},{passive:true});
var rvs=[].slice.call(d.querySelectorAll('.rv'));function rev(){var h=window.innerHeight;rvs=rvs.filter(function(el){var r=el.getBoundingClientRect();if(r.top<h*0.94&&r.bottom>0){el.classList.add('in');return false}return true})}rev();window.addEventListener('scroll',rev,{passive:true});window.addEventListener('resize',rev);window.addEventListener('load',rev);
if('IntersectionObserver' in window){
 var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v.play().catch(function(){})}else{v.pause()}})},{threshold:.4});d.querySelectorAll('video').forEach(function(v){vo.observe(v)});
 var secs=[].slice.call(d.querySelectorAll('main section, #contact')),links=[].slice.call(d.querySelectorAll('nav .links a'));var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){so.observe(s)});
}
})();