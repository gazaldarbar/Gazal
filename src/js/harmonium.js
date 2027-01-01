/* Harmonium entrance: it arrives, turns, plays itself, and you fly in through the sound holes on top */
function bootHarmonium(){
var home=document.getElementById('home'),pin=home.querySelector('.pin'),cv=home.querySelector('.scene'),copy=home.querySelector('.hero-content'),lit=home.querySelector('.lit'),white=lit.firstElementChild,
 line=copy.querySelector('.hero-location'),R=document.documentElement.dataset.root||'',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var gl=cv.getContext('webgl',{antialias:true,powerPreference:'high-performance'});
function fail(){home.classList.add('no3d')}
if(!gl)return fail();
var VS=`attribute vec3 P,N;attribute vec2 M,U;uniform mat4 V;uniform vec3 F;uniform float play,pull;uniform mediump float mirror;varying vec3 n,w;varying vec2 u;varying float m,hit;
void main(){vec3 p=P/8000.;m=M.x;float d=M.y/255.;hit=0.;
 if(m==0.&&d>0.||m==2.){float k=(d-(1.-play*1.3+.15))*9.;hit=exp(-k*k)*step(.001,play)*step(play,.999);p.y-=hit*.07;}
 if(m==4.){p.x+=.22*smoothstep(d*.7,d*.7+.3,pull);}
 n=N;w=p;u=U/4000.;vec3 q=p;if(mirror>.5)q.y=.31-q.y;vec4 c=V*vec4(q,1.);c.xy=c.xy*F.z+F.xy*c.w;gl_Position=c;}`,
FS=`precision mediump float;uniform sampler2D T;uniform vec3 E;uniform float glow,alpha,mirror;varying vec3 n,w;varying vec2 u;varying float m,hit;
void main(){float k=floor(m+.5);
 if(k>6.5){vec2 q=(w.xz-vec2(-.3,0.))/vec2(1.9,3.);float d=length(q),s=(1.-smoothstep(.2,1.,d))*.5*alpha,pool=(1.-smoothstep(.15,1.45,d))*.17*alpha;gl_FragColor=vec4(vec3(1.,.66,.38)*pool,s);return;}
 vec3 N=normalize(n),V=normalize(E-w);if(dot(N,V)<0.)N=-N;
 vec3 base=vec3(.9,.87,.8);float gloss=.35;
 float g1=fract(sin(dot(floor(w.xz*210.+w.y*90.),vec2(12.9898,78.233)))*43758.5453);
 if(k==1.||k==5.){base=texture2D(T,u).rgb;gloss=.7;N=normalize(N+(base.r-.33)*vec3(.0,.06,.05));}
 if(k<.5)base*=.96+.05*sin(w.z*37.)+.03*g1;
 if(k==3.||k==4.)gloss=1.;
 if(k==2.){base=vec3(.045);gloss=.6;}
 if(k==3.||k==4.){base=vec3(.78,.79,.82);gloss=1.;}
 if(k==6.){base=vec3(.16,.07,.04);}
 vec3 L=normalize(vec3(.6,.85,.35)),H=normalize(L+V),r=reflect(-V,N);
 float dif=max(dot(N,L),0.),fill=max(dot(N,normalize(vec3(.3,.2,-.9))),0.);
 vec3 c=base*(.34+.82*dif*vec3(1.,.95,.88)+.22*fill);
 c+=pow(max(dot(N,H),0.),mix(18.,80.,gloss))*gloss*.6;
 float soft=smoothstep(.55,.62,r.y)*smoothstep(.95,.8,r.y)*smoothstep(.75,.2,abs(r.z-.15));
 float strip=smoothstep(.86,.95,dot(r,normalize(vec3(.7,.3,-.65))));
 c+=(soft*.3+strip*.22+smoothstep(-.2,1.,r.y)*.06)*gloss*vec3(1.,.94,.86);
 if(k==3.||k==4.)c=mix(c,vec3(.16,.15,.16)+vec3(.85,.86,.9)*smoothstep(-.1,.8,r.y)+vec3(.5,.2,.05)*smoothstep(0.,-.8,r.y)+strip*.6,.55)+(g1-.5)*.03;
 c*=mix(.62,1.,smoothstep(.16,.75,w.y));
 c+=pow(1.-max(dot(N,V),0.),2.5)*vec3(1.,.36,.12)*.55;
 c+=hit*vec3(1.,.38,.08)*1.1;
 float g=glow*exp(-2.2*length((w-vec3(-.66,1.6,0.))*vec3(1.6,1.6,.42)));
 c+=g*vec3(1.,.45,.12)*(k==5.||k==6.?2.2:.8);
 float a=alpha;if(mirror>.5)a*=.34*(1.-smoothstep(.16,1.25,w.y));gl_FragColor=vec4(c*a,a);}`;
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(35633,VS));gl.attachShader(pr,sh(35632,FS));
['P','N','M','U'].forEach(function(a,i){gl.bindAttribLocation(pr,i,a)});gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,35714))return fail();
gl.useProgram(pr);var un={};['V','F','play','pull','E','glow','alpha','mirror'].forEach(function(k){un[k]=gl.getUniformLocation(pr,k)});
var img=new Image(),data,ready=false,count,vb,ib,floor;
img.src=R+'images/harmonium/wood.webp';
Promise.all([fetch(R+'images/harmonium/model.bin').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}),new Promise(function(a,b){img.onload=a;img.onerror=b})]).then(function(x){data=x[0];upload()}).catch(fail);
function buf(t,d){var b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,35044);return b}
function attribs(b){gl.bindBuffer(34962,b);[[3,5122,false,0],[4,5120,true,8],[2,5121,false,6],[2,5122,false,12]].forEach(function(a,i){var slot=[0,1,2,3][i];gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,a[0],a[1],a[2],16,a[3])})}
function upload(){var h=new Uint32Array(data,0,2);count=h[1];
 vb=buf(34962,new Uint8Array(data,8,h[0]*16));ib=buf(34963,new Uint16Array(data,8+h[0]*16,count));
 var q=new ArrayBuffer(96),s=new Int16Array(q),c=new Uint8Array(q);[[-3,-4],[2.4,-4],[2.4,4],[-3,-4],[2.4,4],[-3,4]].forEach(function(v,i){s.set([v[0]*8000,.155*8000,v[1]*8000],i*8);c[i*16+6]=7});floor=buf(34962,q);
 gl.bindTexture(3553,gl.createTexture());gl.texImage2D(3553,0,6407,6407,5121,img);gl.generateMipmap(3553);gl.texParameteri(3553,10241,9987);

 var t1=performance.now();attribs(vb);gl.bindBuffer(34963,ib);gl.viewport(0,0,64,64);gl.drawElements(4,count,5123,0);gl.readPixels(0,0,1,1,6408,5121,new Uint8Array(4));
 gl.viewport(0,0,cv.width,cv.height);gl.drawElements(4,count,5123,0);gl.readPixels(0,0,1,1,6408,5121,new Uint8Array(4));
 lite=performance.now()-t1>45||navigator.deviceMemory<=2;
 gl.enable(2929);gl.blendFunc(1,771);gl.clearColor(0,0,0,0);ready=true;size()}
function clamp(v){return Math.max(0,Math.min(1,v))}
var lite=false,tap=0,ac2,p=0,t0,last,mx=0,raf=0,was='',seen=true,W,H,box,fit;
function seg(a,b){var x=clamp((p-a)/(b-a));return x*x*(3-2*x)}
function mix(a,b,t){return a+(b-a)*t}
/* camera */
function view(az,el,dist,t){var e=[t[0]+dist*Math.cos(el)*Math.cos(az),t[1]+dist*Math.sin(el),t[2]+dist*Math.cos(el)*Math.sin(az)];
 var z=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=Math.hypot(z[0],z[1],z[2]);z=z.map(function(v){return v/l});
 var x=[z[2],0,-z[0]];l=Math.hypot(x[0],x[2]);x=[x[0]/l,0,x[2]/l];var y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
 function d(a){return-(a[0]*e[0]+a[1]*e[1]+a[2]*e[2])}
 var f=1/Math.tan(.3),n=.03,far=60,a=W/H,px=f/a,A=(far+n)/(n-far),B=2*far*n/(n-far);
 return{e:e,m:[px*x[0],f*y[0],A*z[0],-z[0],px*x[1],f*y[1],A*z[1],-z[1],px*x[2],f*y[2],A*z[2],-z[2],px*d(x),f*d(y),A*d(z)+B,-d(z)]}}
function project(m,q){var c=[0,1,3].map(function(r){return m[r]*q[0]+m[4+r]*q[1]+m[8+r]*q[2]+m[12+r]});return[c[0]/c[2],c[1]/c[2]]}
/* scale and place the instrument so it fits its space on any screen */
function fitTo(m){var x0=9,x1=-9,y0=9,y1=-9;[-1.3,.67].forEach(function(x){[.16,1.89].forEach(function(y){[-2.25,2.25].forEach(function(z){var q=project(m,[x,y,z]);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])})})});
 var k=.9*Math.min(box.w/W*2/(x1-x0),box.h/H*2/(y1-y0));return[(box.x/W*2-1)-k*(x0+x1)/2,(1-box.y/H*2)-k*(y0+y1)/2,k]}
function size(){W=pin.clientWidth;H=pin.clientHeight;var r=Math.min(devicePixelRatio||1,lite?1:2,Math.sqrt(1100000/(W*H)));cv.width=W*r;cv.height=H*r;
 var below=calm?0:copy.offsetTop+line.offsetTop+line.offsetHeight+24,room=H-below-24;
 box={x:W/2,y:below+room/2,w:Math.min(W*.96,900),h:Math.min(room,H*.56)};
 if(!calm&&W>H*1.3&&H<600)box={x:W*.73,y:H/2+30,w:W*.5,h:H-120};
 if(calm)box={x:W/2,y:H/2,w:Math.min(W*.94,900),h:H*.9};
 was='';run()}
function frame(now){raf=0;if(!ready)return;t0=t0||-1e5;var dt=Math.min(50,now-(last||now));last=now;
 var intro=calm?1:1-Math.pow(1-clamp((now-t0)/1600),3),r=home.getBoundingClientRect(),want=calm?0:clamp(-r.top/(r.height-H));
 p+=(want-p)*(1-Math.exp(-dt/90));if(Math.abs(want-p)<.0004)p=want;
 var ring=tap?(now-tap)/1500:1;if(ring>=1)tap=0;
 var key=ring.toFixed(3)+p.toFixed(4)+intro.toFixed(3)+mx.toFixed(2)+cv.width;
 if(key!==was){was=key;
  var turn=seg(0,.26),play=tap?ring:clamp((p-.18)/.24),pull=clamp((p-.14)/.2),dive=seg(.4,.66),into=seg(.46,.68),light=seg(.54,.66),done=seg(.64,.74),gone=seg(.46,.58);
  var portrait=W<H,az=-(mix(portrait?.95:.7,portrait?.5:.12,turn)+(1-intro)*.75-dive*(portrait?.5:.12))+mx*.09*(1-turn),el=mix(.42,.6,turn)+dive*.75,
   G=[-.66,1.74,0],c0=[-.3,1,0],tg=[mix(c0[0],G[0],dive),mix(c0[1],G[1],dive),0],dist=mix(12,.34,Math.pow(into,.7)),v=view(az,el,dist,tg),
   rest=view(az,el,12,c0),f=fitTo(rest.m),k=1-dive,F=[f[0]*k,f[1]*k-(1-intro)*.35,mix(1,f[2],k)*(.8+.2*intro)];
  if(done<1){gl.viewport(0,0,cv.width,cv.height);gl.clear(16640);
   gl.uniformMatrix4fv(un.V,false,v.m);gl.uniform3fv(un.F,F);gl.uniform3fv(un.E,v.e);gl.uniform1f(un.play,play);gl.uniform1f(un.pull,pull);
   gl.uniform1f(un.glow,seg(.2,.4)*.35+seg(.42,.64)*.9);gl.uniform1f(un.alpha,intro);
   gl.disable(3042);attribs(vb);gl.bindBuffer(34963,ib);
   if(dive<.4&&!(navigator.deviceMemory<=2)){gl.uniform1f(un.mirror,1);gl.drawElements(4,count,5123,0);gl.clear(256);gl.uniform1f(un.mirror,0);gl.enable(3042);gl.depthMask(false);attribs(floor);gl.drawArrays(4,0,6);gl.depthMask(true);gl.disable(3042);attribs(vb)}else gl.uniform1f(un.mirror,0);
   gl.clear(256);gl.drawElements(4,count,5123,0);}
  cv.style.visibility=done<1?'visible':'hidden';
  var still=pin.querySelector('.still'),hint=pin.querySelector('.chord.hint');if(still){still.remove();if(hint)hint.remove()}
  function at(q){var c=project(v.m,q);return[(c[0]*F[2]+F[0]+1)*W/2,(1-c[1]*F[2]-F[1])*H/2]}
  src=[at([-.66,1.8,-1.6]),at([-.66,1.8,1.6])];
  var mid=at([0,1.05,0]),span=Math.max(120,Math.abs(src[1][0]-src[0][0]));hot.style.transform='translate3d('+(mid[0]-90)+'px,'+(mid[1]-55)+'px,0) scale('+span*1.2/180+','+span*.64/110+')';hot.hidden=p>.3;fade=(1-seg(.42,.6))*intro;amb.style.opacity=1-light;
  halo.style.transform='translate3d('+(src[0][0]+src[1][0])/2+'px,'+(src[0][1]+src[1][1])/2+'px,0)';
  var g=project(v.m,G);lit.style.setProperty('--lx',(g[0]*F[2]+F[0]+1)*50+'%');lit.style.setProperty('--ly',(1-g[1]*F[2]-F[1])*50+'%');
  lit.style.opacity=light;white.style.opacity=done;
  copy.style.opacity=1-gone;copy.style.transform='translate3d(0,'+(-gone*60)+'px,0)';copy.style.visibility=gone>.98?'hidden':'visible'}
 if(intro<1||tap||p!==want)run()}
function run(){if(!raf&&seen&&!calm)raf=requestAnimationFrame(frame);else if(calm&&!raf)raf=requestAnimationFrame(frame)}
var amb=home.querySelector('.amb'),halo=amb.appendChild(document.createElement('s')),ac=amb.querySelector('canvas'),a2=ac.getContext('2d'),src=null,fade=0,bits=[],aw=0,ah=0,prev=0;
function drift(now){if(prev&&now-prev<30)return requestAnimationFrame(drift);var dt=Math.min(.05,(now-(prev||now))/1000);prev=now;
 if(seen&&src&&fade>0){if(aw!==W||ah!==H){aw=ac.width=W;ah=ac.height=H;bits=[];for(var i=0;i<28;i++)bits.push({dust:true,x:Math.random(),y:Math.random(),r:.6+Math.random()*1.4,s:Math.random()*6});for(i=0;i<9;i++)bits.push({t:-i*.11,s:Math.random()*6})}
  a2.clearRect(0,0,W,H);
  bits.forEach(function(b){if(b.dust){b.y+=dt*.012;b.x+=Math.sin(now/2600+b.s)*dt*.006;if(b.y>1)b.y=0;var spread=.08+b.y*.3;
    a2.globalAlpha=fade*(.12+.22*Math.max(0,Math.sin(now/900+b.s)));a2.fillStyle='#ffe2c4';a2.beginPath();a2.arc(W/2+(b.x-.5)*W*spread*2,b.y*H,b.r,0,6.3);a2.fill();return}
   b.t+=dt*.15;if(b.t>1||b.x===undefined&&b.t>0){if(b.t>1)b.t=0;var k=Math.random();b.x=src[0][0]+(src[1][0]-src[0][0])*k;b.y=src[0][1]+(src[1][1]-src[0][1])*k;b.g=Math.random()<.5?'\u266a':'\u266b';b.z=14+Math.random()*9}
   if(b.t<=0)return;var up=b.t*Math.min(170,H*.22);a2.save();a2.translate(b.x+Math.sin(b.t*6+b.s)*14*b.t,b.y-up);a2.rotate(Math.sin(b.t*5+b.s)*.22);
   a2.globalAlpha=fade*.55*Math.sin(Math.PI*b.t);a2.fillStyle=b.s>3?'#ff9a6b':'#f4ece4';a2.font=b.z+'px serif';a2.fillText(b.g,0,0);a2.restore()})}
 else if(aw)a2.clearRect(0,0,aw,ah);
 requestAnimationFrame(drift)}
if(!calm)setTimeout(function(){if(!lite)requestAnimationFrame(drift)},2600);
var hot=document.createElement('button');hot.type='button';hot.className='chord';hot.setAttribute('aria-label','Play a harmonium chord');hot.innerHTML='<i></i>';pin.appendChild(hot);
/* reed-like chord made in the browser, no sound file needed */
function chord(){var C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac2=ac2||new C();ac2.resume();var t=ac2.currentTime,out=ac2.createGain(),lp=ac2.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2300;
 out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(.16,t+.12);out.gain.linearRampToValueAtTime(.12,t+1.2);out.gain.exponentialRampToValueAtTime(.001,t+2.4);lp.connect(out);out.connect(ac2.destination);
 [261.63,329.63,392,523.25].forEach(function(f,i){[['sawtooth',1,.5],['square',1.004,.22]].forEach(function(v){var o=ac2.createOscillator(),gn=ac2.createGain();o.type=v[0];o.frequency.value=f*v[1];gn.gain.value=v[2]*(i===3?.5:1);o.connect(gn);gn.connect(lp);o.start(t+i*.05);o.stop(t+2.5)})})}
hot.addEventListener('click',function(){chord();tap=performance.now();was='';hot.classList.add('used');run()});
new IntersectionObserver(function(es){seen=es[0].isIntersecting;last=0;was='';run()}).observe(home);
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;run()}},{passive:true});
addEventListener('resize',size);addEventListener('scroll',run,{passive:true});new ResizeObserver(function(){if(ready)size()}).observe(copy);
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=false});cv.addEventListener('webglcontextrestored',function(){location.reload()});
}
/* first paint is a still of the same scene; the 3D starts on the first touch or scroll */
(function(){
var home=document.getElementById('home'),pin=home.querySelector('.pin'),copy=home.querySelector('.hero-content'),line=copy.querySelector('.hero-location'),
 R=document.documentElement.dataset.root||'',calm=matchMedia('(prefers-reduced-motion: reduce)').matches,started=false,
 img=new Image(),dot=document.createElement('button'),events=['pointerdown','touchstart','scroll','wheel','keydown','pointermove'];
var tall=innerWidth<innerHeight,asp=tall?1.215:1.418;
img.className='still arrive';img.alt='';img.setAttribute('fetchpriority','high');img.src=R+'images/harmonium/still-'+(tall?'tall':'wide')+'.webp';
dot.type='button';dot.className='chord hint';dot.setAttribute('aria-label','Play a harmonium chord');dot.innerHTML='<i></i>';
function place(){if(!img.isConnected)return;var W=pin.clientWidth,H=pin.clientHeight,below=calm?0:copy.offsetTop+line.offsetTop+line.offsetHeight+24,room=H-below-24,
 box={x:W/2,y:below+room/2,w:Math.min(W*.96,900),h:Math.min(room,H*.56)};
 if(!calm&&W>H*1.3&&H<600)box={x:W*.73,y:H/2+30,w:W*.5,h:H-120};
 if(calm)box={x:W/2,y:H/2,w:Math.min(W*.94,900),h:H*.9};
 var w=.9*Math.min(box.w,box.h*asp),h=w/asp;img.style.cssText='left:'+(box.x-w*.55)+'px;top:'+(box.y-h*.55)+'px;width:'+w*1.1+'px';
 dot.style.transform='translate3d('+(box.x-90)+'px,'+(box.y-55)+'px,0) scale('+w*.8/180+','+h*.6/110+')'}
function boot(){if(started)return;started=true;events.forEach(function(e){removeEventListener(e,boot)});bootHarmonium()}
dot.addEventListener('click',function(){boot();var hot=pin.querySelector('.chord:not(.hint)');if(hot)hot.click();dot.remove()});
pin.appendChild(img);pin.appendChild(dot);place();
events.forEach(function(e){addEventListener(e,boot,{passive:true})});setTimeout(boot,12000);
addEventListener('resize',place);addEventListener('load',place);if(document.fonts)document.fonts.ready.then(place);
if(scrollY>10)boot();
})();
