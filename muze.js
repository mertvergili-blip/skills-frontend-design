/* ============================================================================
   MERTVERGILI STUDIO — 3B MÜZE SAHNESİ
   Bu dosya SADECE müzeye girildiğinde yüklenir (masaüstünde otomatik,
   mobilde "MÜZEYE GİR" ile). Çekirdek (index.html) buna bağımlı değildir;
   iletişim MUZE arayüzü üzerinden kurulur.

   Çekirdekten kullanılan global'ler: TASARIMLAR, CV, DIL, dil, mod, aktifEser,
   introModu, sheetAcik, eserMeshler, isMobile, azHareket, clamp, esc,
   kapakUrl, yerTutucu, doldurDetay, acSheet, kapatSheet, galeriListesi
   ============================================================================ */
let tozGeo,tozMat,koltukHit=null;
let camGoal=new THREE.Vector3(0,8,30),camYaw=0,camPitch=-.12,targetYaw=0,targetPitch=-.12;
let scene,camera,renderer,clock,maxAniso=1;
/* Duvarlar tamamen esere ayrıldı (mobilyalar girişe taşındı): her yan duvarda 3,
   arka duvarda 3 olmak üzere 9 yuva. Eserler de büyütüldü — galeri ölçeğinde asılı. */
const SLOTLAR=[
  {pos:[-9.8,2.4,-10],n:[1,0,0]},   // 0 sol ön
  {pos:[-9.8,2.4,-18],n:[1,0,0]},   // 1 sol orta
  {pos:[-9.8,2.4,-26],n:[1,0,0]},   // 2 sol arka
  {pos:[-5.6,2.4,-27.8],n:[0,0,1]}, // 3 arka sol
  {pos:[5.6,2.4,-27.8],n:[0,0,1]},  // 4 arka sağ
  {pos:[9.8,2.4,-26],n:[-1,0,0]},   // 5 sağ arka
  {pos:[9.8,2.4,-18],n:[-1,0,0]},   // 6 sağ orta
  {pos:[9.8,2.4,-10],n:[-1,0,0]},   // 7 sağ ön
  {pos:[0,2.4,-27.8],n:[0,0,1]},    // 8 arka orta
];
const SLOT_SAYISI=SLOTLAR.length;
/* Eser sayısına göre simetrik yerleşim — salon hiçbir sayıda dengesiz durmasın. */
const YERLESIM={
  1:[8], 2:[3,4], 3:[3,8,4], 4:[1,3,4,6], 5:[1,3,8,4,6],
  6:[0,1,3,4,6,7], 7:[0,1,3,8,4,6,7], 8:[0,1,2,3,4,5,6,7], 9:[0,1,2,3,8,4,5,6,7]};
function yerlesimSec(n){return YERLESIM[n]||YERLESIM[9];}
function fovHesapla(){return (innerWidth/innerHeight)<0.75?70:58;}

function betonCanvas(taban,boy){boy=boy||256;const c=document.createElement('canvas');c.width=c.height=boy;const x=c.getContext('2d');
  x.fillStyle=taban;x.fillRect(0,0,boy,boy);
  for(let i=0;i<3500;i++){const a=Math.random()*.05;x.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:255},${a})`;x.fillRect(Math.random()*boy,Math.random()*boy,1.4,1.4);}
  for(let i=0;i<14;i++){x.beginPath();const r=(10+Math.random()*50)*(boy/256);x.fillStyle=`rgba(0,0,0,${.01+Math.random()*.02})`;x.arc(Math.random()*boy,Math.random()*boy,r,0,Math.PI*2);x.fill();}return c;}
function dokudan(canvas,rx,ry){const t=new THREE.CanvasTexture(canvas);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=maxAniso;return t;}
function plakaDoku(d,no){const c=document.createElement('canvas');c.width=512;c.height=140;const x=c.getContext('2d');
  x.fillStyle='#141417';x.fillRect(0,0,512,140);x.fillStyle='#c0263a';x.fillRect(0,0,512,4);
  if(no){x.fillStyle='#c0263a';x.font='300 44px Fraunces, serif';x.textAlign='left';x.fillText(no,26,68);}
  const sol=no?96:26;
  x.fillStyle='#e9e3d5';x.font='400 34px Fraunces, serif';x.textAlign='left';x.fillText(d.baslik[dil],sol,62);
  x.fillStyle='#b8b1a1';x.font='400 18px "Space Mono", monospace';x.fillText(d.sezon+'  ·  '+d.kumas[dil],sol,100);return new THREE.CanvasTexture(c);}
const plakalar=[];

/* ===== ATMOSFER =====
   1) Yansımalı zemin: her eser zemine aynalanır, dikey alfa geçişiyle söner.
   2) Görünür ışık huzmeleri: eserlerin önüne additive koniler.
   3) Kırmızı mimari: tavan kovası + arka duvar dibinde kırmızı yıkama.        */
let _yansimaAlpha=null;
function yansimaAlphaDoku(){
  if(_yansimaAlpha)return _yansimaAlpha;
  const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,256);      // üst = zemine değen kenar = en güçlü
  g.addColorStop(0,'#ffffff');g.addColorStop(.22,'#8a8a8a');g.addColorStop(.62,'#242424');g.addColorStop(1,'#000000');
  x.fillStyle=g;x.fillRect(0,0,4,256);
  const t=new THREE.CanvasTexture(c);t.needsUpdate=true;return _yansimaAlpha=t;
}
let _huzmeAlpha=null;
function huzmeAlphaDoku(){
  if(_huzmeAlpha)return _huzmeAlpha;
  const c=document.createElement('canvas');c.width=4;c.height=128;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,128);      // tavanda yoğun, zemine doğru söner
  g.addColorStop(0,'#dddddd');g.addColorStop(.55,'#4c4c4c');g.addColorStop(1,'#000000');
  x.fillStyle=g;x.fillRect(0,0,4,128);
  const t=new THREE.CanvasTexture(c);t.needsUpdate=true;return _huzmeAlpha=t;
}
/* ===== Bloom — kırmızı yarık, tavan LED'leri ve huzmeler ışık taşırsın =====
   three.js örnek modülleri inmediyse sessizce devre dışı kalır. */
let besteci=null,bloomGecis=null;
function bloomKur(){
  try{
    if(isMobile||azHareket)return;                  // mobilde ve hareket hassasiyetinde kapalı
    if(!THREE.EffectComposer||!THREE.UnrealBloomPass||!THREE.RenderPass)return;
    besteci=new THREE.EffectComposer(renderer);
    besteci.setPixelRatio(Math.min(devicePixelRatio,1.5));
    besteci.setSize(innerWidth,innerHeight);
    besteci.addPass(new THREE.RenderPass(scene,camera));
    // eşik yüksek: yalnızca gerçekten ışık yayan yüzeyler taşsın
    // (düşük eşikte kemik rengi koltuk/masa da patlıyordu)
    bloomGecis=new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),0.62,0.7,0.86);
    besteci.addPass(bloomGecis);
  }catch(e){besteci=null;}
}
function yuklemeYaz(msg){const el=document.getElementById('yukleme');if(el)el.textContent=msg;}

/* ====== AŞAMA 1: hızlı kabuk — kamera+zemin+duvar+ışık, hemen render edilip yükleme ekranı kapanır ====== */
function kabukKur(){
  const cz=betonCanvas('#101013',isMobile?256:384),cd=betonCanvas('#17171b',isMobile?256:384);
  // Cilalı beton: opak ama çok parlak. Yansımalar additive düzlemlerle üstüne çizilir
  // (saydam zemin denendi, ışıklandırmayla kavga edip karanlık lekeler bırakıyordu).
  const zeminMat=new THREE.MeshStandardMaterial({map:dokudan(cz,5,6),roughness:.2,metalness:.7,color:'#1b1b22'});
  const duvarMat=new THREE.MeshStandardMaterial({map:dokudan(cd,3,2),roughness:.92,color:'#262630'});
  const zemin=new THREE.Mesh(new THREE.BoxGeometry(24,.4,42),zeminMat);zemin.position.set(0,-.2,-13);zemin.receiveShadow=true;scene.add(zemin);
  const tavan=new THREE.Mesh(new THREE.BoxGeometry(24,.4,42),new THREE.MeshStandardMaterial({color:'#0a0a0c',roughness:1}));tavan.position.set(0,6.2,-13);scene.add(tavan);
  const duvar=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),duvarMat);m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);};
  duvar(.4,6,42,-10.2,3,-13);duvar(.4,6,42,10.2,3,-13);duvar(21,6,.4,0,3,-28.2);
  const trim=new THREE.MeshStandardMaterial({color:'#08080a',roughness:.5,metalness:.3});
  const T=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),trim);m.position.set(x,y,z);scene.add(m);};
  T(.5,.25,42,-10,.12,-13);T(.5,.25,42,10,.12,-13);T(21,.25,.5,0,.12,-28);T(.5,.18,42,-10,5.7,-13);T(.5,.18,42,10,5.7,-13);T(21,.18,.5,0,5.7,-28);
  // Kırmızı artık süs şeridi değil, mimari: tavan kovası + üst duvara yıkama
  const seritMat=new THREE.MeshBasicMaterial({color:'#e0344c',toneMapped:false});
  const serit=new THREE.Mesh(new THREE.BoxGeometry(.30,.10,42),seritMat);serit.position.set(-9.92,4.62,-13);scene.add(serit);
  const s2=serit.clone();s2.position.x=9.92;scene.add(s2);
  // kovadan yukarı duvara vuran yumuşak kırmızı yıkama
  const yikamaMat=new THREE.MeshBasicMaterial({color:'#c0263a',transparent:true,opacity:.11,
    alphaMap:huzmeAlphaDoku(),depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
  [[-9.86,Math.PI/2],[9.86,-Math.PI/2]].forEach(([x,ry])=>{
    const w=new THREE.Mesh(new THREE.PlaneGeometry(42,1.5),yikamaMat);
    w.position.set(x,5.35,-13);w.rotation.y=ry;w.rotation.z=Math.PI;scene.add(w);});
  // arka duvarın dibinde kırmızı bir yarık — zemine yansıyıp odaya derinlik verir
  const yarik=new THREE.Mesh(new THREE.BoxGeometry(21,.16,.2),new THREE.MeshBasicMaterial({color:'#e0344c',toneMapped:false}));
  yarik.position.set(0,.3,-27.95);scene.add(yarik);
  // yarıktan arka duvara tırmanan kızıl yıkama — duvar düz bir levha gibi durmasın
  const arkaYikama=new THREE.Mesh(new THREE.PlaneGeometry(21,5.4),new THREE.MeshBasicMaterial({color:'#c0263a',
    transparent:true,opacity:.22,alphaMap:huzmeAlphaDoku(),depthWrite:false,blending:THREE.AdditiveBlending}));
  arkaYikama.position.set(0,3.1,-27.9);arkaYikama.rotation.z=Math.PI;arkaYikama.renderOrder=3;scene.add(arkaYikama);
  const kizilHavuz=new THREE.Mesh(new THREE.PlaneGeometry(20,7),new THREE.MeshBasicMaterial({color:'#c0263a',
    transparent:true,opacity:.34,alphaMap:huzmeAlphaDoku(),depthWrite:false,blending:THREE.AdditiveBlending}));
  kizilHavuz.rotation.x=-Math.PI/2;kizilHavuz.rotation.z=Math.PI;kizilHavuz.position.set(0,.04,-24.4);
  kizilHavuz.renderOrder=5;scene.add(kizilHavuz);
  const led=new THREE.MeshStandardMaterial({color:'#fff4e6',emissive:'#fff4e6',emissiveIntensity:.85});
  [-6,-14,-22].forEach(z=>{const l=new THREE.Mesh(new THREE.BoxGeometry(5,.06,.5),led);l.position.set(0,5.95,z);scene.add(l);
    const h=new THREE.Mesh(new THREE.PlaneGeometry(5.4,5.6),new THREE.MeshBasicMaterial({color:'#fff4e6',
      transparent:true,opacity:.04,alphaMap:huzmeAlphaDoku(),depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
    h.position.set(0,3.1,z);h.renderOrder=4;scene.add(h);});

  scene.add(new THREE.HemisphereLight('#4e4e5c','#070708',.72));
  scene.add(new THREE.AmbientLight('#25252f',1.05));
  const dir=new THREE.DirectionalLight('#fff6ea',.55);dir.position.set(4,12,2);dir.castShadow=true;
  dir.shadow.mapSize.set(1024,1024);
  dir.shadow.camera.left=-14;dir.shadow.camera.right=14;dir.shadow.camera.top=8;dir.shadow.camera.bottom=-32;dir.shadow.camera.far=60;dir.shadow.bias=-.0004;scene.add(dir);
}

/* ====== AŞAMA 2: eserler (asenkron doku yükleme, raycast hedefleri) ====== */
/* Aktif koleksiyon: salon her seferinde tek koleksiyonu sergiler.
   eserMeshler global tasarım indeksine göre seyrek doldurulur; slotIndeks
   global indeksten duvar yuvasına eşler. */
let aktifSalon=null;const eserGruplari=[];const slotIndeks={};const aynaMatlar=[];
const eserParcalari={};let uzerindeEser=-1;
function salonTemizle(){
  eserGruplari.forEach(g=>{
    g.traverse(o=>{
      if(o.geometry)o.geometry.dispose();
      if(o.material){const m=Array.isArray(o.material)?o.material:[o.material];
        m.forEach(x=>{if(x.map)x.map.dispose();x.dispose();});}
    });
    scene.remove(g);
  });
  eserGruplari.length=0;plakalar.length=0;eserMeshler.length=0;aynaMatlar.length=0;
  Object.keys(eserParcalari).forEach(k=>delete eserParcalari[k]);uzerindeEser=-1;
  Object.keys(slotIndeks).forEach(k=>delete slotIndeks[k]);
}
/* Salon TÜM tasarımları sergiler — koleksiyon yalnızca INDEX gruplaması,
   URL ve statik sayfalar için kullanılır. (Önceden salon tek koleksiyon
   gösteriyordu ve duvarda 6 eserin yalnızca 2'si kalıyordu.) */
function salonYukle(){
  if(!scene)return;
  const liste=TASARIMLAR.map((t,i)=>({t,i}));
  if(!liste.length)return;
  salonTemizle();
  const loader=new THREE.TextureLoader();loader.crossOrigin='anonymous';
  const goster=liste.slice(0,SLOT_SAYISI);
  const duzen=yerlesimSec(goster.length);
  goster.forEach((x,n)=>{
    const sn=duzen[n];
    slotIndeks[x.i]=sn;
    yerlestirEser(x.t,x.i,SLOTLAR[sn],loader);
  });
  aktifSalon=goster.length?goster[0].t.koleksiyon:null;
}
function eserleriEkle(){salonYukle();}
function yerlestirEser(d,i,slot,loader){
  const grup=new THREE.Group();const[px,py,pz]=slot.pos,n=slot.n;
  const rotY=n[0]===1?Math.PI/2:n[0]===-1?-Math.PI/2:0;
  const cerceve=new THREE.Mesh(new THREE.BoxGeometry(3.32,4.32,.14),new THREE.MeshStandardMaterial({color:'#08080a',roughness:.5,metalness:.3,emissive:'#3a3a42',emissiveIntensity:.16}));cerceve.castShadow=true;
  const ic=new THREE.Mesh(new THREE.BoxGeometry(3.06,4.06,.04),new THREE.MeshStandardMaterial({color:'#cfc6b2',roughness:.7,emissive:'#cfc6b2',emissiveIntensity:.09}));ic.position.z=.05;
  const url=kapakUrl(d,i);
  // resim ışıktan bağımsız (unlit) + tone mapping dışı: gerçek renkleriyle net görünür, spot/exposure resmi yakmaz
  const mat=new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false});
  const dokuUygula=t=>{t.anisotropy=maxAniso;mat.map=t;mat.needsUpdate=true;
    const a=aynaMatlar.find(z=>z.kaynak===mat);if(a){a.ayna.map=t;a.ayna.needsUpdate=true;}};
  loader.load(url,dokuUygula,undefined,()=>{loader.load(yerTutucu(i),dokuUygula);});
  const resim=new THREE.Mesh(new THREE.PlaneGeometry(2.96,3.96),mat);resim.position.z=.08;resim.userData={tip:'eser',index:i};eserMeshler[i]=resim;
  const plaka=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.5),new THREE.MeshBasicMaterial({map:plakaDoku(d,tasarimNo(i)),transparent:true}));plaka.position.set(0,-2.55,.09);plakalar.push({mesh:plaka,data:d,no:tasarimNo(i)});
  grup.add(cerceve,ic,resim,plaka);grup.position.set(px,py,pz);grup.rotation.y=rotY;grup.translateZ(.06);scene.add(grup);eserGruplari.push(grup);
  // Işık bütçesi: eser başına SpotLight yok. Resim zaten unlit;
  // çerçeve/paspartu emissive yıkama + tavan LED'leriyle okunuyor.
  const yikama=new THREE.Mesh(new THREE.PlaneGeometry(3.8,4.8),new THREE.MeshBasicMaterial({color:'#fff4e6',transparent:true,opacity:.045,depthWrite:false}));
  yikama.position.set(px+n[0]*.09,py,pz+n[2]*.09);yikama.rotation.y=rotY;scene.add(yikama);

  // --- 1) Zemin yansıması: eserin zemine yatan izi ---
  // Zemin opak olduğu için gerçek ayna (y<0) görünmez; bunun yerine eserin
  // yassılmış kopyası zeminin hemen üstüne, duvardan uzaklaştıkça sönerek serilir.
  const aynaMat=new THREE.MeshBasicMaterial({color:'#fff',toneMapped:false,transparent:true,opacity:.58,
    alphaMap:yansimaAlphaDoku(),depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});
  aynaMatlar.push({ayna:aynaMat,kaynak:mat});
  const ayna=new THREE.Mesh(new THREE.PlaneGeometry(2.96,4.4),aynaMat);
  ayna.rotation.x=-Math.PI/2;ayna.position.set(0,.03,2.3);
  const aynaGrup=new THREE.Group();
  aynaGrup.add(ayna);aynaGrup.position.set(px,0,pz);aynaGrup.rotation.y=rotY;
  aynaGrup.renderOrder=6;scene.add(aynaGrup);eserGruplari.push(aynaGrup);

  // --- 2) Görünür ışık huzmesi: eserin önüne inen additive koni ---
  const huzme=new THREE.Mesh(new THREE.CylinderGeometry(.3,1.85,5.6,28,1,true),new THREE.MeshBasicMaterial({
    color:'#fff4e6',transparent:true,opacity:.055,alphaMap:huzmeAlphaDoku(),
    depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));
  huzme.position.set(px+n[0]*1.45,3.05,pz+n[2]*1.45);
  huzme.renderOrder=4;scene.add(huzme);eserGruplari.push(huzme);
  // huzmenin zeminde bıraktığı ışık havuzu
  const havuz=new THREE.Mesh(new THREE.CircleGeometry(1.9,28),new THREE.MeshBasicMaterial({
    color:'#fff4e6',transparent:true,opacity:.06,depthWrite:false,blending:THREE.AdditiveBlending}));
  havuz.rotation.x=-Math.PI/2;havuz.position.set(px+n[0]*1.45,.04,pz+n[2]*1.45);
  havuz.renderOrder=3;scene.add(havuz);eserGruplari.push(havuz);

  // hover animasyonu için parçaları sakla (0 = sakin, 1 = üzerinde)
  eserParcalari[i]={grup,cerceve,yikama,huzme,havuz,ayna:aynaMat,plaka,t:0,hedef:0,
    z0:{cerceve:.16,yikama:.045,huzme:.055,havuz:.06,ayna:.58,plaka:.85}};
  plaka.material.opacity=.85;
}

/* ====== AŞAMA 3: mobilyalar — eser/koltuk görüş eksenlerinin DIŞINDA, yan duvar boşluklarında (z=-15.5) ====== */
function plinthEkle(){
  const beton=new THREE.MeshStandardMaterial({color:'#5a5a5e',roughness:.85,metalness:.05});
  const kemik=new THREE.MeshStandardMaterial({color:'#cfc6b2',roughness:.6});
  [[-6.4,-13.6],[6.4,-13.6]].forEach(([x,z])=>{
    const k=new THREE.Mesh(new THREE.BoxGeometry(1.4,.9,1.4),beton);k.position.set(x,.45,z);k.castShadow=true;k.receiveShadow=true;scene.add(k);
    const o=new THREE.Mesh(new THREE.BoxGeometry(.8,.3,.8),kemik);o.position.set(x,1.05,z);o.rotation.y=.5;o.castShadow=true;scene.add(o);});
}
function atolyeEkle(){
  const g=new THREE.Group();
  const ahsap=new THREE.MeshStandardMaterial({color:'#5a3f28',roughness:.58});
  const krem=new THREE.MeshStandardMaterial({color:'#e7e1d2',roughness:.4,metalness:.2});
  const metal=new THREE.MeshStandardMaterial({color:'#1d1d20',roughness:.32,metalness:.75});
  const beton=new THREE.MeshStandardMaterial({color:'#55555a',roughness:.85});
  const kaide=new THREE.Mesh(new THREE.BoxGeometry(2.9,.5,1.4),beton);kaide.position.y=.25;kaide.castShadow=true;kaide.receiveShadow=true;g.add(kaide);
  const ust=new THREE.Mesh(new THREE.BoxGeometry(2.5,.1,1.1),ahsap);ust.position.y=.95;ust.castShadow=true;g.add(ust);
  const taban=new THREE.Mesh(new THREE.BoxGeometry(1.1,.16,.42),krem);taban.position.set(-.1,1.08,0);taban.castShadow=true;g.add(taban);
  const kol=new THREE.Mesh(new THREE.BoxGeometry(.9,.16,.26),krem);kol.position.set(-.1,1.55,0);g.add(kol);
  const sutun=new THREE.Mesh(new THREE.BoxGeometry(.2,.55,.3),krem);sutun.position.set(.32,1.31,0);g.add(sutun);
  const kafa=new THREE.Mesh(new THREE.BoxGeometry(.24,.3,.32),krem);kafa.position.set(-.5,1.48,0);g.add(kafa);
  const igne=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.18,8),metal);igne.position.set(-.5,1.3,0);g.add(igne);
  const carki=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.05,20),metal);carki.rotation.z=Math.PI/2;carki.position.set(.45,1.48,0);g.add(carki);
  const mpin=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.18,8),metal);mpin.position.set(.2,1.72,0);g.add(mpin);
  const mak=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.12,14),new THREE.MeshStandardMaterial({color:'#c0263a',roughness:.6}));mak.position.set(.2,1.69,0);g.add(mak);
  // YENİ KONUM: sol duvarın "ölü bölgesi" — slot0(z=-10) ile slot1(z=-21) arasında, hiçbir eserin görüş ekseni burayı kesmiyor
  g.position.set(-8.7,0,-4.4);g.rotation.y=Math.PI/2;scene.add(g);
  const sp=new THREE.SpotLight('#fff4e6',8,10,.6,.7,1.3);sp.position.set(-8.7,5.4,-4.4);sp.target.position.set(-8.7,1.3,-4.4);scene.add(sp,sp.target);
}
function mankenEkle(){
  const profil=[[.02,0],[.34,.05],[.36,.22],[.3,.45],[.26,.62],[.34,.82],[.3,1.0],[.16,1.18],[.09,1.32]].map(p=>new THREE.Vector2(p[0],p[1]));
  const govde=new THREE.Mesh(new THREE.LatheGeometry(profil,40),new THREE.MeshStandardMaterial({color:'#d8cdb6',roughness:.58,metalness:.05}));govde.castShadow=true;govde.position.y=1.0;
  const tepe=new THREE.Mesh(new THREE.SphereGeometry(.09,18,14),new THREE.MeshStandardMaterial({color:'#cfc4ad',roughness:.5}));tepe.position.y=2.33;
  const metal=new THREE.MeshStandardMaterial({color:'#15151a',roughness:.32,metalness:.7});
  const direk=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.0,12),metal);direk.position.y=.5;
  const ayaklar=new THREE.Group();for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const ay=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.5,8),metal);ay.position.set(Math.cos(a)*.22,.04,Math.sin(a)*.22);ay.rotation.z=Math.cos(a)*.5;ay.rotation.x=-Math.sin(a)*.5;ayaklar.add(ay);}
  const tape=new THREE.Mesh(new THREE.TorusGeometry(.33,.02,8,30),new THREE.MeshStandardMaterial({color:'#e3c34a',roughness:.5}));tape.position.y=1.82;tape.rotation.x=Math.PI/2-.3;tape.rotation.y=.3;
  const g=new THREE.Group();g.add(govde,tepe,direk,ayaklar,tape);
  // YENİ KONUM: sağ duvarın simetrik "ölü bölgesi" — hiçbir eserin önünde değil
  g.position.set(8.9,0,-4.4);g.rotation.y=-.7;scene.add(g);
  const sp=new THREE.SpotLight('#fff4e6',8,10,.55,.7,1.3);sp.position.set(8.9,5.4,-4.4);sp.target.position.set(8.9,1.6,-4.4);scene.add(sp,sp.target);
}
function koltukEkle(){
  const z0=-14;const g=new THREE.Group();
  const metal=new THREE.MeshStandardMaterial({color:'#0d0d10',roughness:.38,metalness:.65});
  const deri=new THREE.MeshStandardMaterial({color:'#cfc6b2',roughness:.55});
  const taban=new THREE.Mesh(new THREE.CylinderGeometry(1.58,1.62,.12,44),metal);taban.position.set(0,.06,z0);g.add(taban);
  const otur=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.46,.42,44),deri);otur.position.set(0,.33,z0);otur.castShadow=true;g.add(otur);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.46,.13,14,44),new THREE.MeshStandardMaterial({color:'#bdb29a',roughness:.5}));rim.rotation.x=Math.PI/2;rim.position.set(0,.5,z0);g.add(rim);
  scene.add(g);
  const sg=new THREE.Group();
  const beton=new THREE.MeshStandardMaterial({color:'#5a5a5e',roughness:.82,metalness:.05});
  const cam=new THREE.MeshStandardMaterial({color:'#aebfc4',roughness:.05,metalness:0,transparent:true,opacity:.28});
  const blok=new THREE.Mesh(new THREE.BoxGeometry(1.1,.34,.8),beton);blok.position.y=.19;blok.castShadow=true;sg.add(blok);
  const camTop=new THREE.Mesh(new THREE.BoxGeometry(1.5,.04,1.05),cam);camTop.position.y=.42;sg.add(camTop);
  const sari=new THREE.MeshStandardMaterial({color:'#e3c34a',roughness:.5});
  const t1=new THREE.Mesh(new THREE.BoxGeometry(.9,.012,.05),sari);t1.position.set(-.1,.45,.1);t1.rotation.y=.5;sg.add(t1);
  const t2=new THREE.Mesh(new THREE.BoxGeometry(.05,.012,.4),sari);t2.position.set(.34,.45,.28);t2.rotation.y=.5;sg.add(t2);
  const sark=new THREE.Mesh(new THREE.BoxGeometry(.05,.32,.012),sari);sark.position.set(.55,.28,.42);sark.rotation.y=.5;sg.add(sark);
  const kivrim=new THREE.Mesh(new THREE.TorusGeometry(.1,.02,8,20),sari);kivrim.rotation.x=Math.PI/2;kivrim.position.set(-.35,.46,-.12);sg.add(kivrim);
  sg.position.set(0,0,z0+2.4);scene.add(sg);
  const sp=new THREE.SpotLight('#fff4e6',6,12,.7,.7,1.2);sp.position.set(0,5.8,z0);sp.target.position.set(0,.4,z0);scene.add(sp,sp.target);
  koltukHit=new THREE.Mesh(new THREE.BoxGeometry(3.6,2.4,3.6),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));koltukHit.position.set(0,1,z0);koltukHit.userData={tip:'koltuk'};scene.add(koltukHit);
}
function mobilyaTopluEkle(){plinthEkle();atolyeEkle();mankenEkle();koltukEkle();}

function tozEkle(){tozGeo=new THREE.BufferGeometry();const n=isMobile?150:220,p=new Float32Array(n*3);
  for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*22;p[i*3+1]=Math.random()*6;p[i*3+2]=-Math.random()*30+2;}
  tozGeo.setAttribute('position',new THREE.BufferAttribute(p,3));
  tozMat=new THREE.PointsMaterial({color:'#cfc6b2',size:.025,transparent:true,opacity:.4});scene.add(new THREE.Points(tozGeo,tozMat));}

/* ====== KURULUM — anında başlar, "load" olayını BEKLEMEZ (fontların/ağın geciktirmesini önler) ====== */
function muzeKur(){try{
  if(typeof THREE==='undefined')throw new Error('3D yüklenemedi');
  clock=new THREE.Clock();
  scene=new THREE.Scene();scene.background=new THREE.Color('#070709');scene.fog=new THREE.FogExp2('#070709',.015);
  camera=new THREE.PerspectiveCamera(fovHesapla(),innerWidth/innerHeight,.1,200);camera.position.copy(camGoal);
  renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2)); // mobilde de keskin (önceden 1'e sabitti → bulanıktı)
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  document.body.appendChild(renderer.domElement);maxAniso=renderer.capabilities.getMaxAnisotropy();
  bloomKur();

  yuklemeYaz('SAHNE HAZIRLANIYOR…');
  kabukKur();                                   // sadece oda + ışık — hızlı, senkron
  galeriListesi();                              // sadece DOM, three.js'e bağımlı değil
  renderer.render(scene,camera);                // ilk anlamlı kare (composer henüz kurulmamış olabilir)
  yuklemeKapat();   // yükleme ekranı HEMEN kapanır
  animate();

  // kalan her şey arka planda, kademeli olarak eklenir (UI hiçbir zaman bloklanmaz)
  setTimeout(()=>{try{eserleriEkle();}catch(e){}},30);
  setTimeout(()=>{try{mobilyaTopluEkle();}catch(e){}},120);
  setTimeout(()=>{try{tozEkle();}catch(e){}},220);

  renderer.domElement.addEventListener('pointerdown',pDown);
  renderer.domElement.addEventListener('pointermove',pMove);
  renderer.domElement.addEventListener('pointerup',pUp);
  renderer.domElement.addEventListener('pointercancel',()=>pdown=false);
  addEventListener('wheel',tekerlek,{passive:true});
  // klavye: çekirdekteki tek dinleyici yönetir (bkz. index.html tusDinle)
  addEventListener('resize',()=>{camera.fov=fovHesapla();camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
}catch(err){muzeHata(err);}}

/* kamera tween + serbest bakış */
let trA=1,trDur=1.3,trP0=new THREE.Vector3(),trP1=new THREE.Vector3(),trY0=0,trY1=0,trPi0=0,trPi1=0;
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const easeOut=t=>1-Math.pow(1-t,4);   // uzun dolly için: hızlı başla, uzun süre süzül
let uzunGecis=false;
function gecis(pos,look,dur){if(!camera)return;trP0.copy(camera.position);trP1.copy(pos);trY0=camYaw;trPi0=camPitch;
  const dx=look.x-pos.x,dy=look.y-pos.y,dz=look.z-pos.z;let ty=Math.atan2(dx,-dz);
  while(ty-camYaw>Math.PI)ty-=2*Math.PI;while(ty-camYaw<-Math.PI)ty+=2*Math.PI;trY1=ty;trPi1=Math.atan2(dy,Math.hypot(dx,dz));trDur=azHareket?0.001:(dur||1.3);uzunGecis=trDur>3;trA=0;}
function bakYonu(){return new THREE.Vector3(Math.sin(camYaw)*Math.cos(camPitch),Math.sin(camPitch),-Math.cos(camYaw)*Math.cos(camPitch));}

let pdown=false,pmoved=false,plx=0,ply=0,psx=0,psy=0;
function pDown(e){pdown=true;pmoved=false;psx=plx=e.clientX;psy=ply=e.clientY;}
function hoverTara(e){
  if(introModu||sheetAcik||document.querySelector('.sayfa.acik')){hoverAyarla(-1);return;}
  fare.x=(e.clientX/innerWidth)*2-1;fare.y=-(e.clientY/innerHeight)*2+1;
  ray.setFromCamera(fare,camera);
  const v=ray.intersectObjects(eserMeshler.filter(Boolean));
  hoverAyarla(v.length?v[0].object.userData.index:-1);
}
function hoverAyarla(i){
  if(i===uzerindeEser)return;
  if(eserParcalari[uzerindeEser])eserParcalari[uzerindeEser].hedef=0;
  uzerindeEser=i;
  if(eserParcalari[i])eserParcalari[i].hedef=1;
  if(renderer)renderer.domElement.style.cursor=(i>=0)?'pointer':'';
}
function pMove(e){
  if(!pdown&&!isMobile){hoverTara(e);return;}
  if(!pdown)return;const dx=e.clientX-plx,dy=e.clientY-ply;plx=e.clientX;ply=e.clientY;
  if(Math.abs(e.clientX-psx)+Math.abs(e.clientY-psy)>6)pmoved=true;
  if(pmoved&&!introModu){trA=1;targetYaw+=dx*.004;camYaw+=dx*.004;targetPitch=clamp(targetPitch-dy*.004,-1.05,1.05);camPitch=clamp(camPitch-dy*.004,-1.05,1.05);}}
function pUp(e){if(pdown&&!pmoved&&!introModu)secim(e);pdown=false;}
const ray=new THREE.Raycaster(),fare=new THREE.Vector2();
function secim(e){fare.x=(e.clientX/innerWidth)*2-1;fare.y=-(e.clientY/innerHeight)*2+1;ray.setFromCamera(fare,camera);
  let v=ray.intersectObjects(eserMeshler.filter(Boolean));if(v.length){eseraGit(v[0].object.userData.index);return;}
  if(koltukHit){v=ray.intersectObject(koltukHit);if(v.length){koltugaGit();return;}}
  if(mod!=='genel')overview();}

function eseraGit(i){
  const d=TASARIMLAR[i];if(!d)return;
  aktifSalon=d.koleksiyon||aktifSalon;   // ipucu satırındaki koleksiyon etiketi için
  mod='eser';aktifEser=i;galeriIndex=0;
  const slot=SLOTLAR[slotIndeks[i]!=null?slotIndeks[i]:0];const[px,py,pz]=slot.pos,n=slot.n;
  gecis(new THREE.Vector3(px+n[0]*5.5,1.75,pz+n[2]*5.5),new THREE.Vector3(px,2.0,pz),1.3);doldurDetay(i);tusGuncelle();}
function koltugaGit(){mod='koltuk';aktifEser=-1;kapatSheet();gecis(new THREE.Vector3(0,1.3,-14),new THREE.Vector3(0,1.7,-22),1.4);tusGuncelle();}
function overview(){mod='genel';aktifEser=-1;kapatSheet();gecis(new THREE.Vector3(0,2.4,4.6),new THREE.Vector3(0,2.62,-20),1.4);tusGuncelle();}
function tusGuncelle(){document.getElementById('cikis').classList.toggle('acik',mod!=='genel');document.getElementById('detay-ac').classList.toggle('acik',mod==='eser'&&!sheetAcik);}

function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);
  if(trA<1){trA=Math.min(1,trA+dt/trDur);const e=(uzunGecis?easeOut:easeIO)(trA);camera.position.lerpVectors(trP0,trP1,e);
    camYaw=trY0+(trY1-trY0)*e;camPitch=trPi0+(trPi1-trPi0)*e;targetYaw=camYaw;targetPitch=camPitch;}
  else{camYaw+=(targetYaw-camYaw)*.15;camPitch+=(targetPitch-camPitch)*.15;}
  const d=bakYonu();camera.lookAt(camera.position.x+d.x,camera.position.y+d.y,camera.position.z+d.z);
  // hover: spot parlar, künye netleşir, çerçeve öne çıkar
  for(const k in eserParcalari){
    const p=eserParcalari[k];
    if(Math.abs(p.t-p.hedef)<.002){p.t=p.hedef;continue;}
    p.t+=(p.hedef-p.t)*Math.min(1,dt*7);
    const z=p.z0,u=p.t;
    p.cerceve.material.emissiveIntensity=z.cerceve+u*.5;
    p.yikama.material.opacity=z.yikama+u*.11;
    p.huzme.material.opacity=z.huzme+u*.075;
    p.havuz.material.opacity=z.havuz+u*.09;
    p.ayna.opacity=z.ayna+u*.3;
    p.plaka.material.opacity=z.plaka+u*.15;
    p.grup.scale.setScalar(1+u*.018);
  }
  if(tozGeo&&!azHareket){const p=tozGeo.attributes.position.array;for(let i=1;i<p.length;i+=3){p[i]+=.0025;if(p[i]>6)p[i]=0;}tozGeo.attributes.position.needsUpdate=true;}
  if(besteci)besteci.render();else renderer.render(scene,camera);}

function tekerlek(e){if(introModu||document.querySelector('.sayfa.acik')||mod!=='eser')return;
  if(e.deltaY>4&&!sheetAcik)acSheet();} // editorial detay: scroll-down ile aç; kapatma geri butonuyla

/* ===== Çekirdeğe açılan arayüz ===== */
function muzeHata(err){
  const el=document.getElementById('yukleme');
  if(el){el.style.display='flex';el.textContent='3B sahne yüklenemedi: '+(err&&err.message||err);}
  MUZE.hazir=false;
}
Object.assign(MUZE,{
  hazir:true,
  kur:muzeKur,
  git:eseraGit,
  genel:overview,
  koltuk:koltugaGit,
  tus:tusGuncelle,
  giris(){
    // Odaya "atlamak" yerine yavaş bir ilerleme: kamera geriden başlar, süzülerek girer.
    if(azHareket){gecis(new THREE.Vector3(0,2.4,4.6),new THREE.Vector3(0,2.62,-20),.001);return;}
    camera.position.set(0,3.15,15.5);camYaw=0;camPitch=-.02;targetYaw=0;targetPitch=-.02;
    gecis(new THREE.Vector3(0,2.4,4.6),new THREE.Vector3(0,2.62,-20),4.2);
  },
  plakaYenile(){plakalar.forEach(p=>{p.mesh.material.map=plakaDoku(p.data,p.no);p.mesh.material.needsUpdate=true;});},
  eserDokusu(i,url){const m=eserMeshler[i];if(!m)return;
    new THREE.TextureLoader().load(url,t=>{t.anisotropy=maxAniso;m.material.map=t;m.material.needsUpdate=true;},undefined,()=>{});},
  eserSayisi(){return eserMeshler.filter(Boolean).length;},
  koleksiyon(id){aktifSalon=id||aktifSalon;},
  aktifKoleksiyon(){return aktifSalon;},
  yenile(){salonYukle();},
  boyutlandir(){if(!camera||!renderer)return;camera.fov=fovHesapla();camera.aspect=innerWidth/innerHeight;
    camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);
    if(besteci){besteci.setSize(innerWidth,innerHeight);if(bloomGecis)bloomGecis.setSize(innerWidth,innerHeight);}}
});
