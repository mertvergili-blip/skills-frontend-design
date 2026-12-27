/* LOOK'LAR 3B: koleksiyonun dört look'u, tasarım sayfasında ve müzede. Yalnızca gerekince yüklenir.
   Modellerde ışık ve kumaş dokusu yüzeye işlidir (assets/podyum/3d), sahnede ayrıca ışık yoktur. */
(function(){
const sozler={};let _yuk=null;
const yukleyici=()=>_yuk||(_yuk=Promise.all([(window.THREE?Promise.resolve():betikYukle(THREE_URL)).then(()=>THREE.GLTFLoader||betikYukle('assets/kitaplik/GLTFLoader-r128.js')),typeof PAKET==='undefined'?betikYukle('paket.js?v=1'):0]).catch(e=>{_yuk=null;throw e;}));
/* Kıvrım kenarlarında dokunun en küçük hâli okunursa komşu parçaların rengi karışır: küçültme sınırlı */
function dokuOku(s){
  s.vertexShader=s.vertexShader.replace('#include <uv_pars_vertex>','#if __VERSION__>=300\ncentroid varying vec2 vUv;\n#else\nvarying vec2 vUv;\n#endif\nuniform mat3 uvTransform;');
  s.fragmentShader=s.fragmentShader.replace('#include <uv_pars_fragment>','#if __VERSION__>=300\ncentroid varying vec2 vUv;\n#else\nvarying vec2 vUv;\n#endif')
    .replace('#include <map_fragment>','#if __VERSION__>=300\nvec2 tx=dFdx(vUv)*2048.,ty=dFdy(vUv)*2048.;diffuseColor*=mapTexelToLinear(textureLod(map,vUv,clamp(.5*log2(max(dot(tx,tx),dot(ty,ty))+1e-9)-.3,0.,1.5)));\n#else\ndiffuseColor*=mapTexelToLinear(texture2D(map,vUv,-1.));\n#endif');
}
/* l: look ya da {model} kaydı, veya look sırası. ilerle(0..1) iniş sırasında çağrılır */
function yukle(l,ilerle){
  if(typeof l==='number')l=PODYUM.lookler[l];
  if(l.form>=0){const a='form'+l.form;return sozler[a]||(sozler[a]=muzeBetik().then(()=>MUZE.figur(l.form)).catch(e=>{delete sozler[a];throw e;}));}
  const n=l.model;
  return sozler[n]||(sozler[n]=yukleyici().then(()=>PAKET.al(n,ilerle)).then(b=>new Promise((ok,h)=>new THREE.GLTFLoader().parse(b,'',ok,h))).then(v=>{
    v.scene.traverse(k=>{if(!k.isMesh)return;
      /* tüy ve ipliklerin rengi köşelerde karekök olarak durur: koyu tonlarda bantlanma olmaz */
      if(k.material.name==='tel')k.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=vColor.rgb*vColor.rgb;');};
      /* astar, kumaşın hemen altındadır: 5 mm geride sayılır ki kıvrım kenarından görünmesin */
      if(k.material.map)k.material.onBeforeCompile=k.material.name==='astar'?s=>{dokuOku(s);s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nfloat gz=mvPosition.z-.005;gl_Position.z=(projectionMatrix[2][2]*gz+projectionMatrix[3][2])/-gz*gl_Position.w;');}:dokuOku;});
    return v.scene;}).catch(e=>{delete sozler[n];throw e;}));
}
/* ===== Tasarım sayfasındaki döner sahne ===== */
const FOV=24,ILK=.18;let BOY=2.42,ORTA=1.06,EN=2.15; // kadraj: görünen boy, orta yükseklik, en az görünen en (m); kayıtta l.kadraj varsa o
let R=null,cam,sahne,kutu,secili=-1,model=null,aci=ILK,hiz=0,tasi=null,dokundu=false,gorunur=false,dongu=0,son=0,egim=.05,istek=0;
function sahneKur(){
  R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.outputEncoding=THREE.sRGBEncoding;R.setPixelRatio(Math.min(devicePixelRatio,2));
  cam=new THREE.PerspectiveCamera(FOV,1,.5,40);sahne=new THREE.Scene();
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,8,128,128,128);
  g.addColorStop(0,'rgba(0,0,0,.34)');g.addColorStop(.45,'rgba(0,0,0,.12)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,256,256);
  const z=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.35),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));z.rotation.x=-Math.PI/2;z.position.y=-.004;sahne.add(z);
  const el=R.domElement;
  el.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;tasi={x:e.clientX,y:e.clientY};hiz=0;dokundu=true;try{el.setPointerCapture(e.pointerId);}catch(h){}kutu.classList.add('dokundu');calis();});
  el.addEventListener('pointermove',e=>{if(!tasi||!e.isPrimary)return;const d=e.clientX-tasi.x;hiz=d*.0075;aci+=hiz;
    if(e.pointerType==='mouse')egim=Math.min(.5,Math.max(-.08,egim+(e.clientY-tasi.y)*.003));tasi={x:e.clientX,y:e.clientY};calis();});
  const birak=()=>{tasi=null;};el.addEventListener('pointerup',birak);el.addEventListener('pointercancel',birak);
}
function boyut(){
  if(!R||!kutu||!kutu.clientWidth)return;const w=kutu.clientWidth,h=kutu.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();calis();
}
const gorBoy=()=>Math.max(BOY,EN*kutu.clientHeight/kutu.clientWidth);
function ciz(){
  const d=gorBoy()/2/Math.tan(FOV*Math.PI/360);cam.position.set(0,ORTA+Math.sin(egim)*d,Math.cos(egim)*d);cam.lookAt(0,ORTA,0);if(model)model.rotation.y=aci;R.render(sahne,cam);
}
function kare(t){
  dongu=0;if(!gorunur||!model||!kutu.isConnected)return;
  const dt=Math.min((t-son)/1000,.05);son=t;
  if(!tasi){if(!dokundu&&!azHareket)aci+=dt*.32;else{aci+=hiz;hiz*=Math.exp(-dt*4.5);if(Math.abs(hiz)<.0004)hiz=0;}}
  ciz();if(tasi||hiz||(!dokundu&&!azHareket))calis();
}
function calis(){if(!dongu){dongu=requestAnimationFrame(kare);}}
const goz=new IntersectionObserver(e=>{gorunur=e[e.length-1].isIntersecting;if(gorunur){son=performance.now();calis();}});
const olc=new ResizeObserver(boyut);
/* kutuya n. look'u koyar; model inene kadar kutudaki ön görsel durur */
function goster(k,n){
  const bu=++istek;kutu=k;secili=n;k.classList.remove('hazir','hata');k.classList.add('yukleniyor');k.style.setProperty('--y',0);
  return yukle(n,o=>{if(bu===istek)k.style.setProperty('--y',o);}).then(m=>{
    if(bu!==istek||!k.isConnected)return;
    if(!R)sahneKur();if(R.domElement.parentNode!==k){k.append(R.domElement);goz.disconnect();goz.observe(k);olc.disconnect();olc.observe(k);}
    if(model)sahne.remove(model);model=m;m.position.set(0,0,0);m.scale.setScalar(1);sahne.add(m);aci=ILK;hiz=0;egim=.05;[BOY,ORTA,EN]=n.kadraj||[2.42,1.06,2.15];boyut();ciz();
    k.classList.remove('yukleniyor');k.classList.add('hazir');son=performance.now();calis();
  }).catch(e=>{if(bu!==istek)return;console.warn('3B look açılamadı:',e);k.classList.remove('yukleniyor');k.classList.add('hata');});
}
/* iki hâlli model (kapüşon / çanta): c verilirse o hâle geçer */
function hal(c){if(!model)return;model.traverse(m=>{if(m.userData.hal)m.visible=(m.userData.hal==='c')===c;});calis();}
window.LOOK3D={yukle,goster,hal,cevir(a){dokundu=true;hiz=a*.06;calis();},_aci(a){dokundu=true;hiz=0;aci=a;calis();}};
})();
