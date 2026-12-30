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
/* confetti on arriving through the door */
var armed=true,title=$('#about .section-title');
addEventListener('scroll',function(){if(scrollY<innerHeight*.5){armed=true;return}
 if(!armed||still)return;var r=title.getBoundingClientRect();if(r.top>innerHeight*.7||r.bottom<0)return;armed=false;
 var c=el('canvas','confetti'),g=c.getContext('2d'),W=innerWidth,H=innerHeight,k=Math.min(devicePixelRatio||1,1.5),n=W<700?110:200,
 col=['#FF5A1F','#FFC400','#FF2D75','#7B4DFF','#00B8D9','#2EC76B','#FF8A3D','#2B2D31'],bits=[],i,start,last,z=W<700?1:1.3;
 c.width=W*k;c.height=H*k;
 for(i=0;i<n;i++){var left=i%2;bits.push({x:left?-10:W+10,y:H*(.55+Math.random()*.2),vx:(left?1:-1)*W*(.3+Math.random()*1.9),vy:-H*(.5+Math.random()*1.5),a:Math.random()*6,s:(3+Math.random()*5)*(Math.random()*.4+.8),w:(Math.random()*2+1)*3,c:col[i%8],round:i%5===0})}
 d.body.appendChild(c);
 function f(now){start=start||now;var dt=Math.min(.033,(now-(last||now))/1000),age=(now-start)/1000,drag=Math.exp(-2.1*dt);last=now;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.globalAlpha=Math.max(0,Math.min(1,(3.4-age)/1.1));
  for(var i=0;i<n;i++){var b=bits[i];b.vx*=drag;b.vy=b.vy*drag+H*1.05*dt;b.x+=b.vx*dt+Math.sin(age*3+b.a)*.6;b.y+=b.vy*dt;b.a+=b.w*dt;
   var cs=Math.cos(b.a)*k,sn=Math.sin(b.a)*k,flip=Math.cos(b.a*1.6),m=b.s*z*3;g.setTransform(cs,sn,-sn*flip,cs*flip,b.x*k,b.y*k);g.fillStyle=b.c;
   if(b.round){g.beginPath();g.arc(0,0,m*.32,0,6.3);g.fill()}else g.fillRect(-m/2,-m*.3,m,m*.6)}
  if(age<3.4)requestAnimationFrame(f);else c.remove()}
 requestAnimationFrame(f)},{passive:true});
/* hold to confirm: call, email, WhatsApp, with rising water */
$$('#contact .contact-buttons a').forEach(function(btn){
 var url=btn.getAttribute('href'),name=url.indexOf('tel:')===0?'call_click':url.indexOf('mailto:')===0?'email_click':'whatsapp_click',timer,ready;
 ['href','target','rel'].forEach(function(a){btn.removeAttribute(a)});btn.setAttribute('role','button');btn.tabIndex=0;btn.classList.add('hold');
 btn.insertBefore(el('span','water','<i></i><i></i>'),btn.firstChild);
 function go(){gtag('event',name,{link_url:url,transport_type:'beacon'});if(name==='whatsapp_click')window.open(url,'_blank','noopener');else location.href=url}
 function reset(){clearTimeout(timer);ready=false;btn.classList.remove('holding','ready')}
 btn.addEventListener('pointerdown',function(e){if(e.button)return;reset();btn.classList.add('holding');timer=setTimeout(function(){ready=true;btn.classList.add('ready');buzz(40)},1100)});
 btn.addEventListener('pointerup',function(){var ok=ready;reset();if(ok)go()});
 ['pointerleave','pointercancel'].forEach(function(n){btn.addEventListener(n,reset)});
 btn.addEventListener('contextmenu',function(e){e.preventDefault()});
 btn.addEventListener('keydown',function(e){if(e.key==='Enter')go()})});
})();
