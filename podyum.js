/* PODYUM: tasarım sayfasında kaydırdıkça arkadaki look öne yürür, tıklayınca look'un kendi sayfası açılır.
   İçerik index.html'deki PODYUM listesinden gelir; doldurDetay her çizimde PODYUM_EK'i çağırır. */
const PODYUM_EK=(function(){
  const duz=azHareket;let pod=null,sahne,ad,fig=[],on=-1,bekle=0,boy=null;
  const goz=new ResizeObserver(olc);
  function kur(i){
    goz.disconnect();pod=null;boy=null;on=-1;
    const akis=$('detay').querySelector('.d-akis');
    if(yak){yak.disconnect();yak=null;}const tek=PODYUM.lookler.findIndex(l=>l.tasarim===TASARIMLAR[i].slug);
    gecis=null;if(akis&&tek>=0){donKur(akis,tek);provaKur(akis,PODYUM.lookler[tek]);return;}
    if(!akis||TASARIMLAR[i].slug!==PODYUM.tasarim||!PODYUM.lookler.length)return;
    pod=document.createElement('section');pod.id='podyum';pod.classList.toggle('duz',duz);
    pod.style.setProperty('--n',PODYUM.lookler.length);pod.setAttribute('aria-label',cev(TASARIMLAR[i].baslik));
    pod.innerHTML=`<div id="pd-sahne"><div id="pd-yazi"><p id="pd-ad" aria-live="polite">${esc(PODYUM.lookler[0].ad)}</p><a class="dugme" id="pd-git" href="#">${T('podyumBak')}</a><nav id="pd-no" aria-label="${esc(T('looklar'))}">${PODYUM.lookler.map((l,n)=>`<a href="${esc(tasarimUrl(slugIndeksi(l.tasarim)))}" data-n="${n}" aria-label="${esc(l.ad)}">${n+1}</a>`).join('')}</nav></div><div id="pd-figur">`+
      PODYUM.lookler.map((l,n)=>`<a class="pd-f" href="${esc(tasarimUrl(slugIndeksi(l.tasarim)))}" data-n="${n}" aria-label="${esc(l.ad)}, ${esc(T('podyumBak'))}"><img src="${l.src}-800.webp" srcset="${l.src}-800.webp ${Math.round(l.w*800/l.h)}w, ${l.src}-1500.webp ${l.w}w" sizes="(max-width:820px) 60vw, 42vh" width="${l.w}" height="${l.h}" fetchpriority="low" decoding="async" draggable="false" alt="">${duz?`<span>${esc(l.ad)}</span>`:''}</a>`).join('')+'</div></div>';
    akis.after(pod);
    sahne=$('pd-sahne');ad=$('pd-ad');fig=[...$('pd-figur').children];
    fig.forEach(a=>{const im=a.firstElementChild,g=()=>a.classList.add('geldi');if(im.complete)g();else im.addEventListener('load',g);});
    fig.forEach((a,n)=>{a.addEventListener('click',e=>{if(yeniSekme(e))return;e.preventDefault();in_(n);});
      a.addEventListener('focus',()=>{if(!duz&&a.matches(':focus-visible')&&n!==on)scrollTo(0,pod.getBoundingClientRect().top+scrollY-66+n*adim());});});
    $('pd-no').addEventListener('click',e=>{const a=e.target.closest('a');if(!a||yeniSekme(e))return;e.preventDefault();in_(+a.dataset.n);});
    $('pd-git').addEventListener('click',e=>{if(yeniSekme(e))return;e.preventDefault();in_(Math.max(0,on));});
    goz.observe(sahne);olc();
  }
  /* 3B: look'u parmakla ya da fareyle çevirme. Kod ve model, bölüm ekrana yaklaşınca iner */
  let yak=null;
  function donKur(akis,n0){
    if(!PODYUM.lookler[n0].model)return;
    const b=document.createElement('section');b.id='don';b.setAttribute('aria-label',T('ucB'));let su=0;
    b.innerHTML=`<div id="don-kutu" tabindex="0" role="img"><img width="900" height="1200" alt="" decoding="async" loading="lazy" draggable="false"><i></i></div><p id="don-ipucu">${esc(T('muzeCevir'))}</p>`;
    akis.before(b);const k=b.firstElementChild,im=k.firstElementChild,ip=b.lastElementChild;
    const olcek=()=>k.style.setProperty('--o',2.42/Math.max(2.42,2.15*k.clientHeight/Math.max(1,k.clientWidth)));
    const sec=n=>{su=n;im.src=PODYUM.lookler[n].on;k.setAttribute('aria-label',PODYUM.lookler[n].ad+', '+T('muzeCevir'));olcek();};
    const ac=()=>{ip.textContent=T('muzeCevir');(window.LOOK3D?Promise.resolve():betikYukle('look3d.js?v=2')).then(()=>LOOK3D.goster(k,su)).catch(()=>k.classList.add('hata')).then(()=>{if(k.classList.contains('hata'))ip.textContent=T('ucBYok');});};
    k.addEventListener('keydown',e=>{const y=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(y&&window.LOOK3D){e.preventDefault();LOOK3D.cevir(y);}});
    sec(n0);addEventListener('resize',olcek);
    yak=new IntersectionObserver(e=>{if(e.some(q=>q.isIntersecting)){yak.disconnect();olcek();ac();}},{rootMargin:'60% 0px'});yak.observe(k);
  }
  /* PROVA: aynı kadrajdaki prova fotoğrafının üstüne, kaydırdıkça yukarıdan aşağı bitmiş kıyafet iner */
  let gecis=null,gBekle=0;
  function provaKur(akis,l){
    if(!l.prova)return;
    const b=document.createElement('section');b.id='prova';b.classList.toggle('duz',duz);b.setAttribute('aria-label',T('provaAd')+', '+l.ad);
    const im=(h,alt)=>`<img src="${l.prova}-${h}-700.webp" srcset="${l.prova}-${h}-700.webp 700w, ${l.prova}-${h}-1260.webp 1260w" sizes="(max-width:820px) 90vw, 70vh" width="700" height="1000" loading="lazy" decoding="async" draggable="false" alt="${esc(l.ad+', '+T(alt))}">`;
    b.innerHTML=`<div id="pr-sahne"><p id="pr-ad" aria-hidden="true"><span>${esc(T('provaAd'))}</span><span>${esc(l.ad)}</span></p><div id="pr-kare">${im('a','provaAlt')}${im('b','bitmisAlt')}</div></div>`;
    akis.before(b);if(duz)return;gecis={b,s:b.firstElementChild,k:b.querySelector('#pr-kare')};gecisCiz();
  }
  function gecisCiz(){
    gBekle=0;if(!gecis||!gecis.b.isConnected)return;const {b,s,k}=gecis,yol=b.offsetHeight-s.offsetHeight;if(yol<=0)return;
    /* başta ve sonda kısa bir duraklama: iki hal de tek başına görülebilsin */
    const p=clamp(((66-b.getBoundingClientRect().top)/yol-.1)/.76,0,1);
    k.style.setProperty('--p',(p*100).toFixed(2)+'%');b.classList.toggle('bitti',p>.5);k.classList.toggle('arada',p>0&&p<1);
  }
  const gecisIste=()=>{if(!gBekle&&gecis)gBekle=requestAnimationFrame(gecisCiz);};
  addEventListener('scroll',gecisIste,{passive:true});addEventListener('resize',gecisIste);
  function in_(n){const j=slugIndeksi(PODYUM.lookler[n].tasarim);if(j>=0)git({tip:'eser',i:j},'push');}
  const adim=()=>(pod.offsetHeight-sahne.offsetHeight)/Math.max(1,fig.length-1);
  function olc(){if(!pod||duz||!sahne.offsetHeight)return;boy={g:sahne.clientWidth,y:sahne.clientHeight};ciz();}
  function ciz(){
    bekle=0;if(!boy||!pod||!pod.isConnected||!sahne.offsetHeight)return;
    const {g,y}=boy,dar=g<=820,son=fig.length-1;
    const ham=clamp((66-pod.getBoundingClientRect().top)/adim(),0,son),tam=Math.floor(ham),k=clamp((ham-tam-.16)/.68,0,1),p=tam+k*k*(3-2*k);
    /* tek kaçış noktalı basit perspektif: göz hizası ve kaçış noktası sabit, uzaklık d */
    const kx=g*(dar?.95:1.02),ky=y*(dar?.4:.36),ox=g*(dar?.45:.56),oy=y*.955,h=dar?y*.74:Math.min(y*.89,g*.72);
    fig.forEach((a,n)=>{const d=n-p,s=1/(1+(dar?.62:.52)*Math.max(d,-1.2)),x=kx+(ox-kx)*s,z=ky+(oy-ky)*s;
      a.style.height=h+'px';a.style.transform=`translate(${x}px,${z}px) translate(-50%,-100%) scale(${s})`;
      a.style.zIndex=20-n;const go=clamp(1+(d+.1)*3,0,1);a.style.opacity=go;a.style.visibility=go<.02?'hidden':'';});
    const yeni=Math.round(p);
    if(yeni!==on){on=yeni;ad.textContent=PODYUM.lookler[on].ad;[...$('pd-no').children].forEach((a,n)=>a.classList.toggle('on',n===on));$('pd-git').href=tasarimUrl(slugIndeksi(PODYUM.lookler[on].tasarim));}
  }
  addEventListener('scroll',()=>{if(!bekle&&boy)bekle=requestAnimationFrame(ciz);},{passive:true});
  return kur;
})();
if(mod==='eser')PODYUM_EK(aktifEser);
