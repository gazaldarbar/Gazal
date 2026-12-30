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
/* gooey plus menu */
var tg=$('#navToggle'),nav=$('#mainNav');
tg.parentNode.insertBefore(el('span','goo','<i></i><i></i><i></i><i></i>'),tg);
d.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" aria-hidden="true" style="position:absolute"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="7"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -9"/></filter></svg>');
$$('#mainNav li,#mainNav>a').forEach(function(a,i){a.style.setProperty('--i',i)});
new MutationObserver(function(){$('#siteHeader').classList.toggle('menu-open',nav.classList.contains('open'))}).observe(nav,{attributes:true,attributeFilter:['class']});
/* music-string progress */
var bar=el('div','string','<svg preserveAspectRatio="none" viewBox="0 0 1000 20"><path/></svg>');bar.setAttribute('aria-hidden','true');$('#siteHeader').appendChild(bar);
var path=$('path',bar),amp=0,last=scrollY,run,t=0;
function draw(){t+=.7;amp*=.92;var max=d.documentElement.scrollHeight-innerHeight,x=max>0?1000*scrollY/max:0,y=10+Math.sin(t)*amp;path.setAttribute('d','M0 10Q'+x/4+' '+y+' '+x/2+' 10T'+x+' 10');run=amp>.1?requestAnimationFrame(draw):0;if(!run)path.setAttribute('d','M0 10H'+x)}
addEventListener('scroll',function(){if(!still)amp=Math.min(9,amp+Math.abs(scrollY-last)*.08);last=scrollY;if(!run)run=requestAnimationFrame(draw)},{passive:true});
/* confetti on arriving through the door */
var armed=true;
addEventListener('scroll',function(){if(scrollY<innerHeight*.5){armed=true;return}
 if(!armed||still)return;var r=$('#about .section-title').getBoundingClientRect();if(r.top>innerHeight*.7||r.bottom<0)return;armed=false;
 var c=el('canvas','confetti'),g=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,n=W<600?90:160,col=['#FF5A1F','#FF9A6B','#2B2D31','#FFC9AE'],bits=[],i,start;
 for(i=0;i<n;i++){var side=i%2;bits.push({x:side?W:0,y:H*.6,vx:(side?-1:1)*(2+Math.random()*W/70),vy:-6-Math.random()*H/70,a:Math.random()*6,c:col[i%4],s:5+Math.random()*6})}
 d.body.appendChild(c);
 function f(now){start=start||now;var age=(now-start)/2200;g.clearRect(0,0,W,H);g.globalAlpha=Math.max(0,1-age*age);
  bits.forEach(function(b){b.vx*=.975;b.vy=b.vy*.975+.35;b.x+=b.vx;b.y+=b.vy;b.a+=.18;g.save();g.translate(b.x,b.y);g.rotate(b.a);g.fillStyle=b.c;g.fillRect(-b.s/2,-b.s/4,b.s,b.s/2*Math.abs(Math.cos(b.a*1.7))+1);g.restore()});
  if(age<1)requestAnimationFrame(f);else c.remove()}
 requestAnimationFrame(f)},{passive:true});
/* hold to call */
var call=$('#contact a[href^="tel:"]');
if(call){var num=call.getAttribute('href'),timer,ready;call.removeAttribute('href');call.setAttribute('role','button');call.tabIndex=0;call.classList.add('hold');
 function go(){gtag('event','call_click',{link_url:num,transport_type:'beacon'});location.href=num}
 function reset(){clearTimeout(timer);ready=false;call.classList.remove('holding','ready')}
 call.addEventListener('pointerdown',function(e){if(e.button)return;reset();call.classList.add('holding');timer=setTimeout(function(){ready=true;call.classList.add('ready');buzz(40)},900)});
 call.addEventListener('pointerup',function(){var ok=ready;reset();if(ok)go()});
 ['pointerleave','pointercancel'].forEach(function(n){call.addEventListener(n,reset)});
 call.addEventListener('contextmenu',function(e){e.preventDefault()});
 call.addEventListener('keydown',function(e){if(e.key==='Enter')go()})}
})();
