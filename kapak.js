/* Kapak: Until It Passes'in dört görünümü, fotoğraflardan üretilmiş 3B modeller.
   Işık dokunun içinde olduğu için gölgeleme yok; three.js gerekmez.
   assets/kapak/<ad>.bin  = Uint32 [nokta, üçgen], sınırlar (6 float), konum u16x3+dolgu, uv u16x2, dizin u16
   assets/kapak/<ad>.webp = doku */
window.KAPAK=(()=>{
const S='?v=1',TABAN=document.querySelector('script[src*="kapak.js"]')?.src.replace(/kapak\.js.*$/,'')||'';
const AD=['yun','tuylu','suet','buzgu'],BOY=[.97,1.03,1,.95],YON=[.06,-.06,.05,-.05];
const ARA=1.12,EN=4.7,YUK=2.06,UZAK=9,SINIR=.45;
const VS='attribute vec3 p;attribute vec2 u;uniform mat3 o;uniform vec4 y;uniform vec4 k;uniform vec2 r;varying vec2 v;void main(){vec3 q=(o*(p*r.x+vec3(y.w,r.y,0.)))*k.w+vec3(y.x,y.y,0.);float w=1.-q.z/9.;gl_Position=vec4(q.x*k.x,q.y*k.y,-q.z*.2*w,w);v=u;}';
const FS='precision mediump float;uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,1.);}';
const GV='attribute vec2 p;uniform vec4 y;uniform vec2 k;varying vec2 v;void main(){v=p;gl_Position=vec4((p.x*y.z+y.x)*k.x,(p.y*y.w+y.y)*k.y,.9,1.);}';
const GF='precision mediump float;varying vec2 v;void main(){float d=clamp(1.-length(v),0.,1.);gl_FragColor=vec4(0.,0.,0.,d*d*.5);}';
let gl,P,G,gb,cv,kok,M=[],W=0,H=0,dar=false,odak=0,kay=0,hedef=0,imlec=0,imY=0,son=0,gorunur=true,rafId=0,elle=0,tut=null,ek=[0,0,0,0];
const az=matchMedia('(prefers-reduced-motion:reduce)');
function prog(v,f){const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);});
  gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'u');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('kapak shader');return p;}
async function yukle(i){
  const [b,im]=await Promise.all([fetch(TABAN+'assets/kapak/'+AD[i]+'.bin'+S).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}),
    new Promise((ok,no)=>{const g=new Image();g.onload=()=>(g.decode?g.decode():Promise.resolve()).then(()=>ok(g),()=>ok(g));g.onerror=no;g.src=TABAN+'assets/kapak/'+AD[i]+'.webp'+S;})]);
  const [n,m]=new Uint32Array(b,0,2),s=new Float32Array(b,8,6),mk=(t,d)=>{const x=gl.createBuffer();gl.bindBuffer(t,x);gl.bufferData(t,d,gl.STATIC_DRAW);return x;};
  const o={n:m*3,s,p:mk(gl.ARRAY_BUFFER,new Uint8Array(b,32,n*12)),d:mk(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(b,32+n*12,m*3)),t:gl.createTexture()};
  gl.bindTexture(gl.TEXTURE_2D,o.t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);
  M[i]=o;}
function boyut(){const r=kok.getBoundingClientRect(),o=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=Math.round(W*o);cv.height=Math.round(H*o);dar=innerWidth<=820;}
function ciz(t){
  const px=dar?H/YUK:Math.min(W/EN,H/YUK),kx=2*px/W,ky=2*px/H,taban=-YUK/2+.05,yer=dar||H/YUK<=W/EN?0:-(H/px-YUK)/2;
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const x=i=>dar?(((i-kay+2)%4+4)%4-2)*ARA:(i-1.5)*ARA;
  gl.useProgram(G);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.bindBuffer(gl.ARRAY_BUFFER,gb);gl.enableVertexAttribArray(0);gl.disableVertexAttribArray(1);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.uniform2f(gl.getUniformLocation(G,'k'),kx,ky);for(let i=0;i<4;i++){gl.uniform4f(gl.getUniformLocation(G,'y'),x(i),yer+taban+.015,.62,.07);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
  gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(P);const U=n=>gl.getUniformLocation(P,n);gl.enableVertexAttribArray(1);
  for(let i=0;i<4;i++){const m=M[i];if(!m)continue;
    let a=ek[i]+YON[i]+(az.matches?0:Math.sin(t*.00055+i*1.7)*.3)+imlec*.22;a=Math.max(-SINIR,Math.min(SINIR,a));if(KAPAK.aci!=null)a=KAPAK.aci;
    const c=Math.cos(a),s=Math.sin(a),b=BOY[i],q=m.s;
    gl.uniformMatrix3fv(U('o'),false,[c,0,-s,0,1,0,s,0,c]);gl.uniform4f(U('y'),x(i),yer+taban,0,0);gl.uniform4f(U('k'),kx,ky,0,b);gl.uniform2f(U('r'),1,-q[1]);
    gl.uniform3f(U('mn'),q[0],q[1],q[2]);gl.uniform3f(U('bo'),q[3],q[4],q[5]);
    gl.bindBuffer(gl.ARRAY_BUFFER,m.p);gl.vertexAttribPointer(0,3,gl.UNSIGNED_SHORT,true,12,0);gl.vertexAttribPointer(1,2,gl.UNSIGNED_SHORT,true,12,8);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.d);gl.bindTexture(gl.TEXTURE_2D,m.t);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0);}
}
function kare(t){rafId=0;if(!gorunur||document.hidden)return;
  if(dar&&!az.matches&&!elle&&t-son>5200){son=t;hedef++;}
  kay+=(hedef-kay)*(az.matches?1:.075);if(!tut)for(let i=0;i<4;i++)ek[i]*=.965;
  imlec+=(imY-imlec)*.06;ciz(t);
  if(!az.matches||tut||Math.abs(hedef-kay)>.001||ek.some(e=>Math.abs(e)>.002))rafId=requestAnimationFrame(kare);}
const uyan=()=>{if(!rafId&&gl)rafId=requestAnimationFrame(kare);};
function olaylar(){
  addEventListener('resize',()=>{boyut();uyan();});document.addEventListener('visibilitychange',uyan);
  new IntersectionObserver(e=>{gorunur=e[0].isIntersecting;uyan();}).observe(kok);
  kok.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!tut&&!az.matches)imY=(e.clientX/innerWidth-.5)*2;if(!tut)return;
    const d=e.clientX-tut.x;if(dar)hedef=tut.h-d/(H/YUK*ARA);else ek[tut.i]=Math.max(-SINIR,Math.min(SINIR,tut.e+d*.006));uyan();});
  kok.addEventListener('pointerleave',()=>{imY=0;});
  kok.addEventListener('pointerdown',e=>{if(e.button)return;const px=Math.min(W/EN,H/YUK),i=Math.max(0,Math.min(3,Math.round((e.clientX-W/2)/px/ARA+1.5)));tut={x:e.clientX,i,e:ek[i],h:Math.round(hedef)};elle=1;kok.setPointerCapture(e.pointerId);uyan();});
  const birak=e=>{if(!tut)return;if(dar){const d=e.type==='pointerup'?e.clientX-tut.x:0;hedef=tut.h+(d<-30?1:d>30?-1:0);}tut=null;uyan();};
  kok.addEventListener('pointerup',birak);kok.addEventListener('pointercancel',birak);
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;kok.classList.remove('hazir');});
}
async function kur(el){
  if(kok)return;kok=el;cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
  gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:!!KAPAK.sakla});if(!gl)return;
  P=prog(VS.replace('uniform vec2 r;','uniform vec2 r;uniform vec3 mn;uniform vec3 bo;').replace('p*r.x','(p*bo+mn)'),FS);G=prog(GV,GF);
  gb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,gb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  try{await Promise.all(AD.map((_,i)=>yukle(i)));}catch(e){gl=null;return;}   // inmezse durağan görsel kalır
  if(!gl)return;kok.appendChild(cv);boyut();son=performance.now();ciz(son);kok.classList.add('hazir');olaylar();uyan();KAPAK.tamam=true;
}
return {kur,ciz:()=>{boyut();ciz(0);},odakla:i=>{kay=hedef=i;}};
})();
