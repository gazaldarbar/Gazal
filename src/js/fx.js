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

/* curtain: your velvet photo, folded and lit on the graphics chip */
(function(){
var R=document.documentElement.dataset.root||'',box=document.querySelector('.curtain');if(!box)return;
function fade(){box.animate([{opacity:1},{opacity:1,offset:.4},{opacity:0}],{duration:1800,fill:'forwards'}).onfinish=function(){box.remove()}}
function slide(){box.animate([{transform:'none'},{transform:'translateY(105%)'}],{duration:1600,delay:400,easing:'cubic-bezier(.55,0,.8,.6)',fill:'forwards'}).onfinish=function(){box.remove()}}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return fade();
var cv=document.createElement('canvas'),gl=cv.getContext('webgl',{premultipliedAlpha:true});if(!gl)return slide();
var FS=`precision mediump float;uniform sampler2D T;uniform float t,A;varying vec2 p;
float lum(vec2 u){return dot(texture2D(T,u).rgb,vec3(.3,.59,.11));}
void main(){float x=p.x,y=p.y;
 float d=abs(x-.5)*.42+.035*sin(x*17.);float k=max(t-d,0.);
 float top=k*k*.85+min(k*.1,.04)*sin(x*9.+t*5.)+min(k*.04,.012)*sin(x*22.-t*6.);
 if(y<top){float s=smoothstep(.09,0.,top-y)*step(.001,k)*.45;gl_FragColor=vec4(0.,0.,0.,s);return;}
 float v=(y-top)/max(1.-top,.001);float m=min(k*1.6,1.);
 float sway=m*(.028*sin(x*7.+k*6.-v*3.)+.008*sin(x*17.-k*8.+v*5.));
 float crease=m*exp(-v*5.)*sin(v*26.-k*10.+sin(x*8.)*1.5);
 float w=min(A/1.667,1.);w=max(w,.46);
 vec2 u=vec2((x-.5)*w+.5+sway*w+crease*.012,mix(v,pow(v,.8),m)+crease*.008);
 u=clamp(u,vec2(.002),vec2(.998));
 vec3 c=pow(texture2D(T,u).rgb,vec3(2.2));
 float e=.004;
 vec3 n=normalize(vec3((lum(u-vec2(e,0.))-lum(u+vec2(e,0.)))*.9-m*cos(x*24.+k*7.)*.14,crease*.45,1.));
 vec3 L=normalize(vec3(.55*sin(t*1.3-.6),.45,.75));
 float dif=max(dot(n,L),0.);float spec=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),22.);
 float sheen=pow(1.-n.z,1.6);
 c*=.72+.36*dif;c+=vec3(1.,.45,.2)*spec*.07+vec3(1.,.3,.1)*sheen*.1;
 c+=vec3(1.,.55,.3)*m*exp(-v*60.)*.25;
 vec2 q=vec2((x-.5)*A,y);
 float ang=atan(q.x,q.y+.25);float cone=exp(-ang*ang*5.)*exp(-y*1.1);
 float rays=.65+.35*sin(ang*23.+t*1.7)*sin(ang*11.-t);
 c+=vec3(1.,.66,.42)*cone*rays*.09*(.25+c.r);
 c*=1.04;c=mix(c,c*c*(3.-2.*c),.18);
 c=pow(clamp(c,0.,1.),vec3(1./2.2));
 c*=1.-.35*pow(length((p-.5)*vec2(1.1,.8)),2.2);
 c+=(fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5)-.5)*.025;
 gl_FragColor=vec4(c,1.);}`;
function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s}
var pr=gl.createProgram();gl.attachShader(pr,sh(35633,'attribute vec2 a;varying vec2 p;void main(){p=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,sh(35632,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,35714))return slide();
var img=new Image();img.onerror=fade;img.onload=function(){
 gl.useProgram(pr);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
 gl.bindTexture(3553,gl.createTexture());gl.texImage2D(3553,0,6408,6408,5121,img);[10242,10243].forEach(function(n){gl.texParameteri(3553,n,33071)});gl.texParameteri(3553,10241,9729);
 var r=Math.min(devicePixelRatio||1,1.5),W=box.clientWidth,H=box.clientHeight;cv.width=W*r;cv.height=H*r;gl.viewport(0,0,cv.width,cv.height);
 gl.uniform1f(gl.getUniformLocation(pr,'A'),W/H);var T=gl.getUniformLocation(pr,'t'),start;
 function draw(now){start=start||now;var t=(now-start)/1000-.7;gl.uniform1f(T,t);gl.drawArrays(4,0,3);box.style.background='none';if(t<1.55)requestAnimationFrame(draw);else box.remove()}
 box.appendChild(cv);requestAnimationFrame(draw)};
img.src=R+'images/curtain.webp';
})();
