/* Harmonium entrance: it arrives, turns, plays itself, and you fly in through the sound holes on top */
(function(){
var home=document.getElementById('home'),pin=home.querySelector('.pin'),cv=home.querySelector('.scene'),copy=home.querySelector('.hero-content'),lit=home.querySelector('.lit'),white=lit.firstElementChild,
 line=copy.querySelector('.hero-location'),R=document.documentElement.dataset.root||'',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var gl=cv.getContext('webgl',{antialias:true,powerPreference:'high-performance'});
function fail(){home.classList.add('no3d')}
if(!gl)return fail();
var VS=`attribute vec3 P,N;attribute vec2 M,U;uniform mat4 V;uniform vec3 F;uniform float play,pull;varying vec3 n,w;varying vec2 u;varying float m,hit;
void main(){vec3 p=P/8000.;m=M.x;float d=M.y/255.;hit=0.;
 if(m==0.&&d>0.||m==2.){float k=(d-(1.-play*1.3+.15))*9.;hit=exp(-k*k)*step(.001,play)*step(play,.999);p.y-=hit*.07;}
 if(m==4.){p.x+=.22*smoothstep(d*.7,d*.7+.3,pull);}
 n=N;w=p;u=U/4000.;vec4 c=V*vec4(p,1.);c.xy=c.xy*F.z+F.xy*c.w;gl_Position=c;}`,
FS=`precision mediump float;uniform sampler2D T;uniform vec3 E;uniform float glow,alpha;varying vec3 n,w;varying vec2 u;varying float m,hit;
void main(){float k=floor(m+.5);
 if(k>6.5){vec2 q=(w.xz-vec2(-.3,0.))/vec2(1.9,3.);float s=(1.-smoothstep(.2,1.,length(q)))*.55*alpha;gl_FragColor=vec4(0.,0.,0.,s);return;}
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
 gl_FragColor=vec4(c*alpha,alpha);}`;
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(35633,VS));gl.attachShader(pr,sh(35632,FS));
['P','N','M','U'].forEach(function(a,i){gl.bindAttribLocation(pr,i,a)});gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,35714))return fail();
gl.useProgram(pr);var un={};['V','F','play','pull','E','glow','alpha'].forEach(function(k){un[k]=gl.getUniformLocation(pr,k)});
var img=new Image(),data,ready=false,count,vb,ib,floor;
img.src=R+'images/harmonium/wood.webp';
Promise.all([fetch(R+'images/harmonium/model.bin').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}),new Promise(function(a,b){img.onload=a;img.onerror=b})]).then(function(x){data=x[0];upload()}).catch(fail);
function buf(t,d){var b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,35044);return b}
function attribs(b){gl.bindBuffer(34962,b);[[3,5122,false,0],[4,5120,true,8],[2,5121,false,6],[2,5122,false,12]].forEach(function(a,i){var slot=[0,1,2,3][i];gl.enableVertexAttribArray(slot);gl.vertexAttribPointer(slot,a[0],a[1],a[2],16,a[3])})}
function upload(){var h=new Uint32Array(data,0,2);count=h[1];
 vb=buf(34962,new Uint8Array(data,8,h[0]*16));ib=buf(34963,new Uint16Array(data,8+h[0]*16,count));
 var q=new ArrayBuffer(96),s=new Int16Array(q),c=new Uint8Array(q);[[-3,-4],[2.4,-4],[2.4,4],[-3,-4],[2.4,4],[-3,4]].forEach(function(v,i){s.set([v[0]*8000,.155*8000,v[1]*8000],i*8);c[i*16+6]=7});floor=buf(34962,q);
 gl.bindTexture(3553,gl.createTexture());gl.texImage2D(3553,0,6407,6407,5121,img);gl.generateMipmap(3553);gl.texParameteri(3553,10241,9987);
 gl.enable(2929);gl.blendFunc(1,771);gl.clearColor(0,0,0,0);ready=true;size()}
function clamp(v){return Math.max(0,Math.min(1,v))}
var p=0,t0,last,mx=0,raf=0,was='',seen=true,W,H,box,fit;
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
function size(){W=pin.clientWidth;H=pin.clientHeight;var r=Math.min(devicePixelRatio||1,2,Math.sqrt(1600000/(W*H)));cv.width=W*r;cv.height=H*r;
 var below=calm?0:copy.offsetTop+line.offsetTop+line.offsetHeight+24,room=H-below-24;
 box={x:W/2,y:below+room/2,w:Math.min(W*.96,900),h:Math.min(room,H*.56)};
 if(!calm&&W>H*1.3&&H<600)box={x:W*.73,y:H/2+30,w:W*.5,h:H-120};
 if(calm)box={x:W/2,y:H/2,w:Math.min(W*.94,900),h:H*.9};
 was='';run()}
function frame(now){raf=0;if(!ready)return;t0=t0||now;var dt=Math.min(50,now-(last||now));last=now;
 var intro=calm?1:1-Math.pow(1-clamp((now-t0)/1600),3),r=home.getBoundingClientRect(),want=calm?0:clamp(-r.top/(r.height-H));
 p+=(want-p)*(1-Math.exp(-dt/90));if(Math.abs(want-p)<.0004)p=want;
 var key=p.toFixed(4)+intro.toFixed(3)+mx.toFixed(2)+cv.width;
 if(key!==was){was=key;
  var turn=seg(0,.26),play=clamp((p-.18)/.24),pull=clamp((p-.14)/.2),dive=seg(.4,.66),into=seg(.46,.68),light=seg(.54,.66),done=seg(.64,.74),gone=seg(.46,.58);
  var portrait=W<H,az=-(mix(portrait?.95:.7,portrait?.5:.12,turn)+(1-intro)*.75-dive*(portrait?.5:.12))+mx*.09*(1-turn),el=mix(.42,.6,turn)+dive*.75,
   G=[-.66,1.74,0],c0=[-.3,1,0],tg=[mix(c0[0],G[0],dive),mix(c0[1],G[1],dive),0],dist=mix(12,.34,Math.pow(into,.7)),v=view(az,el,dist,tg),
   rest=view(az,el,12,c0),f=fitTo(rest.m),k=1-dive,F=[f[0]*k,f[1]*k-(1-intro)*.35,mix(1,f[2],k)*(.8+.2*intro)];
  if(done<1){gl.viewport(0,0,cv.width,cv.height);gl.clear(16640);
   gl.uniformMatrix4fv(un.V,false,v.m);gl.uniform3fv(un.F,F);gl.uniform3fv(un.E,v.e);gl.uniform1f(un.play,play);gl.uniform1f(un.pull,pull);
   gl.uniform1f(un.glow,seg(.2,.4)*.35+seg(.42,.64)*.9);gl.uniform1f(un.alpha,intro);
   gl.disable(3042);attribs(vb);gl.bindBuffer(34963,ib);gl.drawElements(4,count,5123,0);
   if(dive<.5){gl.enable(3042);gl.depthMask(false);attribs(floor);gl.drawArrays(4,0,6);gl.depthMask(true)}}
  cv.style.visibility=done<1?'visible':'hidden';
  var g=project(v.m,G);lit.style.setProperty('--lx',(g[0]*F[2]+F[0]+1)*50+'%');lit.style.setProperty('--ly',(1-g[1]*F[2]-F[1])*50+'%');
  lit.style.opacity=light;white.style.opacity=done;
  copy.style.opacity=1-gone;copy.style.transform='translate3d(0,'+(-gone*60)+'px,0)';copy.style.visibility=gone>.98?'hidden':'visible'}
 run()}
function run(){if(!raf&&seen&&!calm)raf=requestAnimationFrame(frame);else if(calm&&!raf)raf=requestAnimationFrame(frame)}
new IntersectionObserver(function(es){seen=es[0].isIntersecting;last=0;was='';run()}).observe(home);
addEventListener('pointermove',function(e){if(e.pointerType==='mouse')mx=e.clientX/innerWidth*2-1},{passive:true});
addEventListener('resize',size);new ResizeObserver(function(){if(ready)size()}).observe(copy);
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=false});cv.addEventListener('webglcontextrestored',function(){location.reload()});
})();
