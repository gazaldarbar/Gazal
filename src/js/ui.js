(function(){
'use strict';
var R=document.documentElement.dataset.root||'',$=function(s,p){return (p||document).querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
/* sounds: cached on first touch */
var cache={},files=['piano','guitar-low-e','guitar-a','guitar-d','guitar-g','guitar-b','guitar-high-e','tabla-bass-deep','tabla-bass-short','tabla-high-ring','tabla-high-sharp'].slice(1);
window.gdSound=function(f){var u=R+f;cache[u]=cache[u]||new Audio(u);return cache[u].cloneNode()};
var studio=['piano','interactive-tabla','guitar'].map(function(i){return document.getElementById(i)});
studio.forEach(function(x){x.addEventListener('touchstart',load,{once:true,passive:true});x.addEventListener('pointerenter',load,{once:true})});
var loaded;function load(){if(loaded)return;loaded=1;files.forEach(function(n){window.gdSound('Sounds/'+n+'.mp3').load()})}
/* reveals */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}})},{threshold:.1});
$$('.reveal-word,.eyebrow,.section-title,.stat-item').forEach(function(e){if(!e.classList.contains('reveal-word'))e.classList.add('rise');io.observe(e)});
/* counters */
var st=$('#statsBar');new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();$$('.stat-number').forEach(function(el){var s;requestAnimationFrame(function f(t){s=s||t;var p=Math.min((t-s)/1600,1);el.textContent=Math.round(+el.dataset.count*(1-Math.pow(1-p,3)))+el.dataset.suffix;if(p<1)requestAnimationFrame(f)})})}).observe(st);
function press(g,fn){$('#'+g).addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(this.children,function(c){c.setAttribute('aria-pressed',c===b)});fn(b.dataset.f)})}
press('courseChips',function(f){$$('.course-card').forEach(function(c){c.hidden=f!=='all'&&c.dataset.cat!==f;c.classList.add('in-view')})});
/* course popup */
var cd=$('#courseDialog');
var d_body=document.body,from,still=matchMedia('(prefers-reduced-motion: reduce)').matches,cimg=$('img',cd);
function frames(){var a=from.getBoundingClientRect(),b=cd.getBoundingClientRect();return[{transform:'translate3d('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px,0) scale('+a.width/b.width+','+a.height/b.height+')',opacity:0},{opacity:1,offset:.35},{transform:'translate3d(0,0,0) scale(1,1)',opacity:1}]}
function shut(){var done=function(){cd.close()};if(still||!cd.animate)return done();cd.animate([{transform:'none',opacity:1},{transform:'translate3d(0,24px,0) scale(.94)',opacity:0}],{duration:220,easing:'ease-in',fill:'forwards'}).onfinish=function(){done();cd.getAnimations().forEach(function(a){a.cancel()})}}
$$('.course-card').forEach(function(c){
 var src=R+'images/courses/course'+c.dataset.course+'.webp';
 c.addEventListener('pointerdown',function(){new Image().src=src},{passive:true});
 function open(){var t=$('h3',c).textContent;from=c;$('h2',cd).textContent=t;$('p',cd).textContent=$('p',c).textContent;cimg.src=src;cimg.alt=t;$('a',cd).href='https://wa.me/919847310800?text='+encodeURIComponent('Hello Gazal Darbar, I would like to know about the '+t+' course.');d_body.classList.add('popup');var shown=false;function show(){if(shown)return;shown=true;cd.showModal();cd.scrollTop=0;c.style.visibility='hidden';
  if(!still&&cd.animate){cd.animate(frames(),{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'});[].slice.call(cd.querySelectorAll('img,h2,p,a')).forEach(function(e,i){e.animate([{opacity:0,transform:'translate3d(0,10px,0)'},{opacity:1,transform:'none'}],{duration:320,delay:130+i*45,easing:'ease-out',fill:'backwards'})})}}
  (cimg.decode?cimg.decode():Promise.resolve()).then(show,show);setTimeout(show,180)}
 c.onclick=open;c.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}});
cd.addEventListener('cancel',function(e){e.preventDefault();shut()});
cd.addEventListener('close',function(){d_body.classList.remove('popup');if(from)from.style.visibility=''});
/* gallery */
var all=[];Object.keys(galleryData).forEach(function(k){galleryData[k].images.forEach(function(m){all.push({k:k,m:m})})});
var grid=$('#galleryGrid'),chips=$('#galleryChips'),list=all,n=0,lb=$('#lightbox'),img=$('img',lb),range=$('input',lb);
function thumb(s){return R+'images/thumbs/'+s.split('/').pop().replace(/\.\w+$/,'.webp')}
all.forEach(function(x){var b=document.createElement('button'),p=new Image();b.type='button';p.loading='lazy';p.src=thumb(x.m.src);p.onerror=function(){p.onerror=null;p.src=R+x.m.src};p.alt=x.m.alt||x.m.caption;b.title=p.alt;x.b=b;p.onload=function(){if(p.naturalWidth>p.naturalHeight)b.classList.add('wide')};b.appendChild(p);b.onclick=function(){origin=b;go(list.indexOf(x));lb.showModal();if(!still&&img.animate)requestAnimationFrame(grow)};grid.appendChild(b)});
function render(f){list=f==='all'?all:all.filter(function(x){return x.k===f});all.forEach(function(x){x.b.hidden=f!=='all'&&x.k!==f})}
Object.keys(galleryData).filter(function(k){return galleryData[k].images.length}).sort(function(a,b){return (b==='studentPerformances')-(a==='studentPerformances')}).concat('all').forEach(function(k){var b=document.createElement('button');b.type='button';b.dataset.f=k;b.textContent=k==='all'?'All':galleryData[k].label;b.setAttribute('aria-pressed',chips.children.length===0);chips.appendChild(b)});
press('galleryChips',render);render(chips.firstChild.dataset.f);
var origin;
function flip(){var a=origin.getBoundingClientRect(),h=Math.min(innerHeight*.7,innerWidth*a.height/a.width),r=img.getBoundingClientRect(),w=r.width||innerWidth*.9;return'translate('+(a.left+a.width/2-innerWidth/2)+'px,'+(a.top+a.height/2-innerHeight/2)+'px) scale('+a.width/w+')'}
function grow(){img.animate([{transform:flip(),opacity:.5},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.16,1,.3,1)'})}
function go(i){n=(i+list.length)%list.length;var m=list[n].m;img.classList.remove('zoom','show');img.onload=function(){img.classList.add('show')};img.src=R+m.src;img.alt=m.alt||m.caption;$('figcaption',lb).textContent=m.caption+'  ·  '+(n+1)+' / '+list.length;range.max=list.length-1;range.value=n}
$$('#lightbox [data-d]').forEach(function(b){b.onclick=function(){go(n+ +b.dataset.d)}});range.oninput=function(){go(+range.value)};
img.onclick=function(){img.classList.toggle('zoom')};
var x0,y0;img.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
img.addEventListener('touchmove',function(e){if(x0==null||img.classList.contains('zoom'))return;var t=e.touches[0],dy=t.clientY-y0;if(dy>0&&dy>Math.abs(t.clientX-x0)){img.style.translate='0 '+dy+'px';img.style.scale=Math.max(.6,1-dy/900)}},{passive:true});
img.addEventListener('touchcancel',function(){img.style.translate=img.style.scale=''});
img.addEventListener('touchend',function(e){if(x0==null||img.classList.contains('zoom'))return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;img.style.translate=img.style.scale='';if(dy>110&&dy>Math.abs(dx)){lb.close();return}if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(t.clientY-y0)*1.25)go(n+(dx<0?1:-1))});
lb.addEventListener('keydown',function(e){if(e.target!==range){if(e.key==='ArrowRight')go(n+1);if(e.key==='ArrowLeft')go(n-1)}});
$$('dialog').forEach(function(d){var x=d===cd?shut:function(){d.close()};$('.x',d).onclick=x;d.addEventListener('click',function(e){if(e.target===d)x()})});
/* lazy map */
var f=$('iframe[data-lazy]');new IntersectionObserver(function(es,o){if(es[0].isIntersecting){f.src=f.dataset.src;o.disconnect()}},{rootMargin:'300px'}).observe(f);
/* analytics: loads on first interaction or after 4s */
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','G-WPE80Q5V52');
var ga;function start(){if(ga)return;ga=document.createElement('script');ga.src='https://www.googletagmanager.com/gtag/js?id=G-WPE80Q5V52';document.head.appendChild(ga)}
['pointerdown','scroll','keydown'].forEach(function(e){addEventListener(e,start,{once:true,passive:true})});setTimeout(start,4000);
document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href'),k=h.indexOf('tel:')===0?'call_click':h.indexOf('wa.me')>-1?'whatsapp_click':h.indexOf('mailto:')===0?'email_click':null;if(k)gtag('event',k,{link_url:h,transport_type:'beacon'})},true);
})();
