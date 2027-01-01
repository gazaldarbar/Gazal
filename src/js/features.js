/* About photos, rolling numbers, living icons, journey, card deck, strum, photo story */
(function(){
var d=document,R=d.documentElement.dataset.root||'',still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,p){return(p||d).querySelector(s)}
function $$(s,p){return[].slice.call((p||d).querySelectorAll(s))}
function el(t,c){var e=d.createElement(t);if(c)e.className=c;return e}
function thumb(s){return R+'images/thumbs/'+s.split('/').pop()}
function seen(node,fn,m){new IntersectionObserver(function(es){fn(es[0].isIntersecting)},{rootMargin:m||'0px'}).observe(node)}

/* academy photos beside the story */
var grid=$('#about .about-grid'),fig=el('figure','about-photos'),pics=[1,3,8,5].map(function(i){return galleryData.academy.images[i]}).filter(Boolean),shots=[],cur=-1;
if(grid&&pics.length){fig.innerHTML='';pics.forEach(function(m){var i=new Image(420,560);i.alt=m.alt;i.dataset.src=thumb(m.src);fig.appendChild(i);shots.push(i)});grid.appendChild(fig);
 seen(fig,function(v){if(v)shots.forEach(function(i){if(!i.src)i.src=i.dataset.src})},'600px')}
function show(n){if(n===cur)return;cur=n;shots.forEach(function(i,k){i.classList.toggle('on',k===n)})}show(0);

/* numbers roll like a stage counter */
$$('.stat-number').forEach(function(s){var text=s.dataset.count+s.dataset.suffix;s.textContent='';s.classList.add('odo');var sr=el('span','sr');sr.textContent=text;s.appendChild(sr);
 text.split('').forEach(function(c,i){var col=el('span');col.setAttribute('aria-hidden','true');if(/\d/.test(c)){var roll=el('b');roll.innerHTML='0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9<br>0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9';roll.style.transitionDelay=i*90+'ms';roll.dataset.n=10+ +c;col.appendChild(roll)}else col.textContent=c;s.appendChild(col)})});
var bar=$('#statsBar');if(bar)seen(bar,function(v){if(v)$$('.odo b').forEach(function(b){b.style.transform='translateY(-'+b.dataset.n+'em)'})});

/* course icons draw themselves, then move */
var courses=$('.course-grid');
if(courses&&!still){courses.classList.add('draw');$$('.course-card').forEach(function(c){$$('.course-icon svg *',c).forEach(function(n){n.setAttribute('pathLength','1')});
 seen(c,function(v){if(v)c.classList.add('drawn');c.classList.toggle('live',v)},'-20px')})}

/* journey dot, photo progress and card deck follow the scroll */
var jo=$('#journey ol'),cards=$$('.why-card'),about=$('#about'),busy;
cards.forEach(function(c,i){c.style.setProperty('--n',i)});
function clamp(v){return Math.max(0,Math.min(1,v))}
function frame(){busy=0;var H=innerHeight;
 if(shots.length){var wide=innerWidth>=900,r=(wide?about:fig).getBoundingClientRect(),p=wide?(H*.3-r.top)/(r.height-H*.6):(H*.9-r.top)/(H*.8);show(Math.min(shots.length-1,Math.floor(clamp(p)*shots.length)))}
 if(jo){var j=still?1:clamp((H*.85-jo.getBoundingClientRect().top)/(H*.5));jo.style.setProperty('--p',j);$$('li',jo).forEach(function(li,i){li.classList.toggle('reached',j>=i/3-.02)})}
 var tops=cards.map(function(c){return c.getBoundingClientRect().top});
 cards.forEach(function(c,i){var n=tops[i+1],cover=n===undefined?0:clamp(1-(n-tops[i]-16)/c.offsetHeight);c.style.scale=still?'':1-cover*.05})}
function tick(){if(!busy)busy=requestAnimationFrame(frame)}
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();

/* guitar: tap or drag across the neck to strum */
var g=$('#academyGuitar');
if(g){var strings=$$('.guitar-string',g),last=null,down=false;
 g.tabIndex=0;g.setAttribute('role','group');g.setAttribute('aria-label','Guitar. Press 1 to 6 to play the strings.');
 var pluck=function(s){var a=window.gdSound('Sounds/guitar-'+s.dataset.sound+'.mp3');a.volume=.9;var pr=a.play();if(pr)pr.catch(function(){});
  if(!still&&s.animate){var r=s.getBoundingClientRect(),ax=r.width>r.height?'0 ':'';s.animate([0,4,-3.5,3,-2.2,1.5,-.8,0].map(function(v){return{translate:ax?'0 '+v+'px':v+'px 0',filter:v?'drop-shadow(0 0 6px #ff7a3a)':'none'}}),{duration:520})}};
 var nearest=function(e){var best=null,dist=1e9;strings.forEach(function(s){var r=s.getBoundingClientRect(),v=r.width>r.height?Math.abs(e.clientY-r.top-r.height/2):Math.abs(e.clientX-r.left-r.width/2);if(v<dist){dist=v;best=s}});return dist<34?best:null};
 var hit=function(e){var s=nearest(e);if(s&&s!==last){last=s;pluck(s)}};
 g.addEventListener('pointerdown',function(e){down=true;last=null;hit(e)});
 g.addEventListener('pointermove',function(e){if(down)hit(e)});
 ['pointerup','pointercancel','pointerleave'].forEach(function(n){g.addEventListener(n,function(){down=false})});
 g.addEventListener('keydown',function(e){var s=strings[+e.key-1];if(s)pluck(s)})}

/* gallery story: performance photos with a slow zoom */
var list=(galleryData.studentPerformances||{}).images||[],chips=$('#galleryChips');
if(list.length&&chips){var open=el('button','story-open');open.type='button';open.setAttribute('aria-label','Play student performance story');open.innerHTML='<span></span>';chips.before(open);
 var dl=el('dialog','story');dl.setAttribute('aria-label','Student performance story');dl.innerHTML='<div class="bars"><i></i></div><button class="x" type="button" aria-label="Close">×</button><img alt="" width="800" height="1200">';d.body.appendChild(dl);
 var img=$('img',dl),line=$('.bars i',dl),n=0,anim,x0,y0,at;
 var go=function(i){if(i>=list.length||!dl.open)return dl.close();n=Math.max(0,i);var m=list[n];img.src=R+m.src;img.alt=m.alt||'';if(anim)anim.cancel();
  anim=line.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:4200,fill:'forwards'});anim.onfinish=function(){go(n+1)};
  if(!still)img.animate([{opacity:0,transform:'scale(1)'},{opacity:1,offset:.12},{opacity:1,transform:'scale(1.09) translateY(-1%)'}],{duration:4600,fill:'forwards'});
  if(list[n+1])new Image().src=R+list[n+1].src};
 open.onclick=function(){dl.showModal();go(0)};$('.x',dl).onclick=function(){dl.close()};
 dl.addEventListener('close',function(){if(anim){anim.onfinish=null;anim.cancel()}});
 img.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY;at=Date.now();anim.pause()});
 img.addEventListener('pointerup',function(e){anim.play();var dy=e.clientY-y0;if(dy>90)return dl.close();if(Date.now()-at<300){var dx=e.clientX-x0;go(n+(dx>50?-1:dx<-50?1:e.clientX<innerWidth/3?-1:1))}});
 img.addEventListener('pointercancel',function(){anim.play()});
 dl.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(n+1);if(e.key==='ArrowLeft')go(n-1)})}
})();
/* pause decorations that are off screen */
(function(){
var d=document,R=d.documentElement.dataset.root||'';
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
/* rest moving decorations while they are off screen */
var rest=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('paused',!e.isIntersecting)})});
setTimeout(function(){[].forEach.call(d.querySelectorAll('.sea,.strip,.amb'),function(e){rest.observe(e)})},300);
})();
