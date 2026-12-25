/* PODYUM ve DEFTER. İçerik index.html'deki PODYUM ve DEFTER listelerinden gelir; site.js'ten sonra yüklenir. */
const EK=(function(){
  /* ===== Podyum: kaydırdıkça arkadaki öne yürür ===== */
  const pod=$('podyum'),sahne=$('pd-sahne'),yazi=$('pd-yazi'),duz=azHareket;let fig=[],on=-1,bekle=0,boy=null;
  const pi=()=>TASARIMLAR.findIndex(t=>t.slug===PODYUM.tasarim);
  function podyumKur(){
    const i=pi();pod.hidden=i<0||!PODYUM.lookler.length;if(pod.hidden)return;
    pod.classList.toggle('duz',duz);pod.style.setProperty('--n',PODYUM.lookler.length);
    pod.setAttribute('aria-label',cev(TASARIMLAR[i].baslik));
    $('pd-figur').innerHTML=PODYUM.lookler.map((l,n)=>`<a class="pd-f" href="${esc(tasarimUrl(i))}" data-n="${n}" aria-label="${esc(l.ad)}, ${esc(T('podyumBak'))}"><img src="${l.src}-800.webp" srcset="${l.src}-800.webp ${Math.round(l.w*800/l.h)}w, ${l.src}-1500.webp ${l.w}w" sizes="(max-width:820px) 60vw, 42vh" width="${l.w}" height="${l.h}" loading="lazy" decoding="async" draggable="false" alt="">${duz?`<span>${esc(l.ad)}</span>`:''}</a>`).join('');
    fig=[...$('pd-figur').children];on=-1;
    fig.forEach(a=>{a.addEventListener('click',e=>{if(yeniSekme(e))return;e.preventDefault();ac(+a.dataset.n);});
      a.addEventListener('focus',()=>{if(!duz&&a.matches(':focus-visible')&&+a.dataset.n!==on)lookaGit(+a.dataset.n);});});
    olc();
  }
  const ac=n=>git({tip:'eser',i:pi(),capa:slugYap(PODYUM.lookler[n].ad)},'push');
  const adim=()=>(pod.offsetHeight-sahne.offsetHeight)/Math.max(1,fig.length-1);
  function lookaGit(n){scrollTo({top:pod.getBoundingClientRect().top+scrollY-66+n*adim(),behavior:'auto'});}
  function olc(){if(duz||pod.hidden||!sahne.offsetHeight)return;boy={g:sahne.clientWidth,y:sahne.clientHeight};ciz();}
  function ciz(){
    bekle=0;if(!boy||mod!=='ev')return;
    const {g,y}=boy,dar=g<=820,son=fig.length-1;
    const ham=clamp((66-pod.getBoundingClientRect().top)/adim(),0,son),tam=Math.floor(ham),k=clamp((ham-tam-.16)/.68,0,1),p=tam+k*k*(3-2*k);
    /* tek kaçış noktalı basit perspektif: göz hizası ve kaçış noktası sabit, uzaklık d */
    const kx=g*(dar?.95:1.02),ky=y*(dar?.4:.36),ox=g*(dar?.45:.56),oy=y*.955,h=y*(dar?.74:.89);
    fig.forEach((a,n)=>{const d=n-p,s=1/(1+(dar?.62:.52)*Math.max(d,-1.2)),x=kx+(ox-kx)*s,z=ky+(oy-ky)*s;
      a.style.height=h+'px';a.style.transform=`translate(${x}px,${z}px) translate(-50%,-100%) scale(${s})`;
      a.style.zIndex=20-n;const go=clamp(1+(d+.1)*3,0,1);a.style.opacity=go;a.style.visibility=go<.02?'hidden':'';});
    const yeni=Math.round(p);
    if(yeni!==on){on=yeni;$('pd-ad').textContent=PODYUM.lookler[on].ad;fig.forEach((a,n)=>a.classList.toggle('on',n===on));}
  }
  const iste=()=>{if(!bekle&&boy)bekle=requestAnimationFrame(ciz);};
  addEventListener('scroll',iste,{passive:true});
  new ResizeObserver(olc).observe(sahne);
  $('pd-git').addEventListener('click',e=>{if(yeniSekme(e))return;e.preventDefault();ac(Math.max(0,on));});

  /* ===== Defter: gerçek sayfa çevirme. Genişte çift, telefonda tek sayfa ===== */
  const kit=$('df-kitap'),darMi=matchMedia('(max-width:820px)');let yaprak=[],yuz=[],n=0,cek=null,yakin=false;
  new IntersectionObserver((e,g)=>{if(e.some(x=>x.isIntersecting)){yakin=true;g.disconnect();yerlestir();}},{rootMargin:'600px'}).observe($('defter'));
  const tek=()=>darMi.matches,enCok=()=>tek()?yaprak.length-1:yaprak.length;
  function yuzler(){
    const foto=(s,k)=>`<figure class="df-foto ${k%2?'tam':'yapisik'}"><img src="${s.src}-600.webp" srcset="${s.src}-600.webp 600w, ${s.src}-1100.webp 1100w" sizes="(max-width:820px) 86vw, 40vw" width="${s.w||1100}" height="${s.h||1467}" loading="lazy" decoding="async" draggable="false" alt="${esc(cev(s.not))}"><figcaption>${esc(cev(s.not))}</figcaption></figure>`;
    const i=pi(),l=[
      {s:'kapak',h:`<div class="df-etiket"><b>${esc(cev(DEFTER.baslik))}</b><span>${esc(cev(CV.ad))}</span></div>`,a:cev(DEFTER.baslik)},
      {s:'ic',h:'',a:''},{s:'kagit',h:`<p class="df-giris">${esc(cev(DEFTER.giris))}</p>`,a:cev(DEFTER.giris)},
      ...DEFTER.sayfalar.map((s,k)=>({s:'kagit',h:foto(s,k+1),a:cev(s.not)})),
      {s:'kagit',h:i<0?'':`<p class="df-giris"><a href="${esc(tasarimUrl(i))}" data-eser="${i}">${esc(T('defterSon'))}</a></p>`,a:T('defterSon')}];
    if(l.length%2)l.push({s:'kagit',h:'',a:''});l.push({s:'ic',h:'',a:''});
    l.push({s:'kapak',h:'',a:''});return l;
  }
  function defterKur(){
    yuz=yuzler();if(tek())yuz=yuz.filter((y,k)=>k===0||y.h);
    const sayfa=(y,yon)=>`<div class="df-yuz ${yon} ${y?y.s:'kagit'}">${y?y.h:''}</div>`,ys=[];
    if(tek())yuz.forEach(y=>ys.push([y,null]));else for(let k=0;k<yuz.length;k+=2)ys.push([yuz[k],yuz[k+1]]);
    kit.classList.toggle('tek',tek());
    kit.innerHTML=ys.map(([o,a])=>`<div class="df-yaprak">${sayfa(o,'on')}${sayfa(a,'arka')}</div>`).join('');
    yaprak=[...kit.children];n=clamp(n,0,enCok());bagla(kit);yerlestir();
  }
  function yerlestir(donen){
    yaprak.forEach((y,k)=>{const acik=k<n;y.style.transform='';y.classList.toggle('donuk',acik);y.style.zIndex=(donen===k?200:0)+(acik?k:yaprak.length-k);
      const [o,a]=y.children;o.inert=!(k===n);a.inert=!(k===n-1&&!tek());});
    if(yakin)for(let k=n-2;k<n+3;k++)yaprak[k]&&yaprak[k].querySelectorAll('img').forEach(i=>i.loading='eager');
    kit.classList.toggle('kapali',n===0);kit.classList.toggle('bitti',!tek()&&n===enCok());
    $('df-geri').disabled=n===0;$('df-ileri').disabled=n===enCok();
    const gor=tek()?[yuz[n]]:[yuz[2*n-1],yuz[2*n]];
    $('df-not').textContent=gor.map(y=>y&&y.a).filter(Boolean).join('. ');
  }
  function cevir(y){const h=clamp(n+y,0,enCok());if(h===n){yerlestir();return;}const donen=y>0?n:h;n=h;yerlestir(donen);}
  kit.addEventListener('transitionend',e=>{if(e.target.classList.contains('df-yaprak')&&!cek){const k=yaprak.indexOf(e.target);e.target.style.zIndex=k<n?k:yaprak.length-k;}});
  $('df-geri').addEventListener('click',()=>cevir(-1));$('df-ileri').addEventListener('click',()=>cevir(1));
  $('defter').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){cevir(1);e.preventDefault();}else if(e.key==='ArrowLeft'){cevir(-1);e.preventDefault();}});
  /* parmakla ya da fareyle tutup çevir; dokunup bırakınca da döner */
  kit.addEventListener('pointerdown',e=>{if(e.button>0||e.target.closest('a'))return;const r=kit.getBoundingClientRect();
    const sag=tek()?null:(n===0||(n!==enCok()&&e.clientX>r.left+r.width/2));cek={x:e.clientX,g:tek()?r.width:r.width/2,sag,oyna:false,id:e.pointerId};});
  addEventListener('pointermove',e=>{if(!cek||e.pointerId!==cek.id)return;const dx=e.clientX-cek.x;
    if(!cek.oyna){if(Math.abs(dx)<8)return;cek.oyna=true;if(cek.sag===null)cek.sag=dx<0;
      cek.k=cek.sag?n:n-1;if(cek.k<0||(cek.sag&&n>=enCok())){cek=null;return;}try{kit.setPointerCapture(e.pointerId);}catch(_){}
      yaprak[cek.k].classList.add('elde');yaprak[cek.k].style.zIndex=300;}
    cek.o=clamp((cek.sag?-dx:dx)/(cek.g*(tek()?1:1.7)),0,1);const a=cek.sag?-180*cek.o:-180*(1-cek.o);
    yaprak[cek.k].style.transform=`perspective(4200px) rotateY(${a}deg)`;});
  const birak=e=>{if(!cek||e.pointerId!==cek.id)return;const c=cek;cek=null;
    if(!c.oyna){if(e.type==='pointerup')cevir(c.sag===null?(e.clientX<kit.getBoundingClientRect().left+c.g*.3?-1:1):c.sag?1:-1);return;}
    const y=yaprak[c.k];y.classList.remove('elde');y.offsetWidth;
    if(c.o>.22&&e.type==='pointerup')cevir(c.sag?1:-1);else yerlestir(c.k);};
  addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
  darMi.addEventListener('change',()=>{n=0;defterKur();});

  function dilDegis(){podyumKur();defterKur();$('pd-git').href=pi()<0?'':tasarimUrl(pi());$('defter').hidden=!DEFTER.sayfalar.length;}
  dilDegis();return {dil:dilDegis,olc};
})();
