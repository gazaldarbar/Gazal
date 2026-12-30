(function(){
var R=document.documentElement.dataset.root||'',still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
/* gallery film strip: runs by itself */
var st=el('div','strip'),row=el('div');st.setAttribute('aria-hidden','true');
new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();
for(var j=0;j<2;j++)galleryData.classes.images.slice(0,10).forEach(function(m){var i=new Image();i.alt='';i.width=120;i.src=R+'images/thumbs/'+m.src.split('/').pop().replace(/\.\w+$/,'.webp');row.appendChild(i)})},{rootMargin:'700px'}).observe(document.getElementById('gallery'));
st.appendChild(row);document.getElementById('galleryChips').before(st);
/* sound waves under each instrument */
['piano','interactive-tabla','guitar'].forEach(function(id){var s=document.getElementById(id),q=el('div','eq');q.setAttribute('aria-hidden','true');for(var i=0;i<24;i++)q.appendChild(el('i'));s.firstElementChild.appendChild(q);
 s.addEventListener('pointerdown',function(e){if(!e.target.closest('button'))return;[].forEach.call(q.children,function(b,i){b.animate([{transform:'scaleY(.08)'},{transform:'scaleY('+(.25+Math.random()*.75)+')'},{transform:'scaleY(.08)'}],{duration:700,delay:Math.abs(i-12)*18,easing:'ease-out'})})},true)});
/* spotlight + tilt */
if(!still)document.querySelectorAll('.course-card').forEach(function(c){
 function move(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%');c.style.setProperty('--ry',(x-.5)*8+'deg');c.style.setProperty('--rx',(.5-y)*8+'deg')}
 function off(){['--x','--y','--rx','--ry'].forEach(function(p){c.style.removeProperty(p)})}
 c.addEventListener('pointermove',move);c.addEventListener('pointerdown',move);['pointerleave','pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,off)})});
if(still)return;
/* scroll effects: word light-up, journey, strip. Text itself is unchanged */
var p=document.querySelector('#about .lead-text'),parts=p.textContent.split(/(\s+)/),words=[];p.textContent='';
parts.forEach(function(t){if(!t.trim()){p.append(t);return}var s=el('span','w');s.textContent=t;words.push(s);p.appendChild(s)});
var jo=document.querySelector('#journey ol'),busy;
function clamp(v){return Math.max(0,Math.min(1,v))}
function frame(){busy=0;var H=innerHeight,a=p.getBoundingClientRect(),n=clamp((H*.85-a.top)/(a.height+H*.25))*words.length;
 words.forEach(function(w,i){w.style.opacity=i<n?1:.25});
 jo.style.setProperty('--p',clamp((H*.85-jo.getBoundingClientRect().top)/(H*.45)));}
function tick(){if(!busy)busy=requestAnimationFrame(frame)}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);frame();
})();

/* Darbar doors: appear, turn to face you, open, and you walk through */
(function(){
var home=document.getElementById('home'),pin=home.querySelector('.pin'),scene=home.querySelector('.scene'),door=home.querySelector('.door'),copy=home.querySelector('.hero-content'),lit=home.querySelector('.lit'),white=lit.firstElementChild,
 L=door.querySelector('.l'),Rr=door.querySelector('.r'),glow=door.querySelector('.glow'),line=copy.querySelector('.hero-location');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var t0,last,mx=0,p=0,W,H,vw,vh,s0,y0,s1,x0=0,raf=0,was='';
function clamp(v){return Math.max(0,Math.min(1,v))}
function seg(a,b){var x=clamp((p-a)/(b-a));return x*x*(3-2*x)}
function mix(a,b,t){return a+(b-a)*t}
function size(){vw=pin.clientWidth;vh=pin.clientHeight;W=door.offsetWidth;H=door.offsetHeight;
 var below=copy.offsetTop+line.offsetTop+line.offsetHeight+(vw<=1024?40:28),free=vh-below-(vw<=1024?56:24);
 s0=Math.max(.3,Math.min(vw<=1024?.82:1,free/(H*1.06)));y0=below+H*s0*.53-vh/2;x0=0;
 if(vw>vh*1.3&&vh<600){x0=vw*.23;s0=Math.min(.9,(vh-100)/H);y0=34}
 s1=Math.max(vw/(W*.7),vh/(H*.78));was=''}
function frame(now){raf=0;t0=t0||now;var dt=Math.min(50,now-(last||now));last=now;
 var intro=1-Math.pow(1-clamp((now-t0)/1500),3),r=home.getBoundingClientRect(),want=clamp(-r.top/(r.height-vh));
 p+=(want-p)*(1-Math.exp(-dt/85));if(Math.abs(want-p)<.0005)p=want;
 var key=p.toFixed(4)+intro.toFixed(3)+mx.toFixed(2);
 if(key!==was){was=key;
  var turn=seg(0,.3),open=seg(.28,.52),dolly=seg(.4,.68),light=seg(.5,.64),done=seg(.62,.74),gone=seg(.01,.16);
  var yaw=mix(-28,0,turn)-(1-intro)*28+mx*5*(1-turn),sc=mix(mix(s0,1,turn),s1,dolly)*(.82+.18*intro);
  scene.style.visibility=done>=1?'hidden':'visible';scene.style.opacity=intro;
  if(done<1){door.style.transform='translate3d(-50%,-50%,0) translate3d('+mix(x0,0,turn)+'px,'+(mix(y0,0,turn)+(1-intro)*40-dolly*H*.04*s1)+'px,0) scale('+sc+') rotateY('+yaw+'deg)';
   L.style.transform='rotateY('+(open*72)+'deg)';Rr.style.transform='rotateY('+(-open*72)+'deg)';glow.style.opacity=Math.min(1,open*25)*(.3+open*.7)}
  copy.style.opacity=1-gone;copy.style.transform='translate3d(0,'+(-gone*110)+'px,0)';copy.style.visibility=gone>.98?'hidden':'visible';
  lit.style.opacity=light;white.style.opacity=done}
 run()}
function run(){if(!raf&&seen)raf=requestAnimationFrame(frame)}
var seen=true;new IntersectionObserver(function(es){seen=es[0].isIntersecting;last=0;was='';run()}).observe(home);
addEventListener('pointermove',function(e){if(e.pointerType==='mouse')mx=e.clientX/innerWidth*2-1},{passive:true});
addEventListener('resize',size);addEventListener('load',size);new ResizeObserver(size).observe(copy);if(document.fonts)document.fonts.ready.then(size);size();run();
})();
/* waves take the colour of the section they lead into */
(function(){
var W='#FAFAF8',G='#2B2D31',O='#FF5A1F55';
[['statsBar',G],['piano',O],['courses',W],['interactive-tabla',G],['journey',W],['why-us',O],['guitar',G],['gallery',O],['contact',W]].forEach(function(s){
 var t=document.getElementById(s[0]);if(!t)return;var w=document.createElement('div');w.className='sea';w.setAttribute('aria-hidden','true');w.style.setProperty('--c',s[1]);t.before(w)});
var f=document.querySelector('.site-footer');if(f){var w=document.createElement('div');w.className='sea';w.style.setProperty('--c',G);f.before(w)}
})();
