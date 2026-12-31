(function(){
var R=document.documentElement.dataset.root||'',still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
/* gallery film strip: runs by itself */
var st=el('div','strip'),row=el('div');st.setAttribute('aria-hidden','true');
new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();
for(var j=0;j<2;j++)galleryData.classes.images.slice(0,10).forEach(function(m){var i=new Image();i.alt='';i.width=120;i.height=180;i.src=R+'images/thumbs/'+m.src.split('/').pop().replace(/\.\w+$/,'.webp');row.appendChild(i)})},{rootMargin:'700px'}).observe(document.getElementById('gallery'));
st.appendChild(row);document.getElementById('galleryChips').before(st);
/* sound waves under each instrument */
['piano','interactive-tabla','guitar'].forEach(function(id){var s=document.getElementById(id),q=el('div','eq');q.setAttribute('aria-hidden','true');for(var i=0;i<24;i++)q.appendChild(el('i'));s.firstElementChild.appendChild(q);
 s.addEventListener('pointerdown',function(e){if(!e.target.closest('button,#academyGuitar'))return;[].forEach.call(q.children,function(b,i){b.animate([{transform:'scaleY(.08)'},{transform:'scaleY('+(.25+Math.random()*.75)+')'},{transform:'scaleY(.08)'}],{duration:700,delay:Math.abs(i-12)*18,easing:'ease-out'})})},true)});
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

/* waves take the colour of the section they lead into */
(function(){
var W='#FAFAF8',G='#2B2D31',O='#FF5A1F55';
[['statsBar',G],['piano',O],['courses',W],['interactive-tabla',G],['journey',W],['why-us',O],['guitar',G],['gallery',O],['contact',W]].forEach(function(s){
 var t=document.getElementById(s[0]);if(!t)return;var w=document.createElement('div');w.className='sea';w.setAttribute('aria-hidden','true');w.style.setProperty('--c',s[1]);t.before(w)});
var f=document.querySelector('.site-footer');if(f){var w=document.createElement('div');w.className='sea';w.style.setProperty('--c',G);f.before(w)}
})();
