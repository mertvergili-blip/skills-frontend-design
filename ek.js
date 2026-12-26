/* EK: küçük arayüz ayrıntıları. İmleç etiketi, imlece göre kalınlaşan ad, başlık ve fotoğraf açılışı, look önizlemesi, büyütülmüş görselde küçük kareler.
   Bu dosya hiç yüklenmese de site eksiksiz çalışır; hareketi azalt açıksa hareketli olanlar kapalıdır. */
(function(){
  const fare=matchMedia('(hover:hover) and (pointer:fine)').matches,buyuk=()=>innerWidth>820;

  /* 1) imlecin yanında ne olacağını söyleyen etiket */
  if(fare){
    const e=document.createElement('div');e.id='imlec';e.setAttribute('aria-hidden','true');document.body.append(e);
    let x=0,y=0,cx=0,cy=0,son='',kare=0;
    const metin=h=>{if(!h||!h.closest||h.closest('.dugme,.bag,#lightbox,#muze,#kapak-bag'))return '';
      if(h.closest('[data-ac]'))return T('imBuyut');if(h.closest('#don-kutu'))return T('imCevir');
      if(h.closest('#galeri a'))return T('imGir');return h.closest('.si-gorsel,.pd-f')?T('imIncele'):'';};
    const adim=()=>{kare=0;cx+=(x-cx)*.24;cy+=(y-cy)*.24;e.style.translate=`${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
      if(Math.abs(x-cx)+Math.abs(y-cy)>.4)kare=requestAnimationFrame(adim);};
    const yaz=h=>{const m=metin(h);if(m===son)return;if(m){if(!son){cx=x;cy=y;}e.textContent=m;}e.classList.toggle('gor',!!m);son=m;};
    addEventListener('pointermove',o=>{x=Math.min(o.clientX,innerWidth-120);y=Math.min(o.clientY,innerHeight-60);yaz(o.target);if(azHareket){cx=x;cy=y;}if(!kare&&son)kare=requestAnimationFrame(adim);},{passive:true});
    let bek=0;addEventListener('scroll',()=>{if(!bek)bek=setTimeout(()=>{bek=0;yaz(document.elementFromPoint(x,y));},90);},{passive:true});
    document.documentElement.addEventListener('pointerleave',()=>yaz(null));addEventListener('click',()=>setTimeout(()=>yaz(document.elementFromPoint(x,y)),60));
  }

  /* 2) kapaktaki ad: harfler imleç yaklaştıkça kalınlaşır; dokunmatik ekranda açılışta bir kez dalgalanır */
  const h1=document.querySelector('#kapak h1');
  if(h1&&!azHareket){
    const ad=h1.textContent;h1.setAttribute('aria-label',ad);
    h1.innerHTML=ad.split(' ').map(k=>`<span aria-hidden="true">${[...k].map(c=>`<i>${esc(c)}</i>`).join('')}</span>`).join(' ');
    const H=[...h1.querySelectorAll('i')],w=H.map(()=>420),hd=H.map(()=>420);let k=0,ort=[];
    const olc=()=>{ort=H.map(i=>{const r=i.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});};
    const ciz=()=>{k=0;let s=0;H.forEach((i,n)=>{const f=hd[n]-w[n];if(Math.abs(f)<1){if(w[n]!==hd[n]){w[n]=hd[n];i.style.fontWeight=w[n];}return;}w[n]+=f*.14;i.style.fontWeight=Math.round(w[n]);s=1;});if(s)k=requestAnimationFrame(ciz);};
    const basla=()=>{if(!k)k=requestAnimationFrame(ciz);};
    if(fare){const kp=$('kapak');
      kp.addEventListener('pointerenter',olc);
      kp.addEventListener('pointermove',o=>{if(!ort.length)olc();const R=innerWidth*.17;ort.forEach((p,n)=>{const u=Math.hypot(o.clientX-p[0],(o.clientY-p[1])*.8);hd[n]=420+430*Math.pow(clamp(1-u/R,0,1),1.4);});basla();},{passive:true});
      kp.addEventListener('pointerleave',()=>{hd.fill(420);basla();});
      addEventListener('scroll',()=>{ort=[];},{passive:true});addEventListener('resize',()=>{ort=[];});
    }else setTimeout(()=>H.forEach((_,n)=>setTimeout(()=>{hd[n]=820;basla();setTimeout(()=>{hd[n]=420;basla();},260);},n*70)),900);
  }

  /* 3) ekrana girerken bir kez açılan başlık ve fotoğraflar */
  if(!azHareket&&'IntersectionObserver'in window){
    const goz=new IntersectionObserver(l=>{let n=0;l.forEach(q=>{if(!q.isIntersecting&&q.boundingClientRect.top>0)return;const e=q.target;goz.unobserve(e);
      if(q.isIntersecting){e.style.setProperty('--g',Math.min(n++,3)*80+'ms');e.classList.add('acildi');}else e.classList.remove('bekler');});},{rootMargin:'0px 0px -7% 0px'});
    const bak=()=>document.querySelectorAll('#index h3,#hakkimda h2,#iletisim h2,.d-metin h2,.d-akis h2,#looklar b,#d-sonraki b,.d-akis figure:not(.d-video)').forEach(e=>{if(e.dataset.ek)return;e.dataset.ek=1;
      e.classList.add(e.tagName==='FIGURE'?'ek-foto':'ek-yazi','bekler');goz.observe(e);});
    /* bağlantıyla gelinen ya da sekmeyle odaklanan öğe beklemeden görünür */
    document.addEventListener('focusin',o=>{const f=o.target.closest&&o.target.closest('.bekler');if(f)f.classList.add('acildi');});
    new MutationObserver(bak).observe($('ev').parentNode,{childList:true,subtree:true});bak();
  }

  /* 4) look numaralarının üstüne gelince o look'un küçük fotoğrafı */
  if(fare){
    document.addEventListener('pointerover',o=>{const a=o.target.closest&&o.target.closest('#d-looklar a:not([aria-current])');if(!a||a.querySelector('img'))return;
      const t=TASARIMLAR[+a.dataset.eser];if(!t||!t.kapak)return;const im=new Image();im.alt='';im.src=new URL(t.kapak.replace(/-1600\.\w+$/,'-400.webp'),document.baseURI).href;a.append(im);});
    /* 5) düğmeler imlece doğru hafifçe eğilir */
    if(!azHareket){let on=null;const birak=()=>{if(on){on.style.translate='';on=null;}};
      document.addEventListener('pointermove',o=>{const d=o.target.closest&&o.target.closest('.dugme:not(:disabled)');if(d!==on)birak();if(!d||d.closest('#muze'))return;on=d;const r=d.getBoundingClientRect();
        d.style.translate=`${clamp((o.clientX-r.left-r.width/2)*.14,-9,9).toFixed(1)}px ${clamp((o.clientY-r.top-r.height/2)*.22,-7,7).toFixed(1)}px`;},{passive:true});
      document.documentElement.addEventListener('pointerleave',birak);}
  }

  /* 6) büyütülmüş görselin altında bütün kareler */
  const s=document.createElement('div');s.id='lb-serit';$('lightbox').append(s);let liste=null;
  window.EK_SERIT=()=>{
    if(liste!==lbList){liste=lbList;s.hidden=lbList.length<2;
      s.innerHTML=lbList.map((u,n)=>`<button type="button" tabindex="-1" data-n="${n}" aria-label="${n+1}"><img src="${esc(u.replace(/-1600\.\w+$/,'-400.webp'))}" alt="" loading="lazy" decoding="async"></button>`).join('');}
    [...s.children].forEach((b,n)=>n===lbIndex?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
    requestAnimationFrame(()=>{const b=s.children[lbIndex];if(b)s.scrollTo({left:b.offsetLeft-s.clientWidth/2+b.offsetWidth/2,behavior:azHareket||!s.dataset.acik?'auto':'smooth'});s.dataset.acik=1;});
  };
  s.addEventListener('click',o=>{const b=o.target.closest('button');if(b){o.stopPropagation();lbKaydir(+b.dataset.n-lbIndex);}});
})();
