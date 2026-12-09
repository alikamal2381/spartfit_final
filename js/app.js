(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function sw(el,a,b){if(el){el.classList.remove(a);el.classList.add(b)}}
/* header */
var hd=$('header'),HT='bg-transparent py-5',HS='bg-ink-950/90 py-3 shadow-lg shadow-black/20 backdrop-blur-xl'.split(' ');
function onScroll(){var s=window.scrollY>40||document.body.hasAttribute('data-solid');if(!hd)return;if(s){hd.classList.remove('bg-transparent','py-5');HS.forEach(function(c){hd.classList.add(c)})}else{HS.forEach(function(c){hd.classList.remove(c)});hd.classList.add('bg-transparent','py-5')}}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -5% 0px'});
$$('.reveal').forEach(function(el){io.observe(el)});
/* hero slider */
var hero=$('section[aria-roledescription="carousel"]');
if(hero){var slides=$$(':scope > div.absolute.inset-0',hero).filter(function(d){return $('img',d)}),tabs=$$('[role="tab"]',hero),cur=-1,timer,DUR=6000;
function show(i){cur=i;slides.forEach(function(s,k){sw(s,k===i?'opacity-0':'opacity-100',k===i?'opacity-100':'opacity-0')});
tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i);t.style.color=k===i?'#fff':'';var b=$('span span',t);if(b){b.style.animation='none';b.style.transition='none';b.style.width='0%';if(k===i){void b.offsetWidth;b.style.transition='width '+DUR+'ms linear';b.style.width='100%'}else if(k<i){b.style.width='0%'}}})}
function start(){clearInterval(timer);timer=setInterval(function(){show((cur+1)%slides.length)},DUR)}
tabs.forEach(function(t,k){t.addEventListener('click',function(){show(k);start()})});
show(0);start()}
/* services hover */
var ol=$('ol.divide-y'),panel=ol&&ol.parentNode.querySelector('div.relative.aspect-\\[4\\/5\\]');
if(ol&&panel){var lis=$$('li',ol),imgs=$$('img',panel),h3=$('h3',panel),pp=$('p',panel);
function act(i){lis.forEach(function(li,k){var t=$('span.block.font-display',li),n=$('span.tabular-nums',li);
if(t){if(k===i){t.classList.add('translate-x-2','text-white');t.classList.remove('text-white/60')}else{t.classList.remove('translate-x-2','text-white');t.classList.add('text-white/60')}}
if(n){if(k===i){n.classList.add('text-brand-400');n.classList.remove('text-white/40')}else{n.classList.remove('text-brand-400');n.classList.add('text-white/40')}}});
imgs.forEach(function(im,k){im.className=im.className.replace(/scale-\d+/,k===i?'scale-100':'scale-105').replace(/opacity-\d+/,k===i?'opacity-100':'opacity-0')});
var li=lis[i];h3.textContent=$('span.block.font-display',li).textContent;pp.textContent=$('span.lg\\:hidden',li).textContent}
lis.forEach(function(li,k){li.addEventListener('mouseenter',function(){act(k)});li.addEventListener('focusin',function(){act(k)})});}
/* FAQ accordion */
var qs=$$('button[aria-controls][aria-expanded]').filter(function(b){return b.id&&/-q$/.test(b.id)});
function setOpen(b,open){var p=document.getElementById(b.getAttribute('aria-controls'));b.setAttribute('aria-expanded',open);if(!p)return;
p.className=p.className.replace(/grid-rows-\[[01]fr\]/,open?'grid-rows-[1fr]':'grid-rows-[0fr]').replace(/opacity-(0|100)/,open?'opacity-100':'opacity-0');
var ic=$('span',b);if(ic)ic.style.transform=open?'rotate(45deg)':''}
qs.forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';qs.forEach(function(x){setOpen(x,false)});setOpen(b,!o)})});
/* mobile menu */
var mb=$('button[aria-controls="mobile-menu"]'),mm=$('#mobile-menu');
if(mb&&mm){function tog(o){mb.setAttribute('aria-expanded',o);mm.setAttribute('aria-hidden',!o);['pointer-events-none','invisible','opacity-0'].forEach(function(c){mm.classList[o?'remove':'add'](c)});document.body.style.overflow=o?'hidden':'';$$('li',mm).forEach(function(li,k){li.classList.toggle('opacity-0',!o);li.classList.toggle('-translate-x-6',!o);li.classList.toggle('opacity-100',o);li.style.transitionDelay=o?(120+k*70)+'ms':'0ms'});
var ic=$('svg',mb);if(ic)ic.innerHTML=o?'<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>':'<path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path>'}
mb.addEventListener('click',function(){tog(mb.getAttribute('aria-expanded')!=='true')});$$('a',mm).forEach(function(a){a.addEventListener('click',function(){tog(false)})});}
/* stat counters */
var T={'Projects Delivered':[250,'+'],'Years Experience':[10,'+'],'Client Satisfaction':[98,'%'],'Skilled Craftsmen':[60,'+']};
$$('dl > div').forEach(function(d){var dt=$('dt',d),sp=$('dd span',d);if(!dt||!sp)return;var t=T[dt.textContent.trim()];if(!t)return;
var co=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;co.disconnect();var s=null;function f(ts){s=s||ts;var p=Math.min((ts-s)/1800,1),e=1-Math.pow(1-p,3);sp.textContent=Math.round(t[0]*e)+t[1];if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)},{threshold:.4});co.observe(d)});
if(!CAR&&location.hash.length>1){setTimeout(function(){go(location.hash.slice(1))},300)}
/* in-page links: keep "#" from jumping */
/* section ids + link routing */
var MAP={'What We Do':'services','Portfolio':'projects','Why Sparkfit':'why','Our Process':'process','Testimonials':'testimonials','FAQ':'faq','Work With Us':'contact'};
$$('section').forEach(function(s){var e=$('.eyebrow',s);if(e){var id=MAP[e.textContent.trim()];if(id&&!document.getElementById(id))s.id=id}});
var about=document.getElementById('intro');if(about)about.id='about';
var svc=['villa renovation','interior fit-out','kitchen design & build','bathroom remodeling','custom joinery','commercial fit-out','all services','services'];
function target(t){t=t.replace(/\s+/g,' ').trim().toLowerCase();
if(t==='home'||t==='sparkfit')return 'top';
if(t==='about'||t.indexOf('more about')===0)return 'about';
if(svc.indexOf(t)>-1)return 'services';
if(t==='projects'||t.indexOf('explore')===0||t.indexOf('view project')>-1||t.indexOf('all projects')>-1)return 'projects';
if(t==='careers')return 'careers';
if(t==='contact'||t.indexOf('quote')>-1||t.indexOf('start your project')===0||t.indexOf('consultation')>-1||t.indexOf('contact us')===0)return 'contact';
return null}
var CAR=document.body.hasAttribute('data-careers'),PRE=location.pathname.indexOf('/js/')>-1?'':'';
function go(id){if(id==='careers.html'){location.href='careers.html';return}if(CAR){location.href='index.html'+(id==='top'?'':'#'+id);return}var el=id==='top'?document.body:document.getElementById(id);if(!el)return;var y=id==='top'?0:el.getBoundingClientRect().top+window.scrollY-70;window.scrollTo({top:y,behavior:'smooth'})}
$$('a[href="#"]').forEach(function(a){
if($('.lucide-instagram',a)){a.href='https://www.instagram.com/sparkfitsuae';a.target='_blank';a.rel='noopener';return}
a.addEventListener('click',function(e){e.preventDefault();var t=(a.querySelector('img[alt="Sparkfit"]')?'top':null)||target(a.textContent)||(a.closest('footer')?null:null);if(!t){var c=a.closest('li');if(c&&c.parentNode===ol)t='services'}if(!t&&a.querySelector('h3'))t='projects';if(t)go(t)})});
})();
