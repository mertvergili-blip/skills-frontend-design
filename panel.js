/* ============================================================================
   MERTVERGILI STUDIO — DÜZENLEME PANELİ
   Bu dosya SADECE düzenleme modu açıkken yüklenir; normal ziyaretçiye inmez.
   Kendi CSS'ini ve HTML'ini sayfaya kendisi enjekte eder.
   ============================================================================ */
(function(){
const PANEL_CSS=`
  #duzenle{--bone:#F1F4F2;--bone-dim:#B7C0BD;--ink:#14161A;--ink-2:#1F2328;--line:rgba(233,237,235,.24);--crimson:#6a6a68;--alan:rgba(233,237,235,.07);
    position:fixed;inset:0;z-index:60;background:var(--ink);color:var(--bone);color-scheme:dark;overflow-y:auto;overscroll-behavior:contain;display:none}
  #duzenle.acik{display:block}
  #duzenle .sf-wrap{max-width:920px;margin:0 auto;padding:40px 24px 100px}
  #duzenle .sf-ad{font-size:clamp(2rem,5vw,3.4rem);font-weight:600;letter-spacing:-.03em;line-height:1.05}
  #duzenle .sf-rol{color:var(--bone-dim);margin-top:8px}
  #duzenle .sf-bolum{margin-top:56px}
  #duzenle .sf-bolum h3{font-family:inherit;font-weight:600;font-size:1.25rem;padding-bottom:12px;border-bottom:1px solid var(--line)}
  #duzenle .sf-kapat{position:fixed;top:16px;right:20px;z-index:5;width:46px;height:46px;background:var(--bone);color:var(--ink);font-size:22px}
  .dz-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}
  .dz-input,.dz-area{width:100%;background:var(--alan);border:1px solid var(--line);color:var(--bone);padding:12px 14px;border-radius:4px;font-family:inherit;font-size:14px;outline:none;transition:border-color .3s}
  select.dz-input{background-color:var(--ink-2);color:var(--bone)} /* native select: koyu zemin/renk (açık dropdown'u önler) */
  .dz-input:focus,.dz-area:focus{border-color:var(--crimson)}
  .dz-area{min-height:70px;resize:vertical;grid-column:1/-1}
  .dz-card{border:1px solid var(--line);border-radius:8px;padding:18px;margin-top:16px;position:relative}
  .dz-card h4{font-family:inherit;font-size:14px;letter-spacing:0;color:#e8b4b4;margin-bottom:12px;text-transform:none}
  .dz-altbaslik{font-family:inherit;font-size:14px;letter-spacing:0;color:var(--bone-dim);text-transform:none;margin:18px 0 8px}
  .dz-gitem2{border:1px solid var(--line);border-radius:6px;padding:12px;margin-top:10px;background:rgba(233,227,213,.02)}
  .dz-gitem2 .ust{display:flex;gap:8px;align-items:center;margin-bottom:8px}
  .dz-gitem2 .ust .etiket{font-family:inherit;font-size:14px;letter-spacing:0;color:var(--bone-dim);flex:1}
  .dz-gitem2 .ust button{background:none;border:1px solid var(--line);color:var(--bone-dim);width:26px;height:26px;border-radius:5px;cursor:pointer;font-size:13px;line-height:1}
  .dz-gitem2 .ust button:hover{border-color:var(--crimson);color:var(--bone)}
  .dz-gitem2 .ust .sil:hover{border-color:var(--crimson);color:var(--crimson)}
  .dz-mini-thumb{width:40px;height:52px;object-fit:cover;border-radius:3px;border:1px solid var(--line);background:var(--ink-2)}
  .dz-oto{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px;padding:14px;border:1px solid var(--line);border-radius:8px;background:rgba(255,255,255,.05)}
  .dz-onay{display:flex;align-items:center;gap:7px;font-family:inherit;font-size:14px;color:var(--bone-dim);margin-top:8px;cursor:pointer}
  .dz-onay input{accent-color:var(--crimson);width:15px;height:15px}
  .dz-foto{display:flex;gap:14px;align-items:center;margin-top:12px}
  .dz-thumb{width:64px;height:86px;object-fit:cover;border-radius:4px;background:var(--ink-2);border:1px solid var(--line)}
  .dz-foto label{font-family:inherit;font-size:14px;color:var(--bone-dim);cursor:pointer;border:1px solid var(--line);padding:9px 16px;border-radius:20px;transition:background-color .3s,border-color .3s,color .3s,opacity .3s,transform .3s}
  .dz-foto label:hover{border-color:var(--crimson);color:var(--bone)}
  .dz-foto input[type=file]{display:none}
  .dz-galeri{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
  .dz-gitem{position:relative;width:74px;height:96px;border-radius:5px;overflow:hidden;border:1px solid var(--line);background:var(--ink-2)}
  .dz-gitem img{width:100%;height:100%;object-fit:cover;display:block}
  .dz-gitem .dz-gsil{position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;border:none;background:rgba(8,8,10,.8);color:var(--bone);cursor:pointer;font-size:13px;line-height:1;display:flex;align-items:center;justify-content:center}
  .dz-gitem .dz-gsil:hover{background:var(--crimson);color:#fff}
  .dz-gitem .dz-gmov{position:absolute;bottom:3px;background:rgba(8,8,10,.8);color:var(--bone);border:none;cursor:pointer;width:20px;height:20px;font-size:14px;line-height:1;display:flex;align-items:center;justify-content:center;border-radius:3px}
  .dz-gitem .dz-gmov.sol{left:3px}.dz-gitem .dz-gmov.sag{right:3px}
  .dz-gitem .dz-gmov:hover{background:var(--crimson);color:#fff}
  /* Görsel yükleme (sürükle-bırak) */
  .dz-drop{margin-top:10px;padding:14px;border:1.5px dashed var(--line);border-radius:10px;background:rgba(255,255,255,.04);text-align:center;transition:border-color .25s,background-color .25s}
  .dz-drop.uzerinde{border-color:var(--crimson);background:rgba(255,255,255,.13)}
  .dz-drop p{margin:0 0 8px;font-family:inherit;font-size:14px;color:var(--bone-dim);line-height:1.55}
  .dz-yukle-durum{font-family:inherit;font-size:14px;color:var(--bone-dim);margin-top:8px;min-height:1em}
  .dz-not.ok,.dz-yukle-durum.ok{color:#3fb950}
  .dz-not.err,.dz-yukle-durum.err{color:#e8b4b4}
  .dz-gitem .dz-kapak{position:absolute;top:3px;left:3px;background:var(--crimson);color:#fff;font-family:inherit;font-size:8px;letter-spacing:0;padding:2px 5px;border-radius:3px}
  .dz-mini-sil{position:absolute;top:14px;right:14px;background:none;border:none;color:var(--bone-dim);cursor:pointer;font-size:18px}
  .dz-mini-sil:hover{color:var(--crimson)}
  .dz-ekle{margin-top:14px;background:none;border:1px dashed var(--line);color:var(--bone-dim);padding:10px 18px;border-radius:20px;cursor:pointer;font-family:inherit;font-size:14px;letter-spacing:0;transition:background-color .3s,border-color .3s,color .3s,opacity .3s,transform .3s}
  .dz-ekle:hover{border-color:var(--crimson);color:var(--bone)}
  #dz-kayit-durum{position:sticky;top:0;z-index:3;margin:0 0 6px;padding:12px 0;background:var(--ink);font-family:inherit;font-size:14px;letter-spacing:0;color:var(--bone-dim)}
  #dz-indir{margin-top:50px;width:100%;padding:18px;background:var(--crimson);color:#fff;border:none;cursor:pointer;font-family:inherit;font-size:13px;letter-spacing:0;text-transform:none;border-radius:4px}
  #dz-indir:hover{opacity:.9}
  .dz-not{font-size:13px;color:var(--bone-dim);margin-top:14px;line-height:1.7}
  .dz-not b{color:var(--bone)}
  .dz-alt-aksiyon{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
  #dz-yayinla{margin-top:50px;width:100%;padding:18px;background:var(--crimson);color:#fff;border:none;cursor:pointer;font-family:inherit;font-size:13px;letter-spacing:0;text-transform:none;border-radius:4px}
  #dz-yayinla:hover:not(:disabled){opacity:.9}
  #dz-yayinla:disabled{opacity:.5;cursor:progress}
  #dz-indir.dz-ikincil{margin-top:14px;background:none;color:var(--bone-dim);border:1px solid var(--line);font-size:14px;letter-spacing:0;padding:13px;text-transform:none}
  #dz-indir.dz-ikincil:hover{border-color:var(--crimson);color:var(--bone)}
  @media(max-width:680px){.dz-grid{grid-template-columns:1fr}}
  #dz-giris{--bone:#F1F4F2;--bone-dim:#B7C0BD;--ink:#14161A;--line:rgba(233,237,235,.24);--crimson:#6a6a68;--alan:rgba(233,237,235,.07);position:fixed;inset:0;z-index:61;background:var(--ink);color:var(--bone);color-scheme:dark;overflow-y:auto;display:none}
  #dz-giris.acik{display:grid;place-items:center;padding:24px}
  #dz-giris-form{width:100%;max-width:420px}
  #dz-giris h2{font-size:2rem;font-weight:600;line-height:1.1;margin:0 0 14px}
  #dz-giris p,#dz-giris summary{color:var(--bone-dim);font-size:15px;line-height:1.6}
  #dz-giris label{display:block;font-size:15px;margin:22px 0 8px}
  #dz-giris .dz-input:focus-visible{outline:2px solid var(--bone);outline-offset:2px}
  #dz-giris-durum{min-height:1.6em;margin:10px 0 0}
  #dz-giris-durum.hata{color:#e8b4b4}
  #dz-giris .dugme{background:var(--bone);color:var(--ink);border-color:var(--bone)}
  #dz-giris .dz-alt-aksiyon{align-items:center}
  #dz-giris .dz-ekle{margin-top:0}
  #dz-giris details{margin-top:28px}
  #dz-giris summary{cursor:pointer}

`;
const PANEL_HTML=`<section id="duzenle" class="sayfa" aria-label="Düzenleme paneli">
  <button class="sf-kapat" data-kapat="duzenle" aria-label="Kapat">×</button>
  <div class="sf-wrap">
    <div id="dz-kayit-durum" role="status" aria-live="polite">Otomatik kayıt hazır</div>
    <div class="sf-ad">İçeriği Düzenle</div>
    <div class="sf-rol">Kendi Site Yönetim Panelin</div>
    <p class="dz-not">Burada yaptığın her değişiklik <b>anında bu tarayıcıya kaydedilir</b> — sayfayı kapatıp açsan bile durur. Yalnız GitHub yetkisi olan girebilir. İşin bitince en alttaki <b>YAYINLA</b> ile değişiklikleri doğrudan GitHub'a kaydet — site 1-2 dakika içinde güncellenir.</p>

    <div class="sf-bolum"><h3>GENEL</h3>
      <div class="dz-grid">
        <input class="dz-input" id="dz-ad" placeholder="Ad">
        <input class="dz-input" id="dz-soyad" placeholder="Soyad">
        <input class="dz-input" id="dz-rol-tr" placeholder="Ünvan (TR)">
        <input class="dz-input" id="dz-rol-en" placeholder="Ünvan (EN)">
      </div>
    </div>

    <div class="sf-bolum"><h3>KOLEKSİYONLAR</h3>
      <span class="dz-not">Her tasarım bir koleksiyona bağlıdır. 3B salon bütün tasarımları birlikte sergiler (en fazla 9); İşler bölümü koleksiyona göre gruplanır ve her koleksiyon kendi /collections/&lt;id&gt;/ sayfasını alır.</span>
      <div id="dz-koleksiyonlar"></div>
      <button class="dz-ekle" id="dz-kol-ekle">+ Koleksiyon Ekle</button>
    </div>
    <div class="sf-bolum"><h3>TASARIMLAR</h3><div id="dz-tasarimlar"></div></div>

    <div class="sf-bolum"><h3>HAKKIMDA</h3>
      <div class="dz-grid">
        <textarea class="dz-area" id="dz-bio-tr" placeholder="Biyografi (TR)"></textarea>
        <textarea class="dz-area" id="dz-bio-en" placeholder="Biyografi (EN)"></textarea>
        <input class="dz-input" id="dz-skills-tr" style="grid-column:1/-1" placeholder="Yetenekler TR (virgülle ayır: Patternmaking, Draping, ...)">
        <input class="dz-input" id="dz-skills-en" style="grid-column:1/-1" placeholder="Skills EN (comma separated — sıra TR ile aynı olmalı)">
      </div>
      <p class="dz-not" style="margin-top:18px">CV ekle — ikisinden biri yeterli. Boş bırakırsan indirme düğmesi sitede görünmez.</p>
      <input class="dz-input" id="dz-cv-url" style="margin-top:10px" placeholder="CV PDF linki (https://... — Drive/Dropbox vb.)">
      <div class="dz-alt-aksiyon">
        <button class="dz-ekle" id="dz-cv-pdf-lbl">+ Bilgisayardan PDF Yükle</button>
        <button class="dz-ekle" id="dz-cv-sil">CV'yi kaldır</button>
      </div>
      <input type="file" id="dz-cv-pdf" accept="application/pdf" style="display:none">
      <span id="dz-cv-pdf-ad" class="dz-not"></span>

      <p class="dz-not" style="margin-top:24px">Portfolyo ekle — aynı mantık. Boş bırakırsan indirme düğmesi sitede görünmez.</p>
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
      <p class="dz-not" style="margin-top:0">Tasarımlara <b>görsel sürükle-bırak</b> yeterli; görsel otomatik depoya yüklenir ve yaklaşık 1 dakikada sitede görünür.</p>
      <div class="dz-not" id="dz-gh-durum" role="status" aria-live="polite" style="margin-top:6px"></div>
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

    <div class="dz-altbaslik" id="dz-yedek-bolum" style="display:none">YEREL YEDEK</div>
    <div class="dz-not" id="dz-yedek-not" style="display:none">
      Bu cihazda, yayına alınmamış eski bir taslak bulundu. Yeni yayın onu geçersiz kıldı ama <b>silinmedi</b>.
      <div class="dz-alt-aksiyon">
        <button class="dz-ekle" type="button" id="dz-yedek-geri">Yedeği geri yükle</button>
        <button class="dz-ekle" type="button" id="dz-yedek-sil">Yedeği sil</button>
      </div>
    </div>
    <button id="dz-yayinla">DEĞİŞİKLİKLERİ YAYINLA (GitHub'a kaydet)</button>
    <div class="dz-not" id="dz-yayin-durum" role="status" aria-live="polite"></div>
    <button id="dz-indir" class="dz-ikincil">Yedek: index.html indir</button>
    <p class="dz-not">Not: bu indirme tarayıcıda çalışır. Eğer şu an Claude önizlemesindeyken indirme butonu bir şey yapmazsa, dosyayı bir kez Netlify/GitHub'a yükledikten sonra <b>kendi yayındaki sitende</b> dene — orada kesin çalışır. Değişikliklerin zaten bu cihazda kayıtlı, kaybolmaz.</p>
    <div class="dz-alt-aksiyon">
      <button class="dz-ekle" id="dz-kilitle">Çıkış yap</button>
      <button class="dz-ekle" id="dz-sifirla">Bu cihazdaki değişiklikleri sıfırla</button>
    </div>
  </div>
</section>`;
const GIRIS_HTML=`<section id="dz-giris" role="dialog" aria-modal="true" aria-labelledby="dz-giris-ad">
  <form id="dz-giris-form" autocomplete="off">
    <h2 id="dz-giris-ad">Yönetici girişi</h2>
    <p>GitHub erişim anahtarını gir. Yetkiyi GitHub kontrol eder; anahtar yalnız bu sekmede tutulur ve sekme kapanınca silinir.</p>
    <label for="dz-giris-anahtar">GitHub erişim anahtarı</label>
    <input class="dz-input" id="dz-giris-anahtar" type="password" autocomplete="off" spellcheck="false" required>
    <p id="dz-giris-durum" role="status" aria-live="polite"></p>
    <div class="dz-alt-aksiyon"><button class="dugme" type="submit" id="dz-giris-gir">Giriş yap</button><button class="dz-ekle" type="button" id="dz-giris-vazgec">Vazgeç</button></div>
    <details><summary>Anahtar nasıl alınır?</summary><p>GitHub → <b>Settings</b> → <b>Developer settings</b> → <b>Fine-grained tokens</b> → <b>Generate new token</b>. Süre: 30 gün. <b>Only select repositories</b> ile yalnız <b>skills-frontend-design</b>, izin olarak <b>Contents: Read and write</b> seç.</p></details>
  </form></section>`;
const st=document.createElement('style');st.textContent=PANEL_CSS;document.head.appendChild(st);
const kap=document.createElement('div');kap.innerHTML=PANEL_HTML+GIRIS_HTML;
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
const GH_OWNER="mertvergili-blip",GH_REPO="skills-frontend-design",GH_BRANCH="main";
/* Anahtar kalıcı kaydedilmez: yalnız sekme oturumu. Yazma yetkisini GitHub sunucusu doğrular. */
function ghToken(){try{return sessionStorage.getItem(OTURUM_ANAHTAR)||"";}catch(e){return"";}}
function ghTokenKaydet(t){try{t?sessionStorage.setItem(OTURUM_ANAHTAR,t):sessionStorage.removeItem(OTURUM_ANAHTAR);}catch(e){}}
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
/* ===== Görsel boru hattı =====
   Bir kaynak dosyadan 400/900/1600 px × (JPEG + WebP) türev üretir, ayrıca
   yer tutucu için 20 px'lik bir LQIP çıkarır. Dosyalar
   "<kok>-<ts>-<rnd>-<en>.<uz>" adlandırmasıyla yüklenir; çekirdek srcset'i
   bu kuraldan türetir. */
const URETIM_ENLER=[400,900,1600];
function _gorselYukle(file){
  return new Promise((res,rej)=>{
    const fr=new FileReader();
    fr.onload=e=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=e.target.result;};
    fr.onerror=rej;fr.readAsDataURL(file);
  });
}
function _tuval(im,en){
  const olcek=Math.min(1,en/im.width);
  const w=Math.max(1,Math.round(im.width*olcek)),h=Math.max(1,Math.round(im.height*olcek));
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,w,h);
  return c;
}
function _webpDestegi(){
  try{return document.createElement('canvas').toDataURL('image/webp').startsWith('data:image/webp');}
  catch(e){return false;}
}
/* Türevleri üret: [{en, uzanti, dataUrl}], ayrıca {w,h,lq} */
async function turevlerUret(file){
  const im=await _gorselYukle(file);
  const webpVar=_webpDestegi();
  const enler=URETIM_ENLER.filter(w=>w<=Math.max(im.width,URETIM_ENLER[0]));
  if(!enler.length)enler.push(URETIM_ENLER[0]);
  const cikti=[];
  for(const en of enler){
    const c=_tuval(im,en);
    cikti.push({en,uzanti:'jpg',dataUrl:c.toDataURL('image/jpeg',en>=1600?.82:.85)});
    if(webpVar)cikti.push({en,uzanti:'webp',dataUrl:c.toDataURL('image/webp',.80)});
  }
  const buyuk=_tuval(im,enler[enler.length-1]);
  const lqC=_tuval(im,20);
  return {turevler:cikti,w:buyuk.width,h:buyuk.height,wp:webpVar,
          lq:lqC.toDataURL('image/jpeg',.5),enBuyuk:enler[enler.length-1]};
}
/* Tüm türevleri aynı ada yükle; 1600'lük JPEG yolunu döndür */
async function turevleriGonder(paket,klasor,adKok,bildir){
  const damga=Date.now()+'-'+Math.floor(Math.random()*1e4);
  const kok=klasor.replace(/\/$/,'')+'/'+adKok+'-'+damga;
  let anaYol='';
  for(let i=0;i<paket.turevler.length;i++){
    const t=paket.turevler[i];
    bildir&&bildir('Yükleniyor ('+(i+1)+'/'+paket.turevler.length+') · '+t.en+'px '+t.uzanti.toUpperCase()+'…');
    const yol=kok+'-'+t.en+'.'+t.uzanti;
    await ghYolaYukle(t.dataUrl,yol);
    if(t.en===paket.enBuyuk&&t.uzanti==='jpg')anaYol=yol;
  }
  return anaYol;
}
/* Belirli bir yola yükle (ghYukle ad üretir; bu, adı çağıran belirlesin diye) */
async function ghYolaYukle(dataUrl,path){
  const b64=dataUrl.split(',')[1];
  await ghApi('/repos/'+GH_OWNER+'/'+GH_REPO+'/contents/'+encodeURI(path),{
    method:'PUT',body:JSON.stringify({message:'Görsel yükle: '+path,content:b64,branch:GH_BRANCH})});
  return path;
}

async function kapakYukle(i,file){
  if(!ghVar()){alert('Oturum kapanmış. Yeniden giriş yap.');return;}
  const card=document.querySelector('.dz-card[data-i="'+i+'"]');
  const durum=card&&card.querySelector('[data-kapak-durum="'+i+'"]');
  const slug=tasarimSlug(i);
  try{
    yukleDurum(durum,"Boyutlar üretiliyor (400/900/1600 · JPEG+WebP)…");
    const paket=await turevlerUret(file);
    const path=await turevleriGonder(paket,"assets/projects/"+slug,"cover",m=>yukleDurum(durum,m));
    TASARIMLAR[i].kapak=path;
    TASARIMLAR[i].kapakB={b:true,wp:paket.wp,w:paket.w,h:paket.h,lq:paket.lq};
    const ki=card&&card.querySelector('input[data-f="kapak"]');if(ki)ki.value=path;
    dz_kapakGuncelle(i);if(mod==="eser"&&aktifEser===i)doldurDetay(i);otomatikKaydet();
    yukleDurum(durum,"✓ Yüklendi — sitede ~1 dk içinde görünür","ok");
  }catch(err){yukleDurum(durum,"Hata: "+err.message,"err");}
}
/* 3B model: tek .glb dosyası; ilk baytları gerçekten GLB mi diye bakılır */
function modelYukle(i){
  if(!ghVar()){alert('Oturum kapanmış. Yeniden giriş yap.');return;}
  const sec=document.createElement('input');sec.type='file';sec.accept='.glb,model/gltf-binary';
  sec.addEventListener('change',async()=>{
    const f=sec.files[0],durum=document.querySelector('[data-model-durum="'+i+'"]');if(!f)return;
    try{
      if(f.size>25*1048576)throw new Error('dosya 25 MB\'tan büyük. CLO3D\'de çokgen sayısını ya da doku boyutunu düşürüp tekrar dışa aktar.');
      if(new TextDecoder().decode(await f.slice(0,4).arrayBuffer())!=='glTF')throw new Error('bu bir GLB dosyası değil. CLO3D\'de GLB biçimini seç.');
      yukleDurum(durum,'Yükleniyor…');
      const veri=await new Promise((ok,h)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=h;r.readAsDataURL(f);});
      const yol=await ghYolaYukle(veri,'assets/projects/'+tasarimSlug(i)+'/model-'+Date.now()+'.glb');
      TASARIMLAR[i].model=yol;const ki=document.querySelector('.dz-card[data-i="'+i+'"] input[data-f="model"]');if(ki)ki.value=yol;
      otomatikKaydet();yukleDurum(durum,'✓ Yüklendi. Yayınlayınca müzede görünür','ok');
    }catch(err){yukleDurum(durum,'Hata: '+err.message,'err');}
  });sec.click();
}
async function galeriYukle(i,files){
  if(!ghVar()){alert('Oturum kapanmış. Yeniden giriş yap.');return;}
  const card=document.querySelector('.dz-card[data-i="'+i+'"]');
  const durum=card&&card.querySelector('[data-galeri-durum="'+i+'"]');
  const slug=tasarimSlug(i);const list=Array.from(files);let ok=0;
  for(let n=0;n<list.length;n++){
    try{
      yukleDurum(durum,"("+(n+1)+"/"+list.length+") boyutlar üretiliyor…");
      const paket=await turevlerUret(list[n]);
      const path=await turevleriGonder(paket,"assets/projects/"+slug,"img",
        m=>yukleDurum(durum,"("+(n+1)+"/"+list.length+") "+m));
      TASARIMLAR[i].galeri=TASARIMLAR[i].galeri||[];
      TASARIMLAR[i].galeri.push({tip:"foto",src:path,b:true,wp:paket.wp,w:paket.w,h:paket.h,lq:paket.lq,
        cap:{tr:"",en:""},genis:false});ok++;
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
      <select class="dz-input" data-f="koleksiyon" aria-label="Koleksiyon">${KOLEKSIYONLAR.map(k=>`<option value="${esc(k.id)}"${k.id===d.koleksiyon?' selected':''}>${esc(k.ad.tr||k.id)}</option>`).join('')}</select>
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
    <div class="dz-altbaslik">ÇEKİM KREDİSİ (basın bunu şart koşar — boş bırakılan görünmez)</div>
    <div class="dz-grid">
      <input class="dz-input" data-f="kredi-foto" value="${esc(d.kredi&&d.kredi.foto)}" placeholder="Fotoğraf — isim / @kullanıcı">
      <input class="dz-input" data-f="kredi-model" value="${esc(d.kredi&&d.kredi.model)}" placeholder="Model — isim / @kullanıcı">
      <input class="dz-input" data-f="kredi-stil" value="${esc(d.kredi&&d.kredi.stil)}" placeholder="Stil / styling">
      <input class="dz-input" data-f="kredi-diger" value="${esc(d.kredi&&d.kredi.diger)}" placeholder="Ekip / diğer">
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
    <div class="dz-altbaslik">3B MODEL (müzede mankenin yerine sergilenir)</div>
    <input class="dz-input" data-f="model" value="${esc(d.model||'')}" placeholder="assets/projects/${esc(d.slug)}/model.glb — boşsa hazır kumaş form görünür">
    <div class="dz-drop">
      <p>CLO3D'den <b>GLB</b> olarak dışa aktar (dokular gömülü, en çok 25 MB) ve buradan yükle</p>
      <button class="dz-ekle" type="button" data-model-yukle="${i}">⬆ 3B model yükle</button>
      <div class="dz-yukle-durum" data-model-durum="${i}"></div>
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
    if(g.tip==='video')return `<div class="dz-gitem2" data-k="${k}">
        <div class="ust"><img class="dz-mini-thumb" src="${esc(g.poster||'')}" alt=""><span class="etiket">VİDEO</span><button data-mov="${k}" data-yon="-1" title="Yukarı">▲</button><button data-mov="${k}" data-yon="1" title="Aşağı">▼</button><button class="sil" data-sil="${k}" title="Sil">×</button></div>
        <div class="dz-grid"><input class="dz-input" data-gf="cap-tr" value="${esc(g.cap&&g.cap.tr)}" placeholder="Açıklama (TR)"><input class="dz-input" data-gf="cap-en" value="${esc(g.cap&&g.cap.en)}" placeholder="Caption (EN)"></div>
      </div>`;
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
  document.querySelectorAll('#dz-tasarimlar [data-model-yukle]').forEach(b=>b.addEventListener('click',()=>modelYukle(+b.dataset.modelYukle)));
  document.querySelectorAll('#dz-tasarimlar [data-galeri-yukle]').forEach(b=>b.addEventListener('click',()=>dosyaSec(true,f=>galeriYukle(+b.dataset.galeriYukle,f))));
  document.querySelectorAll('#dz-tasarimlar [data-kdrop]').forEach(z=>dropKur(z,false,f=>kapakYukle(+z.dataset.kdrop,f[0])));
  document.querySelectorAll('#dz-tasarimlar [data-gdrop]').forEach(z=>dropKur(z,true,f=>galeriYukle(+z.dataset.gdrop,f)));
  TASARIMLAR.forEach((d,i)=>dz_galeriDoldur(i));
}
function dz_tasarimGuncelle(e){
  const card=e.target.closest('.dz-card');const i=+card.dataset.i;const f=e.target.dataset.f;const v=e.target.value;
  if(f==='baslik-tr')TASARIMLAR[i].baslik.tr=v; else if(f==='baslik-en')TASARIMLAR[i].baslik.en=v;
  else if(f==='sezon')TASARIMLAR[i].sezon=v;
  else if(f==='koleksiyon'){TASARIMLAR[i].koleksiyon=v;dz_koleksiyonDoldur();indexDoldur();}
  else if(f==='slug')TASARIMLAR[i].slug=slugYap(v);
  else if(f==='model')TASARIMLAR[i].model=v.trim();
  else if(f==='kumas-tr')TASARIMLAR[i].kumas.tr=v; else if(f==='kumas-en')TASARIMLAR[i].kumas.en=v;
  else if(f==='konsept-tr')TASARIMLAR[i].konsept.tr=v; else if(f==='konsept-en')TASARIMLAR[i].konsept.en=v;
  else if(f==='konseptuzun-tr')TASARIMLAR[i].konseptUzun.tr=v; else if(f==='konseptuzun-en')TASARIMLAR[i].konseptUzun.en=v;
  else if(f==='teknik-tr')TASARIMLAR[i].teknik.tr=v; else if(f==='teknik-en')TASARIMLAR[i].teknik.en=v;
  else if(f==='kapak'){TASARIMLAR[i].kapak=v;TASARIMLAR[i].kapakB={};dz_kapakGuncelle(i);}
  else if(f.startsWith('kredi-')){TASARIMLAR[i].kredi=TASARIMLAR[i].kredi||{};TASARIMLAR[i].kredi[f.slice(6)]=v;}
  if(MUZE.hazir)MUZE.plakaYenile();
  galeriListesi();if(mod==='eser'&&aktifEser===i)doldurDetay(i);seoIcerikDoldur();
}
function dz_koleksiyonDoldur(){
  const wrap=document.getElementById('dz-koleksiyonlar');
  wrap.innerHTML=KOLEKSIYONLAR.map((k,i)=>`
    <div class="dz-card" data-ki="${i}">
      <h4>KOLEKSİYON ${i+1} — ${esc(koleksiyonTasarimlari(k.id).length)} tasarım</h4>
      <button class="dz-mini-sil" data-kolsil="${i}" title="Sil" aria-label="Koleksiyonu sil">×</button>
      <div class="dz-grid">
        <input class="dz-input" data-kf="ad-tr" value="${esc(k.ad.tr)}" placeholder="Koleksiyon adı (TR)">
        <input class="dz-input" data-kf="ad-en" value="${esc(k.ad.en)}" placeholder="Collection name (EN)">
        <input class="dz-input" data-kf="sezon" value="${esc(k.sezon)}" placeholder="Sezon (örn. FW25)">
        <input class="dz-input" data-kf="id" value="${esc(k.id)}" placeholder="Link adı (örn. fw25)">
        <textarea class="dz-area" data-kf="not-tr" placeholder="Koleksiyon notu (TR)">${esc(k.not.tr)}</textarea>
        <textarea class="dz-area" data-kf="not-en" placeholder="Collection note (EN)">${esc(k.not.en)}</textarea>
      </div>
      <label class="dz-not" style="display:block;margin-top:12px">Koleksiyon kapak fotoğrafı
      <input class="dz-input" data-kf="kapak" value="${esc(k.kapak||'')}" placeholder="Fotoğraf yolu veya https://..." style="margin-top:6px"></label>
      <button class="dz-ekle" type="button" data-kol-yukle="${i}">⬆ Fotoğraf yükle</button><div class="dz-yukle-durum" data-kol-durum="${i}"></div>
    </div>`).join('')||'<span class="dz-not">Koleksiyon yok. Tasarım eklendiğinde sezonundan otomatik oluşur.</span>';
  wrap.querySelectorAll('.dz-input,.dz-area').forEach(el=>el.addEventListener('input',dz_koleksiyonGuncelle));
  wrap.querySelectorAll('[data-kol-yukle]').forEach(b=>b.addEventListener('click',()=>dosyaSec(false,f=>dz_koleksiyonKapak(+b.dataset.kolYukle,f[0]))));
  wrap.querySelectorAll('[data-kolsil]').forEach(b=>b.addEventListener('click',()=>dz_koleksiyonSil(+b.dataset.kolsil)));
}
function dz_koleksiyonGuncelle(e){
  const i=+e.target.closest('.dz-card').dataset.ki,f=e.target.dataset.kf,v=e.target.value,k=KOLEKSIYONLAR[i];
  if(!k)return;
  if(f==='ad-tr')k.ad.tr=v; else if(f==='ad-en')k.ad.en=v;
  else if(f==='sezon')k.sezon=v;
  else if(f==='id'){const eskiId=k.id,yeni=slugYap(v)||eskiId;
    if(yeni!==eskiId&&!KOLEKSIYONLAR.some(x=>x.id===yeni)){
      TASARIMLAR.forEach(t=>{if(t.koleksiyon===eskiId)t.koleksiyon=yeni;});k.id=yeni;}}
  else if(f==='kapak'){k.kapak=v.trim();k.kapakB={};kapakDoldur();return;}
  else if(f==='not-tr')k.not.tr=v; else if(f==='not-en')k.not.en=v;
  dz_tasarimlarDoldur();indexDoldur();seoIcerikDoldur();
}
async function dz_koleksiyonKapak(i,file){
  if(!ghVar()){alert('Oturum kapanmış. Yeniden giriş yap.');return;}
  const k=KOLEKSIYONLAR[i],durum=document.querySelector('[data-kol-durum="'+i+'"]');
  try{
    yukleDurum(durum,'Boyutlar üretiliyor…');
    const paket=await turevlerUret(file);
    k.kapak=await turevleriGonder(paket,'assets/projects/koleksiyon-'+slugYap(k.id),'cover',m=>yukleDurum(durum,m));
    k.kapakB={b:true,wp:paket.wp,w:paket.w,h:paket.h,lq:paket.lq};
    document.querySelector('.dz-card[data-ki="'+i+'"] [data-kf="kapak"]').value=k.kapak;
    kapakDoldur();otomatikKaydet();yukleDurum(durum,'✓ Yüklendi','ok');
  }catch(err){yukleDurum(durum,'Hata: '+err.message,'err');}
}
function dz_koleksiyonSil(i){
  const k=KOLEKSIYONLAR[i];if(!k)return;
  const sayi=koleksiyonTasarimlari(k.id).length;
  if(KOLEKSIYONLAR.length<2){alert('En az bir koleksiyon kalmalı.');return;}
  if(sayi&&!confirm('Bu koleksiyondaki '+sayi+' tasarım ilk koleksiyona taşınacak. Devam?'))return;
  const hedef=KOLEKSIYONLAR.find(x=>x.id!==k.id).id;
  TASARIMLAR.forEach(t=>{if(t.koleksiyon===k.id)t.koleksiyon=hedef;});
  KOLEKSIYONLAR.splice(i,1);
  dz_koleksiyonDoldur();dz_tasarimlarDoldur();indexDoldur();otomatikKaydet();
}
document.getElementById('dz-kol-ekle').addEventListener('click',()=>{
  let n=KOLEKSIYONLAR.length+1,id='koleksiyon-'+n;
  while(KOLEKSIYONLAR.some(k=>k.id===id)){n++;id='koleksiyon-'+n;}
  KOLEKSIYONLAR.push({id,ad:{tr:'Yeni Koleksiyon',en:'New Collection'},sezon:'',not:{tr:'',en:''},kapak:'',kapakB:{}});
  dz_koleksiyonDoldur();dz_tasarimlarDoldur();indexDoldur();otomatikKaydet();
});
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
  dz_koleksiyonDoldur();
  document.getElementById('dz-ad').value=KISI.ad;document.getElementById('dz-soyad').value=KISI.soyad;
  document.getElementById('dz-rol-tr').value=KISI.rol.tr;document.getElementById('dz-rol-en').value=KISI.rol.en;
  document.getElementById('dz-bio-tr').value=CV.bio.tr;document.getElementById('dz-bio-en').value=CV.bio.en;
  document.getElementById('dz-skills-tr').value=CV.skills.map(x=>x.tr||'').join(', ');
  document.getElementById('dz-skills-en').value=CV.skills.map(x=>x.en||'').join(', ');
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
function dz_skillsGuncelle(){
  const tr=document.getElementById('dz-skills-tr').value.split(',').map(x=>x.trim()).filter(Boolean);
  const en=document.getElementById('dz-skills-en').value.split(',').map(x=>x.trim());
  /* grup başlığı yetenekle birlikte korunur */
  const eski=CV.skills;CV.skills=tr.map((t,i)=>{const o=eski.find(x=>x.tr===t)||(tr.length===eski.length?eski[i]:null);return {tr:t,en:(en[i]&&en[i].trim())||t,...(o&&o.grup?{grup:o.grup}:{})};});
  cvDoldur();seoIcerikDoldur();
}
document.getElementById('dz-skills-tr').addEventListener('input',dz_skillsGuncelle);
document.getElementById('dz-skills-en').addEventListener('input',dz_skillsGuncelle);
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
function panelKapat(){document.getElementById('duzenle').classList.remove('acik');document.documentElement.style.overflow='';galeriListesi();cvDoldur();document.getElementById('duzenle-btn').focus();}
document.querySelector('#duzenle .sf-kapat').addEventListener('click',panelKapat);
document.getElementById('duzenle').addEventListener('keydown',e=>{if(e.key==='Escape')panelKapat();});

/* Paneldeki HER değişiklikte otomatik kaydet (metin + dosya) */
document.getElementById('duzenle').addEventListener('input',otomatikKaydet);
document.getElementById('duzenle').addEventListener('change',otomatikKaydet);

/* Çıkış / değişiklikleri sıfırla */
document.getElementById('dz-kilitle').addEventListener('click',()=>{
  cikisYap();
});
document.getElementById('dz-sifirla').addEventListener('click',()=>{
  if(confirm('Bu cihazdaki TÜM düzenlemeler silinip varsayılana dönülsün mü?\n(Yayındaki site etkilenmez.)')){
    try{localStorage.removeItem(KAYIT_ANAHTAR);}catch(e){}
    location.reload();
  }
});

function dz_veriBlogu(){
  return `let KISI=${JSON.stringify(KISI)};\nlet KOLEKSIYONLAR=${JSON.stringify(KOLEKSIYONLAR)};\nlet TASARIMLAR=${JSON.stringify(TASARIMLAR)};\nconst PODYUM=${JSON.stringify(PODYUM)};\nlet CV=${JSON.stringify(CV)};\nconst DIL=${JSON.stringify(DIL)};\nlet SITE_SURUM=${Date.now()};`;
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
  return html.slice(0,si)+dz_veriBlogu().replace(/<\/(script)/gi,'<\\/$1')+'\n'+html.slice(ei);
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
/* ============================================================================
   STATİK SEO SAYFALARI
   Yayınla'ya basınca her tasarım için gerçek bir /works/<slug>/index.html,
   /works/, /about/, /contact/ ve sitemap.xml üretilir. Bunlar JS'siz de
   okunabilen, 200 dönen, taranabilir sayfalardır — arama motoru ve paylaşım
   botları için asıl içerik buradadır.
   ============================================================================ */
function st_kok(){return siteKoku()+'/';}
/* Her sayfa iki dilde üretilir: Türkçesi /works/…, İngilizcesi /en/works/… */
const st_yer=()=>dil==='en'?'en/':'';
function st_bag(){return st_kok()+st_yer();}
const ST={tr:{isler:'İşler',tum:'Tüm tasarımlar',kumas:'Kumaş',kapak:'kapak fotoğrafı',kumasG:'Kumaş görseli',foto:'Fotoğraf',model:'Model',stil:'Stil',diger:'Ekip',gorsel:'Görseller',sonraki:'Sonraki tasarım',kol:'Koleksiyon',menu:'Ana menü',rol:'Moda tasarımcısı, İzmir',deneyim:'Deneyim ve eğitim',yetenek:'Yetenekler',
    yaz:'İşbirliği, staj ve proje talepleri için doğrudan yazabilirsin.',yazK:'Mert Vergili ile iletişime geç: işbirliği, staj ve proje talepleri.',isTanim:'Mert Vergili’nin kalıp ve drape odaklı tasarım arşivi.'},
  en:{isler:'Work',tum:'All designs',kumas:'Fabric',kapak:'cover photo',kumasG:'Fabric image',foto:'Photography',model:'Model',stil:'Styling',diger:'Team',gorsel:'Images',sonraki:'Next design',kol:'Collection',menu:'Main menu',rol:'Fashion designer, Izmir',deneyim:'Experience and education',yetenek:'Skills',
    yaz:'Write to me directly about collaborations, internships and projects.',yazK:'Get in touch with Mert Vergili about collaborations, internships and projects.',isTanim:'Designs by Mert Vergili, built on patternmaking and draping.'}};
const S_=k=>ST[dil][k];
const st_kumasUrl=i=>st_kok()+yerTutucu(i).slice(yerTutucu(i).indexOf('assets/'));
const st_kumas=i=>`<img loading="lazy" src="${st_esc(st_kumasUrl(i))}" width="1200" height="1500" alt="" />`;
function st_mutlak(u){
  if(!u||!u.trim())return '';
  u=u.trim();
  if(/^https?:\/\//.test(u)||u.startsWith('data:'))return u;
  return st_kok()+u.replace(/^\.?\//,'');
}
const st_esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
/* Statik sayfalarda da srcset/WebP kullan (çekirdekteki kuralın aynısı) */
function st_resim(src,meta,o){
  o=o||{};meta=meta||{};
  const m=st_mutlak(src);if(!m)return '';
  const kok=/^(.*)-(\d+)\.(jpe?g|png|webp)$/i.exec(m);
  const oran=(meta.w&&meta.h)?` width="${meta.w}" height="${meta.h}"`:'';
  const ortak=`${o.sinif?` class="${o.sinif}"`:''} loading="${o.oncelik?'eager':'lazy'}" decoding="async" alt="${st_esc(o.alt||'')}"${oran}`;
  if(!(meta.b&&kok))return `<img src="${st_esc(m)}"${ortak} />`;
  const ss=u=>[400,900,1600].map(w=>kok[1]+'-'+w+'.'+u+' '+w+'w').join(', ');
  const sizes=o.sizes||'(max-width:640px) 100vw, 800px';
  const img=`<img src="${st_esc(m)}" srcset="${st_esc(ss('jpg'))}" sizes="${st_esc(sizes)}"${ortak} />`;
  if(!meta.wp)return img;   // .webp üretilmediyse <picture> kurma: 404'te <img>'e düşmez
  return `<picture><source type="image/webp" srcset="${st_esc(ss('webp'))}" sizes="${st_esc(sizes)}" />${img}</picture>`;
}

/* Tüm statik sayfaların paylaştığı kabuk — tek yerde, tutarlı */
function st_kabuk(o){
  const kapak=o.gorsel||(st_kok()+'og-cover.jpg');
  return `<!DOCTYPE html>
<html lang="${dil}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<script src="${st_kok()}gir.js"><\/script>
<title>${st_esc(o.baslik)}</title>
<meta name="description" content="${st_esc(o.aciklama)}" />
<meta name="theme-color" content="#F3F3F2" />
<link rel="canonical" href="${st_esc(o.url)}" />
${[['tr',''],['en','en/'],['x-default','']].map(x=>`<link rel="alternate" hreflang="${x[0]}" href="${st_esc(st_kok()+x[1]+o.url.slice(st_bag().length))}" />`).join('\n')}
<link rel="icon" href="${st_kok()}assets/icon.svg" />
<link rel="apple-touch-icon" href="${st_kok()}apple-touch-icon.png" />
<meta property="og:type" content="${o.ogTip||'website'}" />
<meta property="og:title" content="${st_esc(o.baslik)}" />
<meta property="og:description" content="${st_esc(o.aciklama)}" />
<meta property="og:url" content="${st_esc(o.url)}" />
<meta property="og:image" content="${st_esc(kapak)}" />
<meta property="og:locale" content="${dil==='tr'?'tr_TR':'en_US'}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${st_esc(o.baslik)}" />
<meta name="twitter:description" content="${st_esc(o.aciklama)}" />
<meta name="twitter:image" content="${st_esc(kapak)}" />
${o.ld?`<script type="application/ld+json">${String(o.ld).split('<').join(String.fromCharCode(92)+'u003c')}<\/script>`:''}
<link rel="stylesheet" href="${st_kok()}stil.css" />
<style>
 main{padding:clamp(36px,6vw,90px) var(--kenar) 90px}
 h1{font-size:clamp(2.8rem,8vw,7rem);line-height:.92;letter-spacing:-.045em}
 h2{font-size:clamp(1.5rem,2.4vw,2.2rem);letter-spacing:-.025em;margin-top:64px;padding-top:18px;border-top:1px solid var(--murekkep)}
 h2+p{margin-top:16px;max-width:64ch;white-space:pre-line}
 .sezon,.meta,.kredi,.kart .k,.kart .s,.akis figcaption,.satir .y{color:var(--soluk)}
 .meta,.kredi{margin-top:16px}.kredi{display:flex;flex-wrap:wrap;gap:4px 22px}
 .kart img{filter:none}
 .ozet{margin-top:24px;font-size:clamp(1.15rem,1.8vw,1.5rem);line-height:1.4;max-width:46ch}
 .kapak{margin-top:40px;width:100%;max-width:900px;height:auto}
 .akis,.kartlar{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:28px;margin-top:28px}
 .akis img,.kart img,.kart svg{width:100%;height:auto}
 .kart{text-decoration:none}.kart img{aspect-ratio:4/5;object-fit:cover}
 .kart span{display:block}.kart .s{margin-top:12px}.kart .a{font-size:1.4rem;font-weight:600;letter-spacing:-.02em}
 .satir{display:grid;grid-template-columns:140px 1fr;gap:4px 24px;padding:16px 0;border-bottom:1px solid var(--hat)}
 .rozet{display:flex;flex-wrap:wrap;gap:6px 26px;margin-top:20px;font-size:1.15rem}
 .baglar{display:grid;gap:12px;margin-top:28px;font-size:1.3rem;font-weight:600}
 .alt{display:flex;flex-wrap:wrap;gap:8px 24px;margin-top:80px;padding-top:20px;border-top:1px solid var(--murekkep)}
</style>
</head>
<body>
<header id="ust">
  <a id="logo" href="${st_bag()}">${st_esc(cev(CV.ad))}</a>
  <nav id="ana-menu" aria-label="${S_('menu')}"><a href="${st_bag()}works/">${S_('isler')}</a><a href="${st_bag()}museum/">${st_esc(T('muze'))}</a><a href="${st_bag()}about/">${st_esc(T('hakkimda'))}</a><a href="${st_bag()}contact/">${st_esc(T('iletisim'))}</a></nav>
</header>
<main>
${o.govde}
<div class="alt">
  <span>© ${new Date().getFullYear()} ${st_esc(cev(CV.ad))}</span>
  <a href="${st_bag()}works/">${S_('tum')}</a>
  <a href="${st_bag()}about/">${st_esc(T('hakkimda'))}</a>
  <a href="${st_bag()}contact/">${st_esc(T('iletisim'))}</a>
</div>
</main>
</body>
</html>`;
}

/* Tek tasarım sayfası */
function st_eserSayfa(d,i){
  const ad=cev(d.baslik)||('Design '+(i+1));
  const slug=d.slug||('design-'+(i+1));
  const url=st_bag()+'works/'+encodeURIComponent(slug)+'/';
  const kapak=st_mutlak(d.kapak)||'';
  const ozet=cev(d.konsept).trim();
  const foto=(d.galeri||[]).filter(g=>g.tip==='foto'&&g.src&&g.src.trim());
  const ld=JSON.stringify({"@context":"https://schema.org","@type":"CreativeWork",
    name:ad,headline:ad+' — '+donem(d),description:ozet.slice(0,300),genre:'Fashion design',
    inLanguage:dil,material:cev(d.kumas)||undefined,image:kapak||st_kumasUrl(i),url,
    creator:{"@type":"Person",name:cev(CV.ad),jobTitle:'Fashion Designer',url:st_kok()}});
  let g='';
  g+=`<div class="sezon">${st_esc(donem(d))}</div>`;
  g+=`<h1>${st_esc(ad)}</h1>`;
  const kol=koleksiyon(d.koleksiyon);
  const kum=cev(d.kumas);
  g+=`<div class="meta">${kum?S_('kumas')+': '+st_esc(kum)+(kol?' &nbsp;·&nbsp; ':''):''}`+
     (kol?`<a href="${st_bag()}collections/${encodeURIComponent(kol.id)}/">${st_esc(cev(kol.ad)||kol.sezon)}</a>`:'')+
     '</div>';
  if(ozet)g+=`<p class="ozet">${st_esc(ozet)}</p>`;
  if(kapak)g+=st_resim(d.kapak,Object.assign({},d.kapakB,{b:d.kapakB&&d.kapakB.b}),
    {sinif:'kapak',alt:ad+', '+S_('kapak'),oncelik:true,sizes:'(max-width:900px) 100vw, 900px'});
  else g+=`<img class="kapak" src="${st_esc(st_kumasUrl(i))}" width="1200" height="1500" alt="" /><p class="meta">${S_('kumasG')}</p>`;
  const kr=d.kredi||{};
  const krEt={foto:S_('foto'),model:S_('model'),stil:S_('stil'),diger:S_('diger')};
  const krPar=Object.keys(krEt).filter(a=>kr[a]&&kr[a].trim()).map(a=>`<span>${krEt[a]}: <b>${st_esc(kr[a].trim())}</b></span>`);
  if(krPar.length)g+=`<div class="kredi">${krPar.join('')}</div>`;
  const uzun=cev(d.konseptUzun).trim();
  if(uzun)g+=`<h2>${T('hikaye')}</h2><p>${st_esc(uzun)}</p>`;
  const tek=cev(d.teknik).trim();
  if(tek)g+=`<h2>${T(d.ust?'yapilis':'teknik')}</h2><p>${st_esc(tek)}</p>`;
  const lk=kardesler(d.slug);if(lk.length)g+=`<h2>${T('looklar')}</h2><div class="kartlar">`+lk.map(x=>`<a class="kart" href="${st_bag()}works/${encodeURIComponent(x.t.slug)}/">${st_resim(x.t.kapak,x.t.kapakB,{alt:'',sizes:'(max-width:640px) 50vw, 260px'})}<span class="a">${st_esc(cev(x.t.baslik))}</span></a>`).join('')+'</div>';
  if(foto.length){
    g+=`<h2>${S_('gorsel')}</h2><div class="akis">`;
    foto.forEach(f=>{const c=cev(f.cap);
      g+=`<figure>${st_resim(f.src,f,{alt:cev(f.alt)||c||ad,sizes:'(max-width:640px) 100vw, 380px'})}${c?`<figcaption>${st_esc(c)}</figcaption>`:''}</figure>`;});
    g+=`</div>`;
  }
  const sj=sonrakiIs(i),s=TASARIMLAR[sj],sl=s.slug||('design-'+(sj+1));
  if(TASARIMLAR.length>1)g+=`<h2>${S_('sonraki')}</h2><div class="kartlar"><a class="kart" href="${st_bag()}works/${encodeURIComponent(sl)}/">`+
    (st_mutlak(s.kapak)?`<img loading="lazy" src="${st_esc(st_mutlak(s.kapak))}" alt="" />`:st_kumas(sj))+
    `<span class="s">${st_esc(donem(s))}</span><span class="a">${st_esc(cev(s.baslik))}</span><span class="k">${st_esc(cev(s.kumas))}</span></a></div>`;
  return {path:st_yer()+'works/'+slug+'/index.html',content:st_kabuk({
    baslik:(d.ust?ad+', '+cev(TASARIMLAR[slugIndeksi(d.ust)].baslik):ad+' — '+donem(d))+' · '+cev(CV.ad),
    aciklama:ozet||(ad+', '+donem(d)+'. '+cev(CV.ad)+', '+S_('rol')+'.'),
    url,gorsel:kapak||st_kumasUrl(i),ogTip:'article',ld,govde:g})};
}

/* Tüm tasarımlar dizini */
function st_worksSayfa(){
  let g=`<h1>${S_('tum')}</h1>`+
    `<p class="ozet">${st_esc(cev(CV.bio))}</p>`;
  const bas=g.length;KOLEKSIYONLAR.forEach(k=>{
    const liste=koleksiyonTasarimlari(k.id);if(!liste.length)return;
    g+=`<h2><a href="${st_bag()}collections/${encodeURIComponent(k.id)}/">${st_esc(cev(k.ad)||k.sezon||k.id)}</a></h2><div class="kartlar">`;
    liste.forEach(x=>{
      const sl=x.t.slug||('design-'+(x.i+1)),kk=st_mutlak(x.t.kapak);
      g+=`<a class="kart" href="${st_bag()}works/${encodeURIComponent(sl)}/">`+
         (kk?st_resim(x.t.kapak,x.t.kapakB,{alt:'',sizes:'(max-width:640px) 50vw, 260px'}):st_kumas(x.i))+
         `<span class="s">${st_esc(donem(x.t))}</span><span class="a">${st_esc(cev(x.t.baslik))}</span><span class="k">${st_esc(cev(x.t.kumas))}</span></a>`;});
    g+='</div>';});
  return {liste:g.slice(bas),path:st_yer()+'works/index.html',content:st_kabuk({
    baslik:S_('isler')+' — '+cev(CV.ad)+' · '+S_('rol'),
    aciklama:S_('isTanim'),
    url:st_bag()+'works/',govde:g})};
}

/* Koleksiyon sayfası */
function st_koleksiyonSayfa(k){
  const liste=koleksiyonTasarimlari(k.id);
  const ad=cev(k.ad)||k.sezon||k.id;
  const not=cev(k.not).trim();
  const url=st_bag()+'collections/'+encodeURIComponent(k.id)+'/';
  const kap=koleksiyonKapagi(k);
  let g=`<div class="sezon">${S_('kol')}</div><h1>${st_esc(ad)}</h1>`;
  if(not)g+=`<p class="ozet">${st_esc(not)}</p>`;
  g+='<div class="kartlar">'+liste.map(x=>{
    const sl=x.t.slug||('design-'+(x.i+1)),kk=st_mutlak(x.t.kapak);
    return `<a class="kart" href="${st_bag()}works/${encodeURIComponent(sl)}/">`+
      (kk?st_resim(x.t.kapak,x.t.kapakB,{alt:'',sizes:'(max-width:640px) 50vw, 260px'}):st_kumas(x.i))+
      `<span class="s">${st_esc(donem(x.t))}</span><span class="a">${st_esc(cev(x.t.baslik))}</span>`+
      `<span class="k">${st_esc(cev(x.t.kumas))}</span></a>`;}).join('')+'</div>';
  const ld=JSON.stringify({"@context":"https://schema.org","@type":"CollectionPage",name:ad,description:not||(ad+' — '+cev(CV.ad)),url,
    hasPart:liste.map(x=>({"@type":"CreativeWork",name:cev(x.t.baslik),url:st_bag()+'works/'+encodeURIComponent(x.t.slug||('design-'+(x.i+1)))+'/'}))});
  return {path:st_yer()+'collections/'+k.id+'/index.html',content:st_kabuk({
    baslik:ad+' — '+S_('kol')+' · '+cev(CV.ad),
    aciklama:not||(ad+' — '+cev(CV.ad)+', '+S_('rol')+'.'),
    url,gorsel:st_mutlak(kap.src),ld,govde:g})};
}
/* Hakkımda */
function st_aboutSayfa(){
  let g=`<div class="sezon">${st_esc(cev(KISI.rol))}</div><h1>${st_esc(cev(CV.ad))}</h1>`+
        `<p class="ozet">${st_esc(cev(CV.bio))}</p>`;
  g+=`<h2>${S_('yetenek')}</h2>`+'<div class="rozet">'+CV.skills.map(x=>`<span>${st_esc(yetenekMetni(x))}</span>`).join('')+'</div>';
  g+=`<h2>${S_('deneyim')}</h2>`+CV.deneyim.map(x=>{
    const y=yilMetni(x);
    return `<div class="satir"><div class="y">${st_esc(y)}</div><div><h3>${st_esc((x[dil]||x.tr).b)}</h3>${doldurulmamis((x[dil]||x.tr).p)?'':`<p>${st_esc((x[dil]||x.tr).p)}</p>`}</div></div>`;}).join('');
  const ld=JSON.stringify({"@context":"https://schema.org","@type":"Person",name:cev(CV.ad),
    jobTitle:'Fashion Designer',description:cev(CV.bio),url:st_bag()+'about/',
    address:{"@type":"PostalAddress",addressLocality:'Izmir',addressCountry:'TR'},
    knowsAbout:CV.skills.map(x=>typeof x==='object'?(x.en||x.tr):x),
    sameAs:CV.iletisim.filter(c=>/^https?:/.test(c.link)).map(c=>c.link)});
  return {path:st_yer()+'about/index.html',content:st_kabuk({
    baslik:T('hakkimda')+' — '+cev(CV.ad)+' · '+S_('rol'),
    aciklama:cev(CV.bio).slice(0,300),url:st_bag()+'about/',ld,govde:g})};
}

/* İletişim */
function st_contactSayfa(){
  let g=`<h1>${st_esc(T('iletisim'))}</h1>`+
    `<p class="ozet">${S_('yaz')}</p><div class="baglar">`+
    CV.iletisim.map(c=>`<a href="${st_esc(c.link)}"${/^https?:/.test(c.link)?' target="_blank" rel="noopener"':''}>${st_esc(dil==='en'&&c.etiket==='E-posta'?'Email':c.etiket)} — ${st_esc(c.deger)}</a>`).join('')+
    '</div>';
  return {path:st_yer()+'contact/index.html',content:st_kabuk({
    baslik:T('iletisim')+' — '+cev(CV.ad)+' · '+S_('rol'),
    aciklama:S_('yazK'),
    url:st_bag()+'contact/',govde:g})};
}

/* Müze: 3B salon uygulamada açılır, bu sayfa önizleme ve arama içindir */
function st_muzeSayfa(){
  return {path:st_yer()+'museum/index.html',content:st_kabuk({
    baslik:T('muze')+' — '+cev(CV.ad),
    aciklama:T('muzeTanit'),url:st_bag()+'museum/',gorsel:st_kok()+'assets/salon/tanitim.jpg',
    govde:`<h1>${st_esc(T('muze'))}</h1><p class="ozet">${st_esc(T('muzeTanit'))}</p><a href="${st_kok()}?sayfa=muze${dil==='en'?'&lang=en':''}"><img class="kapak" src="${st_kok()}assets/salon/tanitim.jpg" width="1920" height="1080" alt="" /></a>`})};
}

/* İngilizce ana sayfa: arama ve paylaşım için; ziyaretçi uygulamanın İngilizcesine geçer */
function st_evSayfa(){const w=st_worksSayfa();
  return {path:st_yer()+'index.html',content:st_kabuk({baslik:cev(CV.ad)+' — Fashion designer, patternmaking and draping',aciklama:T('siteTanim'),url:st_bag(),
    govde:`<h1>${st_esc(cev(CV.ad))}</h1><p class="ozet">${st_esc(cev(CV.bio))}</p>`+w.liste})};}

function st_sitemap(){
  const bugun=new Date().toISOString().slice(0,10),k=st_kok();
  const gir=(y,p)=>['','en/'].map(d=>`  <url>\n    <loc>${k+d+y}</loc>\n`+[['tr',''],['en','en/'],['x-default','']].map(x=>`    <xhtml:link rel="alternate" hreflang="${x[0]}" href="${k+x[1]+y}" />\n`).join('')+`    <lastmod>${bugun}</lastmod>\n    <priority>${p}</priority>\n  </url>`).join('\n');
  const satir=[gir('','1.0'),gir('works/','0.9'),gir('museum/','0.9'),gir('about/','0.7'),gir('contact/','0.6')]
    .concat(KOLEKSIYONLAR.map(x=>gir('collections/'+encodeURIComponent(x.id)+'/','0.85')))
    .concat(TASARIMLAR.map((d,i)=>gir('works/'+encodeURIComponent(d.slug||('design-'+(i+1)))+'/','0.8')));
  return {path:'sitemap.xml',content:'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+satir.join('\n')+'\n</urlset>\n'};
}

/* Yayınlanacak tüm dosyalar */
function st_tumDosyalar(indexHtml){
  const eski=dil,cik=[{path:'index.html',content:indexHtml}]; // her dil kendi klasörüne yazılır, panel hangi dilde açık olursa olsun
  try{['tr','en'].forEach(x=>{dil=x;
    cik.push(...TASARIMLAR.map((d,i)=>st_eserSayfa(d,i)),...KOLEKSIYONLAR.map(k=>st_koleksiyonSayfa(k)),st_worksSayfa(),st_aboutSayfa(),st_contactSayfa(),st_muzeSayfa());
    if(x==='en')cik.push(st_evSayfa());});
    cik.push(st_sitemap());return cik.map(x=>({path:x.path,content:x.content}));}finally{dil=eski;}
}

/* ---- Git Data API: hepsini TEK atomik commit'te gönder ---- */
function st_b64(s){return btoa(unescape(encodeURIComponent(s)));}
async function st_commit(dosyalar,mesaj,ilerle){
  const R='/repos/'+GH_OWNER+'/'+GH_REPO;
  ilerle&&ilerle('Dal okunuyor…');
  const ref=await ghApi(R+'/git/ref/heads/'+GH_BRANCH);
  const son=await ghApi(R+'/git/commits/'+ref.object.sha);
  const agac=[];
  for(let i=0;i<dosyalar.length;i++){
    ilerle&&ilerle('Dosya '+(i+1)+'/'+dosyalar.length+' hazırlanıyor…');
    const blob=await ghApi(R+'/git/blobs',{method:'POST',
      body:JSON.stringify({content:st_b64(dosyalar[i].content),encoding:'base64'})});
    agac.push({path:dosyalar[i].path,mode:'100644',type:'blob',sha:blob.sha});
  }
  ilerle&&ilerle('Commit oluşturuluyor…');
  const tree=await ghApi(R+'/git/trees',{method:'POST',
    body:JSON.stringify({base_tree:son.tree.sha,tree:agac})});
  const commit=await ghApi(R+'/git/commits',{method:'POST',
    body:JSON.stringify({message:mesaj,tree:tree.sha,parents:[ref.object.sha]})});
  await ghApi(R+'/git/refs/heads/'+GH_BRANCH,{method:'PATCH',
    body:JSON.stringify({sha:commit.sha})});
  return commit.sha;
}

/* ---- Doğrudan GitHub'a yayınla: uygulama + statik SEO sayfaları + sitemap ---- */
async function dz_yayinla(){
  const btn=document.getElementById('dz-yayinla'),durum=document.getElementById('dz-yayin-durum');
  if(!ghVar()){durum.textContent='Oturum kapanmış. Yeniden giriş yap.';durum.className='dz-not err';return;}
  btn.disabled=true;const eskiMetin=btn.textContent;btn.textContent='YAYINLANIYOR…';
  const bildir=m=>{durum.textContent=m;durum.className='dz-not';};
  bildir('index.html hazırlanıyor…');
  try{
    const indexHtml=dz_veriGom(await dz_kaynakHtml());
    const dosyalar=st_tumDosyalar(indexHtml);
    const sha=await st_commit(dosyalar,'Panel: içerik + statik sayfalar güncellendi',bildir);
    durum.textContent='✓ Yayınlandı ('+dosyalar.length+' dosya, '+sha.slice(0,7)+'). GitHub Pages 1-2 dakika içinde güncellenir.';
    durum.className='dz-not ok';toast('Yayınlandı','ok');
  }catch(err){durum.textContent='Yayınlanamadı — '+err.message;durum.className='dz-not err';toast('Yayınlanamadı','hata');}
  finally{btn.disabled=false;btn.textContent=eskiMetin;}
}
document.getElementById('dz-indir').addEventListener('click',dz_indir);
document.getElementById('dz-yayinla').addEventListener('click',dz_yayinla);

/* ===== Çekirdeğe açılan arayüz ===== */
(function(){
  const bol=document.getElementById('dz-yedek-bolum'),not=document.getElementById('dz-yedek-not');
  let ham=null;try{ham=localStorage.getItem(KAYIT_YEDEK);}catch(e){}
  if(!ham)return;
  bol.style.display='';not.style.display='';
  document.getElementById('dz-yedek-geri').addEventListener('click',()=>{
    if(!confirm('Yedekteki taslak yüklensin mi? Şu anki panel içeriği bununla değişir.'))return;
    try{localStorage.setItem(KAYIT_ANAHTAR,ham);location.reload();}
    catch(e){alert('Geri yüklenemedi: '+e.message);}
  });
  document.getElementById('dz-yedek-sil').addEventListener('click',()=>{
    if(!confirm('Yedek kalıcı olarak silinsin mi?'))return;
    try{localStorage.removeItem(KAYIT_YEDEK);}catch(e){}
    bol.style.display='none';not.style.display='none';
  });
})();
/* ===== Giriş kapısı ===== */
let yetkili=false,_bosta=0;
const giris=document.getElementById('dz-giris'),gAn=document.getElementById('dz-giris-anahtar'),gDu=document.getElementById('dz-giris-durum');
function girisYaz(m,hata){gDu.textContent=m||'';gDu.className=hata?'hata':'';}
function girisAc(m){giris.classList.add('acik');document.documentElement.style.overflow='hidden';girisYaz(m,!!m);gAn.focus();}
function girisKapat(){giris.classList.remove('acik');document.documentElement.style.overflow='';gAn.value='';girisYaz('');}
function cikisYap(){yetkili=false;ghTokenKaydet('');location.replace(location.pathname);}
/* GitHub'a sorar: bu anahtar bu depoya yazabilir mi? */
async function yetkiSor(){
  const r=await ghTest();
  if(!(r&&r.full_name===GH_OWNER+'/'+GH_REPO&&r.permissions&&r.permissions.push===true))throw new Error('yetki');
  return r;
}
function bostaSay(){clearTimeout(_bosta);if(yetkili)_bosta=setTimeout(cikisYap,30*60*1000);} // 30 dk hareketsizlikte çıkış
['pointerdown','keydown'].forEach(o=>document.addEventListener(o,bostaSay,{passive:true}));
function panelAc(){
  document.getElementById('dz-gh-durum').textContent='GitHub bağlı.';
  duzenlemePaneliDoldur();document.getElementById('duzenle').classList.add('acik');document.documentElement.style.overflow='hidden';document.querySelector('#duzenle .sf-kapat').focus();bostaSay();
}
document.getElementById('dz-giris-form').addEventListener('submit',async e=>{
  e.preventDefault();const b=document.getElementById('dz-giris-gir'),t=gAn.value.trim();if(!t)return;
  b.disabled=true;girisYaz('GitHub kontrol ediyor…');ghTokenKaydet(t);
  try{await yetkiSor();yetkili=true;girisKapat();veriYukle();migrasyon();dilUygula();panelAc();}
  catch(h){yetkili=false;ghTokenKaydet('');girisYaz(/^(401|403|404)|yetki/.test(h.message)?'Bu anahtarın siteyi değiştirme yetkisi yok.':'GitHub\'a ulaşılamadı. Bağlantını kontrol edip yeniden dene.',true);gAn.select();}
  finally{b.disabled=false;}
});
document.getElementById('dz-giris-vazgec').addEventListener('click',girisKapat);
giris.addEventListener('keydown',e=>{if(e.key==='Escape')girisKapat();});
window.PANEL={async ac(){
  if(window.top!==window.self||!window.isSecureContext)return; // çerçeve içinde ya da şifresiz bağlantıda açılmaz
  if(yetkili&&ghVar()){panelAc();return;}
  if(!ghVar()){girisAc();return;}
  try{await yetkiSor();yetkili=true;panelAc();}
  catch(h){yetkili=false;ghTokenKaydet('');girisAc('Oturumun süresi dolmuş. Yeniden giriş yap.');}
},onizle:st_tumDosyalar};
})();
