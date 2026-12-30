(function(){
'use strict';
var R=document.documentElement.dataset.root||'',$=function(s,p){return (p||document).querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
/* sounds: cached on first touch */
var cache={},files=['piano','guitar-low-e','guitar-a','guitar-d','guitar-g','guitar-b','guitar-high-e','tabla-bass-deep','tabla-bass-short','tabla-high-ring','tabla-high-sharp'].slice(1);
window.gdSound=function(f){var u=R+f;cache[u]=cache[u]||new Audio(u);return cache[u].cloneNode()};
var studio=['piano','interactive-tabla','guitar'].map(function(i){return document.getElementById(i)});
studio[0].addEventListener('pointerenter',load,{once:true});studio[0].addEventListener('touchstart',load,{once:true,passive:true});
var loaded;function load(){if(loaded)return;loaded=1;files.forEach(function(n){window.gdSound('Sounds/'+n+'.mp3').load()})}
/* instrument tabs */
var tabs=document.createElement('div');tabs.className='chips studio-tabs';
['Piano','Tabla','Guitar'].forEach(function(n,i){var b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=function(){show(i);load()};tabs.appendChild(b)});
studio[0].before(tabs);studio[0].after(studio[1],studio[2]);
function show(i){studio.forEach(function(s,j){s.hidden=i!==j;tabs.children[j].setAttribute('aria-pressed',i===j)})}show(0);
/* reveals */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}})},{threshold:.1});
$$('.reveal-word,.eyebrow,.section-title,.stat-item').forEach(function(e){if(!e.classList.contains('reveal-word'))e.classList.add('rise');io.observe(e)});
/* counters */
var st=$('#statsBar');new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();$$('.stat-number').forEach(function(el){var s;requestAnimationFrame(function f(t){s=s||t;var p=Math.min((t-s)/1600,1);el.textContent=Math.round(+el.dataset.count*(1-Math.pow(1-p,3)))+el.dataset.suffix;if(p<1)requestAnimationFrame(f)})})}).observe(st);
function press(g,fn){$('#'+g).addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(this.children,function(c){c.setAttribute('aria-pressed',c===b)});fn(b.dataset.f)})}
press('courseChips',function(f){$$('.course-card').forEach(function(c){c.hidden=f!=='all'&&c.dataset.cat!==f;c.classList.add('in-view')})});
/* course popup */
var cd=$('#courseDialog');
$$('.course-card').forEach(function(c){
 function open(){var t=$('h3',c).textContent;$('h2',cd).textContent=t;$('p',cd).textContent=$('p',c).textContent;$('img',cd).src=$('img',c).src;$('img',cd).alt=t;$('a',cd).href='https://wa.me/919847310800?text='+encodeURIComponent('Hello Gazal Darbar, I would like to know about the '+t+' course.');cd.showModal()}
 c.onclick=open;c.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}});
/* gallery */
var all=[];Object.keys(galleryData).forEach(function(k){galleryData[k].images.forEach(function(m){all.push({k:k,m:m})})});
var grid=$('#galleryGrid'),chips=$('#galleryChips'),list=all,n=0,lb=$('#lightbox'),img=$('img',lb),range=$('input',lb);
function thumb(s){return R+'images/thumbs/'+s.split('/').pop().replace(/\.\w+$/,'.webp')}
function render(f){list=f==='all'?all:all.filter(function(x){return x.k===f});grid.textContent='';list.forEach(function(x,i){var b=document.createElement('button'),p=new Image();b.type='button';p.loading='lazy';p.src=thumb(x.m.src);p.onerror=function(){p.onerror=null;p.src=R+x.m.src};p.alt=x.m.alt||x.m.caption;b.appendChild(p);b.onclick=function(){go(i);lb.showModal()};grid.appendChild(b)})}
['all'].concat(Object.keys(galleryData).filter(function(k){return galleryData[k].images.length})).forEach(function(k){var b=document.createElement('button');b.type='button';b.dataset.f=k;b.textContent=k==='all'?'All':galleryData[k].label;b.setAttribute('aria-pressed',k==='all');chips.appendChild(b)});
press('galleryChips',render);render('all');
function go(i){n=(i+list.length)%list.length;var m=list[n].m;img.classList.remove('zoom','show');img.onload=function(){img.classList.add('show')};img.src=R+m.src;img.alt=m.alt||m.caption;$('figcaption',lb).textContent=m.caption+'  ·  '+(n+1)+' / '+list.length;range.max=list.length-1;range.value=n}
$$('#lightbox [data-d]').forEach(function(b){b.onclick=function(){go(n+ +b.dataset.d)}});range.oninput=function(){go(+range.value)};
img.onclick=function(){img.classList.toggle('zoom')};
var x0,y0;img.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
img.addEventListener('touchend',function(e){if(x0==null||img.classList.contains('zoom'))return;var t=e.changedTouches[0],dx=t.clientX-x0;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(t.clientY-y0)*1.25)go(n+(dx<0?1:-1))});
lb.addEventListener('keydown',function(e){if(e.target!==range){if(e.key==='ArrowRight')go(n+1);if(e.key==='ArrowLeft')go(n-1)}});
$$('dialog').forEach(function(d){$('.x',d).onclick=function(){d.close()};d.addEventListener('click',function(e){if(e.target===d)d.close()})});
/* lazy map */
var f=$('iframe[data-lazy]');new IntersectionObserver(function(es,o){if(es[0].isIntersecting){f.src=f.dataset.src;o.disconnect()}},{rootMargin:'300px'}).observe(f);
/* analytics: loads on first interaction or after 4s */
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','G-WPE80Q5V52');
var ga;function start(){if(ga)return;ga=document.createElement('script');ga.src='https://www.googletagmanager.com/gtag/js?id=G-WPE80Q5V52';document.head.appendChild(ga)}
['pointerdown','scroll','keydown'].forEach(function(e){addEventListener(e,start,{once:true,passive:true})});setTimeout(start,4000);
document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href'),k=h.indexOf('tel:')===0?'call_click':h.indexOf('wa.me')>-1?'whatsapp_click':h.indexOf('mailto:')===0?'email_click':null;if(k)gtag('event',k,{link_url:h,transport_type:'beacon'})},true);
})();
