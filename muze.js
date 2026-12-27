/* ============================================================================
   3B GALERİ — yalnızca müzeye girilince yüklenir (site.js · MUZE arayüzü).
   Oda, koltuklar ve kumaş formlar Blender'da hazırlandı; ışık yüzeylere işli
   (assets/salon). Sahne sürekli değil, yalnızca bir şey değişince çizilir.
   Bir işte kendi 3B modelin varsa (tasarim.model = .glb) formun yerine o durur.
   ============================================================================ */
(function(){
const YOL='assets/salon/',SR='?v=12';
/* Altı niş. x,z: kaidenin yeri · s: hangi duvar (-1 sol, 1 sağ) */
const NIS=[[-1,.5],[-1,7.5],[-1,14.5],[1,.5],[1,7.5],[1,14.5]].map(([s,y])=>({s,x:s*5.35,z:-y}));
const FORMLAR=[/yün|gabardin|wool|tweed|kaşmir/i,/keten|linen/i,/organze|organza|ipek|silk|tül|tulle|şifon|chiffon|saten|satin/i,/poplin|pamuk|cotton|gömlek/i,/deri|leather/i,/denim|jean|kot/i];
/* a: ton · d: doku dosyası · r: doku tekrarı · k: doku gücü · p: parlaklık · s: parlaklık sertliği · t: tüy · o: saydamlık */
const MALZ={
  beton:{a:.36,d:'beton',r:.3,k:.35,zemin:1},siva:{a:.80,d:'siva',r:.5,k:.05},yiv:{a:.20},kanat:{a:.7},
  koyu:{a:.035,p:.12,s:24},tas:{a:.60,d:'beton',r:.5,k:.12},bukle:{a:.66,d:'bukle',r:1.5,k:.55,t:.25},
  hali:{a:.075,d:'bukle',r:1.2,k:.6,t:.1},sehpa:{a:.045,p:.45,s:60},
  f_govde:{a:.55,d:'rough_linen',uv:[5,5],k:.14,t:.1},f_metal:{a:.03,p:.4,s:40},
  f_poly_wool_herringbone:{a:.085,d:'poly_wool_herringbone',uv:[5,4],k:.55,t:.10},
  f_rough_linen:{a:.52,d:'rough_linen',uv:[5,4],k:.42,t:.08},
  f_crepe_georgette:{a:.78,d:'crepe_georgette',uv:[6,4],k:.12,t:.3,o:.62},
  f_stretch_poplin:{a:.84,d:'stretch_poplin',uv:[6,4],k:.10,t:.05},
  f_brown_leather:{a:.022,d:'brown_leather',uv:[4,1.6],k:.5,p:.55,s:14},
  /* pelerin + etek: deri/süet ayrımı maskeden gelir (kırmızı: deri, yeşil: dikiş) */
  f_pel_deri:{a:.0075,d:'caban',uv:[7,5],k:.7,t:.10,p:1.1,s:11,mk:'maske-pel'},f_pel_orgu:{a:.012,d:'bukle',uv:[9,3],k:.8,t:.12},/* dantel: iplik dokusu saydamlığı belirler */
  
  /* başlık: parça derilerin kırışığı ve kenarları normal haritasından gelir (r,g: eğim, b: ton) */
  f_pel_maske:{a:.0105,p:1.15,s:15,t:.05,nm:'maske-dogal'},
  f_pel_dantel:{a:.012,d:'dantel',uv:[1,1],dn:1},f_pel_biye:{a:.012,p:.8},f_pel_altin:{a:.5,p:1.6,renk:[1,.70,.30]},
  /* Nature Reclaims: ham denim + şerpa. mk (md 2) kırmızı: harf, yeşil: dikiş, mavi: solma · bm: kabartma (m) */
  f_lee_denim:{a:.036,d:'ham',r:4.5,k:1.05,t:.16,bm:.0007,mk:'lee-harita',md:2,renk:[.86,.96,1.18]},
  f_lee_denim_ek:{a:.028,d:'ham',r:4.5,k:.9,t:.10,bm:.0005,renk:[.86,.96,1.18]},
  f_lee_serpa:{a:.56,d:'serpa',r:6,k:.42,t:.20,bm:.0030,mk:'lee-harita',md:2,renk:[1.04,1,.90]},
  f_lee_serpa_fitil:{a:.56,d:'serpa',r:6,k:.42,t:.20,bm:.0030,renk:[1.04,1,.90]},f_lee_serpa_ic:{a:.5,d:'serpa',r:6,k:.42,t:.1,bm:.0030,renk:[1.04,1,.90]},
  f_lee_astar:{a:.5,renk:[1.05,1,.88]},f_lee_metal:{a:.09,p:.9,s:34,renk:[1.05,1,.9]},f_lee_iplik:{a:.11,renk:[1.35,.80,.42]},f_lee_dugme:{a:.055,p:.45,s:22,renk:[1.12,.95,.78]},f_lee_ayak:{a:.010,p:1.1,s:40},
  f_caban:{a:.05,d:'caban',uv:[5,4],k:.6,t:.12},
  f_denim_fabric:{a:.13,d:'denim_fabric',uv:[6,4],k:.55,t:.05}};
let scene,oda,camera,renderer,rt,ayna,acik=false,kirli=true,sonT=0,zemin=null;
let yaw=0,pitch=0,hYaw=0,hPitch=0,gec=null,orb=null,hedefP=null,sayfa=0,secili=-1;
const nisler=NIS.map(()=>({form:null,tablo:null,model:null})),kaideler=[],formlar=[[],[],[],[],[],[]];
const ciz=()=>{kirli=true;};
const dik=()=>innerWidth/innerHeight<.8;
const fov=()=>dik()?66:50;
const uzak=()=>dik()?3.7:3.35;
/* telefonda künye kutusunun üstünde kalan alanın ortasına kadraj */
let kaymaY=0;
function kadraj(zorla){const w=innerWidth,h=innerHeight,a=dik()&&orb||(parca(secili)||{}).tur==='foto'?document.getElementById('muze-alt'):null,c=document.getElementById('muze-cik'),hd=a?Math.max(0,(h-a.getBoundingClientRect().top-c.getBoundingClientRect().bottom)/2):0;
if(!zorla&&hd===kaymaY)return;
  kaymaY+=(hd-kaymaY)*(azHareket||zorla?1:.12);if(Math.abs(hd-kaymaY)<.6)kaymaY=hd;
  if(kaymaY)camera.setViewOffset(w,h,0,kaymaY,w,h);else camera.clearViewOffset();kirli=true;}
const kis=(v,a,b)=>Math.min(b,Math.max(a,v));

/* ===== Gölgelendirici: pişmiş ışık + kumaş dokusu ===== */
const VS=`varying vec3 vN,vP,vO,vQ;varying vec2 vU,vL;varying vec4 vC;uniform vec4 kut;
void main(){vO=position;vQ=normal;vU=uv;vL=kut.xy+uv*kut.zw;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=vC=projectionMatrix*viewMatrix*p;}`;
const FS=`precision highp float;varying vec3 vN,vP,vO,vQ;uniform float bm;varying vec2 vU,vL;varying vec4 vC;
uniform sampler2D lm,dk,yans;uniform float M,a,k,r,p,s,t,o,dv,zm;uniform vec2 ur,px;
uniform sampler2D mk;uniform float mv,dn,nv_;uniform sampler2D nmt;uniform vec3 rk;
float D(vec2 u){return texture2D(dk,u).r*2.-1.;}
/* nesne uzayında üç yönlü doku: kıyafet dönerken kumaş kaymaz */
float D3(vec3 q,vec3 w){q*=r;return w.x*D(q.zy)+w.y*D(q.xz)+w.z*D(q.xy);}
vec3 ton(vec3 c){c*=1.3;return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);}
float rg(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
/* yansıyan oda: tavan penceresi, raydaki spotlar, açık duvarlar, koyu zemin */
float ortam(vec3 q,vec3 R,float y){
  float c;
  if(R.y>.02){vec3 h=q+R*((6.4-q.y)/R.y);float g=y*(6.4-q.y)*1.1+.05;
    float s=(1.-smoothstep(2.2-g,2.2+g,abs(h.x)))*smoothstep(-22.6-g,-22.6+g,h.z)*(1.-smoothstep(7.4-g,7.4+g,h.z));
    float sp=exp(-pow((abs(h.x)-3.1)/(.10+g*.55),2.))*.5;c=mix(.20,1.9,s)+sp;
    float w=min(abs(R.x)>1e-4?(8.*sign(R.x)-q.x)/R.x:1e3,40.),hy=q.y+R.y*w;c=mix(c,.42,1.-smoothstep(6.0,6.6,hy));}
  else c=mix(.42,.16,smoothstep(.0,.35,-R.y));
  return c;}
void main(){
  vec3 V=normalize(cameraPosition-vP),N=normalize(vN);float arka=dot(N,V)<0.?1.:0.;if(arka>.5)N=-N;
  float tn=1.;
  if(nv_>.5){vec3 h=texture2D(nmt,vU).rgb;tn=h.b*1.5;vec2 e=(h.rg-.5)*2.4;vec3 q0=dFdx(vP),q1=dFdy(vP);vec2 s0=dFdx(vU),s1=dFdy(vU);float w=sign(s0.x*s1.y-s1.x*s0.y);
    N=normalize(N-e.x*w*normalize(q0*s1.y-q1*s0.y+1e-9)-e.y*w*normalize(q1*s0.x-q0*s1.x+1e-9));if(dot(N,V)<.02)N=normalize(N+V*(.02-dot(N,V)));}
  float L=pow(texture2D(lm,vL).r,2.4)*M,d=0.;
  if(bm>0.){vec3 w=pow(abs(vQ),vec3(4.));w/=w.x+w.y+w.z;vec3 q0=dFdx(vP),q1=dFdy(vP);d=D3(vO,w);
    float bx=D3(vO+dFdx(vO),w)-d,by=D3(vO+dFdy(vO),w)-d;vec3 r1=cross(q1,N),r2=cross(N,q0);float dt=dot(q0,r1);
    vec3 g=sign(dt)*(bx*r1+by*r2)*bm*(1.-smoothstep(.0008,.004,length(q0)+length(q1))*.6);N=normalize(abs(dt)*N-g+1e-12);if(dot(N,V)<.02)N=normalize(N+V*(.02-dot(N,V)));
    /* pişmiş ışık yönsüz: tepedeki ışığa göre hafif biçimlendir */
    L*=clamp(1.+.9*(dot(N,normalize(vec3(.0,.8,.6)))-dot(normalize(vN)*(arka>.5?-1.:1.),normalize(vec3(.0,.8,.6)))),.35,1.7);
  }else if(dv>0.){if(ur.x>0.)d=D(vU*ur);else{vec3 w=pow(abs(N),vec3(6.));w/=w.x+w.y+w.z;d=w.x*D(vP.zy*r)+w.y*D(vP.xz*r)+w.z*D(vP.xy*r);}}
  float nv=clamp(dot(N,V),0.,1.),al=a*tn*max(0.,1.+k*d);
  float pr=p*tn,tr=t,dy=0.;
  if(mv>1.5){vec3 q=texture2D(mk,vL).rgb;al=mix(al,.012*(1.+.5*d),smoothstep(.3,.7,q.r))*(1.-.65*q.g)*(.45+1.1*q.b);}
  else if(mv>.5){vec3 q=texture2D(mk,vL).rgb;float de=smoothstep(.35,.65,q.r);dy=q.g;pr=p*de;tr=t*(1.-de);al=mix(al,a*1.5,de)*(1.-.6*dy);}
  float c=al*L;
  c+=tr*L*pow(1.-nv,3.)*(.35+a)*.5;
  vec3 R=reflect(-V,N);
  if(pr>0.){float fr=.045+.75*pow(1.-nv,4.);if(rk.g<.9)fr=.75;float pus=clamp(5./s,.05,.6),e=ortam(vP,R,pus);
    c+=pr*fr*e*(.25+min(L,1.6)*.9)*(1.-.7*dy);}
  if(arka>.5)c*=mv>.5?.5:.85;
  float op=o<1.?mix(o,1.,pow(1.-nv,2.)):1.;
  if(dn>.5){op=clamp((d*.5+.5)*1.05,0.,1.);c+=.022*L;}
  if(zm>.5){
    vec2 u=vC.xy/vC.w*.5+.5;float b=0.,uz=length(cameraPosition-vP),pu=(.6+.5*d);
    float ac=rg(gl_FragCoord.xy)*.7;
    for(int i=0;i<12;i++){float q=float(i);float an=q*2.39996+ac,ra=sqrt((q+.5)/12.);b+=texture2D(yans,u+vec2(cos(an)*.6,sin(an)*1.7)*ra*px*pu*9.).r;}
    b=pow(b/12.,2.2);float F=.07+.62*pow(1.-nv,4.);c=c*(1.-F*.5)+b*F*(.85-.25*d);
  }
  vec3 g=pow(ton(c*rk),vec3(1./2.2))+(rg(gl_FragCoord.xy+.37)-.5)/160.;
  gl_FragColor=vec4(g,op);
}`;
const dokular={};let YUK=null;
function dokuAl(ad,tekrar){
  if(dokular[ad])return dokular[ad];
  const t=new THREE.TextureLoader(YUK).load(YOL+ad+'.jpg'+SR,ciz);
  if(tekrar){t.wrapS=t.wrapT=THREE.RepeatWrapping;}else t.generateMipmaps=true;
  t.anisotropy=Math.min(8,renderer?renderer.capabilities.getMaxAnisotropy():8);return dokular[ad]=t;
}
function malzeme(ad,k){
  const m=MALZ[ad]||{a:.5},say=(m.o||m.dn)&&!/_ic$/.test(k.ad);
  return new THREE.ShaderMaterial({extensions:{derivatives:true},vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide,transparent:!!say,depthWrite:!m.dn,uniforms:{
    lm:{value:dokuAl(k.lm)},dk:{value:m.d?dokuAl('doku-'+m.d,true):null},yans:{value:null},M:{value:k.M},a:{value:m.a},k:{value:m.k||0},r:{value:m.r||1},p:{value:m.p||0},s:{value:m.s||20},t:{value:m.t||0},
    dn:{value:m.dn||0},nmt:{value:m.nm?dokuAl(m.nm):null},nv_:{value:m.nm?1:0},o:{value:say&&m.o||1},dv:{value:m.d?1:0},zm:{value:m.zemin||0},mk:{value:m.mk?dokuAl(m.mk):null},mv:{value:m.mk?m.md||1:0},bm:{value:m.bm||0},rk:{value:new THREE.Vector3(...(m.renk||[1,1,1]))},ur:{value:new THREE.Vector2(...(m.uv||[0,0]))},px:{value:new THREE.Vector2(.001,.001)},kut:{value:new THREE.Vector4(...k.kut)}}});
}
/* oda.paket: salonun kendisi · form-N.paket: kumaş formlar, yalnız durdukları salona yaklaşınca iner */
async function salonYukle(ad){
  if(typeof PAKET==='undefined')await betikYukle('paket.js?v=1');
  const b=await PAKET.al(YOL+ad+'.paket?v=1');let bitti;
  const soz=new Promise(ok=>{bitti=ok;}),yk=YUK=new THREE.LoadingManager(bitti,undefined,()=>{});yk.itemStart(ad);
  const n=new Uint32Array(b,0,1)[0],L=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),bas=4+n;
  L.forEach(k=>{
    const g=new THREE.BufferGeometry();let o=bas+k.o;const ham=new Uint16Array(b,o,k.nv*4),poz=new Float32Array(k.nv*3);o+=k.nv*8;
    for(let i=0;i<k.nv;i++)for(let e=0;e<3;e++)poz[i*3+e]=k.min[e]+ham[i*4+e]/65535*k.boy[e];
    g.setAttribute('position',new THREE.BufferAttribute(poz,3));
    const nn=new Int8Array(b,o,k.nv*4),nor=new Int8Array(k.nv*4);nor.set(nn);o+=k.nv*4;
    g.setAttribute('normal',new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(nor,4),3,0,true));
    g.setAttribute('uv',new THREE.BufferAttribute(new Uint16Array(b,o,k.nv*2),2,true));o+=k.nv*4;
    g.setIndex(new THREE.BufferAttribute(k.b===2?new Uint16Array(b,o,k.ni):new Uint32Array(b,o,k.ni),1));
    const m=new THREE.Mesh(g,malzeme(k.mat,k));
    if(/_k\d$/.test(k.ad))m.renderOrder=+k.ad.slice(-1)+1;
    /* iki hâlli parça: h_ kapüşon, c_ aynı parçanın çanta hâli */
    const hl=/_([hc])_/.exec(k.ad);if(hl){m.userData.hal=hl[1];m.visible=hl[1]==='h';}
    if(k.ad==='kaide'){kaideBol(m);return;}
    if(k.form>=0)formlar[k.form].push(m);
    else if(k.ad==='zemin'){zemin=m;scene.add(m);}
    else oda.add(m);
  });
  yk.itemEnd(ad);return soz;
}
const formSoz=[];
const formYukle=f=>formSoz[f]||(formSoz[f]=salonYukle('form-'+f).catch(e=>{formSoz[f]=null;throw e;}));
const formHazirla=()=>parcalar.reduce((s,p)=>p.form>=0?s.then(()=>formYukle(p.form)).catch(()=>{}):s,Promise.resolve());
/* altı kaide tek parça gelir; boş kalan gizlenebilsin diye ayrılır */
function kaideBol(m){
  const p=m.geometry.attributes.position,x=m.geometry.index.array,L=NIS.map(()=>[]);
  for(let i=0;i<x.length;i+=3){const q=NIS.findIndex(n=>Math.abs(n.x-p.getX(x[i]))<1.5&&Math.abs(n.z-p.getZ(x[i]))<1.5);if(q>=0)L[q].push(x[i],x[i+1],x[i+2]);}
  L.forEach((l,q)=>{const g=new THREE.BufferGeometry();['position','normal','uv'].forEach(a=>g.setAttribute(a,m.geometry.attributes[a]));g.setIndex(l);const y=new THREE.Mesh(g,m.material);y.frustumCulled=false;oda.add(y);kaideler[q]=y;});
}
/* Zemin yansıması: oda ters çevrilip küçük bir dokuya çizilir */
function yansit(){
  zemin.visible=false;oda.scale.y=-1;oda.updateMatrixWorld(true);
  renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,camera);renderer.setRenderTarget(null);
  oda.scale.y=1;oda.updateMatrixWorld(true);zemin.visible=true;zemin.material.uniforms.yans.value=rt.texture;
}

/* ===== Eserler ===== */
function sigdir(t){const im=t.image,o=im.width/im.height,h=.8;if(!o)return;
  if(o>h){t.repeat.set(h/o,1);t.offset.set((1-h/o)/2,0);}else{t.repeat.set(1,o/h);t.offset.set(0,(1-o/h)/2);}}
function yaziDoku(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x);const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t;}
const kunyeDoku=d=>yaziDoku(512,300,x=>{x.fillStyle='#e9e9e7';x.fillRect(0,0,512,300);x.fillStyle='#111';x.font='400 54px "Bodoni Moda", serif';x.fillText(cev(d.baslik),30,84,450);
  x.fillStyle='#555';x.font='400 31px Figtree, Arial';x.fillText(cev(d.kumas),30,142,450);x.fillText(donem(d),30,186,450);});
function sil(o){if(!o)return;if(o.parent)o.parent.remove(o);o.traverse(q=>{if(q.geometry)q.geometry.dispose();[].concat(q.material||[]).forEach(m=>{m.map&&m.map.dispose();m.dispose();});});}
/* Her tasarıma kumaşına uyan form; eşleşme yoksa sıradaki boş form */
function formSec(liste){/* sonuç: her tasarımın form numarası */
  const bos=[0,1,2,3,4,5],sec=liste.map(()=>-1);
  liste.forEach((d,i)=>{const m=(d.kumas.tr||'')+' '+(d.kumas.en||'');const f=FORMLAR.map((r,q)=>({q,y:m.search(r)})).filter(v=>v.y>=0&&bos.includes(v.q)).sort((a,b)=>a.y-b.y)[0];if(f){sec[i]=f.q;bos.splice(bos.indexOf(f.q),1);}});
  return sec.map(v=>v<0?bos.shift():v);
}
/* ===== Salonlar =====
   İlk salon: son koleksiyonun look'ları (PODYUM). Sonrakiler: müzede gezilen tasarımlar (muze:false olmayanlar), altışar altışar.
   Salonda en çok dört parça varsa dipteki iki kaide kalkar, duvarlarına MUZE_FOTO'daki fotoğraflar gelir.
   parca: {tur:'look'|'is'|'foto', q: niş, l: look ya da kendi modeli, d: tasarım, f: fotoğraf}. Sıra numarası bütün salonlarda tektir */
const LYER=[0,4,1,3,2,5],IYER=[0,4,3,1,2,5];
const LKL=PODYUM.lookler.filter(l=>l.model);
const lookIsi=()=>TASARIMLAR.find(t=>t.slug===PODYUM.tasarim)||TASARIMLAR[0];
const lookEser=l=>Object.assign({},lookIsi(),{baslik:{tr:l.ad,en:l.ad},kumas:lookIsi().baslik});
let salonlar=[],parcalar=[],yazilar=[];
function salonKur(){
  salonlar=[];const F=typeof MUZE_FOTO==='undefined'?{}:MUZE_FOTO,foto=(L,s)=>{(L||[]).forEach(f=>{const d=TASARIMLAR.find(t=>t.slug===f.tasarim);if(d&&(f.yer==='son'||s.p.filter(p=>p.tur!=='foto').length<5))s.p.push({tur:'foto',f,d});});return s;};
  for(let i=0;i<LKL.length;i+=6)salonlar.push({ad:lookIsi().baslik,look:true,p:LKL.slice(i,i+6).map((l,j)=>({tur:'look',l,d:lookEser(l),q:LYER[j]}))});
  if(salonlar.length)foto(F.look,salonlar[0]);
  const I=TASARIMLAR.filter(t=>t.muze!==false);
  for(let i=0;i<I.length;i+=6){const L=I.slice(i,i+6),e=L.filter(d=>!ozel(d)),f=formSec(e);
    salonlar.push({ad:{tr:DIL.tr.salonIs,en:DIL.en.salonIs},p:L.map((d,j)=>({tur:'is',d,l:ozel(d),form:ozel(d)?-1:f[e.indexOf(d)],q:IYER[j]}))});if(!i)foto(F.is,salonlar[salonlar.length-1]);}
  if(!salonlar.length)salonlar.push({ad:{tr:'',en:''},p:[]});
  parcalar=[];salonlar.forEach((s,n)=>{s.bas=parcalar.length;s.p.forEach(p=>{p.s=n;p.i=parcalar.length;parcalar.push(p);});});
  sayfa=Math.min(sayfa,salonlar.length-1);
}
/* kendi 3B modeli, müze için hazırlanmış tasarım */
const ozel=d=>(PODYUM.konuk||[]).find(k=>k.tasarim===d.slug)||null;
const parca=i=>parcalar[i]||null;
function lookFoto(l){const e=l.tasarim&&TASARIMLAR.find(t=>t.slug===l.tasarim);if(e&&e.kapak)return e.kapak;const d=lookIsi(),g=d.galeri||[],k=g.findIndex(q=>q.tip==='baslik'&&cev(q.metin)===l.ad);return k>=0&&g[k+1]&&g[k+1].src||l.src+'-800.webp';}
/* Duvardaki fotoğraf ve künye */
function tabloKur(n,s,d,i){
    const t=new THREE.Group(),pano=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.75,.07),new THREE.MeshBasicMaterial({color:'#0b0b0b'}));
    const r=new THREE.Mesh(new THREE.PlaneGeometry(2.14,2.69),new THREE.MeshBasicMaterial({color:'#dcdcdc'}));r.position.z=.037;r.userData.i=i;
    const k=new THREE.Mesh(new THREE.PlaneGeometry(.44,.258),new THREE.MeshBasicMaterial({map:kunyeDoku(d)}));k.position.set(1.42,-.86,-.025);
    t.add(pano,r,k);t.position.set(s.s*(8-.045),2.225,s.z-2.6);t.rotation.y=-s.s*Math.PI/2;oda.add(t);n.tablo=t;n.resim=r;
}
/* Büyük fotoğraf: salonun dibinde ya da kaidesi kalkan nişin duvarında */
/* yan duvarlarda dik fotoğraf eski tablonun yerine oturur: duvara işli gölgeyi örter */
const YERLER={son:{x:0,y:2.06,z:-21.55,r:0,h:3.5,w:5.6},sol:{x:-7.955,y:2.3,z:-16.4,r:Math.PI/2,h:3.1,w:4.7},sag:{x:7.955,y:2.3,z:-16.4,r:-Math.PI/2,h:3.1,w:4.7}};
let duvar=[];
function fotoKur(p){
  const o=p.f.w/p.f.h,y=Object.assign({},YERLER[p.f.yer],o<1&&p.f.yer!=='son'?{h:3.45,z:-17.1}:null),pas=p.f.pas,rh=pas?4.3/o:Math.min(y.h,y.w/o),rw=rh*o,h=pas?y.h:rh,w=pas?y.w:rw,t=new THREE.Group();
  const r=new THREE.Mesh(new THREE.PlaneGeometry(rw,rh),new THREE.MeshBasicMaterial({color:'#8a8a88'}));r.position.z=.04;
  if(pas){const k=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:'#e6e6e4'}));k.position.z=.037;t.add(k);}
  t.add(new THREE.Mesh(new THREE.BoxGeometry(w+.06,h+.06,.07),new THREE.MeshBasicMaterial({color:'#0b0b0b'})),r);t.position.set(y.x,y.y,y.z);t.rotation.y=y.r;oda.add(t);
  p.olcu={w,h,y};const n={tablo:t,resim:r,i:p.i};duvar.push(n);
  new THREE.TextureLoader().load(p.f.src,x=>{if(!duvar.includes(n)){x.dispose();return;}x.encoding=THREE.sRGBEncoding;x.anisotropy=8;r.material.map=x;r.material.color.set('#ffffff');r.material.needsUpdate=true;ciz();
    if(p.f.sira&&!azHareket)gosteriKur(n,p.f.sira,rw,rh);});
}
/* Dipteki büyük fotoğraf: sıradaki kare üstünde yavaşça belirir, tamamlanınca alttakinin yerine geçer. Yalnız bir sonraki kare önden iner */
const BEKLE=5.5,GECIS=2.6;
function gosteriKur(n,L,w,h){
  const u=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));u.position.z=.046;u.visible=false;n.tablo.add(u);
  n.gos={u,L,no:0,t:0,hata:0,hazir:false};siradaki(n);
}
function siradaki(n){const g=n.gos;g.no=(g.no+1)%g.L.length;g.hazir=false;
  new THREE.TextureLoader().load(g.L[g.no],x=>{if(!duvar.includes(n)){x.dispose();return;}x.encoding=THREE.sRGBEncoding;x.anisotropy=8;g.u.material.map=x;g.u.material.needsUpdate=true;g.hazir=true;},undefined,()=>{if(++g.hata<4&&duvar.includes(n))siradaki(n);});}
function gosteri(dt){duvar.forEach(n=>{const g=n.gos;if(!g)return;g.t+=dt;if(g.t<BEKLE)return;if(!g.hazir){g.t=BEKLE;return;}
  const k=Math.min(1,(g.t-BEKLE)/GECIS),a=n.resim.material,b=g.u.material;g.u.visible=true;b.opacity=k*k*(3-2*k);ciz();
  if(k>=1){const e=a.map;a.map=b.map;b.map=null;b.opacity=0;g.u.visible=false;if(e)e.dispose();g.t=0;siradaki(n);}});}
/* Model inene kadar look'un hazır resmi kaidede durur, ziyaretçiye döner. Ölçüler look3d.js çerçevesiyle aynı (2.15 x 2.867 m, orta 1.06) */
const onDoku={};
function onAl(l){return onDoku[l.model]||(onDoku[l.model]=new Promise((ok,h)=>new THREE.TextureLoader().load(l.on||l.model.replace(/\.glb.*$/,'.webp'),t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=4;ok(t);},undefined,h)).catch(e=>{delete onDoku[l.model];throw e;}));}
function onSil(n){if(!n.on)return;oda.remove(n.on);n.on.geometry.dispose();n.on.material.dispose();n.on=null;}
function onKoy(l,n,s,bu){onAl(l).then(t=>{if(bu!==kurma||n.model)return;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.15*LOLC,2.867*LOLC),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.02}));m.position.set(s.x,.262+1.06*LOLC,s.z);oda.add(m);n.on=m;ciz();}).catch(()=>{});}
let kurma=0,siraDevam=()=>{};
const LOLC=1.1;
function eserKur(){
  salonKur();const bu=++kurma,S=salonlar[sayfa],P=S.p.filter(p=>p.tur!=='foto'),dolu=P.map(p=>p.q);
  nisler.forEach(n=>{onSil(n);sil(n.tablo);if(n.form)oda.remove(n.form);if(n.model)n.look?oda.remove(n.model):sil(n.model);n.tablo=n.model=n.form=n.resim=null;n.look=false;n.p=null;});
  duvar.forEach(n=>sil(n.tablo));duvar=[];
  kaideler.forEach((k,q)=>{k.visible=dolu.includes(q);});
  if(zemin)zemin.material.uniforms.lm.value=dokuAl(P.length>4?'zemin':'zemin-4');
  P.forEach(p=>{
    const n=nisler[p.q],s=NIS[p.q];n.p=p;tabloKur(n,s,p.d,p.i);doku(p,p.tur==='look'?lookFoto(p.l):kapakUrl(p.d,TASARIMLAR.indexOf(p.d)));
    if(p.l){onKoy(p.l,n,s,bu);return;}
    const g=new THREE.Group();formYukle(p.form).then(()=>{if(bu!==kurma)return;formlar[p.form].forEach(m=>g.add(m));ciz();if(acik&&p.i===secili)muzeKunye(secili);}).catch(e=>console.warn(e));
    /* geometri kendi kaidesinin merkezinde durur */
    g.position.set(s.x,.26,s.z);g.rotation.y=-s.s*62*Math.PI/180;g.scale.setScalar(1.14);oda.add(g);n.form=g;
    if(p.d.model)modelKur(n,p.d.model,s,p.i);
  });
  S.p.filter(p=>p.tur==='foto').forEach(fotoKur);baslikKur(S);
  /* hazır modeller sırayla iner, önünde durulan önce gelir */
  const kalan=P.filter(p=>p.l);let iniyor=false;
  /* telefonda yalnız önünde durulan ve bir sonraki iner; ötekiler hazır resmiyle bekler */
  const sira=()=>{if(bu!==kurma||iniyor||!window.LOOK3D)return;if(!kalan.length){if(!dik())formHazirla();return;}
    let k=kalan.findIndex(p=>p.i===secili);if(k<0&&dik()){k=kalan.findIndex(p=>p.i===(secili<0?S.bas:secili+1));if(k<0)return;}
    iniyor=true;const p=kalan.splice(Math.max(0,k),1)[0],n=nisler[p.q],s=NIS[p.q];
    LOOK3D.yukle(p.l).then(v=>{if(bu!==kurma)return;const g=new THREE.Group(),m=v.clone();m.scale.setScalar(LOLC);g.add(m);g.position.set(s.x,.262,s.z);g.rotation.y=-s.s*62*Math.PI/180;oda.add(g);onSil(n);n.model=g;n.look=true;ciz();}).catch(e=>console.warn('3B look açılamadı:',e)).then(()=>{iniyor=false;sira();});};
  siraDevam=sira;
  if(kalan.length)(window.LOOK3D?Promise.resolve():betikYukle('look3d.js?v=4')).then(sira).catch(e=>console.warn(e));
  ciz();
}
function doku(p,url){
  const n=nisler[p.q],r=n.resim;if(!r||p.s!==sayfa)return;
  const uygula=t=>{if(n.resim!==r){t.dispose();return;}sigdir(t);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(r.material.map)r.material.map.dispose();r.material.map=t;r.material.needsUpdate=true;ciz();};
  const L=new THREE.TextureLoader();L.setCrossOrigin('anonymous');L.load(url,uygula,undefined,()=>L.load(yerTutucu(Math.max(0,TASARIMLAR.indexOf(p.d))),uygula));
}
/* Kullanıcının kendi 3B modeli (GLB): boyu mankene göre ayarlanır */
let _gltf=null;
function modelKur(n,url,s,i){
  if(!_gltf)_gltf=(THREE.GLTFLoader?Promise.resolve():betikYukle('assets/kitaplik/GLTFLoader-r128.js')).catch(e=>{_gltf=null;throw e;});
  const f=n.form;
  _gltf.then(()=>new Promise((ok,h)=>new THREE.GLTFLoader().load(url,ok,undefined,h))).then(v=>{
    if(n.form!==f)return;const m=v.scene,k=new THREE.Box3().setFromObject(m),b=k.getSize(new THREE.Vector3());if(!(b.y>0))return;
    const o=Math.min(1.85/b.y,1.5/Math.max(b.x,b.z)),c=k.getCenter(new THREE.Vector3());
    /* ortam haritası yok: tam metal malzeme simsiyah kalmasın */
    m.traverse(q=>[].concat(q.material||[]).forEach(w=>{if(w.metalness>.3)w.metalness=.3;w.side=THREE.DoubleSide;}));
    m.position.set(-c.x*o,-k.min.y*o,-c.z*o);m.scale.multiplyScalar(o);
    const g=new THREE.Group();g.add(m);g.position.set(s.x,.262,s.z);g.rotation.y=-s.s*62*Math.PI/180;g.userData.i=i;oda.remove(f);oda.add(g);n.model=g;ciz();
  }).catch(e=>console.warn('3B model açılamadı:',url,e));
}
/* Salonun adı dipteki perdenin üstünde, beyaz. Dipte fotoğraf yoksa duvarda ad soyad durur */
function baslikKur(S){
  yazilar.forEach(sil);yazilar=[];
  const koy=(w,h,x,y,z,t)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));m.position.set(x,y,z);oda.add(m);yazilar.push(m);};
  koy(9.6,1.2,0,5.2,-23.8,yaziDoku(2048,256,x=>{x.fillStyle='#f3f3f1';x.textAlign='center';x.font='400 176px "Bodoni Moda", serif';x.strokeStyle='#f3f3f1';x.lineWidth=4;x.strokeText(cev(S.ad),1024,180,1960);x.fillText(cev(S.ad),1024,180,1960);}));
  if(!S.p.some(p=>p.tur==='foto'&&p.f.yer==='son'))koy(4.8,2.1,-.55,2.2,-21.585,yaziDoku(1600,700,x=>{x.fillStyle='#111';x.font='400 250px "Bodoni Moda", serif';x.fillText('Mert',60,280);x.fillText('Vergili',60,540);}));
}

/* ===== Kamera ===== */
function bakis(p,h){const dx=h.x-p.x,dz=h.z-p.z;return [Math.atan2(dx,-dz),Math.atan2(h.y-p.y,Math.hypot(dx,dz))];}
function gecis(p,y,pi,sn){
  while(y-yaw>Math.PI)y-=2*Math.PI;while(y-yaw<-Math.PI)y+=2*Math.PI;hedefP=null;
  gec={t:0,sn:azHareket?.001:sn,p0:camera.position.clone(),p1:p,y0:yaw,y1:y,q0:pitch,q1:pi};ciz();
}
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function genel(sn){orb=null;secili=-1;muzeKunye(-1);sesHava();gecis(V3(0,1.7,7.2),0,dik()?.02:.03,sn||1.5);}
/* Seçili işin çevresinde dönüş */
/* kamera duvara dayanınca dönüşün kalanını mankenin kendisi yapar: arka da görünür */
const DON=1.25;
function formDon(){nisler.forEach((n,q)=>{const e=orb&&orb.n===NIS[q]?orb.az-kis(orb.az,-DON,DON):0,y=-NIS[q].s*62*Math.PI/180-e;[n.form,n.model].forEach(g=>{if(g)g.rotation.y=y;});
  if(n.on)n.on.rotation.y=Math.atan2(camera.position.x-NIS[q].x,camera.position.z-NIS[q].z);});}
function orbKonum(o){
  const s=o.n,az=kis(o.az,-DON,DON),y=-s.s*Math.PI/2+az,c=Math.cos(o.el),h=V3(s.x,o.yuk?1.47+Math.max(0,3.3-o.d)*.42:1.38,s.z);
  const p=V3(h.x+Math.sin(y)*o.d*c,h.y+Math.sin(o.el)*o.d,h.z+Math.cos(y)*o.d*c);
  const sag=V3(Math.cos(y),0,-Math.sin(y)),kay=dik()?0:o.kay*Math.max(0,Math.cos(az));
  h.addScaledVector(sag,kay);if(dik())h.y-=.12;return {p,b:bakis(p,h)};
}
function gitEser(i){
  const p=parca(i);if(!p)return;const sy=p.s;
  if(sy!==sayfa){odaGec(sy,()=>gitEser(i),i);return;}
  secili=i;muzeKunye(i);siraDevam();if(dik()&&i>1)formHazirla();if(p.tur==='foto'){fotoGit(p);return;}const n=NIS[p.q];
  const ters=n.s>0?-1:1; /* tablo sol duvarda formun sağında, sağ duvarda solunda kalır */
  orb={n,yuk:p.form===4,az:ters*.0,hAz:0,el:.05,hEl:.05,d:uzak(),hD:uzak(),kay:ters*.95};
  sesHava();const k=orbKonum(orb);gecis(k.p,k.b[0],k.b[1],1.5);
}
/* fotoğrafın karşısına, tamamını gösterecek kadar uzağa */
function fotoGit(p){
  orb=null;sesHava();const {w,h,y}=p.olcu,t=Math.tan(fov()*Math.PI/360),d=Math.min(y.r?dik()?13:9:26,Math.max(h/2/t*(dik()?1:1.32),w/2/(t*innerWidth/innerHeight)*1.06)),a=y.r;
  gecis(V3(y.x+Math.sin(a)*d,y.y,y.z+Math.cos(a)*d),-a,0,1.6);
}
/* Salon değişimi: görüntü kararır, girişte açılır */
let gecZ=0;
function odaGec(sy,sonra,i){
  clearTimeout(gecZ);const el=renderer.domElement;el.style.opacity=0;if(i>=0)secili=i;
  gecZ=setTimeout(()=>{sayfa=sy;orb=null;gec=null;hedefP=null;eserKur();camera.position.set(0,1.7,7.2);yaw=hYaw=0;pitch=hPitch=.03;sonra();const h=parca(secili>=0?secili:salonlar[sy].bas);
    /* kıyafet inmediyse karartma biraz daha sürer */
    Promise.race([h&&h.form>=0?formYukle(h.form).catch(()=>{}):0,new Promise(k=>setTimeout(k,3500))]).then(()=>{if(sayfa===sy)el.style.opacity=1;});},azHareket?0:300);
}
/* Ses: hangi işin önündeyiz, ne kadar yakınız, kıyafet ne hızla dönüyor (ses.js, yalnızca açılınca) */
let sesY=-1,sesH=0;
function sesHava(){const m=window.MUZE_SES;if(!m)return;sesY=orb?kis((4.6-orb.d)/2.7,0,1):0;m.hava(orb&&parca(secili)?parca(secili).d.slug:'',sesY);}
function sesKare(){const m=window.MUZE_SES;if(!m||!m.acik)return;
  const v=orb&&!gec?Math.abs(orb.hAz-orb.az)*.16:0;if(Math.abs(v-sesH)>.002||(!v&&sesH)){sesH=v;m.hisirti(v);}
  if(orb&&Math.abs(kis((4.6-orb.d)/2.7,0,1)-sesY)>.04)sesHava();}
/* Salonda yürüme: duvarlara, koltuklara ve kaidelere çarpmaz */
function yuru(m){
  if(gec)return;const p=(hedefP||camera.position).clone();p.x+=Math.sin(yaw)*m;p.z-=Math.cos(yaw)*m;p.y=1.7;
  p.x=kis(p.x,-6.4,6.4);p.z=kis(p.z,-20.6,7.4);
  [[0,-5.5,2.5],[0,-12.5,2.5]].concat(NIS.map(n=>[n.x,n.z,1.35]).filter((n,q)=>!kaideler[q]||kaideler[q].visible)).forEach(([x,z,r])=>{let dx=p.x-x,dz=p.z-z,u=Math.hypot(dx,dz);if(u<r){if(Math.abs(dx)<.05)dx=.05;u=Math.hypot(dx,dz);p.x=x+dx/u*r;p.z=z+dz/u*r;}});
  hedefP=p;ciz();
}
const yumusa=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function kare(t){
  if(!acik)return;requestAnimationFrame(kare);
  const gdt=Math.min((t-sonT)/1000,.25),dt=Math.min(gdt,.05);sonT=t;const y=1-Math.exp(-dt*11);
  if(gec){gec.t=Math.min(1,gec.t+dt/gec.sn);const e=yumusa(gec.t);
    camera.position.lerpVectors(gec.p0,gec.p1,e);yaw=hYaw=gec.y0+(gec.y1-gec.y0)*e;pitch=hPitch=gec.q0+(gec.q1-gec.q0)*e;kirli=true;if(gec.t>=1)gec=null;}
  else if(orb){const f=Math.abs(orb.hAz-orb.az)+Math.abs(orb.hEl-orb.el)+Math.abs(orb.hD-orb.d);
    if(f>.0004){orb.az+=(orb.hAz-orb.az)*y;orb.el+=(orb.hEl-orb.el)*y;orb.d+=(orb.hD-orb.d)*y;const k=orbKonum(orb);camera.position.copy(k.p);yaw=hYaw=k.b[0];pitch=hPitch=k.b[1];kirli=true;}}
  else{
    if(Math.abs(hYaw-yaw)+Math.abs(hPitch-pitch)>.0004){yaw+=(hYaw-yaw)*y;pitch+=(hPitch-pitch)*y;kirli=true;}
    if(hedefP){camera.position.lerp(hedefP,y*.6);kirli=true;if(camera.position.distanceTo(hedefP)<.004)hedefP=null;}}
  kadraj();sesKare();gosteri(gdt);
  if(!kirli)return;kirli=false;
  const p=camera.position,c=Math.cos(pitch);camera.lookAt(p.x+Math.sin(yaw)*c,p.y+Math.sin(pitch),p.z-Math.cos(yaw)*c);camera.updateMatrixWorld();
  formDon();yansit();renderer.render(scene,camera);
}

/* ===== Girdi ===== */
const isin=new THREE.Raycaster(),fare=new THREE.Vector2(),parmak=new Map();let bas=null,tut=0;
function altinda(e){fare.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);isin.setFromCamera(fare,camera);
  let en=1e9,iyi=-1;duvar.forEach(n=>{const v=isin.intersectObject(n.resim)[0];if(v&&v.distance<en){en=v.distance;iyi=n.i;}});
  nisler.forEach((n,q)=>{if(!n.resim)return;const no=n.resim.userData.i,v=isin.intersectObject(n.resim)[0];if(v&&v.distance<en){en=v.distance;iyi=no;}
    const s=NIS[q],k=new THREE.Box3(V3(s.x-.6,0,s.z-.6),V3(s.x+.6,2.6,s.z+.6)),a=isin.ray.intersectBox(k,V3(0,0,0));if(a){const u=a.distanceTo(isin.ray.origin);if(u<en){en=u;iyi=no;}}});
  return iyi;}
const aralik=()=>{const [a,b]=[...parmak.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
function yaklas(m){if(orb){if(!gec){orb.hD=kis(orb.hD-m,1.9,4.6);ciz();}}else yuru(m);}
function girdi(el){
  el.addEventListener('pointerdown',e=>{parmak.set(e.pointerId,{x:e.clientX,y:e.clientY});el.setPointerCapture(e.pointerId);
    if(parmak.size===2){tut=aralik();if(bas)bas.tas=true;return;}
    bas={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,tas:false};});
  el.addEventListener('pointermove',e=>{
    if(parmak.has(e.pointerId))parmak.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(parmak.size===2){const u=aralik();yaklas((u-tut)*.012);tut=u;return;}
    if(!bas){el.style.cursor=altinda(e)>=0&&altinda(e)!==secili?'pointer':'grab';return;}
    if(Math.abs(e.clientX-bas.sx)+Math.abs(e.clientY-bas.sy)>6)bas.tas=true;
    if(bas.tas){el.style.cursor='grabbing';const dx=e.clientX-bas.x,dy=e.clientY-bas.y;
      if(orb){if(!gec){orb.hAz-=dx*.006;orb.hEl=kis(orb.hEl+dy*.004,-.12,.55);}}
      else{gec=null;hYaw-=dx*.0032;hPitch=kis(hPitch+dy*.0032,-.7,.8);}ciz();}
    bas.x=e.clientX;bas.y=e.clientY;});
  const birak=e=>{parmak.delete(e.pointerId);if(parmak.size){bas=null;return;}
    if(e.type==='pointerup'&&bas&&!bas.tas){const i=altinda(e);if(i>=0&&i!==secili)gitEser(i);else if(i<0&&secili>=0)genel();}bas=null;};
  el.addEventListener('pointerup',birak);el.addEventListener('pointercancel',birak);
  el.addEventListener('wheel',e=>{e.preventDefault();yaklas(kis(-e.deltaY*(e.deltaMode?16:1),-160,160)*.006);},{passive:false});
}
function boyut(){if(!renderer)return;camera.fov=fov();camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();kadraj(true);renderer.setSize(innerWidth,innerHeight);
  const w=Math.round(innerWidth*.6),h=Math.round(innerHeight*.6);if(rt)rt.setSize(w,h);if(zemin)zemin.material.uniforms.px.value.set(1/w,1/h);
  if(orb&&!gec){orb.d=orb.hD=uzak();const k=orbKonum(orb);camera.position.copy(k.p);yaw=hYaw=k.b[0];pitch=hPitch=k.b[1];}ciz();}

Object.assign(MUZE,{
  /* proje sayfasındaki döner sahne için: formun kendi kopyası, müzedekiyle aynı kumaş ve ışık */
  figur:f=>formYukle(f).then(()=>{const g=new THREE.Group();formlar[f].forEach(m=>{const k=m.clone();if(k.userData.hal)k.visible=k.userData.hal==='h';g.add(k);});return g;}),
  async kur(){
    if(!renderer){
      renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,dik()?1.75:2));renderer.outputEncoding=THREE.sRGBEncoding;
      camera=new THREE.PerspectiveCamera(fov(),1,.1,70);rt=new THREE.WebGLRenderTarget(8,8,{encoding:THREE.sRGBEncoding});
    }
    scene=new THREE.Scene();scene.background=new THREE.Color('#ffffff');oda=new THREE.Group();scene.add(oda);formlar.forEach(f=>f.length=0);formSoz.length=0;
    /* yalnızca yüklenen GLB modelleri aydınlatır */
    scene.add(new THREE.HemisphereLight('#ffffff','#777777',.75));const d=new THREE.DirectionalLight('#ffffff',.8);d.position.set(0,8,3);scene.add(d);
    await Promise.all([salonYukle('oda'),document.fonts?document.fonts.load('400 50px "Bodoni Moda"').catch(()=>{}):0]);
    sayfa=0;eserKur();boyut();
    if(!renderer.domElement.parentNode){document.getElementById('muze').prepend(renderer.domElement);girdi(renderer.domElement);addEventListener('resize',boyut);}
    MUZE.hazir=true;
  },
  ac(){if(acik)return;acik=true;if(sayfa){sayfa=0;eserKur();}boyut();camera.position.set(0,1.75,7.4);yaw=hYaw=0;pitch=hPitch=.12;sonT=performance.now();/* dar ekranda kaideler kenarda kalır: ilk look'un önünde açılır */if(dik()&&parcalar.length)gitEser(0);else genel(2);requestAnimationFrame(kare);setTimeout(()=>parcalar.forEach(p=>{if(p.l)onAl(p.l).catch(()=>{});}),1200);},
  sesHava,
  kapat(){acik=false;orb=null;parmak.clear();bas=null;},
  git:gitEser,genel,yuru:yaklas,sayi:()=>parcalar.length,
  /* bulunulan salonun ilk parçası: ileri oku oradan başlar */
  ilk:()=>salonlar[sayfa].bas,
  /* parca(i): künyede görünecek kayıt. salon(): bulunulan salon; salonGec(): sıradaki salona geçer */
  parca,salon:()=>({ad:salonlar[sayfa].ad,look:!!salonlar[sayfa].look,sayi:salonlar.length}),
  salonGec(){const y=(sayfa+1)%salonlar.length;if(dik())gitEser(salonlar[y].bas);else odaGec(y,()=>genel(1.2));},
  /* seçili tasarımın ikinci hâli varsa: true/false; yoksa null */
  halVar(i){const p=parca(i),f=p&&p.tur==='is'&&p.form>=0&&formlar[p.form]||[],c=f.find(m=>m.userData.hal==='c');return c?c.visible:null;},
  halDegis(i){const c=!MUZE.halVar(i);formlar[parca(i).form].forEach(m=>{if(m.userData.hal)m.visible=(m.userData.hal==='c')===c;});ciz();return c;},
  yenile(){eserKur();if(acik)muzeKunye(secili);},
  plakaYenile(){eserKur();},
  eserDokusu(i,u){const p=parcalar.find(p=>p.tur==='is'&&p.d===TASARIMLAR[i]);if(p)doku(p,u);}
});
})();
