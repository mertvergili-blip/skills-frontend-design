/* ============================================================================
   MERTVERGILI STUDIO — DÜZENLEME PANELİ
   Bu dosya SADECE düzenleme modu açıkken yüklenir; normal ziyaretçiye inmez.
   Kendi CSS'ini ve HTML'ini sayfaya kendisi enjekte eder.
   ============================================================================ */
(function(){
const PANEL_CSS=`
  .dz-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}
  .dz-input,.dz-area{width:100%;background:var(--alan);border:1px solid var(--line);color:var(--bone);padding:12px 14px;border-radius:4px;font-family:'Inter',sans-serif;font-size:14px;outline:none;transition:border-color .3s}
  select.dz-input{background-color:var(--ink-2);color:var(--bone)} /* native select: koyu zemin/renk (açık dropdown'u önler) */
  .dz-input:focus,.dz-area:focus{border-color:var(--crimson)}
  .dz-area{min-height:70px;resize:vertical;grid-column:1/-1}
  .dz-card{border:1px solid var(--line);border-radius:8px;padding:18px;margin-top:16px;position:relative}
  .dz-card h4{font-family:'Space Mono',monospace;font-size:11px;letter-spacing:2px;color:var(--crimson);margin-bottom:12px;text-transform:uppercase}
  .dz-altbaslik{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:2px;color:var(--bone-dim);text-transform:uppercase;margin:18px 0 8px}
  .dz-gitem2{border:1px solid var(--line);border-radius:6px;padding:12px;margin-top:10px;background:rgba(233,227,213,.02)}
  .dz-gitem2 .ust{display:flex;gap:8px;align-items:center;margin-bottom:8px}
  .dz-gitem2 .ust .etiket{font-family:'Space Mono',monospace;font-size:10px;letter-spacing:1px;color:var(--bone-dim);flex:1}
  .dz-gitem2 .ust button{background:none;border:1px solid var(--line);color:var(--bone-dim);width:26px;height:26px;border-radius:5px;cursor:pointer;font-size:13px;line-height:1}
  .dz-gitem2 .ust button:hover{border-color:var(--crimson);color:var(--bone)}
  .dz-gitem2 .ust .sil:hover{border-color:var(--crimson);color:var(--crimson)}
  .dz-mini-thumb{width:40px;height:52px;object-fit:cover;border-radius:3px;border:1px solid var(--line);background:var(--ink-2)}
  .dz-oto{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px;padding:14px;border:1px solid var(--line);border-radius:8px;background:rgba(192,38,58,.05)}
  .dz-onay{display:flex;align-items:center;gap:7px;font-family:'Space Mono',monospace;font-size:11px;color:var(--bone-dim);margin-top:8px;cursor:pointer}
  .dz-onay input{accent-color:var(--crimson);width:15px;height:15px}
  .dz-foto{display:flex;gap:14px;align-items:center;margin-top:12px}
  .dz-thumb{width:64px;height:86px;object-fit:cover;border-radius:4px;background:var(--ink-2);border:1px solid var(--line)}
  .dz-foto label{font-family:'Space Mono',monospace;font-size:11px;color:var(--bone-dim);cursor:pointer;border:1px solid var(--line);padding:9px 16px;border-radius:20px;transition:background-color .3s,border-color .3s,color .3s,opacity .3s,transform .3s}
  .dz-foto label:hover{border-color:var(--crimson);color:var(--bone)}
  .dz-foto input[type=file]{display:none}
  .dz-galeri{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
  .dz-gitem{position:relative;width:74px;height:96px;border-radius:5px;overflow:hidden;border:1px solid var(--line);background:var(--ink-2)}
  .dz-gitem img{width:100%;height:100%;object-fit:cover;display:block}
  .dz-gitem .dz-gsil{position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;border:none;background:rgba(8,8,10,.8);color:var(--bone);cursor:pointer;font-size:13px;line-height:1;display:flex;align-items:center;justify-content:center}
  .dz-gitem .dz-gsil:hover{background:var(--crimson);color:#fff}
  .dz-gitem .dz-gmov{position:absolute;bottom:3px;background:rgba(8,8,10,.8);color:var(--bone);border:none;cursor:pointer;width:20px;height:20px;font-size:12px;line-height:1;display:flex;align-items:center;justify-content:center;border-radius:3px}
  .dz-gitem .dz-gmov.sol{left:3px}.dz-gitem .dz-gmov.sag{right:3px}
  .dz-gitem .dz-gmov:hover{background:var(--crimson);color:#fff}
  /* Görsel yükleme (sürükle-bırak) */
  .dz-drop{margin-top:10px;padding:14px;border:1.5px dashed var(--line);border-radius:10px;background:rgba(192,38,58,.04);text-align:center;transition:border-color .25s,background-color .25s}
  .dz-drop.uzerinde{border-color:var(--crimson);background:rgba(192,38,58,.13)}
  .dz-drop p{margin:0 0 8px;font-family:'Space Mono',monospace;font-size:11px;color:var(--bone-dim);line-height:1.55}
  .dz-yukle-durum{font-family:'Space Mono',monospace;font-size:11px;color:var(--bone-dim);margin-top:8px;min-height:1em}
  .dz-not.ok,.dz-yukle-durum.ok{color:#3fb950}
  .dz-not.err,.dz-yukle-durum.err{color:var(--crimson)}
  .dz-gitem .dz-kapak{position:absolute;top:3px;left:3px;background:var(--crimson);color:#fff;font-family:'Space Mono',monospace;font-size:8px;letter-spacing:1px;padding:2px 5px;border-radius:3px}
  .dz-mini-sil{position:absolute;top:14px;right:14px;background:none;border:none;color:var(--bone-dim);cursor:pointer;font-size:18px}
  .dz-mini-sil:hover{color:var(--crimson)}
  .dz-ekle{margin-top:14px;background:none;border:1px dashed var(--line);color:var(--bone-dim);padding:10px 18px;border-radius:20px;cursor:pointer;font-family:'Space Mono',monospace;font-size:11px;letter-spacing:1px;transition:background-color .3s,border-color .3s,color .3s,opacity .3s,transform .3s}
  .dz-ekle:hover{border-color:var(--crimson);color:var(--bone)}
  #dz-kayit-durum{position:sticky;top:0;z-index:3;margin:0 0 6px;padding:12px 0;background:var(--ink);font-family:'Space Mono',monospace;font-size:12px;letter-spacing:1px;color:var(--bone-dim)}
  #dz-indir{margin-top:50px;width:100%;padding:18px;background:var(--crimson);color:#fff;border:none;cursor:pointer;font-family:'Space Mono',monospace;font-size:13px;letter-spacing:3px;text-transform:uppercase;border-radius:4px}
  #dz-indir:hover{opacity:.9}
  .dz-not{font-size:13px;color:var(--bone-dim);margin-top:14px;line-height:1.7}
  .dz-not b{color:var(--bone)}
  .dz-alt-aksiyon{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
  #dz-yayinla{margin-top:50px;width:100%;padding:18px;background:var(--crimson);color:#fff;border:none;cursor:pointer;font-family:'Space Mono',monospace;font-size:13px;letter-spacing:3px;text-transform:uppercase;border-radius:4px}
  #dz-yayinla:hover:not(:disabled){opacity:.9}
  #dz-yayinla:disabled{opacity:.5;cursor:progress}
  #dz-indir.dz-ikincil{margin-top:14px;background:none;color:var(--bone-dim);border:1px solid var(--line);font-size:11px;letter-spacing:2px;padding:13px;text-transform:none}
  #dz-indir.dz-ikincil:hover{border-color:var(--crimson);color:var(--bone)}
  @media(max-width:680px){.dz-grid{grid-template-columns:1fr}}

`;
const PANEL_HTML=`<section id="duzenle" class="sayfa" aria-label="Düzenleme paneli">
  <button class="sf-kapat" data-kapat="duzenle" aria-label="Kapat">×</button>
  <div class="sf-wrap">
    <div id="dz-kayit-durum" role="status" aria-live="polite">Otomatik kayıt hazır</div>
    <div class="sf-ad">İçeriği Düzenle</div>
    <div class="sf-rol">Kendi Site Yönetim Panelin</div>
    <p class="dz-not">Burada yaptığın her değişiklik <b>anında bu tarayıcıya kaydedilir</b> — sayfayı kapatıp açsan bile durur. Sadece sen görürsün; ziyaretçiler düzenleme butonunu göremez. İşin bitince en alttaki <b>YAYINLA</b> ile değişiklikleri doğrudan GitHub'a kaydet — site 1-2 dakika içinde güncellenir. (Anahtar girmediysen <b>İndir</b> ile yedek <code>index.html</code> alabilirsin.)</p>

    <div class="sf-bolum"><h3>GENEL</h3>
      <div class="dz-grid">
        <input class="dz-input" id="dz-ad" placeholder="Ad">
        <input class="dz-input" id="dz-soyad" placeholder="Soyad">
        <input class="dz-input" id="dz-rol-tr" placeholder="Ünvan (TR)">
        <input class="dz-input" id="dz-rol-en" placeholder="Ünvan (EN)">
      </div>
    </div>

    <div class="sf-bolum"><h3>TASARIMLAR</h3><div id="dz-tasarimlar"></div></div>

    <div class="sf-bolum"><h3>HAKKIMDA</h3>
      <div class="dz-grid">
        <textarea class="dz-area" id="dz-bio-tr" placeholder="Biyografi (TR)"></textarea>
        <textarea class="dz-area" id="dz-bio-en" placeholder="Biyografi (EN)"></textarea>
        <input class="dz-input" id="dz-skills" style="grid-column:1/-1" placeholder="Yetenekler (virgülle ayır: Patternmaking, Draping, ...)">
      </div>
      <p class="dz-not" style="margin-top:18px">CV ekle — ikisinden biri yeterli. Boş bırakırsan butonda <b>"CV YAKINDA"</b> görünür (pasif).</p>
      <input class="dz-input" id="dz-cv-url" style="margin-top:10px" placeholder="CV PDF linki (https://... — Drive/Dropbox vb.)">
      <div class="dz-alt-aksiyon">
        <button class="dz-ekle" id="dz-cv-pdf-lbl">+ Bilgisayardan PDF Yükle</button>
        <button class="dz-ekle" id="dz-cv-sil">CV'yi kaldır</button>
      </div>
      <input type="file" id="dz-cv-pdf" accept="application/pdf" style="display:none">
      <span id="dz-cv-pdf-ad" class="dz-not"></span>

      <p class="dz-not" style="margin-top:24px">Portfolyo ekle — aynı mantık. Boş bırakırsan butonda <b>"PORTFOLYO YAKINDA"</b> görünür (pasif).</p>
      <input class="dz-input" id="dz-portfolio-url" style="margin-top:10px" placeholder="Portfolyo PDF linki (https://... — Drive/Dropbox/Behance vb.)">
      <div class="dz-alt-aksiyon">
        <button class="dz-ekle" id="dz-portfolio-pdf-lbl">+ Bilgisayardan PDF Yükle</button>
        <button class="dz-ekle" id="dz-portfolio-sil">Portfolyoyu kaldır</button>
      </div>
      <input type="file" id="dz-portfolio-pdf" accept="application/pdf" style="display:none">
      <span id="dz-portfolio-pdf-ad" class="dz-not"></span>
    </div>

    <div class="sf-bolum"><h3>DENEYİM & EĞİTİM</h3><div id="dz-deneyim"></div><button class="dz-ekle" id="dz-deneyim-ekle">+ Satır Ekle</button></div>
    <div class="sf-bolum"><h3>İLETİŞİM</h3><div id="dz-iletisim"></div><button class="dz-ekle" id="dz-iletisim-ekle">+ Satır Ekle</button>
      <div class="dz-grid" style="margin-top:20px">
        <input class="dz-input" id="dz-bildirim-email" placeholder="Mesaj formunun gideceği e-posta">
        <input class="dz-input" id="dz-form-endpoint" placeholder="Formspree linki (opsiyonel)">
      </div>
    </div>

    <div class="sf-bolum"><h3>GÖRSEL YÜKLEME (OTOMATİK)</h3>
      <p class="dz-not" style="margin-top:0">Bir kez GitHub erişim anahtarı gir → sonra tasarımlara <b>görsel sürükle-bırak</b> yeterli; görsel otomatik depoya yüklenir ve ~1 dakikada sitede görünür. Anahtar yalnızca bu tarayıcıda saklanır, indirilen dosyaya <b>yazılmaz</b>.</p>
      <input class="dz-input" id="dz-gh-token" type="password" autocomplete="off" spellcheck="false" style="margin-top:10px" placeholder="GitHub erişim anahtarı (github_pat_... veya ghp_...)">
      <div class="dz-alt-aksiyon">
        <button class="dz-ekle" type="button" id="dz-gh-test">Bağlan / Test et</button>
        <button class="dz-ekle" type="button" id="dz-gh-sil">Anahtarı kaldır</button>
      </div>
      <div class="dz-not" id="dz-gh-durum" role="status" aria-live="polite" style="margin-top:6px">Anahtar girilmedi.</div>
      <p class="dz-not" style="margin-top:12px">Anahtar nasıl alınır: GitHub → sağ üst profil → <b>Settings</b> → en altta <b>Developer settings</b> → <b>Personal access tokens → Fine-grained tokens</b> → <b>Generate new token</b>. Repository access'te <b>Only select repositories → skills-frontend-design</b>, Permissions'ta <b>Contents: Read and write</b> seç. Oluşan anahtarı (bir kez görünür) buraya yapıştır.</p>
    </div>

    <div class="sf-bolum"><h3>SİTE & ANALYTICS</h3>
      <p class="dz-not" style="margin-top:0">Domain aktifleşince <b>Site adresi</b> alanına <b>https://mertvergili.com</b> yaz — canonical, paylaşım linkleri ve OG otomatik domaine geçer. Boşken mevcut adres kullanılır (bozulmaz).</p>
      <input class="dz-input" id="dz-sitekok" style="margin-top:10px" placeholder="Site adresi (örn. https://mertvergili.com) — boş bırakılabilir">
      <p class="dz-not">Analytics — hafif & çerezsiz. Boş bırakırsan hiçbir script yüklenmez (site hızlı kalır).</p>
      <div class="dz-grid">
        <select class="dz-input" id="dz-analitik-sistem">
          <option value="">Analytics: Kapalı</option>
          <option value="goatcounter">GoatCounter (ücretsiz, önerilen)</option>
          <option value="plausible">Plausible (ücretli)</option>
        </select>
        <input class="dz-input" id="dz-analitik-kod" placeholder="GoatCounter kodu (örn. mertvergili) / Plausible domaini">
      </div>
    </div>

    <button id="dz-yayinla">DEĞİŞİKLİKLERİ YAYINLA (GitHub'a kaydet)</button>
    <div class="dz-not" id="dz-yayin-durum" role="status" aria-live="polite"></div>
    <button id="dz-indir" class="dz-ikincil">Yedek: index.html indir</button>
    <p class="dz-not">Not: bu indirme tarayıcıda çalışır. Eğer şu an Claude önizlemesindeyken indirme butonu bir şey yapmazsa, dosyayı bir kez Netlify/GitHub'a yükledikten sonra <b>kendi yayındaki sitende</b> dene — orada kesin çalışır. Değişikliklerin zaten bu cihazda kayıtlı, kaybolmaz.</p>
    <div class="dz-alt-aksiyon">
      <button class="dz-ekle" id="dz-kilitle">Düzenleme modunu bu cihazda kapat</button>
      <button class="dz-ekle" id="dz-sifirla">Bu cihazdaki değişiklikleri sıfırla</button>
    </div>
  </div>
</section>`;
const st=document.createElement('style');st.textContent=PANEL_CSS;document.head.appendChild(st);
const kap=document.createElement('div');kap.innerHTML=PANEL_HTML;
while(kap.firstElementChild)document.body.appendChild(kap.firstElementChild);

/* ===================== DÜZENLEME PANELİ ===================== */
function resimSikistir(file,maxW,kalite){
  return new Promise((res,rej)=>{
    const reader=new FileReader();
    reader.onload=e=>{const img=new Image();
      img.onload=()=>{const olcek=Math.min(1,maxW/img.width);const w=Math.max(1,Math.round(img.width*olcek)),h=Math.max(1,Math.round(img.height*olcek));
        const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);
        res(c.toDataURL('image/jpeg',kalite||.85));};
      img.onerror=rej;img.src=e.target.result;};
    reader.onerror=rej;reader.readAsDataURL(file);
  });
}

/* ---- GitHub'a otomatik görsel yükleme ---- */
const GH_OWNER="mertvergili-blip",GH_REPO="skills-frontend-design",GH_BRANCH="main",GH_TOKEN_KEY="mv_gh_token";
function ghToken(){try{return localStorage.getItem(GH_TOKEN_KEY)||"";}catch(e){return"";}}
function ghTokenKaydet(t){try{t?localStorage.setItem(GH_TOKEN_KEY,t):localStorage.removeItem(GH_TOKEN_KEY);}catch(e){}}
function ghVar(){return !!ghToken();}
async function ghApi(path,opt){
  opt=opt||{};opt.headers=Object.assign({"Accept":"application/vnd.github+json","Authorization":"Bearer "+ghToken()},opt.headers||{});
  const r=await fetch("https://api.github.com"+path,opt);
  if(!r.ok){let m="";try{m=(await r.json()).message||"";}catch(e){}throw new Error(r.status+(m?" — "+m:""));}
  return r.json();
}
function ghTest(){return ghApi("/repos/"+GH_OWNER+"/"+GH_REPO);}
// dataURL(image/jpeg;base64,...) → repoya yükle, committed path döner
async function ghYukle(dataUrl,klasor,adKok){
  const b64=dataUrl.split(",")[1];
  const ad=(adKok||"img")+"-"+Date.now()+"-"+Math.floor(Math.random()*1e4)+".jpg";
  const path=klasor.replace(/\/$/,"")+"/"+ad;
  await ghApi("/repos/"+GH_OWNER+"/"+GH_REPO+"/contents/"+encodeURI(path),{
    method:"PUT",body:JSON.stringify({message:"Görsel yükle: "+path,content:b64,branch:GH_BRANCH})
  });
  return path;
}
function yukleDurum(el,msg,tip){if(!el)return;el.textContent=msg||"";el.className="dz-yukle-durum"+(tip?" "+tip:"");}
function tasarimSlug(i){const s=TASARIMLAR[i].slug||slugYap(TASARIMLAR[i].baslik.en||TASARIMLAR[i].baslik.tr||("design-"+(i+1)));TASARIMLAR[i].slug=s;return s;}
async function kapakYukle(i,file){
  if(!ghVar()){alert('Önce panelin "GÖRSEL YÜKLEME (OTOMATİK)" bölümünden GitHub anahtarını girip "Bağlan"a bas.');return;}
  const card=document.querySelector('.dz-card[data-i="'+i+'"]');
  const durum=card&&card.querySelector('[data-kapak-durum="'+i+'"]');
  const slug=tasarimSlug(i);
  try{
    yukleDurum(durum,"Görsel küçültülüyor…");
    const dataUrl=await resimSikistir(file,2000,.85);
    yukleDurum(durum,"Yükleniyor…");
    const path=await ghYukle(dataUrl,"assets/projects/"+slug,"cover");
    TASARIMLAR[i].kapak=path;
    const ki=card&&card.querySelector('input[data-f="kapak"]');if(ki)ki.value=path;
    dz_kapakGuncelle(i);if(mod==="eser"&&aktifEser===i)doldurDetay(i);otomatikKaydet();
    yukleDurum(durum,"✓ Yüklendi — sitede ~1 dk içinde görünür","ok");
  }catch(err){yukleDurum(durum,"Hata: "+err.message,"err");}
}
async function galeriYukle(i,files){
  if(!ghVar()){alert('Önce panelin "GÖRSEL YÜKLEME (OTOMATİK)" bölümünden GitHub anahtarını girip "Bağlan"a bas.');return;}
  const card=document.querySelector('.dz-card[data-i="'+i+'"]');
  const durum=card&&card.querySelector('[data-galeri-durum="'+i+'"]');
  const slug=tasarimSlug(i);const list=Array.from(files);let ok=0;
  for(let n=0;n<list.length;n++){
    try{
      yukleDurum(durum,"("+(n+1)+"/"+list.length+") küçültülüyor…");
      const dataUrl=await resimSikistir(list[n],1800,.85);
      yukleDurum(durum,"("+(n+1)+"/"+list.length+") yükleniyor…");
      const path=await ghYukle(dataUrl,"assets/projects/"+slug,"img");
      TASARIMLAR[i].galeri=TASARIMLAR[i].galeri||[];
      TASARIMLAR[i].galeri.push({tip:"foto",src:path,cap:{tr:"",en:""},genis:false});ok++;
    }catch(err){yukleDurum(durum,"("+(n+1)+") hata: "+err.message,"err");}
  }
  dz_galeriDoldur(i);if(mod==="eser"&&aktifEser===i)doldurDetay(i);otomatikKaydet();
  if(ok)yukleDurum(durum,"✓ "+ok+" görsel yüklendi — sitede ~1 dk içinde görünür","ok");
}
function dosyaSec(coklu,cb){const inp=document.createElement("input");inp.type="file";inp.accept="image/*";if(coklu)inp.multiple=true;inp.style.display="none";document.body.appendChild(inp);inp.addEventListener("change",()=>{if(inp.files&&inp.files.length)cb(inp.files);inp.remove();});inp.click();}
function dropKur(zone,coklu,cb){
  ["dragenter","dragover"].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();e.stopPropagation();zone.classList.add("uzerinde");}));
  zone.addEventListener("dragleave",e=>{e.preventDefault();e.stopPropagation();if(!zone.contains(e.relatedTarget))zone.classList.remove("uzerinde");});
  zone.addEventListener("drop",e=>{e.preventDefault();e.stopPropagation();zone.classList.remove("uzerinde");const f=Array.from((e.dataTransfer&&e.dataTransfer.files)||[]).filter(x=>x.type.startsWith("image/"));if(f.length)cb(coklu?f:[f[0]]);});
}
function dz_tasarimSatirHTML(d,i){
  return `<div class="dz-card" data-i="${i}">
    <h4>TASARIM ${i+1}</h4>
    <div class="dz-grid">
      <input class="dz-input" data-f="baslik-tr" value="${esc(d.baslik.tr)}" placeholder="Başlık (TR)">
      <input class="dz-input" data-f="baslik-en" value="${esc(d.baslik.en)}" placeholder="Başlık (EN)">
      <input class="dz-input" data-f="sezon" value="${esc(d.sezon)}" placeholder="Sezon (örn. FW25)">
      <input class="dz-input" data-f="slug" value="${esc(d.slug)}" placeholder="Paylaşım linki adı (örn. kalip-no1)">
      <input class="dz-input" data-f="kumas-tr" value="${esc(d.kumas.tr)}" placeholder="Malzeme/Kumaş (TR)">
      <input class="dz-input" data-f="kumas-en" value="${esc(d.kumas.en)}" placeholder="Material/Fabric (EN)">
      <textarea class="dz-area" data-f="konsept-tr" placeholder="Kısa konsept (TR)">${esc(d.konsept.tr)}</textarea>
      <textarea class="dz-area" data-f="konsept-en" placeholder="Short concept (EN)">${esc(d.konsept.en)}</textarea>
      <textarea class="dz-area" data-f="konseptuzun-tr" placeholder="Uzun proje metni / hikaye (TR)">${esc(d.konseptUzun&&d.konseptUzun.tr)}</textarea>
      <textarea class="dz-area" data-f="konseptuzun-en" placeholder="Long project text / story (EN)">${esc(d.konseptUzun&&d.konseptUzun.en)}</textarea>
      <textarea class="dz-area" data-f="teknik-tr" placeholder="Teknik notlar — kumaş/form/kalıp/dikiş (TR)">${esc(d.teknik&&d.teknik.tr)}</textarea>
      <textarea class="dz-area" data-f="teknik-en" placeholder="Technical notes (EN)">${esc(d.teknik&&d.teknik.en)}</textarea>
    </div>
    <div class="dz-altbaslik">⚡ HIZLI KURULUM — OTOMATİK GÖRSEL YOLU OLUŞTUR</div>
    <div class="dz-oto">
      <span class="dz-not" style="flex-basis:100%;margin:0 0 2px">Adet + format seç → <b>cover</b> + <b>01..N</b> yolları otomatik oluşur. Sonra dosyaları aynı isimle <b>assets/projects/${esc(d.slug)}/</b> klasörüne yükle. (Mevcut galeriyi değiştirir.)</span>
      <input class="dz-input dz-oto-adet" type="number" min="1" max="40" value="10" style="max-width:96px" aria-label="Görsel adedi">
      <select class="dz-input dz-oto-format" style="max-width:110px" aria-label="Format"><option value="webp">webp</option><option value="jpg">jpg</option><option value="png">png</option></select>
      <button class="dz-ekle" data-oto="${i}">Yolları oluştur</button>
    </div>
    <div class="dz-altbaslik">KAPAK GÖRSELİ (3B duvarda + hero'da görünen)</div>
    <input class="dz-input" data-f="kapak" value="${esc(d.kapak)}" placeholder="assets/projects/${esc(d.slug)}/cover.webp veya https://...">
    <div class="dz-drop" data-kdrop="${i}">
      <p>Kapak görselini buraya <b>sürükle-bırak</b> ya da seç — otomatik yüklenir</p>
      <button class="dz-ekle" type="button" data-kapak-yukle="${i}">⬆ Kapak yükle</button>
      <div class="dz-yukle-durum" data-kapak-durum="${i}"></div>
    </div>
    <div class="dz-altbaslik">GALERİ — DETAY SAYFASI GÖRSEL AKIŞI</div>
    <div id="dz-galeri-${i}"></div>
    <div class="dz-alt-aksiyon">
      <button class="dz-ekle" data-foto-ekle="${i}">+ Görsel (path/URL)</button>
      <button class="dz-ekle" data-baslik-ekle="${i}">+ Bölüm Başlığı</button>
    </div>
    <div class="dz-drop" data-gdrop="${i}">
      <p>Galeriye eklemek için buraya <b>bir veya birden fazla</b> görsel sürükle — hepsi otomatik yüklenip galeriye eklenir</p>
      <button class="dz-ekle" type="button" data-galeri-yukle="${i}">⬆ Görsel yükle (çoklu)</button>
      <div class="dz-yukle-durum" data-galeri-durum="${i}"></div>
    </div>
  </div>`;
}
function dz_galeriDoldur(i){
  const wrap=document.getElementById('dz-galeri-'+i);if(!wrap)return;
  const l=TASARIMLAR[i].galeri||[];
  if(!l.length){wrap.innerHTML='<span class="dz-not">Henüz öğe yok. <b>+ Görsel</b> ile fotoğraf yolu (repo içinden) veya URL ekle; <b>+ Bölüm Başlığı</b> ile "Look photos / Detail shots" gibi ara başlık koy.</span>';return;}
  let fi=0;
  wrap.innerHTML=l.map((g,k)=>{
    if(g.tip==='baslik'){
      return `<div class="dz-gitem2" data-k="${k}">
        <div class="ust"><span class="etiket">BÖLÜM BAŞLIĞI</span><button data-mov="${k}" data-yon="-1" title="Yukarı">▲</button><button data-mov="${k}" data-yon="1" title="Aşağı">▼</button><button class="sil" data-sil="${k}" title="Sil">×</button></div>
        <div class="dz-grid"><input class="dz-input" data-gf="metin-tr" value="${esc(g.metin&&g.metin.tr)}" placeholder="Başlık (TR) — örn. Look fotoğrafları"><input class="dz-input" data-gf="metin-en" value="${esc(g.metin&&g.metin.en)}" placeholder="Heading (EN) — e.g. Look photos"></div>
      </div>`;}
    const idx=++fi;
    return `<div class="dz-gitem2" data-k="${k}">
      <div class="ust"><img class="dz-mini-thumb" src="${esc(g.src||'')}" alt="" onerror="this.onerror=null;this.src=bulunamadiURL();this.title='Bu görsel bulunamadı — path/dosya adını kontrol et'"><span class="etiket">GÖRSEL #${idx}</span><button data-mov="${k}" data-yon="-1" title="Yukarı">▲</button><button data-mov="${k}" data-yon="1" title="Aşağı">▼</button><button class="sil" data-sil="${k}" title="Sil">×</button></div>
      <input class="dz-input" data-gf="src" value="${esc(g.src||'')}" placeholder="assets/projects/${esc(TASARIMLAR[i].slug)}/01.webp veya https://..." style="margin-bottom:8px">
      <div class="dz-grid"><input class="dz-input" data-gf="cap-tr" value="${esc(g.cap&&g.cap.tr)}" placeholder="Açıklama (TR)"><input class="dz-input" data-gf="cap-en" value="${esc(g.cap&&g.cap.en)}" placeholder="Caption (EN)"></div>
      <label class="dz-onay"><input type="checkbox" data-gf="genis" ${g.genis?'checked':''}> Tam genişlik göster (kapatınca 2 kolon grid)</label>
    </div>`;
  }).join('');
  wrap.querySelectorAll('input[data-gf]').forEach(el=>el.addEventListener(el.type==='checkbox'?'change':'input',e=>dz_galeriItemGuncelle(i,e)));
  wrap.querySelectorAll('[data-sil]').forEach(b=>b.addEventListener('click',()=>dz_galeriSil(i,+b.dataset.sil)));
  wrap.querySelectorAll('[data-mov]').forEach(b=>b.addEventListener('click',()=>dz_galeriTasi(i,+b.dataset.mov,+b.dataset.yon)));
}
function dz_galeriItemGuncelle(i,e){const k=+e.target.closest('.dz-gitem2').dataset.k;const gf=e.target.dataset.gf;const g=TASARIMLAR[i].galeri[k];if(!g)return;
  if(gf==='metin-tr'){g.metin=g.metin||{};g.metin.tr=e.target.value;}
  else if(gf==='metin-en'){g.metin=g.metin||{};g.metin.en=e.target.value;}
  else if(gf==='src'){g.src=e.target.value;const th=e.target.closest('.dz-gitem2').querySelector('.dz-mini-thumb');if(th){th.onerror=()=>{th.onerror=null;th.src=bulunamadiURL();th.title='Bu görsel bulunamadı — path/dosya adını kontrol et';};th.title='';th.src=e.target.value;}}
  else if(gf==='cap-tr'){g.cap=g.cap||{};g.cap.tr=e.target.value;}
  else if(gf==='cap-en'){g.cap=g.cap||{};g.cap.en=e.target.value;}
  else if(gf==='genis'){g.genis=e.target.checked;}
  if(mod==='eser'&&aktifEser===i)doldurDetay(i);otomatikKaydet();
}
function dz_kapakGuncelle(i){ // 3B duvar eseri + galeri listesi + açık detay = kapak
  const url=kapakUrl(TASARIMLAR[i],i);
  if(MUZE.hazir&&MUZE.eserDokusu)MUZE.eserDokusu(i,url);
  galeriListesi();if(mod==='eser'&&aktifEser===i)doldurDetay(i);
}
function dz_galeriSil(i,k){TASARIMLAR[i].galeri.splice(k,1);dz_galeriDoldur(i);if(mod==='eser'&&aktifEser===i)doldurDetay(i);otomatikKaydet();}
function dz_galeriTasi(i,k,yon){const l=TASARIMLAR[i].galeri;const j=k+yon;if(j<0||j>=l.length)return;[l[k],l[j]]=[l[j],l[k]];dz_galeriDoldur(i);if(mod==='eser'&&aktifEser===i)doldurDetay(i);otomatikKaydet();}
function dz_galeriEkleFoto(i){TASARIMLAR[i].galeri.push({tip:'foto',src:'',cap:{tr:'',en:''},genis:false});dz_galeriDoldur(i);otomatikKaydet();}
function dz_galeriEkleBaslik(i){TASARIMLAR[i].galeri.push({tip:'baslik',metin:{tr:'',en:''}});dz_galeriDoldur(i);otomatikKaydet();}
function dz_otoPath(i,card){
  const slug=(TASARIMLAR[i].slug||slugYap(TASARIMLAR[i].baslik.en||('design-'+(i+1))));TASARIMLAR[i].slug=slug;
  let adet=parseInt(card.querySelector('.dz-oto-adet').value,10);if(!(adet>=1))adet=10;adet=Math.min(adet,40);
  const fmt=card.querySelector('.dz-oto-format').value||'webp';
  const taban='assets/projects/'+slug+'/';
  if((TASARIMLAR[i].galeri&&TASARIMLAR[i].galeri.length)&&!confirm('Bu tasarımın mevcut galeri öğeleri otomatik oluşturulan '+adet+' yol ile değiştirilecek. Devam edilsin mi?'))return;
  TASARIMLAR[i].kapak=taban+'cover.'+fmt;
  TASARIMLAR[i].galeri=[];for(let n=1;n<=adet;n++){TASARIMLAR[i].galeri.push({tip:'foto',src:taban+String(n).padStart(2,'0')+'.'+fmt,cap:{tr:'',en:''},genis:false});}
  // kapak inputu + galeri editörünü tazele
  const ki=card.querySelector('input[data-f="kapak"]');if(ki)ki.value=TASARIMLAR[i].kapak;
  const si=card.querySelector('input[data-f="slug"]');if(si)si.value=slug;
  dz_galeriDoldur(i);dz_kapakGuncelle(i);if(mod==='eser'&&aktifEser===i)doldurDetay(i);otomatikKaydet();
  alert(adet+' görsel yolu oluşturuldu ✓\nŞimdi dosyalarını şu isimlerle '+taban+' klasörüne yükle:\ncover.'+fmt+', 01.'+fmt+', 02.'+fmt+' …');
}
function dz_tasarimlarDoldur(){
  document.getElementById('dz-tasarimlar').innerHTML=TASARIMLAR.map((d,i)=>dz_tasarimSatirHTML(d,i)).join('');
  document.querySelectorAll('#dz-tasarimlar input[data-f]').forEach(el=>el.addEventListener('input',dz_tasarimGuncelle));
  document.querySelectorAll('#dz-tasarimlar textarea[data-f]').forEach(el=>el.addEventListener('input',dz_tasarimGuncelle));
  document.querySelectorAll('#dz-tasarimlar [data-foto-ekle]').forEach(b=>b.addEventListener('click',()=>dz_galeriEkleFoto(+b.dataset.fotoEkle)));
  document.querySelectorAll('#dz-tasarimlar [data-baslik-ekle]').forEach(b=>b.addEventListener('click',()=>dz_galeriEkleBaslik(+b.dataset.baslikEkle)));
  document.querySelectorAll('#dz-tasarimlar [data-oto]').forEach(b=>b.addEventListener('click',()=>dz_otoPath(+b.dataset.oto,b.closest('.dz-card'))));
  // Görsel yükleme: butonlar + sürükle-bırak
  document.querySelectorAll('#dz-tasarimlar [data-kapak-yukle]').forEach(b=>b.addEventListener('click',()=>dosyaSec(false,f=>kapakYukle(+b.dataset.kapakYukle,f[0]))));
  document.querySelectorAll('#dz-tasarimlar [data-galeri-yukle]').forEach(b=>b.addEventListener('click',()=>dosyaSec(true,f=>galeriYukle(+b.dataset.galeriYukle,f))));
  document.querySelectorAll('#dz-tasarimlar [data-kdrop]').forEach(z=>dropKur(z,false,f=>kapakYukle(+z.dataset.kdrop,f[0])));
  document.querySelectorAll('#dz-tasarimlar [data-gdrop]').forEach(z=>dropKur(z,true,f=>galeriYukle(+z.dataset.gdrop,f)));
  TASARIMLAR.forEach((d,i)=>dz_galeriDoldur(i));
}
function dz_tasarimGuncelle(e){
  const card=e.target.closest('.dz-card');const i=+card.dataset.i;const f=e.target.dataset.f;const v=e.target.value;
  if(f==='baslik-tr')TASARIMLAR[i].baslik.tr=v; else if(f==='baslik-en')TASARIMLAR[i].baslik.en=v;
  else if(f==='sezon')TASARIMLAR[i].sezon=v;
  else if(f==='slug')TASARIMLAR[i].slug=slugYap(v);
  else if(f==='kumas-tr')TASARIMLAR[i].kumas.tr=v; else if(f==='kumas-en')TASARIMLAR[i].kumas.en=v;
  else if(f==='konsept-tr')TASARIMLAR[i].konsept.tr=v; else if(f==='konsept-en')TASARIMLAR[i].konsept.en=v;
  else if(f==='konseptuzun-tr')TASARIMLAR[i].konseptUzun.tr=v; else if(f==='konseptuzun-en')TASARIMLAR[i].konseptUzun.en=v;
  else if(f==='teknik-tr')TASARIMLAR[i].teknik.tr=v; else if(f==='teknik-en')TASARIMLAR[i].teknik.en=v;
  else if(f==='kapak'){TASARIMLAR[i].kapak=v;dz_kapakGuncelle(i);}
  if(MUZE.hazir)MUZE.plakaYenile();
  galeriListesi();if(mod==='eser'&&aktifEser===i)doldurDetay(i);seoIcerikDoldur();
}
function dz_deneyimDoldur(){
  document.getElementById('dz-deneyim').innerHTML=CV.deneyim.map((d,i)=>`
    <div class="dz-card" data-i="${i}"><button class="dz-mini-sil" data-sil-deneyim="${i}">×</button>
      <div class="dz-grid">
        <input class="dz-input" data-df="yil-tr" value="${((d.yil&&d.yil.tr)||'').replace(/"/g,'&quot;')}" placeholder="Tarih TR (örn. 28 Temmuz – 15 Ağustos 2025)">
        <input class="dz-input" data-df="yil-en" value="${((d.yil&&d.yil.en)||'').replace(/"/g,'&quot;')}" placeholder="Tarih EN (örn. July 28 – August 15, 2025)">
        <input class="dz-input" data-df="b-tr" value="${(d.tr.b||'').replace(/"/g,'&quot;')}" placeholder="Başlık (TR)">
        <input class="dz-input" data-df="b-en" value="${(d.en.b||'').replace(/"/g,'&quot;')}" placeholder="Başlık (EN)">
        <input class="dz-input" data-df="p-tr" value="${(d.tr.p||'').replace(/"/g,'&quot;')}" placeholder="Açıklama (TR)">
        <input class="dz-input" data-df="p-en" value="${(d.en.p||'').replace(/"/g,'&quot;')}" placeholder="Açıklama (EN)">
      </div></div>`).join('');
  document.querySelectorAll('#dz-deneyim input[data-df]').forEach(el=>el.addEventListener('input',e=>{
    const i=+e.target.closest('.dz-card').dataset.i;const f=e.target.dataset.df;const v=e.target.value;
    if(typeof CV.deneyim[i].yil!=='object'||!CV.deneyim[i].yil)CV.deneyim[i].yil={tr:'',en:''};
    if(f==='yil-tr')CV.deneyim[i].yil.tr=v; else if(f==='yil-en')CV.deneyim[i].yil.en=v;
    else if(f==='b-tr')CV.deneyim[i].tr.b=v; else if(f==='b-en')CV.deneyim[i].en.b=v;
    else if(f==='p-tr')CV.deneyim[i].tr.p=v; else if(f==='p-en')CV.deneyim[i].en.p=v; cvDoldur();}));
  document.querySelectorAll('[data-sil-deneyim]').forEach(b=>b.addEventListener('click',e=>{CV.deneyim.splice(+e.target.dataset.silDeneyim,1);dz_deneyimDoldur();cvDoldur();otomatikKaydet();}));
}
function dz_iletisimDoldur(){
  document.getElementById('dz-iletisim').innerHTML=CV.iletisim.map((c,i)=>`
    <div class="dz-card" data-i="${i}"><button class="dz-mini-sil" data-sil-il="${i}">×</button>
      <div class="dz-grid">
        <input class="dz-input" data-if="etiket" value="${(c.etiket||'').replace(/"/g,'&quot;')}" placeholder="Etiket (örn. Instagram)">
        <input class="dz-input" data-if="deger" value="${(c.deger||'').replace(/"/g,'&quot;')}" placeholder="Görünen metin">
        <input class="dz-input" style="grid-column:1/-1" data-if="link" value="${(c.link||'').replace(/"/g,'&quot;')}" placeholder="Link (https://... veya mailto:...)">
      </div></div>`).join('');
  document.querySelectorAll('#dz-iletisim input[data-if]').forEach(el=>el.addEventListener('input',e=>{
    const i=+e.target.closest('.dz-card').dataset.i;CV.iletisim[i][e.target.dataset.if]=e.target.value;cvDoldur();}));
  document.querySelectorAll('[data-sil-il]').forEach(b=>b.addEventListener('click',e=>{CV.iletisim.splice(+e.target.dataset.silIl,1);dz_iletisimDoldur();cvDoldur();otomatikKaydet();}));
}
function duzenlemePaneliDoldur(){
  document.getElementById('dz-ad').value=KISI.ad;document.getElementById('dz-soyad').value=KISI.soyad;
  document.getElementById('dz-rol-tr').value=KISI.rol.tr;document.getElementById('dz-rol-en').value=KISI.rol.en;
  document.getElementById('dz-bio-tr').value=CV.bio.tr;document.getElementById('dz-bio-en').value=CV.bio.en;
  document.getElementById('dz-skills').value=CV.skills.join(', ');
  document.getElementById('dz-bildirim-email').value=CV.bildirimEmail||'';
  document.getElementById('dz-form-endpoint').value=CV.formEndpoint||'';
  document.getElementById('dz-sitekok').value=CV.siteKok||'';
  document.getElementById('dz-analitik-sistem').value=(CV.analitik&&CV.analitik.sistem)||'';
  document.getElementById('dz-analitik-kod').value=(CV.analitik&&CV.analitik.kod)||'';
  document.getElementById('dz-cv-url').value=(CV.pdfLink&&!CV.pdfLink.startsWith('data:'))?CV.pdfLink:'';
  document.getElementById('dz-cv-pdf-ad').textContent=CV.pdfLink?(CV.pdfLink.startsWith('data:')?'PDF dosyası yüklü ✓':'Link kayıtlı ✓'):'';
  document.getElementById('dz-portfolio-url').value=(CV.portfolioLink&&!CV.portfolioLink.startsWith('data:'))?CV.portfolioLink:'';
  document.getElementById('dz-portfolio-pdf-ad').textContent=CV.portfolioLink?(CV.portfolioLink.startsWith('data:')?'PDF dosyası yüklü ✓':'Link kayıtlı ✓'):'';
  dz_tasarimlarDoldur();dz_deneyimDoldur();dz_iletisimDoldur();
}
['dz-ad','dz-soyad'].forEach(id=>document.getElementById(id).addEventListener('input',e=>{KISI[id==='dz-ad'?'ad':'soyad']=e.target.value;}));
document.getElementById('dz-rol-tr').addEventListener('input',e=>{KISI.rol.tr=e.target.value;cvDoldur();});
document.getElementById('dz-rol-en').addEventListener('input',e=>{KISI.rol.en=e.target.value;cvDoldur();});
document.getElementById('dz-bio-tr').addEventListener('input',e=>{CV.bio.tr=e.target.value;cvDoldur();});
document.getElementById('dz-bio-en').addEventListener('input',e=>{CV.bio.en=e.target.value;cvDoldur();});
document.getElementById('dz-skills').addEventListener('input',e=>{CV.skills=e.target.value.split(',').map(s=>s.trim()).filter(Boolean);cvDoldur();});
document.getElementById('dz-bildirim-email').addEventListener('input',e=>CV.bildirimEmail=e.target.value);
document.getElementById('dz-form-endpoint').addEventListener('input',e=>{CV.formEndpoint=e.target.value.trim();formNotGuncelle();});
document.getElementById('dz-sitekok').addEventListener('input',e=>{CV.siteKok=e.target.value.trim();kanonikKur();otomatikKaydet();});
document.getElementById('dz-analitik-sistem').addEventListener('change',e=>{CV.analitik.sistem=e.target.value;_analitikYuklendi=false;analitikYukle();otomatikKaydet();});
document.getElementById('dz-analitik-kod').addEventListener('input',e=>{CV.analitik.kod=e.target.value.trim();_analitikYuklendi=false;analitikYukle();otomatikKaydet();});
document.getElementById('dz-deneyim-ekle').addEventListener('click',()=>{CV.deneyim.push({yil:{tr:'',en:''},tr:{b:'',p:''},en:{b:'',p:''}});dz_deneyimDoldur();cvDoldur();otomatikKaydet();});
document.getElementById('dz-iletisim-ekle').addEventListener('click',()=>{CV.iletisim.push({etiket:'',deger:'',link:''});dz_iletisimDoldur();cvDoldur();otomatikKaydet();});
document.getElementById('dz-cv-url').addEventListener('input',e=>{CV.pdfLink=e.target.value.trim();document.getElementById('dz-cv-pdf-ad').textContent=CV.pdfLink?'Link kayıtlı ✓':'';cvButonGuncelle();otomatikKaydet();});
document.getElementById('dz-cv-pdf-lbl').addEventListener('click',()=>document.getElementById('dz-cv-pdf').click());
document.getElementById('dz-cv-pdf').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{CV.pdfLink=ev.target.result;document.getElementById('dz-cv-url').value='';document.getElementById('dz-cv-pdf-ad').textContent='PDF dosyası yüklü ✓ ('+f.name+')';cvButonGuncelle();otomatikKaydet();};r.readAsDataURL(f);});
document.getElementById('dz-cv-sil').addEventListener('click',()=>{CV.pdfLink='';document.getElementById('dz-cv-url').value='';document.getElementById('dz-cv-pdf').value='';document.getElementById('dz-cv-pdf-ad').textContent='';cvButonGuncelle();otomatikKaydet();});
document.getElementById('dz-portfolio-url').addEventListener('input',e=>{CV.portfolioLink=e.target.value.trim();document.getElementById('dz-portfolio-pdf-ad').textContent=CV.portfolioLink?'Link kayıtlı ✓':'';cvButonGuncelle();otomatikKaydet();});
document.getElementById('dz-portfolio-pdf-lbl').addEventListener('click',()=>document.getElementById('dz-portfolio-pdf').click());
document.getElementById('dz-portfolio-pdf').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=ev=>{CV.portfolioLink=ev.target.result;document.getElementById('dz-portfolio-url').value='';document.getElementById('dz-portfolio-pdf-ad').textContent='PDF dosyası yüklü ✓ ('+f.name+')';cvButonGuncelle();otomatikKaydet();};r.readAsDataURL(f);});
document.getElementById('dz-portfolio-sil').addEventListener('click',()=>{CV.portfolioLink='';document.getElementById('dz-portfolio-url').value='';document.getElementById('dz-portfolio-pdf').value='';document.getElementById('dz-portfolio-pdf-ad').textContent='';cvButonGuncelle();otomatikKaydet();});
/* GitHub anahtarı alanı */
(function(){
  const tf=document.getElementById('dz-gh-token');if(!tf)return;
  const durum=document.getElementById('dz-gh-durum');
  function gd(){const t=ghToken();durum.textContent=t?'Anahtar kayıtlı — "Bağlan / Test et" ile doğrula.':'Anahtar girilmedi.';durum.className='dz-not';}
  tf.value=ghToken();gd();
  tf.addEventListener('input',()=>{ghTokenKaydet(tf.value.trim());gd();});
  document.getElementById('dz-gh-test').addEventListener('click',async()=>{
    ghTokenKaydet(tf.value.trim());
    if(!ghVar()){durum.textContent='Önce anahtarı yapıştır.';durum.className='dz-not err';return;}
    durum.textContent='Kontrol ediliyor…';durum.className='dz-not';
    try{const r=await ghTest();durum.textContent='✓ Bağlandı: '+r.full_name+' — artık tasarımlara görsel sürükleyebilirsin.';durum.className='dz-not ok';}
    catch(err){durum.textContent='Bağlanamadı — '+err.message+' · (izin: Contents Read/Write · doğru repo seçili mi?)';durum.className='dz-not err';}
  });
  document.getElementById('dz-gh-sil').addEventListener('click',()=>{ghTokenKaydet('');tf.value='';gd();});
})();
document.getElementById('duzenle-btn').addEventListener('click',()=>{duzenlemePaneliDoldur();document.getElementById('duzenle').classList.add('acik');});

/* Paneldeki HER değişiklikte otomatik kaydet (metin + dosya) */
document.getElementById('duzenle').addEventListener('input',otomatikKaydet);
document.getElementById('duzenle').addEventListener('change',otomatikKaydet);

/* Düzenleme modunu bu cihazda kapat / değişiklikleri sıfırla */
document.getElementById('dz-kilitle').addEventListener('click',()=>{
  try{localStorage.removeItem('mv_duzenleme');}catch(e){}
  document.getElementById('duzenle-btn').style.display='none';
  document.getElementById('duzenle').classList.remove('acik');
  alert('Düzenleme modu bu cihazda kapatıldı.\nTekrar açmak için adrese  ?duzenle='+GIZLI_ANAHTAR+'  ekleyip ziyaret et.');
});
document.getElementById('dz-sifirla').addEventListener('click',()=>{
  if(confirm('Bu cihazdaki TÜM düzenlemeler silinip varsayılana dönülsün mü?\n(Yayındaki site etkilenmez.)')){
    try{localStorage.removeItem(KAYIT_ANAHTAR);}catch(e){}
    location.reload();
  }
});

function dz_veriBlogu(){
  return `let KISI=${JSON.stringify(KISI)};\nlet TASARIMLAR=${JSON.stringify(TASARIMLAR)};\nlet CV=${JSON.stringify(CV)};\nconst DIL=${JSON.stringify(DIL)};\nlet SITE_SURUM=${Date.now()};`;
}
async function dz_kaynakHtml(){
  // DOM klonlamak yerine sunucudaki temiz index.html'i al: panel/3B kalıntısı bulaşmaz
  const r=await fetch('index.html?ham='+Date.now(),{cache:'no-store'});
  if(!r.ok)throw new Error('index.html okunamadi ('+r.status+')');
  return r.text();
}
function dz_veriGom(html){
  const si=html.indexOf('let KISI=');
  const ei=html.indexOf('/* ===================== \u2605 \u0130\u00c7ER\u0130K SONU');
  if(si<0||ei<0)throw new Error('veri blogu bulunamadi');
  return html.slice(0,si)+dz_veriBlogu()+'\n'+html.slice(ei);
}
async function dz_indir(){
  try{
    const yeni=dz_veriGom(await dz_kaynakHtml());
    const url=URL.createObjectURL(new Blob([yeni],{type:'text/html'}));
    const a=document.createElement('a');a.href=url;a.download='index.html';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
    toast('index.html indirildi','ok');
  }catch(err){alert('Indirme sirasinda sorun: '+err.message);}
}
/* ---- Doğrudan GitHub'a yayınla (metin dahil) ---- */
async function dz_yayinla(){
  const btn=document.getElementById('dz-yayinla'),durum=document.getElementById('dz-yayin-durum');
  if(!ghVar()){durum.textContent='Once GitHub anahtarini gir ve "Baglan / Test et" ile dogrula.';durum.className='dz-not err';return;}
  btn.disabled=true;const eski=btn.textContent;btn.textContent='YAYINLANIYOR...';
  durum.textContent='index.html hazirlaniyor...';durum.className='dz-not';
  try{
    const yeni=dz_veriGom(await dz_kaynakHtml());
    durum.textContent='GitHub\'a gonderiliyor...';
    const mevcut=await ghApi('/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/index.html?ref='+GH_BRANCH);
    const b64=btoa(unescape(encodeURIComponent(yeni)));
    await ghApi('/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/index.html',{method:'PUT',body:JSON.stringify({
      message:'Panel: icerik guncellendi',content:b64,sha:mevcut.sha,branch:GH_BRANCH})});
    durum.textContent='\u2713 Yayinlandi. GitHub Pages 1-2 dakika icinde guncellenir.';durum.className='dz-not ok';
    toast('Yayinlandi','ok');
  }catch(err){durum.textContent='Yayinlanamadi \u2014 '+err.message;durum.className='dz-not err';toast('Yayinlanamadi','hata');}
  finally{btn.disabled=false;btn.textContent=eski;}
}
document.getElementById('dz-indir').addEventListener('click',dz_indir);
document.getElementById('dz-yayinla').addEventListener('click',dz_yayinla);

/* ===== Çekirdeğe açılan arayüz ===== */
window.PANEL={ac(){duzenlemePaneliDoldur();document.getElementById('duzenle').classList.add('acik');}};
})();
