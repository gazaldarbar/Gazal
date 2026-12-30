(function(){
var R=document.documentElement.dataset.root||'',still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
/* ribbon: course names taken from the cards */
var rb=el('div','ribbon'),tr=el('div');rb.setAttribute('aria-hidden','true');
for(var k=0;k<2;k++)document.querySelectorAll('.course-card h3').forEach(function(h){var b=el('b');b.textContent=h.textContent;tr.appendChild(b)});
rb.appendChild(tr);document.getElementById('statsBar').after(rb);
/* gallery film strip: runs by itself */
var st=el('div','strip'),row=el('div');st.setAttribute('aria-hidden','true');
for(var j=0;j<2;j++)galleryData.classes.images.slice(0,10).forEach(function(m){var i=new Image();i.alt='';i.width=120;i.src=R+'images/thumbs/'+m.src.split('/').pop().replace(/\.\w+$/,'.webp');row.appendChild(i)});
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
var home=document.getElementById('home'),pin=home.querySelector('.pin'),door=home.querySelector('.door'),copy=home.querySelector('.hero-content'),lit=home.querySelector('.lit'),
 L=door.querySelector('.l'),Rr=door.querySelector('.r'),glow=door.querySelector('.glow');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var t0,mx=0,p=0,W,H,vw,vh,s0,y0,s1;
function clamp(v){return Math.max(0,Math.min(1,v))}
function seg(a,b){var x=clamp((p-a)/(b-a));return x*x*(3-2*x)}
function mix(a,b,t){return a+(b-a)*t}
function size(){vw=pin.clientWidth;vh=pin.clientHeight;W=door.offsetWidth;H=door.offsetHeight;
 var below=copy.offsetTop+copy.offsetHeight+16,free=(vh-below)*.88-24;s0=Math.max(.45,Math.min(1,free/H));y0=below+H*s0/2-vh/2;s1=Math.max(vw/(W*.62),vh/(H*.7))*1.15}
function frame(now){t0=t0||now;var intro=1-Math.pow(1-clamp((now-t0)/1500),3),r=home.getBoundingClientRect(),want=clamp(-r.top/(r.height-vh));
 p+=(want-p)*.14;var turn=seg(0,.3),move=seg(0,.3),open=seg(.28,.55),dolly=seg(.42,.74);
 if(r.bottom>0){
  var yaw=mix(-28,0,turn)-(1-intro)*28+mx*5*(1-turn),sc=mix(mix(s0,1,move),s1,dolly)*(.82+.18*intro);
  door.style.transform='translate(-50%,-50%) translateY('+(mix(y0,0,move)+(1-intro)*60-dolly*H*.04*s1)+'px) scale('+sc+') rotateY('+yaw+'deg)';
  door.parentNode.style.opacity=intro;
  L.style.transform='rotateY('+(open*72)+'deg)';Rr.style.transform='rotateY('+(-open*72)+'deg)';
  L.style.filter=Rr.style.filter='brightness('+(1-open*.45)+')';glow.style.opacity=Math.min(1,open*25)*(.3+open*.7);
  var gone=seg(.01,.18);copy.style.opacity=1-gone;copy.style.translate='0 '+(-gone*120)+'px';copy.style.visibility=gone>.98?'hidden':'visible';
  lit.style.opacity=seg(.52,.66);lit.style.setProperty('--white',seg(.62,.74))}
 requestAnimationFrame(frame)}
addEventListener('pointermove',function(e){if(e.pointerType==='mouse')mx=e.clientX/innerWidth*2-1},{passive:true});
addEventListener('resize',size);size();addEventListener('load',size);requestAnimationFrame(frame);
})();

/* waves take the colour of the section they lead into */
(function(){
var W='#FAFAF8',G='#2B2D31',O='#FF5A1F55';
[['statsBar',G],['courses',W],['interactive-tabla',G],['journey',W],['why-us',O],['guitar',G],['gallery',O],['contact',W]].forEach(function(s){
 var t=document.getElementById(s[0]);if(!t)return;var w=document.createElement('div');w.className='sea';w.setAttribute('aria-hidden','true');w.style.setProperty('--c',s[1]);t.before(w)});
var f=document.querySelector('.site-footer');if(f){var w=document.createElement('div');w.className='sea';w.style.setProperty('--c',G);f.before(w)}
})();
