/* ============================================================================
   MÜZE SESİ — ziyaretçi "Sesi aç" deyince iner. Kayıt dosyası yok: bütün sesler
   burada üretilir. Her işin kendi havası var, yaklaştıkça duyulur.
   ============================================================================ */
(function(){
/* Dikişsiz dönen gürültü: sonu başına karıştırılır */
function gurultu(c,sn,kahve){
  const f=c.sampleRate,n=Math.floor(sn*f),g=Math.floor(f*.5),ham=new Float32Array(n+g);let b=0,en=0;
  for(let i=0;i<n+g;i++){const w=Math.random()*2-1;if(kahve){b=(b+.02*w)/1.02;ham[i]=b;}else ham[i]=w;}
  const t=c.createBuffer(1,n,f),d=t.getChannelData(0);
  for(let i=0;i<n;i++){const k=i<g?i/g:1;d[i]=i<g?ham[i]*Math.sqrt(k)+ham[n+i]*Math.sqrt(1-k):ham[i];en=Math.max(en,Math.abs(d[i]));}
  for(let i=0;i<n;i++)d[i]/=en;return t;
}
/* c: AudioContext ya da OfflineAudioContext (sınama için) */
function sesKur(c){
  const beyaz=gurultu(c,5,false),kahve=gurultu(c,7,true);
  const kaz=(v,h)=>{const g=c.createGain();g.gain.value=v;if(h)g.connect(h);return g;};
  const suz=(tip,f,q,h)=>{const s=c.createBiquadFilter();s.type=tip;s.frequency.value=f;s.Q.value=q;s.connect(h);return s;};
  const cal=(t,h)=>{const s=c.createBufferSource();s.buffer=t;s.loop=true;s.connect(h);s.start(0,Math.random()*4);};
  const dalga=(hz,mik,p)=>{const o=c.createOscillator();o.frequency.value=hz;o.connect(kaz(mik,p));o.start();};
  const sinir=c.createDynamicsCompressor();sinir.threshold.value=-14;sinir.connect(c.destination);
  const ana=kaz(0,sinir);
  /* boş salon */
  const oda=kaz(.10,ana);cal(kahve,suz('lowpass',260,.4,oda));
  /* The Weight of Silence: oda susar, nefes ve kalp kalır */
  const sessizlik=kaz(0,ana),nefes=kaz(.10,sessizlik);
  const nf=suz('bandpass',620,.9,nefes);dalga(.21,.09,nefes.gain);dalga(.21,190,nf.frequency);cal(beyaz,nf);
  const ug=kaz(.007,sessizlik);[82.4,82.9,123.6].forEach(h=>{const o=c.createOscillator();o.frequency.value=h;o.connect(ug);o.start();});
  /* Nature Reclaims: rüzgâr, yaprak, çatlayan beton */
  const doga=kaz(0,ana),ruz=kaz(.46,doga),rf=suz('bandpass',430,1.1,ruz);
  dalga(.07,170,rf.frequency);dalga(.19,90,rf.frequency);dalga(.11,.2,ruz.gain);cal(beyaz,rf);
  const yap=kaz(.030,doga);dalga(.17,.018,yap.gain);dalga(1.3,.008,yap.gain);cal(beyaz,suz('highpass',3400,.5,yap));
  /* kumaş hışırtısı: kıyafet çevrilirken */
  const hisir=kaz(0,ana);cal(beyaz,suz('bandpass',2600,.6,hisir));
  function vur(t,f0,f1,sn,v,h){const o=c.createOscillator(),g=kaz(0,h);o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+sn);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+sn);o.connect(g);o.start(t);o.stop(t+sn+.02);}
  function catla(t){const s=c.createBufferSource(),g=kaz(0),p=suz('bandpass',900+Math.random()*1800,1.6,g);g.connect(doga);s.buffer=beyaz;s.connect(p);
    const v=.18+Math.random()*.25,u=.03+Math.random()*.07;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+u);s.start(t,Math.random()*4,u+.02);}
  let kalpT=0,catT=0,hava='';
  const git=(p,v,sn)=>p.setTargetAtTime(v,c.currentTime,sn);
  return {ana,
    /* slug: seçili iş ('' = salonun ortası) · yakin: 0–1 */
    hava(slug,yakin){const s=slug==='the-weight-of-silence',d=slug==='nature-reclaims',k=.55+.45*yakin;hava=slug;
      git(oda.gain,s?.018:d?.05:.10,.8);git(sessizlik.gain,s?k:0,s?1.1:.5);git(doga.gain,d?k:0,d?.9:.5);},
    hisirti(v){git(hisir.gain,Math.min(.11,v),v>.004?.05:.16);},
    /* t–t+.6 arasındaki tekil sesleri sıraya koyar */
    sirala(t){
      if(hava==='the-weight-of-silence'){if(kalpT<t)kalpT=t+.05;while(kalpT<t+.6){vur(kalpT,170,62,.17,.16,sessizlik);vur(kalpT+.27,140,55,.15,.10,sessizlik);kalpT+=1.18;}}
      if(hava==='nature-reclaims'){if(catT<t)catT=t+.4;while(catT<t+.6){for(let i=0,n=1+Math.random()*4;i<n;i++)catla(catT+i*.045*(1+Math.random()));catT+=1.6+Math.random()*3.8;}}},
    ac(){git(ana.gain,.9,.5);},kis(){git(ana.gain,0,.09);}};
}
let c=null,s=null,acik=false,say=0,uyu=0,son=['',0];
window.MUZE_SES={kur:sesKur,get acik(){return acik;},get durum(){return c?c.state:'yok';},
  ac(){if(!c){c=new (window.AudioContext||window.webkitAudioContext)();s=sesKur(c);}
    clearTimeout(uyu);acik=true;s.hava(...son);s.ac();clearInterval(say);say=setInterval(()=>{if(c.state==='running')s.sirala(c.currentTime);},250);return c.resume();},
  /* müzik hafifçe söner, sonra ses motoru uyur: arka planda pil harcamaz */
  kapat(){acik=false;clearInterval(say);if(!c)return;s.kis();clearTimeout(uyu);uyu=setTimeout(()=>c.suspend(),450);},
  hava(slug,y){son=[slug,y];if(acik)s.hava(slug,y);},
  hisirti(v){if(acik)s.hisirti(v);}};
})();
