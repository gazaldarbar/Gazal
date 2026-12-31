(function(){
var d=document,still=matchMedia('(prefers-reduced-motion: reduce)').matches,R=d.documentElement.dataset.root||'';
function $(s,p){return(p||d).querySelector(s)}
function $$(s){return[].slice.call(d.querySelectorAll(s))}
function el(t,c,h){var e=d.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
function buzz(n){if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(n)}
/* press feedback */
d.addEventListener('click',function(e){if(e.target.closest('button,.btn,.course-card,.nav-toggle'))buzz(8)});
/* gliding tab pill */
$$('.chips').forEach(function(box){var pill=el('span','pill');pill.setAttribute('aria-hidden','true');box.appendChild(pill);
 function place(){var b=$('[aria-pressed=true]',box);if(!b||!b.offsetWidth)return;pill.style.cssText='width:'+b.offsetWidth+'px;height:'+b.offsetHeight+'px;transform:translate('+b.offsetLeft+'px,'+b.offsetTop+'px)'}
 new MutationObserver(place).observe(box,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});new ResizeObserver(place).observe(box);place()});
/* menu items slide in one by one */
$$('#mainNav li,#mainNav>a').forEach(function(a,i){a.style.setProperty('--i',i)});
/* confetti: falls from the top and settles on the bottom edge */
var armed=true,title=$('#about .section-title');
addEventListener('scroll',function(){if(scrollY<innerHeight*.5){armed=true;return}
 if(!armed||still)return;var r=title.getBoundingClientRect();if(r.top>innerHeight*.7||r.bottom<0)return;armed=false;
 var W=innerWidth,H=innerHeight,k=Math.min(devicePixelRatio||1,1.5),n=W<700?150:280,startY=scrollY,
 col=['#FF5A1F','#FF7A4A','#FF9A6B','#2B2D31','#6B6E75','#E8531C'],bits=[],i,last,begin,left=n,cols=Math.ceil(W/8),heap=new Array(cols).fill(0);
 function layer(){var c=el('canvas','confetti');c.width=W*k;c.height=H*k;d.body.appendChild(c);return c}
 var pile=layer(),air=layer(),pg=pile.getContext('2d'),g=air.getContext('2d');
 for(i=0;i<n;i++)bits.push({x:Math.random()*W,y:-20-Math.random()*H*.9,v:150+Math.random()*170,a:Math.random()*6,w:(Math.random()*2-1)*6,s:7+Math.random()*7,c:col[i%6]});
 function draw(ctx,b,flat){var cs=Math.cos(b.a)*k,sn=Math.sin(b.a)*k,f=flat?1:Math.cos(b.a*1.7);ctx.setTransform(cs,sn,-sn*f,cs*f,b.x*k,b.y*k);ctx.fillStyle=b.c;ctx.fillRect(-b.s/2,-b.s*.3,b.s,b.s*.6)}
 function step(now){begin=begin||now;var dt=Math.min(.033,(now-(last||now))/1000),age=(now-begin)/1000;last=now;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,air.width,air.height);
  for(var i=0;i<n;i++){var b=bits[i];if(b.done)continue;b.y+=b.v*dt*(H/700);b.x+=Math.sin(age*2.4+b.a)*22*dt;b.a+=b.w*dt;
   var c=Math.max(0,Math.min(cols-1,b.x/8|0)),floor=H-3-heap[c];
   if(b.y>=floor){b.done=true;left--;b.y=floor;b.a=(Math.random()-.5)*.7;draw(pg,b,true);for(var j=c-1;j<=c+1;j++)if(j>=0&&j<cols)heap[j]+=j===c?2.6:1.1}else draw(g,b)}
  if(left&&age<12)requestAnimationFrame(step);else air.remove()}
 requestAnimationFrame(step);
 /* the pile clears once you read on */
 function clear(){if(Math.abs(scrollY-startY)<H*.9)return;removeEventListener('scroll',clear);n=0;left=0;pile.style.opacity=air.style.opacity=0;setTimeout(function(){pile.remove();air.remove()},700)}
 addEventListener('scroll',clear,{passive:true})},{passive:true});
/* hold to confirm: call, email, WhatsApp, with rising water */
$$('#contact .contact-buttons a').forEach(function(btn){
 var url=btn.getAttribute('href'),name=url.indexOf('tel:')===0?'call_click':url.indexOf('mailto:')===0?'email_click':'whatsapp_click',timer,ready;
 var link=btn;btn=el('button',link.className+' hold',link.innerHTML);btn.type='button';link.replaceWith(btn);
 btn.insertBefore(el('span','water','<i></i><i></i>'),btn.firstChild);
 function go(){gtag('event',name,{link_url:url,transport_type:'beacon'});if(name==='whatsapp_click')window.open(url,'_blank','noopener');else location.href=url}
 function reset(){clearTimeout(timer);ready=false;btn.classList.remove('holding','ready')}
 btn.addEventListener('pointerdown',function(e){if(e.button)return;reset();btn.classList.add('holding');timer=setTimeout(function(){ready=true;btn.classList.add('ready');buzz(40)},1100)});
 btn.addEventListener('pointerup',function(){var ok=ready;reset();if(ok)go()});
 ['pointerleave','pointercancel'].forEach(function(n){btn.addEventListener(n,reset)});
 btn.addEventListener('contextmenu',function(e){e.preventDefault()});
 btn.addEventListener('keydown',function(e){if(e.key==='Enter')go()})});
})();
