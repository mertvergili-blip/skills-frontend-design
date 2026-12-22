/* ============================================================================
   3B SALON — yalnızca müzeye girilince yüklenir (site.js · MUZE arayüzü).
   Sahne sürekli değil, yalnızca bir şey değiştiğinde çizilir.
   ============================================================================ */
(function(){
const SLOTLAR=[
  {pos:[-9.8,2.75,-9],n:[1,0]},{pos:[-9.8,2.75,-15.5],n:[1,0]},{pos:[-9.8,2.75,-22],n:[1,0]},
  {pos:[-5.4,2.75,-27.8],n:[0,1]},{pos:[5.4,2.75,-27.8],n:[0,1]},
  {pos:[9.8,2.75,-22],n:[-1,0]},{pos:[9.8,2.75,-15.5],n:[-1,0]},{pos:[9.8,2.75,-9],n:[-1,0]},
  {pos:[0,2.75,-27.8],n:[0,1]}];
/* Eser sayısına göre simetrik yerleşim */
const YERLESIM={1:[8],2:[3,4],3:[3,8,4],4:[1,3,4,6],5:[1,3,8,4,6],6:[0,1,3,4,6,7],7:[0,1,3,8,4,6,7],8:[0,1,2,3,4,5,6,7],9:[0,1,2,3,8,4,5,6,7]};
const EN=3.36,BOY=4.2;
let scene,camera,renderer,acik=false,kirli=true,sonT=0;
let yaw=0,pitch=0,hYaw=0,hPitch=0,gec=null;
const eserler=[];
const mat=(renk,p)=>new THREE.MeshStandardMaterial(Object.assign({color:renk,roughness:.9},p));
const kutu=(w,h,d,m,x,y,z)=>{const k=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);k.position.set(x,y,z);k.receiveShadow=true;scene.add(k);return k;};
const ciz=()=>{kirli=true;};
const fov=()=>innerWidth/innerHeight<.75?74:56;

function noktaDoku(){ // zemin: kalıp kâğıdı gibi noktalı-artılı
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  x.fillStyle='#c3ccc8';x.fillRect(0,0,256,256);x.strokeStyle=x.fillStyle='#8e9a96';x.lineWidth=3;
  x.beginPath();x.moveTo(54,64);x.lineTo(74,64);x.moveTo(64,54);x.lineTo(64,74);x.moveTo(182,192);x.lineTo(202,192);x.moveTo(192,182);x.lineTo(192,202);x.stroke();
  [[192,64],[64,192]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,4,0,7);x.fill();});
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(14,26);t.anisotropy=8;return t;
}
function oda(){
  const duvar=mat('#eef2f0');
  kutu(24,.4,44,mat('#ffffff',{map:noktaDoku(),roughness:.75}),0,-.2,-12);
  kutu(24,.4,44,new THREE.MeshBasicMaterial({color:'#eef1f0'}),0,6.6,-12);
  kutu(.4,6.6,44,duvar,-10.2,3.2,-12);kutu(.4,6.6,44,duvar,10.2,3.2,-12);
  kutu(21,6.6,.4,mat('#2340C8'),0,3.2,-28.2);kutu(21,6.6,.4,duvar,0,3.2,9.6);
  const isik=new THREE.MeshBasicMaterial({color:'#ffffff'});
  [-4,-12,-20].forEach(z=>kutu(12,.05,1.1,isik,0,6.37,z));
  const sup=mat('#14161A');kutu(.06,.16,44,sup,-9.97,.08,-12);kutu(.06,.16,44,sup,9.97,.08,-12);
  scene.add(new THREE.HemisphereLight('#ffffff','#d5dcd9',.8));
  const d=new THREE.DirectionalLight('#fffaf0',.42);d.position.set(5,14,4);d.target.position.set(-1,0,-12);
  d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-20,right:20,top:20,bottom:-22,far:50});d.shadow.bias=-.0006;d.shadow.radius=5;
  scene.add(d,d.target);
}
function atolyeEkle(){
  const g=new THREE.Group();
  const ahsap=new THREE.MeshStandardMaterial({color:'#5a3f28',roughness:.58});
  const krem=new THREE.MeshStandardMaterial({color:'#2340C8',roughness:.4,metalness:.2});
  const metal=new THREE.MeshStandardMaterial({color:'#1d1d20',roughness:.32,metalness:.75});
  const beton=new THREE.MeshStandardMaterial({color:'#dfe4e2',roughness:.85});
  const kaide=new THREE.Mesh(new THREE.BoxGeometry(2.9,.5,1.4),beton);kaide.position.y=.25;kaide.castShadow=true;kaide.receiveShadow=true;g.add(kaide);
  const ust=new THREE.Mesh(new THREE.BoxGeometry(2.5,.1,1.1),ahsap);ust.position.y=.95;ust.castShadow=true;g.add(ust);
  const taban=new THREE.Mesh(new THREE.BoxGeometry(1.1,.16,.42),krem);taban.position.set(-.1,1.08,0);taban.castShadow=true;g.add(taban);
  const kol=new THREE.Mesh(new THREE.BoxGeometry(.9,.16,.26),krem);kol.position.set(-.1,1.55,0);g.add(kol);
  const sutun=new THREE.Mesh(new THREE.BoxGeometry(.2,.55,.3),krem);sutun.position.set(.32,1.31,0);g.add(sutun);
  const kafa=new THREE.Mesh(new THREE.BoxGeometry(.24,.3,.32),krem);kafa.position.set(-.5,1.48,0);g.add(kafa);
  const igne=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.18,8),metal);igne.position.set(-.5,1.3,0);g.add(igne);
  const carki=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.05,20),metal);carki.rotation.z=Math.PI/2;carki.position.set(.45,1.48,0);g.add(carki);
  const mpin=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.18,8),metal);mpin.position.set(.2,1.72,0);g.add(mpin);
  const mak=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.12,14),new THREE.MeshStandardMaterial({color:'#D3203B',roughness:.6}));mak.position.set(.2,1.69,0);g.add(mak);
  
  g.position.set(-8.7,0,-4.4);g.rotation.y=Math.PI/2;scene.add(g);
}
function mankenEkle(){
  const profil=[[.02,0],[.34,.05],[.36,.22],[.3,.45],[.26,.62],[.34,.82],[.3,1.0],[.16,1.18],[.09,1.32]].map(p=>new THREE.Vector2(p[0],p[1]));
  const govde=new THREE.Mesh(new THREE.LatheGeometry(profil,40),new THREE.MeshStandardMaterial({color:'#efe9dc',roughness:.58,metalness:.05}));govde.castShadow=true;govde.position.y=1.0;
  const tepe=new THREE.Mesh(new THREE.SphereGeometry(.09,18,14),new THREE.MeshStandardMaterial({color:'#e4dccb',roughness:.5}));tepe.position.y=2.33;
  const metal=new THREE.MeshStandardMaterial({color:'#15151a',roughness:.32,metalness:.7});
  const direk=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.0,12),metal);direk.position.y=.5;
  const ayaklar=new THREE.Group();for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const ay=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.5,8),metal);ay.position.set(Math.cos(a)*.22,.04,Math.sin(a)*.22);ay.rotation.z=Math.cos(a)*.5;ay.rotation.x=-Math.sin(a)*.5;ayaklar.add(ay);}
  const tape=new THREE.Mesh(new THREE.TorusGeometry(.33,.02,8,30),new THREE.MeshStandardMaterial({color:'#D3203B',roughness:.5}));tape.position.y=1.82;tape.rotation.x=Math.PI/2-.3;tape.rotation.y=.3;
  const g=new THREE.Group();g.add(govde,tepe,direk,ayaklar,tape);
  // YENİ KONUM: sağ duvarın simetrik "ölü bölgesi" — hiçbir eserin önünde değil
  g.position.set(8.9,0,-4.4);g.rotation.y=-.7;scene.add(g);
}
function koltukEkle(){
  const g=new THREE.Group(),k=mat('#D3203B',{roughness:.7});
  const o=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,.44,56),k);o.position.y=.3;o.castShadow=true;
  const t=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,.08,56),mat('#14161A'));t.position.y=.04;
  const s=new THREE.Mesh(new THREE.CylinderGeometry(.55,.62,.62,48),k);s.position.y=.8;s.castShadow=true;
  g.add(o,t,s);g.position.set(0,0,-14.5);scene.add(g);
}
/* Fotoğrafı çerçeveye kırparak sığdır */
function sigdir(t){const im=t.image,o=im.width/im.height,h=EN/BOY;if(!o)return;
  if(o>h){t.repeat.set(h/o,1);t.offset.set((1-h/o)/2,0);}else{t.repeat.set(1,o/h);t.offset.set(0,(1-o/h)/2);}}
function kunyeDoku(d){const c=document.createElement('canvas');c.width=640;c.height=150;const x=c.getContext('2d');
  x.fillStyle='#ffffff';x.fillRect(0,0,640,150);x.fillStyle='#14161A';x.font='600 46px Archivo, Arial';x.fillText(cev(d.baslik),26,64,590);
  x.fillStyle='#525A5C';x.font='400 32px Archivo, Arial';x.fillText(cev(d.kumas)+', '+d.sezon,26,114,590);return new THREE.CanvasTexture(c);}
function eserKur(){
  eserler.forEach(e=>{scene.remove(e.g);e.g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose();}});});
  eserler.length=0;
  const liste=TASARIMLAR.slice(0,9),duzen=YERLESIM[liste.length]||[];
  liste.forEach((d,i)=>{
    const s=SLOTLAR[duzen[i]],g=new THREE.Group();
    const pano=new THREE.Mesh(new THREE.BoxGeometry(EN+.12,BOY+.12,.1),mat('#ffffff'));pano.castShadow=true;
    const m=new THREE.MeshBasicMaterial({color:'#ffffff'});
    const r=new THREE.Mesh(new THREE.PlaneGeometry(EN,BOY),m);r.position.z=.06;r.userData.i=i;
    const k=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.35),new THREE.MeshBasicMaterial({map:kunyeDoku(d)}));k.position.set(-EN/2+.75,-BOY/2-.32,.03);
    g.add(pano,r,k);g.position.set(s.pos[0]+s.n[0]*.12,s.pos[1],s.pos[2]+s.n[1]*.12);g.rotation.y=Math.atan2(s.n[0],s.n[1]);scene.add(g);
    eserler.push({g,r,m,s});doku(i,kapakUrl(d,i));
  });
  ciz();
}
function doku(i,url){
  const e=eserler[i];if(!e)return;
  const uygula=t=>{sigdir(t);t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=renderer.capabilities.getMaxAnisotropy();
    if(e.m.map)e.m.map.dispose();e.m.map=t;e.m.needsUpdate=true;ciz();};
  const L=new THREE.TextureLoader();L.setCrossOrigin('anonymous');
  L.load(url,uygula,undefined,()=>L.load(yerTutucu(i),uygula));
}

/* ===== Kamera ===== */
function bakis(p,h){const dx=h[0]-p[0],dz=h[2]-p[2];return [Math.atan2(dx,-dz),Math.atan2(h[1]-p[1],Math.hypot(dx,dz))];}
function gecis(p,h,sn){
  let [y,pi]=bakis(p,h);while(y-yaw>Math.PI)y-=2*Math.PI;while(y-yaw<-Math.PI)y+=2*Math.PI;
  gec={t:0,sn:azHareket?.001:sn,p0:camera.position.clone(),p1:new THREE.Vector3(...p),y0:yaw,y1:y,q0:pitch,q1:pi};ciz();
}
function genel(sn){muzeKunye(-1);gecis([0,2.5,6.4],[0,2.55,-20],sn||1.3);}
function gitEser(i){
  const e=eserler[i];if(!e)return;muzeKunye(i);
  const uz=innerWidth/innerHeight<.75?6.6:5.6,s=e.s;
  gecis([s.pos[0]+s.n[0]*uz,2.45,s.pos[2]+s.n[1]*uz],[s.pos[0],2.45,s.pos[2]],1.3);
}
const yumusa=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function kare(t){
  if(!acik)return;requestAnimationFrame(kare);
  const dt=Math.min((t-sonT)/1000,.05);sonT=t;
  if(gec){gec.t=Math.min(1,gec.t+dt/gec.sn);const e=yumusa(gec.t);
    camera.position.lerpVectors(gec.p0,gec.p1,e);yaw=hYaw=gec.y0+(gec.y1-gec.y0)*e;pitch=hPitch=gec.q0+(gec.q1-gec.q0)*e;kirli=true;if(gec.t>=1)gec=null;}
  else if(Math.abs(hYaw-yaw)+Math.abs(hPitch-pitch)>.0004){yaw+=(hYaw-yaw)*.18;pitch+=(hPitch-pitch)*.18;kirli=true;}
  if(!kirli)return;kirli=false;
  const p=camera.position,c=Math.cos(pitch);camera.lookAt(p.x+Math.sin(yaw)*c,p.y+Math.sin(pitch),p.z-Math.cos(yaw)*c);
  renderer.render(scene,camera);
}

/* ===== Girdi ===== */
const isin=new THREE.Raycaster(),fare=new THREE.Vector2();let bas=null;
function altinda(e){fare.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);isin.setFromCamera(fare,camera);
  const v=isin.intersectObjects(eserler.map(x=>x.r));return v.length?v[0].object.userData.i:-1;}
function girdi(el){
  el.addEventListener('pointerdown',e=>{bas={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,tas:false};el.setPointerCapture(e.pointerId);});
  el.addEventListener('pointermove',e=>{
    if(!bas){el.style.cursor=altinda(e)>=0?'pointer':'grab';return;}
    if(Math.abs(e.clientX-bas.sx)+Math.abs(e.clientY-bas.sy)>6)bas.tas=true;
    if(bas.tas){gec=null;el.style.cursor='grabbing';hYaw-=(e.clientX-bas.x)*.0036;hPitch=clamp(hPitch+(e.clientY-bas.y)*.0036,-.9,.9);}
    bas.x=e.clientX;bas.y=e.clientY;});
  el.addEventListener('pointerup',e=>{if(bas&&!bas.tas){const i=altinda(e);i>=0?gitEser(i):genel();}bas=null;});
  el.addEventListener('pointercancel',()=>{bas=null;});
}
function boyut(){if(!renderer)return;camera.fov=fov();camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);ciz();}

Object.assign(MUZE,{
  kur(){
    renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    scene=new THREE.Scene();scene.background=new THREE.Color('#e3e8e6');
    camera=new THREE.PerspectiveCamera(fov(),1,.1,80);boyut();
    oda();atolyeEkle();mankenEkle();koltukEkle();eserKur();
    document.getElementById('muze').prepend(renderer.domElement);girdi(renderer.domElement);addEventListener('resize',boyut);
    MUZE.hazir=true;
  },
  ac(){if(acik)return;acik=true;boyut();camera.position.set(0,2.7,9);yaw=hYaw=0;pitch=hPitch=0;sonT=performance.now();genel(1.8);requestAnimationFrame(kare);},
  kapat(){acik=false;},
  git:gitEser,genel,sayi:()=>eserler.length,
  yenile(){eserKur();if(acik)muzeKunye(_muzeSecili);},
  plakaYenile(){eserKur();},
  eserDokusu:doku
});
})();
