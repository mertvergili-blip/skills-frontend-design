/* MERT VERGİLİ — uygulama: kayıt, içerik, gezinme, form. Veriler index.html içindeki İÇERİK bölümünden gelir. */
/* ===================== KALICI KAYIT (sadece bu tarayıcı) ===================== */
const KAYIT_ANAHTAR="mertvergili_site_v1";
const KAYIT_YEDEK=KAYIT_ANAHTAR+"_yedek";
let _yedekVar=false;
function veriKaydet(){
  try{
    localStorage.setItem(KAYIT_ANAHTAR,JSON.stringify({ts:Date.now(),KISI,TASARIMLAR,CV,KOLEKSIYONLAR}));
    return {ok:true};
  }catch(e){
    // localStorage doldu (biri data: URL gömmüş olabilir) — base64 görselleri at, path/metinleri koru
    try{
      const stripData=s=>(typeof s==='string'&&s.startsWith('data:'))?'':s;
      const hafif={ts:Date.now(),KISI,CV,KOLEKSIYONLAR,TASARIMLAR:TASARIMLAR.map(t=>({...t,gorseller:[],kapak:stripData(t.kapak),galeri:(t.galeri||[]).map(g=>g.tip==='foto'?{...g,src:stripData(g.src)}:g)}))};
      localStorage.setItem(KAYIT_ANAHTAR,JSON.stringify(hafif));
      return {ok:false,sebep:"foto"};
    }catch(e2){return {ok:false,sebep:"dolu"};}
  }
}
/* Düzenleme oturumu: anahtar yalnız bu sekmede tutulur, sekme kapanınca silinir */
const OTURUM_ANAHTAR="mv_oturum";
function oturumVar(){try{return !!sessionStorage.getItem(OTURUM_ANAHTAR);}catch(e){return false;}}
// Eski sürümün kalıcı bıraktığı anahtar ve düzenleme izni temizlenir
try{localStorage.removeItem('mv_gh_token');localStorage.removeItem('mv_duzenleme');}catch(e){}
function veriYukle(){
  if(!oturumVar())return; // yerel taslak yalnız giriş yapan kişiye görünür
  try{
    const s=localStorage.getItem(KAYIT_ANAHTAR);if(!s)return;
    const d=JSON.parse(s);
    // Yeni yayın eski yerel taslağı geçersiz kılar — ama SİLMEZ: yedeğe alınır,
    // panelden geri yüklenebilir. (Eskiden burada removeItem vardı ve veri kaybına yol açıyordu.)
    if(d.ts&&SITE_SURUM&&d.ts<SITE_SURUM){
      try{localStorage.setItem(KAYIT_YEDEK,s);localStorage.removeItem(KAYIT_ANAHTAR);_yedekVar=true;}catch(e){}
      return;
    }
    if(d.KISI)Object.assign(KISI,d.KISI);
    if(d.CV)Object.assign(CV,d.CV);
    if(Array.isArray(d.KOLEKSIYONLAR))KOLEKSIYONLAR=d.KOLEKSIYONLAR;
    if(Array.isArray(d.TASARIMLAR))d.TASARIMLAR.forEach((t,i)=>{if(TASARIMLAR[i])Object.assign(TASARIMLAR[i],t);else TASARIMLAR[i]=t;});
    if(Array.isArray(d.TASARIMLAR)&&d.TASARIMLAR.length<TASARIMLAR.length)TASARIMLAR.length=d.TASARIMLAR.length;
  }catch(e){}
}
let _kayitTimer,_kayitToastSon=0;
function otomatikKaydet(){
  clearTimeout(_kayitTimer);
  _kayitTimer=setTimeout(()=>{
    const r=veriKaydet();const el=document.getElementById('dz-kayit-durum');
    if(el){if(r.ok){el.textContent='Otomatik kaydedildi ✓  ('+new Date().toLocaleTimeString()+')';el.style.color='#6fcf97';}
      else if(r.sebep==='foto'){el.textContent='Metinler kaydedildi. Fotoğraflar çok büyük — kalıcı için İNDİR kullan.';el.style.color='#ff8a99';}
      else{el.textContent='Kaydedilemedi (tarayıcı depolaması dolu) — İNDİR ile yedekle.';el.style.color='#ff8a99';}}
    const now=Date.now(); // toast: spam yapma, en fazla 6 sn'de bir
    if(now-_kayitToastSon>6000){_kayitToastSon=now;
      if(r.ok)toast(dil==='tr'?'Otomatik kaydedildi':'Saved automatically','ok');
      else toast(dil==='tr'?'Kayıt sınırı — İNDİR ile yedekle':'Storage limit — use Download','hata');}
  },350);
}
function migrasyon(){ // eski kayıtları yeni modele uyarla (geriye dönük uyumluluk)
  // Yetenekler artık iki dilli: ["Draping"] -> [{tr:"Draping",en:"Draping"}]
  if(Array.isArray(CV.skills))CV.skills=CV.skills.map(x=>(x&&typeof x==='object')?{tr:x.tr||x.en||'',en:x.en||x.tr||'',...(x.grup?{grup:x.grup}:{})}:{tr:String(x||''),en:String(x||'')});
  else CV.skills=[];
  if(typeof CV.portfolioLink!=='string')CV.portfolioLink='';
  if(typeof CV.siteKok!=='string')CV.siteKok='';
  if(typeof CV.analitik!=='object'||!CV.analitik)CV.analitik={sistem:'',kod:''};else{CV.analitik.sistem=CV.analitik.sistem||'';CV.analitik.kod=CV.analitik.kod||'';}
  if(Array.isArray(CV.deneyim))CV.deneyim.forEach(d=>{if(typeof d.yil!=='object'||d.yil===null){const s=d.yil||'';d.yil={tr:s,en:s};}else{d.yil.tr=d.yil.tr||'';d.yil.en=d.yil.en||'';}});
  // Koleksiyonlar: eksikse sezonlardan türet, tasarımları bağla
  if(!Array.isArray(KOLEKSIYONLAR))KOLEKSIYONLAR=[];
  KOLEKSIYONLAR.forEach(k=>{k.id=k.id||slugYap(k.sezon||k.ad&&k.ad.tr||'koleksiyon');
    k.ad=(k.ad&&typeof k.ad==='object')?k.ad:{tr:String(k.ad||k.sezon||''),en:String(k.ad||k.sezon||'')};
    k.sezon=k.sezon||'';k.not=(k.not&&typeof k.not==='object')?k.not:{tr:'',en:''};
    k.kapak=typeof k.kapak==='string'?k.kapak:'';k.kapakB=(k.kapakB&&typeof k.kapakB==='object')?k.kapakB:{};});
  if(Array.isArray(TASARIMLAR))TASARIMLAR.forEach(t=>{
    if(!t.koleksiyon||!KOLEKSIYONLAR.some(k=>k.id===t.koleksiyon)){
      const kid=slugYap(t.sezon||'koleksiyon');
      if(!KOLEKSIYONLAR.some(k=>k.id===kid))
        KOLEKSIYONLAR.push({id:kid,ad:{tr:t.sezon||'',en:t.sezon||''},sezon:t.sezon||'',not:{tr:'',en:''},kapak:'',kapakB:{}});
      t.koleksiyon=kid;
    }});
  // içinde tasarım kalmayan koleksiyonu düşür
  KOLEKSIYONLAR=KOLEKSIYONLAR.filter(k=>TASARIMLAR.some(t=>t.koleksiyon===k.id));
  if(Array.isArray(TASARIMLAR))TASARIMLAR.forEach((t,i)=>{
    if(!Array.isArray(t.gorseller))t.gorseller=[];
    // kapak: yeni alan; yoksa eski gorseller[0]'dan al
    if(typeof t.kapak!=='string')t.kapak=(t.gorseller[0]||'');
    // galeri: yeni editorial akış öğeleri {tip:'foto',src,cap:{tr,en},genis} | {tip:'baslik',metin:{tr,en}}
    if(!Array.isArray(t.galeri)){
      t.galeri=t.gorseller.map(s=>({tip:'foto',src:s,cap:{tr:'',en:''},genis:false}));
    }
    // normalize öğeler
    t.galeri.forEach(g=>{if(g.tip==='baslik'){g.metin=g.metin||{tr:'',en:''};}else{if(g.tip!=='video')g.tip='foto';g.src=g.src||'';g.cap=g.cap||{tr:'',en:''};g.genis=!!g.genis;}});
    if(typeof t.konseptUzun!=='object'||!t.konseptUzun)t.konseptUzun={tr:'',en:''};
    if(typeof t.teknik!=='object'||!t.teknik)t.teknik={tr:'',en:''};
    if(typeof t.kredi!=='object'||!t.kredi)t.kredi={foto:'',model:'',stil:'',diger:''};
    if(typeof t.kapakB!=='object'||!t.kapakB)t.kapakB={};
    t.galeri.forEach(g=>{if(g.tip==='foto'){g.b=!!g.b;}});
    if(!t.slug)t.slug=slugYap(t.baslik&&t.baslik.en?t.baslik.en:('design-'+(i+1)));
  });
}
function slugYap(s){return String(s||'').toLowerCase().replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||('design');}
function siteKoku(){return (CV.siteKok&&CV.siteKok.trim())?CV.siteKok.trim().replace(/\/$/,''):location.origin;} // domain aktifse onu, değilse mevcut adresi kullan
/* Site kökü SAYFA AÇILDIĞINDA bir kez donar. pushState ile adres değiştikçe
   yeniden hesaplanırsa URL'ler iç içe geçer (/works/x/about/ gibi). */
const _ILK_TABAN=location.origin+location.pathname.replace(/[^/]*$/,'');
function siteTabani(){return (CV.siteKok&&CV.siteKok.trim())?(siteKoku()+'/'):_ILK_TABAN;}
function tasarimNo(i){return String(i+1).padStart(2,'0');}
function tasarimSlug(i){return TASARIMLAR[i].slug||('design-'+(i+1));}
/* İngilizce sayfaların kendi adresi var: /en/works/… */
function dilTabani(){return siteTabani()+(dil==='en'?'en/':'');}
function tasarimUrl(i){return dilTabani()+'works/'+encodeURIComponent(tasarimSlug(i))+'/';}
function sayfaUrl(id){return dilTabani()+({index:'works/',hakkimda:'about/',iletisim:'contact/'}[id]||'');}
function kapakUrl(d,i){return (d.kapak&&d.kapak.trim())?d.kapak.trim():((d.gorseller&&d.gorseller[0])||yerTutucu(i));}
/* ===== Duyarlı görsel boru hattı =====
   Yükleyici her görseli 400/900/1600 px ve JPEG+WebP olarak üretir; dosya adı
   "<kok>-<en>.<uzanti>" kuralına uyar. b:true olan öğelerde srcset kurulur,
   eski tek boyutlu kayıtlar olduğu gibi çalışmaya devam eder. */
const RESIM_ENLER=[400,900,1600];
function resimKok(src){const m=/^(.*)-(\d+)\.(jpe?g|png|webp)$/i.exec(String(src||''));return m?m[1]:null;}
function srcsetUret(src,uzanti){
  const kok=resimKok(src);if(!kok)return '';
  return RESIM_ENLER.map(w=>kok+'-'+w+'.'+uzanti+' '+w+'w').join(', ');
}
/* <picture> üret: WebP + JPEG srcset, oran kutusu (CLS yok) ve LQIP bulanık zemin */
function resimEtiketi(src,meta,o){
  o=o||{};meta=meta||{};
  const boyutlu=meta.b&&resimKok(src);
  // WebP <source> yalnızca türevleri GERÇEKTEN üretildiyse yazılır. <picture>
  // seçilen kaynak 404 verse bile <img>'e düşmez — eksik .webp tüm görseli öldürür.
  const webpVar=boyutlu&&meta.wp;
  const oran=(meta.w&&meta.h)?` width="${meta.w}" height="${meta.h}"`:'';
  const lq=meta.lq?` style="background-image:url(${esc(meta.lq)})"`:'';
  const ortak=`${o.sinif?` class="${o.sinif}"`:''} loading="${o.oncelik?'eager':'lazy'}" decoding="async"`+
    `${o.oncelik?' fetchpriority="high"':''}${o.veri||''} alt="${esc(o.alt||'')}"${oran}${lq}`;
  if(!boyutlu)return `<img src="${esc(src)}"${ortak}>`;
  const sizes=o.sizes||'(max-width:680px) 100vw, 50vw';
  const img=`<img src="${esc(src)}" srcset="${esc(srcsetUret(src,'jpg'))}" sizes="${esc(sizes)}"${ortak}>`;
  if(!webpVar)return img;
  return `<picture><source type="image/webp" srcset="${esc(srcsetUret(src,'webp'))}" sizes="${esc(sizes)}">${img}</picture>`;
}
/* ===== Koleksiyon yardımcıları ===== */
function koleksiyon(id){return KOLEKSIYONLAR.find(k=>k.id===id)||null;}
const donem=d=>[koleksiyonAdi(d.koleksiyon),d.sezon].filter((x,i,a)=>x&&a.indexOf(x)===i).join(', ');
function koleksiyonAdi(id){const k=koleksiyon(id);return k?(k.ad[dil]||k.ad.tr||k.sezon||id):'';}
function koleksiyonTasarimlari(id){return TASARIMLAR.map((t,i)=>({t,i})).filter(x=>x.t.koleksiyon===id&&!x.t.ust);}
/* ust: bir koleksiyonun içindeki look sayfası; listelerde ayrı iş olarak görünmez */
function kardesler(d){return TASARIMLAR.map((t,i)=>({t,i})).filter(x=>x.t.ust===d);}
function sonrakiIs(i){const n=TASARIMLAR.length,d=TASARIMLAR[i],k=kardesler(d.ust);if(d.ust)return k[(k.findIndex(x=>x.i===i)+1)%k.length].i;
  for(let q=1;q<n;q++){const a=(i+q)%n;if(!TASARIMLAR[a].ust)return a;}return i;}
function koleksiyonKapagi(k){
  if(k.kapak&&k.kapak.trim())return {src:k.kapak.trim(),meta:k.kapakB};
  const ilk=koleksiyonTasarimlari(k.id)[0];
  return ilk?{src:kapakUrl(ilk.t,ilk.i),meta:ilk.t.kapakB}:{src:yerTutucu(0),meta:{}};
}
function koleksiyonUrl(id){return dilTabani()+'collections/'+encodeURIComponent(id)+'/';}
function akisFotolari(d){return (d.galeri||[]).filter(g=>g.tip==='foto'&&g.src&&g.src.trim()).map(g=>g.src.trim());}
veriYukle(); migrasyon(); // varsa kayıtlı içeriği baştan uygula + modele uyarla

const DIL_ANAHTAR="mv_dil";
function dilBelirle(){
  const u=new URLSearchParams(location.search).get('lang');if(u==='tr'||u==='en')return u;
  try{const k=localStorage.getItem(DIL_ANAHTAR);if(k==='tr'||k==='en')return k;}catch(e){}
  return /^tr/i.test(navigator.language||'tr')?'tr':'en';
}
let dil=dilBelirle(),mod='ev',aktifEser=-1,_evKaydir=0;
const $=id=>document.getElementById(id);
const isMobile=matchMedia('(max-width:760px)').matches||('ontouchstart'in window);
const azHareket=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const T=k=>DIL[dil][k];
const cev=o=>(o&&(o[dil]||o.tr||o.en))||'';
/* Fotoğraf yüklenene kadar: tasarımın kendi kumaşı (render, kıyafet fotoğrafı değildir) */
const KUMAS={'pattern-no-1':'yun','drape-study':'keten','sheer-layers':'organze','white-volume':'poplin','the-weight-of-silence':'deri','nature-reclaims':'denim'};
const KUMAS_SIRA=['yun','keten','organze','poplin','deri','denim'];
function yerTutucu(i){const d=TASARIMLAR[i]||{};return new URL('assets/kumas/'+(KUMAS[d.slug]||KUMAS_SIRA[i%6])+'.jpg',document.baseURI).href;}
function bulunamadiURL(){return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#E2E2E0"/><path d="M160 210l80 80m0-80l-80 80" stroke="#5F5F5D" stroke-width="3"/></svg>');}
function kapakVar(d){return !!((d.kapak&&d.kapak.trim())||(d.gorseller&&d.gorseller[0]));}
function kapakHTML(d,i,o){return resimEtiketi(kapakUrl(d,i),kapakVar(d)?d.kapakB:{w:1200,h:1500},Object.assign({veri:` data-yedek="${i}"`},o));}
const gorNot=d=>kapakVar(d)?'':`<span class="gor-not">${T('temsili')}</span>`;
document.addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG'||im.dataset.bitti)return;
  if(im.dataset.yedek===undefined&&im.dataset.lb===undefined)return;
  im.dataset.bitti=1;im.closest('picture')?.querySelectorAll('source').forEach(s=>s.remove());im.removeAttribute('srcset');
  im.src=im.dataset.yedek!==undefined?yerTutucu(+im.dataset.yedek):bulunamadiURL();},true);

/* ===== Ev sayfası ===== */
function bagla(kok){kok.querySelectorAll('[data-eser]').forEach(a=>a.addEventListener('click',e=>{if(yeniSekme(e))return;e.preventDefault();git({tip:'eser',i:+a.dataset.eser,el:a.querySelector('.si-gorsel')},'push');}));}
const yeniSekme=e=>e.metaKey||e.ctrlKey||e.shiftKey||e.button>0;
/* Kapak: fotoğraf index.html'de; burada yalnız dil ve koleksiyon bağlantısı */
function kapakDoldur(){
  const i=TASARIMLAR.findIndex(t=>t.slug==='until-it-passes'),b=$('kapak-bag');
  $('kapak-gorsel').querySelector('img').alt=T('kapakAlt');
  b.hidden=i<0;if(i>=0){b.href=tasarimUrl(i);b.dataset.eser=i;}
  if(b.dataset.bagli)return;b.dataset.bagli=1;
  b.addEventListener('click',e=>{if(yeniSekme(e))return;e.preventDefault();git({tip:'eser',i:+b.dataset.eser,el:$('kapak')},'push');});
}
function indexDoldur(){
  let n=0;
  $('index').innerHTML=KOLEKSIYONLAR.map(k=>{
    const l=koleksiyonTasarimlari(k.id);if(!l.length)return '';
    const ad=koleksiyonAdi(k.id);
    return `<div id="kol-${esc(k.id)}">`+l.map(x=>`<a class="sayfa-is ${'abc'[n++%3]}" href="${esc(tasarimUrl(x.i))}" data-eser="${x.i}"><div class="si-gorsel">${kapakHTML(x.t,x.i,{sizes:'(max-width:820px) 100vw, 60vw'})}${gorNot(x.t)}</div>`+
      `<div class="si-yazi"><h3>${esc(cev(x.t.baslik))}</h3><p>${esc(cev(x.t.konsept))}</p><p class="kunye">${esc([cev(x.t.kumas),ad].filter(Boolean).join(' · '))}</p><span class="bag">${T('iseGit')}</span></div></a>`).join('')+'</div>';
  }).join('');
  bagla($('index'));
}
const doldurulmamis=s=>/buraya yaz|^write your/i.test(String(s||''));   // doldurulmamış örnek satırlar yayına çıkmaz
function cvDoldur(){
  $('hk-bio').textContent=cev(CV.bio);
  /* grup: yalnızca grubun ilk yeteneğinde yazar, sonrakiler aynı gruptadır */
  const gr=[];CV.skills.forEach(x=>{if(x.grup||!gr.length)gr.push({ad:cev(x.grup),l:[]});gr[gr.length-1].l.push(x);});
  $('hk-skills').innerHTML=gr.map(g=>`<div class="yt-grup">${g.ad?`<h4>${esc(g.ad)}</h4>`:''}<ul>${g.l.map(x=>`<li>${esc(yetenekMetni(x))}</li>`).join('')}</ul></div>`).join('');
  $('hk-deneyim').innerHTML=CV.deneyim.map(d=>`<div class="hk-satir"><div class="yil">${esc(yilMetni(d))}</div><div><h4>${esc(d[dil].b)}</h4>${d[dil].p&&!doldurulmamis(d[dil].p)?`<p>${esc(d[dil].p)}</p>`:''}</div></div>`).join('');
  $('il-liste').innerHTML=CV.iletisim.map(c=>{const u=guvenliBag(c.link);return `<div><span>${esc(dil==='en'&&c.etiket==='E-posta'?'Email':c.etiket)}</span><a href="${esc(u)}"${/^https?:/.test(u)?' target="_blank" rel="noopener noreferrer"':''}>${esc(c.deger)}</a></div>`;}).join('');
  $('alt-ad').textContent='© '+new Date().getFullYear()+' '+cev(CV.ad);
  cvButonGuncelle();
}
function cvButonGuncelle(){[['hk-pdf',dil==='en'&&CV.pdfLinkEn||CV.pdfLink],['hk-portfolio',CV.portfolioLink]].forEach(([id,l])=>{
  l=(l||'').trim();const u=l.startsWith('data:application/pdf')?l:guvenliBag(l);$(id).hidden=!u;if(u)$(id).href=u;});
  /* PDF bağlantısı yoksa buton iletişim formuna götürür: portfolyo sitede durmaz, isteyene gönderilir */
  const b=$('hk-portfolio'),iste=b.hidden;b.hidden=false;b.textContent=T(iste?'portfolyoIste':'portfolyo');b.toggleAttribute('data-iste',iste);
  if(iste){b.href=sayfaUrl('iletisim');b.removeAttribute('target');}else b.target='_blank';}
let portfolyoIstegi='';
function portfolyoIste(){const m=$('f-mesaj');if(!m.value.trim()||m.value===portfolyoIstegi)m.value=portfolyoIstegi=T('portfolyoMesaj');
  git({tip:'sayfa',id:'iletisim'},'push');m.focus({preventScroll:true});m.setSelectionRange(m.value.length,m.value.length);}
/* Panelin çağırdığı tazeleyiciler */
function galeriListesi(){kapakDoldur();indexDoldur();}
function seoIcerikDoldur(){ldYapilandirilmisVeri();}

/* ===== Tasarım sayfası ===== */
const acilisHTML=(l,alt)=>`<picture><source type="image/webp" media="(max-aspect-ratio:1/1)" srcset="${l.ac}-d-900.webp 900w, ${l.ac}-d-1500.webp 1500w" sizes="max(100vw, 67vh)"><source type="image/webp" srcset="${l.ac}-g-1600.webp 1600w, ${l.ac}-g-2400.webp 2400w" sizes="max(100vw, 150vh)"><img src="${l.ac}-g-1600.jpg" width="1600" height="1067" fetchpriority="high" decoding="async" alt="${esc(alt)}"></picture>`;
/* proje açılışı: her projenin kendi fotoğrafı ve düzeni (d.ac) */
const projeAcilisHTML=a=>`<picture><source type="image/webp" media="(max-width:820px)" srcset="${a.yol}-d-800.webp 800w, ${a.yol}-d-1200.webp 1200w" sizes="max(100vw, 70vh)"><source type="image/webp" srcset="${a.g.map(w=>`${a.yol}-g-${w}.webp ${w}w`).join(', ')}" sizes="${a.duzen==='tamboy'?'150vh':'100vh'}"><img src="${a.yol}-g-${a.g[0]}.jpg" width="${a.b[0]}" height="${a.b[1]}" fetchpriority="high" decoding="async" alt="${esc(cev(a.alt))}"></picture>`;
function doldurDetay(i){
  const d=TASARIMLAR[i],kr=d.kredi||{},ku=cev(d.konseptUzun).trim(),tk=cev(d.teknik).trim();
  const kol=koleksiyonAdi(d.koleksiyon);
  const kunye=[[T('sezon'),d.sezon],...(kol&&kol!==d.sezon?[[T('koleksiyon'),kol]]:[]),[T('kumasLabel'),cev(d.kumas)],...['foto','model','stil','diger'].map(a=>[T(a),(kr[a]||'').trim()])].filter(x=>x[1]);
  const j=sonrakiIs(i),us=d.ust?slugIndeksi(d.ust):-1,kd=kardesler(d.ust||d.slug);
  const s=TASARIMLAR[j],foto=akisFotolari(d);let fi=0;
  const lk=typeof PODYUM!=='undefined'&&PODYUM.lookler.find(l=>l.tasarim===d.slug&&l.ac)||null;
  const ac=lk?null:d.ac;
  const parca=(d.galeri||[]).map(g=>{
    if(g.tip==='baslik'){const m=cev(g.metin).trim();return m?`<h2 id="${esc(slugYap(m))}">${esc(m)}</h2>`:'';}
    if(!g.src||!g.src.trim())return '';
    if(g.tip==='video'){const c=cev(g.cap).trim(),ad=c||cev(d.baslik);
      return `<figure class="d-video${g.genis?' genis':g.uzun?' uzun':''}"><video src="${esc(new URL(g.src.trim(),document.baseURI).href)}" poster="${esc(new URL(g.poster||'',document.baseURI).href)}" width="${+g.w||720}" height="${+g.h||1280}" aria-label="${esc(ad)}" muted loop playsinline preload="none"></video><button type="button" class="vd" aria-label="${T('oynat')}"></button>${c?`<figcaption>${esc(c)}</figcaption>`:''}</figure>`;}
    const n=fi++,cap=cev(g.cap).trim();
    return `<figure class="${g.genis?'genis':g.dar?'dar':g.uzun?'uzun':''}"><button type="button" data-ac="${n}">${resimEtiketi(g.src.trim(),g,{alt:cev(g.alt).trim()||cap||cev(d.baslik)+' '+(n+1),veri:` data-lb="${n}"`,sizes:g.genis?'100vw':g.dar?'(max-width:560px) 50vw, 25vw':'(max-width:560px) 100vw, 50vw'})}</button>${cap?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`;});
  /* look sayfaları: tam ekran çekim fotoğrafıyla açılır; başlıktan sonraki atölye kareleri sayfayı kapatır */
  const ay=lk?parca.findIndex(x=>x.startsWith('<h2')):-1,akis=(ay<0?parca:parca.slice(0,ay)).join(''),yapim=ay<0?'':parca.slice(ay).join(''),
    /* fotoOnce: açılış fotoğrafı, hikâye, sonra kalan kareler */
    izgara=x=>x?`<div class="d-akis${d.fotoOnce||d.ust||d.esit?' esit':''}">${x}</div>`:'';
  const kimlik=`<dl class="d-kunye">${kunye.map(x=>`<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl><button type="button" class="bag" id="d-paylas">${T('linkKopya')}</button>`;
  $('detay').innerHTML=`<div class="d-ust${lk?' tam':ac?' tam proje '+ac.duzen:''}"${ac?` data-slug="${esc(d.slug)}"`:''}><figure class="d-kapak">${ac?projeAcilisHTML(ac):lk?acilisHTML(lk,cev(d.baslik)):kapakHTML(d,i,{oncelik:true,alt:cev(d.baslik),sizes:'(max-width:820px) 100vw, 50vw'})}${gorNot(d)}</figure>`+
    `<div class="d-bilgi"><a class="d-geri bag" href="${esc(us<0?sayfaUrl('index'):tasarimUrl(us))}">${us<0?T('tumIsler'):esc(cev(TASARIMLAR[us].baslik))}</a><h1 id="d-baslik">${esc(cev(d.baslik))}</h1><p id="d-konsept">${esc(cev(d.konsept))}</p>`+
    `${ac?'':kimlik}${us<0?'':`<nav id="d-looklar" aria-label="${esc(T('looklar'))}">`+kd.map((x,n)=>`<a href="${esc(tasarimUrl(x.i))}" data-eser="${x.i}" aria-label="${esc(cev(x.t.baslik))}"${x.i===i?' aria-current="page"':''}>${n+1}</a>`).join('')+'</nav>'}</div></div>`+
    (d.fotoOnce&&!ac?izgara(parca[0]):'')+
    (ac?`<section class="d-metin kimlikli"><div><h2>${T('hikaye')}</h2>${kimlik}</div><p>${esc(ku)}</p></section>`:ku?`<section class="d-metin"><h2>${T('hikaye')}</h2><p>${esc(ku)}</p></section>`:'')+
    (tk?`<section class="d-metin"><h2>${T('teknik')}</h2><p>${esc(tk)}</p></section>`:'')+
    izgara(d.fotoOnce&&!ac?parca.slice(1).join(''):akis)+
    (yapim?`<div class="d-akis yapim">${yapim}</div>`:'')+
    (TASARIMLAR.length>1?`<a id="d-sonraki" href="${esc(tasarimUrl(j))}" data-eser="${j}"><span>${T('sonrakiProje')}<b>${esc(cev(s.baslik))}</b></span><div class="si-gorsel">${kapakHTML(s,j,{sizes:'50vw'})}</div></a>`:'');
  if(typeof PODYUM_EK!=='undefined')PODYUM_EK(i);
  bagla($('detay'));
  $('detay').querySelector('.d-geri').addEventListener('click',e=>{if(yeniSekme(e))return;e.preventDefault();if(us<0)git({tip:'sayfa',id:'index',geri:true},'push');else{git({tip:'eser',i:us},'push');requestAnimationFrame(()=>setTimeout(()=>{const l=$('podyum');if(l)l.scrollIntoView();},60));}});
  $('d-paylas').addEventListener('click',()=>paylasLink(i));
  videoBagla();
  $('detay').querySelectorAll('[data-ac]').forEach(b=>b.addEventListener('click',()=>gecisYap('buyut',b,()=>lightboxAc(foto,+b.dataset.ac),()=>$('lb-img'))));
  ogGuncelle(d,i);
}
/* Defile videosu: sessiz, yalnızca ekrandayken oynar; hareketi azalt açıksa kendiliğinden başlamaz */
let _videoGoz=null;
function videoBagla(){
  if(_videoGoz){_videoGoz.disconnect();_videoGoz=null;}
  const l=[...$('detay').querySelectorAll('.d-video')];if(!l.length)return;
  if('IntersectionObserver'in window)_videoGoz=new IntersectionObserver(k=>k.forEach(e=>{const v=e.target;
    if(!e.isIntersecting)v.pause();else if(!azHareket&&!v.dataset.dur)v.play().catch(()=>{});}),{threshold:.25});
  l.forEach(f=>{const v=f.querySelector('video'),b=f.querySelector('.vd');v.muted=true;
    const yaz=()=>{b.classList.toggle('oynuyor',!v.paused);b.setAttribute('aria-label',T(v.paused?'oynat':'durdur'));};
    v.onplay=v.onpause=yaz;
    b.onclick=()=>{if(v.paused){delete v.dataset.dur;v.play().catch(()=>{});}else{v.dataset.dur=1;v.pause();}};
    if(_videoGoz)_videoGoz.observe(v);});
}
function paylasLink(i){const url=tasarimUrl(i),ok=()=>toast(T('linkKopyalandi'),'ok');
  if(navigator.clipboard)navigator.clipboard.writeText(url).then(ok).catch(()=>prompt('Link:',url));else prompt('Link:',url);}
function ogSet(p,v,attr){let el=document.querySelector(`meta[${attr}="${p}"]`);if(el)el.setAttribute('content',v);}
function kanonikYaz(u){const c=document.querySelector('link[rel="canonical"]');if(c)c.setAttribute('href',u);ogSet('og:url',u,'property');
  const t=siteTabani(),y=u.slice(t.length).replace(/^en\//,'');document.querySelectorAll('link[hreflang]').forEach(l=>{l.href=t+(l.hreflang==='en'?'en/':'')+y;});}
function tanimYaz(t,m,g){document.title=t;ogSet('og:title',t,'property');ogSet('twitter:title',t,'name');
  ogSet('description',m,'name');ogSet('og:description',m,'property');ogSet('twitter:description',m,'name');
  ogSet('og:locale',dil==='tr'?'tr_TR':'en_US','property');ogSet('og:image',g,'property');ogSet('twitter:image',g,'name');}
function kanonikKur(){ // canonical + og:url'i site köküne (domain varsa domaine) sabitle
  kanonikYaz(siteTabani());}
function ogGuncelle(d,i){
  let k=kapakUrl(d,i);if(!kapakVar(d))k=yerTutucu(i);
  const abs=(k&&!k.startsWith('data:'))?(k.startsWith('http')?k:(siteTabani()+k.replace(/^\.?\//,''))):(siteTabani()+'og-cover.jpg');
  tanimYaz(cev(d.baslik)+(d.ust?', '+cev(TASARIMLAR[slugIndeksi(d.ust)].baslik):'')+' — '+cev(CV.ad),cev(d.konsept),abs);ogSet('og:image:alt',cev(d.baslik),'property');}
function toast(msg,tip){try{const k=document.getElementById('toast-katman');if(!k)return;
  const t=document.createElement('div');t.className='toast'+(tip?' '+tip:'');t.textContent=msg;k.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('gor'));
  setTimeout(()=>{t.classList.remove('gor');setTimeout(()=>t.remove(),420);},tip==='hata'?4200:2800);
}catch(e){}}
/* ===== HAFİF & GİZLİLİK DOSTU ANALYTICS (yapılandırılmazsa hiç yüklenmez = sıfır maliyet) ===== */
let _analitikYuklendi=false;
function analitikAktif(){const a=CV.analitik||{};return a.sistem&&(a.kod||'').trim();}
function analitikYukle(){
  if(_analitikYuklendi||!analitikAktif()||oturumVar())return;_analitikYuklendi=true;const a=CV.analitik,kod=a.kod.trim();
  if(a.sistem==='plausible'){
    window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};
    const s=document.createElement('script');s.defer=true;s.setAttribute('data-domain',kod);s.src='https://plausible.io/js/script.js';document.head.appendChild(s);
  }else if(a.sistem==='goatcounter'){
    try{const r=sessionStorage.getItem('mv_ref');if(r){sessionStorage.removeItem('mv_ref');window.goatcounter={referrer:r};}}catch(e){}
    const url=kod.startsWith('http')?kod:('https://'+kod+'.goatcounter.com/count');
    const s=document.createElement('script');s.async=true;s.setAttribute('data-goatcounter',url);s.src='assets/kitaplik/sayac.js';document.head.appendChild(s);
  }
}
function izle(ad,yol){try{if(!analitikAktif())return;const a=CV.analitik;
  if(a.sistem==='plausible'&&window.plausible)window.plausible(ad);
  else if(a.sistem==='goatcounter'&&window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:yol||('/event/'+ad),title:ad,event:true});
}catch(e){}}
function izleTasarim(slug){try{if(!analitikAktif()||!slug)return;const a=CV.analitik;
  if(a.sistem==='plausible'&&window.plausible)window.plausible('Tasarım',{props:{tasarim:slug}});
  else if(a.sistem==='goatcounter'&&window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'/d/'+slug,title:'Tasarım: '+slug,event:false});
}catch(e){}}
function analitikHazir(){try{if(!analitikAktif())return false;const a=CV.analitik;
  return (a.sistem==='goatcounter'&&window.goatcounter&&window.goatcounter.count)||(a.sistem==='plausible'&&!!window.plausible);}catch(e){return false;}}
function izleGecikmeli(fn,kalan){try{if(!analitikAktif())return;kalan=(kalan==null)?10:kalan; // script async yüklenene kadar kısa süre dene
  if(analitikHazir())fn();else if(kalan>0)setTimeout(()=>izleGecikmeli(fn,kalan-1),400);}catch(e){}}
/* ===== LIGHTBOX ===== */
let lbList=[],lbIndex=0;
function lightboxAc(list,idx){lbList=list||[];lbIndex=idx||0;if(!lbList.length)return;lbGoster();_lbOdak=document.activeElement;document.getElementById('lightbox').classList.add('acik');katmanGuncelle();$('lb-kapat').focus();}
let _lbOdak=null;
function lbGoster(){if(lbIndex<0)lbIndex=lbList.length-1;if(lbIndex>=lbList.length)lbIndex=0;
  document.getElementById('lb-img').src=lbList[lbIndex];document.getElementById('lb-sayac').textContent=(lbIndex+1)+' / '+lbList.length;
  const tek=lbList.length<2;document.getElementById('lb-onceki').style.display=tek?'none':'';document.getElementById('lb-sonraki').style.display=tek?'none':'';if(window.EK_SERIT)EK_SERIT();}
function lbKapat(){if(!$('lightbox').classList.contains('acik'))return;document.getElementById('lightbox').classList.remove('acik');lbSifirla();katmanGuncelle();_lbOdak&&_lbOdak.focus({preventScroll:true});}
function lbKucult(){if(!$('lightbox').classList.contains('acik'))return;const n=lbIndex;lbSifirla();gecisYap('kucult',$('lb-img'),lbKapat,()=>$('detay').querySelector(`[data-ac="${n}"]`));}
function lbKaydir(y){lbIndex+=y;lbGoster();lbSifirla();}
/* ===== Lightbox yakınlaştırma / kaydırma =====
   Moda görselinde dokuyu görmek şart: tıkla-yakınlaş, iki parmakla ölçekle,
   yakınken sürükleyerek gez, uzakken yatay kaydırarak sonraki görsele geç. */
let lbOlcek=1,lbX=0,lbY=0;
function lbUygula(){
  const im=document.getElementById('lb-img');
  im.style.transform=`translate(${lbX}px,${lbY}px) scale(${lbOlcek})`;
  document.getElementById('lightbox').classList.toggle('yakin',lbOlcek>1.02);
}
function lbSifirla(){lbOlcek=1;lbX=0;lbY=0;
  const im=document.getElementById('lb-img');im.classList.remove('suruklu');lbUygula();}
function lbOlcekle(hedef,mx,my){
  const im=document.getElementById('lb-img'),r=im.getBoundingClientRect();
  const yeni=Math.max(1,Math.min(4,hedef));
  if(mx!=null){ // imleç/parmak konumunu sabit tutarak ölçekle
    const cx=mx-(r.left+r.width/2),cy=my-(r.top+r.height/2);
    const k=yeni/lbOlcek;lbX=lbX-(cx*(k-1));lbY=lbY-(cy*(k-1));
  }
  lbOlcek=yeni;
  if(lbOlcek<=1.02){lbX=0;lbY=0;}
  lbUygula();
}
(function(){
  const kutu=document.getElementById('lightbox'),im=document.getElementById('lb-img');
  if(!kutu||!im)return;
  const isaret=new Map();let bas=null,baslangicUzaklik=0,baslangicOlcek=1,tasindi=false;
  const uzaklik=()=>{const [a,b]=[...isaret.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
  const orta=()=>{const v=[...isaret.values()];return {x:(v[0].x+v[1].x)/2,y:(v[0].y+v[1].y)/2};};
  im.addEventListener('pointerdown',e=>{
    im.setPointerCapture(e.pointerId);
    isaret.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(isaret.size===2){baslangicUzaklik=uzaklik();baslangicOlcek=lbOlcek;}
    else{bas={x:e.clientX,y:e.clientY,ix:lbX,iy:lbY,t:Date.now()};tasindi=false;im.classList.add('suruklu');}
  });
  im.addEventListener('pointermove',e=>{
    if(!isaret.has(e.pointerId))return;
    isaret.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(isaret.size===2){const m=orta();lbOlcekle(baslangicOlcek*(uzaklik()/baslangicUzaklik),m.x,m.y);return;}
    if(!bas)return;
    const dx=e.clientX-bas.x,dy=e.clientY-bas.y;
    if(Math.abs(dx)+Math.abs(dy)>8)tasindi=true;
    if(lbOlcek>1.02){lbX=bas.ix+dx;lbY=bas.iy+dy;lbUygula();}
  });
  const bitir=e=>{
    isaret.delete(e.pointerId);
    if(isaret.size)return;
    im.classList.remove('suruklu');
    if(!bas)return;
    const dx=e.clientX-bas.x,dy=e.clientY-bas.y,sure=Date.now()-bas.t;
    if(lbOlcek<=1.02){
      if(tasindi&&Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.4&&lbList.length>1)lbKaydir(dx<0?1:-1);   // yatay kaydırma
      else if(!tasindi&&sure<400)lbOlcekle(2.2,e.clientX,e.clientY);                                     // tıkla-yakınlaş
    }else if(!tasindi&&sure<400)lbSifirla();                                                             // tıkla-uzaklaş
    bas=null;
  };
  im.addEventListener('pointerup',bitir);
  im.addEventListener('pointercancel',e=>{isaret.delete(e.pointerId);im.classList.remove('suruklu');bas=null;});
  kutu.addEventListener('wheel',e=>{
    if(!kutu.classList.contains('acik'))return;
    e.preventDefault();lbOlcekle(lbOlcek*(e.deltaY<0?1.16:1/1.16),e.clientX,e.clientY);
  },{passive:false});
  im.addEventListener('dblclick',e=>{e.preventDefault();lbOlcek>1.02?lbSifirla():lbOlcekle(2.6,e.clientX,e.clientY);});
})();
/* SEO: per-tasarım JSON-LD (CreativeWork ItemList) — crawler'lar için yapılandırılmış veri */
function ldYapilandirilmisVeri(){try{const el=document.getElementById('ld-works');if(!el)return;
  const mutlak=(k,i)=>{const u=kapakUrl(TASARIMLAR[i],i);return (u&&!u.startsWith('data:'))?(u.startsWith('http')?u:siteTabani()+u.replace(/^\.?\//,'')):siteTabani()+'og-cover.jpg';};
  const veri={"@context":"https://schema.org","@type":"ItemList","name":CV.ad[dil]+" — "+(dil==='tr'?"Tasarımlar":"Works"),
    itemListElement:TASARIMLAR.map((d,i)=>({"@type":"ListItem","position":i+1,item:{
      "@type":"CreativeWork",name:d.baslik[dil],headline:d.baslik[dil]+" — "+donem(d),
      description:(d.konsept[dil]||"").slice(0,300),genre:"Fashion design",inLanguage:dil,
      material:d.kumas[dil],image:mutlak(d,i),url:tasarimUrl(i),
      creator:{"@type":"Person",name:CV.ad[dil],jobTitle:"Fashion Designer"}}}))};
  el.textContent=JSON.stringify(veri);
}catch(e){}}
/* javascript:/data: gibi şemaları engelle — panele yanlış bir şey yapıştırılsa bile çalışmasın */
function guvenliBag(u){u=String(u||'').trim();return /^(https?:|mailto:|tel:|\/|\.|#)/i.test(u)?u:'';}
function yetenekMetni(x){return (x&&typeof x==='object')?(x[dil]||x.tr||x.en||''):String(x||'');}
function yilMetni(d){return (d.yil&&typeof d.yil==='object')?(d.yil[dil]||d.yil.tr||d.yil.en||''):(d.yil||'');}
const epostaGecerli=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
function formNotGuncelle(){$('form-gonder').textContent=CV.formEndpoint?T('gonder'):T('gonderMail');}
let formGonderiliyor=false;
async function formGonder(){if(formGonderiliyor)return;
  const ad=document.getElementById('f-ad').value.trim(),ep=document.getElementById('f-eposta').value.trim(),ms=document.getElementById('f-mesaj').value.trim();
  const durum=document.getElementById('form-durum'),btn=document.getElementById('form-gonder');durum.className='';
  if(!ms){durum.textContent=DIL[dil].formHata;durum.classList.add('hata');document.getElementById('f-mesaj').focus();return;} // sadece mesaj zorunlu
  if(!ep&&portfolyoIstegi&&ms.startsWith(portfolyoIstegi.split('\n')[0])){durum.textContent=T('istekEposta');durum.classList.add('hata');$('f-eposta').focus();return;} // adres olmadan portfolyo gönderilemez
  if(ep&&!epostaGecerli(ep)){durum.textContent=DIL[dil].epostaGecersiz;durum.classList.add('hata');$('f-eposta').focus();return;}      // e-posta varsa geçerli olmalı
  if(CV.formEndpoint&&CV.formEndpoint.trim()){
    formGonderiliyor=true;btn.disabled=true;btn.dataset.eski=btn.textContent;btn.textContent=DIL[dil].gonderiliyor;durum.textContent='';
    try{
      const fd=new FormData();fd.append('message',ms);if(ad)fd.append('name',ad);if(ep){fd.append('email',ep);fd.append('_replyto',ep);}
      const r=await fetch(CV.formEndpoint.trim(),{method:'POST',headers:{'Accept':'application/json'},body:fd}); // Formspree AJAX (FormData → CORS uyumlu)
      if(r.ok){durum.textContent=DIL[dil].formOk;durum.classList.add('ok');izle('İletişim formu','/event/iletisim');
        document.getElementById('f-ad').value='';document.getElementById('f-eposta').value='';document.getElementById('f-mesaj').value='';}
      else{let msg=DIL[dil].formHataNet;try{const j=await r.json();if(j&&j.errors&&j.errors.length)msg=j.errors.map(x=>x.message).join(' ');}catch(e){}
        durum.textContent=msg;durum.classList.add('hata');}
    }catch(e){durum.textContent=DIL[dil].formHataNet;durum.classList.add('hata');}
    finally{formGonderiliyor=false;btn.disabled=false;btn.textContent=btn.dataset.eski||DIL[dil].gonder;}
    return;
  }
  // endpoint yoksa GERÇEK aksiyon: e-posta uygulamasını aç — sahte "gönderildi" demez
  const govde=(ad?ad+' ':'')+(ep?'('+ep+')':'')+'\n\n'+ms;
  window.open(`mailto:${CV.bildirimEmail}?subject=${encodeURIComponent('Portfolyo mesajı'+(ad?' — '+ad:''))}&body=${encodeURIComponent(govde)}`,'_blank');
  durum.textContent=DIL[dil].formMail;durum.classList.add('ok');}

/* ===== 3B müze: girilene kadar tek bayt inmez ===== */
const MUZE={hazir:false};
const THREE_URL='assets/kitaplik/three-r128.min.js';
/* müzenin kodu: müzede ve form'dan gelen modellerin proje sayfasındaki 3B'sinde aynı dosya */
let _muzeKod=null;const muzeBetik=()=>_muzeKod||(_muzeKod=(window.THREE?Promise.resolve():betikYukle(THREE_URL)).then(()=>betikYukle('muze.js?v=26')).catch(e=>{_muzeKod=null;throw e;}));
function betikYukle(src){return new Promise((ok,hata)=>{const s=document.createElement('script');s.src=src;s.onload=ok;
  s.onerror=()=>{s.remove();hata(new Error(src));};document.head.appendChild(s);});}
let _muzeSoz=null;
function muzeAc(){
  mod='muze';$('muze').hidden=false;document.documentElement.style.overflow='hidden';katmanGuncelle();$('muze').focus({preventScroll:true});muzeKunye(-1);
  sesYaz();sesUygula();
  if(MUZE.hazir){MUZE.ac();return;}
  const yk=$('yukleme');yk.className='';yk.style.display='flex';yk.innerHTML=`<img alt="" src="${matchMedia('(max-width:820px)').matches?'assets/salon/tanitim-dik.jpg?v=12':'assets/salon/tanitim.jpg?v=12'}"><span>${T('muzeYukle')}</span>`;
  if(!_muzeSoz)_muzeSoz=muzeBetik().then(()=>MUZE.kur());
  _muzeSoz.then(()=>{if(mod==='muze')MUZE.ac();yk.className='bitti';setTimeout(()=>{if(yk.className==='bitti')yk.style.display='none';},700);})
    .catch(()=>{_muzeSoz=null;yk.className='';yk.style.display='flex';$('yukleme').textContent=dil==='tr'?'3B salon bu cihazda açılamadı. Tüm işler ana sayfada.':'The 3D room could not open on this device. All work is on the main page.';});
}
/* Müze sesi: kapalı başlar, ziyaretçi açar; sekme gizlenince ya da müzeden çıkınca susar */
let _sesSoz=null,_sesIste=false;
function sesYaz(){$('muze-ses').textContent=T(_sesIste?'sesKapat':'sesAc');}
function sesUygula(){const m=window.MUZE_SES,ac=_sesIste&&mod==='muze'&&!$('muze').hidden&&!document.hidden;if(!m)return;if(ac&&!m.acik){m.ac();if(MUZE.sesHava)MUZE.sesHava();}else if(!ac&&m.acik)m.kapat();}
function sesDegis(){_sesIste=!_sesIste;sesYaz();
  if(!_sesSoz)_sesSoz=betikYukle('ses.js?v=1');
  _sesSoz.then(sesUygula).catch(()=>{_sesSoz=null;_sesIste=false;sesYaz();});}
function muzeKapat(){if($('muze').hidden)return;$('muze').hidden=true;document.documentElement.style.overflow='';if(MUZE.hazir)MUZE.kapat();katmanGuncelle();sesUygula();}
let _muzeSecili=-1;
function muzeKunye(i){
  _muzeSecili=i;const p=MUZE.hazir?MUZE.parca(i):null,d=p&&p.d,j=d?p.tur==='look'&&p.l.tasarim?slugIndeksi(p.l.tasarim):slugIndeksi(d.slug)>=0&&d.slug?slugIndeksi(d.slug):TASARIMLAR.indexOf(d):-1,s=MUZE.hazir?MUZE.salon():null;
  const alt=d?p.tur==='foto'?cev(p.f.not):[cev(d.kumas),donem(d)].filter(Boolean).join(' · '):'';
  $('muze-kunye').innerHTML=d?`<b>${esc(cev(d.baslik))}</b><span>${esc(alt)}</span><a href="${esc(tasarimUrl(j))}" data-eser="${j}">${T('iseGit')}</a>${MUZE.halVar(i)!==null?`<button type="button" id="muze-hal">${T(MUZE.halVar(i)?'halBaslik':'halCanta')}</button>`:''}${p.tur==='foto'?'':`<i>${T('muzeCevir')}</i>`}`:
    `${s?`<b>${esc(cev(s.ad))}</b>`:''}<span>${T('muzeIpucu')}</span>`;
  /* öbür salona geçiş: salonun girişinde ve salonun son parçasında durur */
  if(s&&s.sayi>1&&(!d||matchMedia('(max-width:820px)').matches&&(!i||MUZE.parca(i-1).s!==p.s)||MUZE.parca(i+1)&&MUZE.parca(i+1).s!==p.s||!MUZE.parca(i+1)))$('muze-kunye').insertAdjacentHTML('beforeend',`<button type="button" id="muze-oda">${T((p?MUZE.parca(p.i).s===0&&s.look:s.look)?'odaBir':'odaIki')}</button>`);
  bagla($('muze-kunye'));const od=$('muze-oda');if(od)od.addEventListener('click',()=>MUZE.salonGec());
  const h=$('muze-hal');if(h)h.addEventListener('click',()=>{h.textContent=T(MUZE.halDegis(i)?'halBaslik':'halCanta');});
}
function muzeKomsu(y){if(!MUZE.hazir)return;const n=MUZE.sayi();if(!n)return;MUZE.git(_muzeSecili<0?(y>0?MUZE.ilk():(MUZE.ilk()+n-1)%n):(_muzeSecili+y+n)%n);}

/* ===== Gezinme: bütün hedefler git() üzerinden ===== */
function katmanGuncelle(){const lb=$('lightbox').classList.contains('acik'),mz=!$('muze').hidden;
  ['ust','icerik','alt'].forEach(id=>$(id).toggleAttribute('inert',lb||mz));}
function rotaCoz(){
  const p=new URLSearchParams(location.search);
  if(p.get('design'))return {tip:'eser',slug:p.get('design')};
  if(p.get('kol'))return {tip:'koleksiyon',id:p.get('kol')};
  if(p.get('sayfa'))return p.get('sayfa')==='muze'?{tip:'muze'}:{tip:'sayfa',id:p.get('sayfa')};
  let yol=location.pathname;const kok=new URL(siteTabani(),location.href).pathname;
  if(yol.startsWith(kok))yol=yol.slice(kok.length);
  const par=yol.split('/').filter(x=>x&&!/\.html?$/i.test(x)).map(decodeURIComponent);
  if(par[0]==='en')par.shift();
  if(par[0]==='collections'&&par[1])return {tip:'koleksiyon',id:par[1]};
  if(par[0]==='works'&&par[1])return {tip:'eser',slug:par[1]};
  if(par[0]==='museum')return {tip:'muze'};
  const s={works:'index',collections:'index',about:'hakkimda',contact:'iletisim'}[par[0]];
  return s?{tip:'sayfa',id:s}:{tip:'kok'};
}
function slugIndeksi(slug){
  let i=TASARIMLAR.findIndex(t=>t.slug===slug);
  if(i<0){const n=parseInt(String(slug).replace(/\D/g,''),10);if(n>=1&&n<=TASARIMLAR.length)i=n-1;}
  return i;
}
function rotaUrl(h){
  if(h.tip==='koleksiyon')return koleksiyonUrl(h.id);
  if(h.tip==='eser')return tasarimUrl(h.i);
  if(h.tip==='muze')return dilTabani()+'museum/';
  if(h.tip==='sayfa')return sayfaUrl(h.id);
  return dilTabani();
}
history.scrollRestoration='manual';
/* Sayfa geçişi: tıklanan fotoğraf büyüyüp yeni sayfanın fotoğrafı olur, dönüşte yerine iner.
   Tarayıcı desteklemiyorsa ya da hareketi azalt açıksa sayfa doğrudan değişir. */
const ekranda=e=>{if(!e||!e.getClientRects().length)return false;const r=e.getBoundingClientRect(),g=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);return g>Math.min(r.height,innerHeight)*.2;};
const resimBekle=e=>{const im=e&&(e.tagName==='IMG'?e:e.querySelector('img'));return im&&im.decode?Promise.race([im.decode().catch(()=>{}),new Promise(c=>setTimeout(c,350))]):null;};
let _gecis=0;
function gecisYap(tur,kaynak,yap,hedef){
  if(!document.startViewTransition||azHareket||document.hidden){yap();return;}
  const kok=document.documentElement,no=++_gecis,ad=(e,v)=>{if(e)e.style.viewTransitionName=v;};
  document.querySelectorAll('[style*="view-transition-name"]').forEach(e=>ad(e,''));
  const kapakta=document.body.classList.contains('kapakta');kok.dataset.gecis=tur;delete kok.dataset.ust;if(!ekranda(kaynak))kaynak=null;ad(kaynak,'is-foto');
  let son=null;
  const v=document.startViewTransition(async()=>{ad(kaynak,'');yap();ustGuncelle();if(no!==_gecis)return;const e=kaynak&&hedef();if(document.body.classList.contains('kapakta')!==kapakta)kok.dataset.ust='degis';await resimBekle(e);if(no===_gecis&&ekranda(e)){son=e;ad(e,'is-foto');}});
  v.ready.catch(()=>{});v.updateCallbackDone.catch(()=>{});
  v.finished.catch(()=>{}).then(()=>{if(no!==_gecis)return;ad(son,'');delete kok.dataset.gecis;delete kok.dataset.ust;});
}
function git(h,gecmis,kaydir,sade){
  const yap=()=>gitYap(h,gecmis,kaydir);
  const yeni=h.tip==='eser'?'eser':h.tip==='muze'?'muze':'ev';
  if(sade||(yeni===mod&&yeni!=='eser')){yap();return;}
  if(yeni==='eser')gecisYap('ac',h.el||null,yap,()=>$('detay').querySelector('.d-kapak'));
  else if(yeni==='muze')gecisYap('muze',mod==='ev'?$('galeri').querySelector('a'):null,yap,()=>$('muze'));
  else{const i=aktifEser;gecisYap('kapan',mod==='eser'?$('detay').querySelector('.d-kapak'):null,yap,()=>{const k=$('index').querySelector(`[data-eser="${i}"] .si-gorsel`);return ekranda(k)?k:$('kapak');});}
}
function gitYap(h,gecmis,kaydir){
  if(h.tip==='eser'){const i=h.i!=null?h.i:slugIndeksi(h.slug);h=(i<0||i>=TASARIMLAR.length)?{tip:'kok'}:{tip:'eser',i};}
  if(h.tip==='sayfa'&&!['index','hakkimda','iletisim'].includes(h.id))h={tip:'kok'};
  if(h.tip==='koleksiyon'&&!koleksiyon(h.id))h={tip:'kok'};
  if(gecmis==='push'){
    try{history.replaceState(Object.assign({},history.state,{y:scrollY}),'');history.pushState({},'',rotaUrl(h));}catch(e){}
  }
  const onceki=mod;lbKapat();kanonikYaz(rotaUrl(h));
  if(h.tip==='muze'){tanimYaz(T('muze')+' — '+cev(CV.ad),T('muzeTanit'),siteTabani()+'assets/salon/tanitim.jpg');menuAktif('muze');muzeAc();return;}
  muzeKapat();
  const evde=h.tip!=='eser';
  if(onceki==='ev'&&!evde)_evKaydir=scrollY;
  $('ev').hidden=!evde;$('detay').hidden=evde;
  document.documentElement.classList.toggle('yumusak',evde&&onceki==='ev'&&gecmis==='push');
  if(!evde){
    mod='eser';aktifEser=h.i;doldurDetay(h.i);scrollTo(0,kaydir||0);ustGuncelle();menuAktif('index');
    if(gecmis==='push')$('detay').focus({preventScroll:true});izleTasarim(tasarimSlug(h.i));return;
  }
  mod='ev';aktifEser=-1;baslikVarsayilan();ustGuncelle();
  menuAktif(h.tip==='sayfa'?h.id:h.tip==='koleksiyon'?'index':'');
  if(kaydir!=null)scrollTo(0,kaydir);
  else if(h.geri&&_evKaydir)scrollTo(0,_evKaydir);
  else if(h.tip==='sayfa')$(h.id).scrollIntoView();
  else if(h.tip==='koleksiyon')$('kol-'+h.id).scrollIntoView();
  else scrollTo(0,0);
}
/* adres, seçili dildeki karşılığına çekilir (geri tuşu dili değiştirmez) */
function adresYaz(durum){const r=rotaCoz(),i=r.tip==='eser'?slugIndeksi(r.slug):0,u=rotaUrl(r.tip!=='eser'?r:TASARIMLAR[i]?{tip:'eser',i}:{tip:'kok'});
  try{if(location.href.split('#')[0]!==u)history.replaceState(durum||{},'',u);}catch(e){}kanonikYaz(u);}
addEventListener('popstate',e=>{git(rotaCoz(),'yok',e.state&&e.state.y,e.hasUAVisualTransition);adresYaz(e.state);});
function menuAktif(id){document.querySelectorAll('#ana-menu a').forEach(a=>a.dataset.git===id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));}
document.querySelectorAll('[data-git]').forEach(a=>a.addEventListener('click',e=>{if(yeniSekme(e))return;e.preventDefault();
  const g=a.dataset.git;git(g==='kok'||g==='muze'?{tip:g}:{tip:'sayfa',id:g},'push');}));
/* kaydırdıkça menüde bulunulan bölümü göster */
const _gozcu=new IntersectionObserver(es=>{if(mod!=='ev')return;es.forEach(e=>{if(e.isIntersecting)menuAktif(({index:'index',galeri:'muze',hakkimda:'hakkimda',iletisim:'iletisim'})[e.target.id]||'');});},{rootMargin:'-45% 0px -50% 0px'});
['kapak','index','galeri','hakkimda','iletisim'].forEach(id=>_gozcu.observe($(id)));
/* üst çubuk kapağın üstünde saydam */
function ustGuncelle(){document.body.classList.toggle('kapakta',mod!=='eser'&&scrollY<$('kapak').offsetHeight-80);
  document.body.classList.toggle('aciliste',mod==='eser'&&!!document.querySelector('.d-ust.tam')&&scrollY<innerHeight-90);
  document.body.classList.toggle('acikta',document.body.classList.contains('aciliste')&&!!document.querySelector('.d-ust.tam.acik'));}
addEventListener('scroll',ustGuncelle,{passive:true});addEventListener('resize',ustGuncelle);

document.querySelector('.atla').addEventListener('click',e=>{e.preventDefault();$('icerik').focus();});
$('muze-ses').addEventListener('click',sesDegis);document.addEventListener('visibilitychange',sesUygula);
$('muze-cik').addEventListener('click',()=>git({tip:'kok'},'push'));
$('ok-geri').addEventListener('click',()=>muzeKomsu(-1));
$('ok-ileri').addEventListener('click',()=>muzeKomsu(1));
$('lb-kapat').addEventListener('click',lbKucult);
$('lb-onceki').addEventListener('click',()=>lbKaydir(-1));
$('lb-sonraki').addEventListener('click',()=>lbKaydir(1));
$('lightbox').addEventListener('click',e=>{if(e.target.id==='lightbox')lbKucult();});
$('form').addEventListener('submit',e=>{e.preventDefault();formGonder();});
$('hk-pdf').addEventListener('click',()=>izle('CV indir','/event/cv'));
$('hk-portfolio').addEventListener('click',e=>{const iste=e.currentTarget.hasAttribute('data-iste');izle(iste?'Portfolyo iste':'Portfolyo indir',iste?'/event/portfolyo-iste':'/event/portfolyo');
  if(iste&&!yeniSekme(e)){e.preventDefault();portfolyoIste();}});
addEventListener('keydown',e=>{
  if($('lightbox').classList.contains('acik')){
    if(e.key==='Escape')lbOlcek>1.02?lbSifirla():lbKucult();
    else if(e.key==='ArrowLeft')lbKaydir(-1);else if(e.key==='ArrowRight')lbKaydir(1);
    else if(e.key==='+'||e.key==='=')lbOlcekle(lbOlcek*1.3);else if(e.key==='-')lbOlcekle(lbOlcek/1.3);
    return;}
  if(mod==='muze'){
    if(e.key==='Escape'){_muzeSecili>=0?MUZE.genel():git({tip:'kok'},'push');}
    else if(e.key==='ArrowRight')muzeKomsu(1);else if(e.key==='ArrowLeft')muzeKomsu(-1);
    else if(MUZE.hazir&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();MUZE.yuru(e.key==='ArrowUp'?.7:-.7);}}
});

/* ===== Dil ===== */
function baslikVarsayilan(){tanimYaz(cev(CV.ad)+' — '+(dil==='tr'?'Moda tasarımcısı, kalıp ve drape':'Fashion designer, patternmaking and draping'),T('siteTanim'),siteTabani()+'og-cover.jpg');ogSet('og:image:alt',T('kapakAlt'),'property');}
function dilUygula(){
  document.documentElement.lang=dil;
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=T(el.dataset.i18n)||el.textContent;});
  document.querySelectorAll('[data-alt]').forEach(el=>{el.alt=T(el.dataset.alt);});
  document.querySelectorAll('a[data-git]').forEach(a=>{const g=a.dataset.git;a.href=rotaUrl(g==='kok'||g==='muze'?{tip:g}:{tip:'sayfa',id:g});});
  document.querySelectorAll('[data-al]').forEach(el=>el.setAttribute('aria-label',T(el.dataset.al)));
  document.querySelectorAll('#dil-sec button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dil===dil));
  galeriListesi();cvDoldur();formNotGuncelle();ldYapilandirilmisVeri();
  if(mod==='eser')doldurDetay(aktifEser);else baslikVarsayilan();
}
document.querySelectorAll('#dil-sec button').forEach(b=>b.addEventListener('click',()=>{
  dil=b.dataset.dil;try{localStorage.setItem(DIL_ANAHTAR,dil);}catch(e){}dilUygula();adresYaz(history.state);if(MUZE.hazir)MUZE.yenile();}));

/* ===== Düzenleme paneli: ✎ ile iner ===== */
(function(){try{
  // Kalem yalnız giriş ekranını açar; yetkiyi GitHub verir (panel.js)
  if(new URLSearchParams(location.search).has('duzenle')||oturumVar())$('duzenle-btn').style.display='block';
}catch(e){}})();
let _panelSoz=null;
$('duzenle-btn').addEventListener('click',()=>{
  if(!_panelSoz)_panelSoz=betikYukle('panel.js?v=14');
  _panelSoz.then(()=>PANEL.ac()).catch(()=>{_panelSoz=null;toast('Panel yüklenemedi','hata');});});

dilUygula();ustGuncelle();kanonikKur();analitikYukle();
(function(){const r=rotaCoz();
  if(r.tip==='kok'){if(new URLSearchParams(location.search).get('lang')==='en')adresYaz();return;}
  git(r,'yok',null,true);adresYaz();
  if(r.tip==='eser')izleGecikmeli(()=>izle('Paylaşılan link girişi','/event/design-link'));
})();
