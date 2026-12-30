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

/* curtain: velvet is painted once, then dropped in thin slices */
(function(){
var box=document.querySelector('.curtain');if(!box)return;var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var W=box.offsetWidth,H=box.offsetHeight,c=document.createElement('canvas'),v=document.createElement('canvas');
c.width=v.width=W;c.height=v.height=H;var x=c.getContext('2d'),g=v.getContext('2d'),i,f,l;
for(i=0;i<W;i++){f=Math.sin(i/15+1.6*Math.sin(i/71))*.75+Math.sin(i/6.3+Math.sin(i/29))*.2;l=.66+f*.34;var spec=Math.pow(Math.max(0,f),7)*120;g.fillStyle='rgb('+Math.min(255,255*l+spec*.3|0)+','+(90*l+spec|0)+','+(31*l*l+spec*.7|0)+')';g.fillRect(i,0,1,H)}
var sheen=g.createRadialGradient(W*.5,H*.3,0,W*.5,H*.3,Math.max(W,H)*.6);sheen.addColorStop(0,'rgba(255,225,200,.28)');sheen.addColorStop(1,'rgba(60,8,0,.3)');g.fillStyle=sheen;g.fillRect(0,0,W,H);
for(i=0;i<W*H/14;i++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.14)';g.fillRect(Math.random()*W,Math.random()*H,1,1+Math.random()*3)}
var s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'rgba(0,0,0,.55)');s.addColorStop(.18,'rgba(0,0,0,0)');s.addColorStop(.55,'rgba(255,255,255,.04)');s.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=s;g.fillRect(0,0,W,H);
var start;box.appendChild(c);
function draw(now){start=start||now;var t=(now-start)/1000-.5,busy=false;x.clearRect(0,0,W,H);
 for(var i=0;i<W;i+=3){
  var d=Math.abs(i/W-.5)*.45+.04*Math.sin(i/47),k=Math.max(0,t-d),top=k*k*H*.95+Math.sin(i/38+t*7)*Math.min(k*60,26);
  if(top>=H)continue;busy=true;top=Math.max(0,top);
  var sway=Math.sin(i/55+k*8)*Math.min(k*34,18);
  x.drawImage(v,i,0,3,H,i+sway,top,4,H-top);
  if(k>0){x.fillStyle='rgba(0,0,0,.45)';x.fillRect(i+sway,top+5,4,14);x.fillStyle='#ffd2bd';x.fillRect(i+sway,top,4,5)}
 }
 box.style.background='none';
 if(busy)requestAnimationFrame(draw);else box.remove()}
if(calm){x.drawImage(v,0,0);box.style.background='none';box.animate([{opacity:1},{opacity:1,offset:.4},{opacity:0}],{duration:1800,fill:'forwards'}).onfinish=function(){box.remove()};return}
draw(performance.now());
})();
