/* ============================================================================
   KALIP ÇİZİMLERİ
   Her tasarım için temsili kalıp parçaları. Fotoğraf yüklenene kadar kapak
   yerine geçer; açılıştaki pafta da aynı parçalardan kurulur.
   Koordinatlar 1000 × 1250'lik bir çerçevededir.
   ============================================================================ */
const RENK={kagit:'#E9EDEB',murekkep:'#14161A',kirmizi:'#D3203B',mavi:'#2340C8',yesil:'#0E6B4E'};
const halka=(cx,cy,ic,dis)=>{const n=(r,a)=>[(cx+r*Math.cos(a)).toFixed(1),(cy+r*Math.sin(a)).toFixed(1)].join(' ');
  const a=-1.5,b=4.5;return `M${n(ic,a)}L${n(dis,a)}A${dis} ${dis} 0 1 1 ${n(dis,b)}L${n(ic,b)}A${ic} ${ic} 0 1 0 ${n(ic,a)}Z`;};

/* parça: d = dikiş hattı · g = düz boy iplik oku · c = çıt yerleri [x,y,açı] · i = iç hatlar · y = yazı yeri */
const KALIPLAR=[
  {zemin:RENK.kirmizi,dolgu:RENK.kagit,cizgi:RENK.kirmizi,parcalar:[
    {ad:['Ön','Front'],d:'M90 210Q170 200 190 105L385 122Q325 235 400 330L370 545L412 700Q250 735 90 720Z',g:[140,300,140,640],c:[[352,240,0],[381,470,0],[90,500,0]],i:['M245 400L262 545L245 670L228 545Z'],y:[175,350]},
    {ad:['Arka','Back'],d:'M910 140Q860 138 830 98L625 122Q690 235 620 330L650 545L608 700Q760 730 910 716Z',g:[860,240,860,620],c:[[656,240,0],[639,470,0]],i:['M755 420L770 545L755 690L740 545Z'],y:[690,420]},
    {ad:['Yaka','Collar'],d:'M455 420Q525 560 482 735L560 742Q600 560 540 402Z',g:[528,470,520,690],c:[[575,560,0]],i:[],y:null},
    {ad:['Etek','Skirt'],d:'M90 1072A118 118 0 0 1 208 1190L522 1190A432 432 0 0 0 90 758Z',g:[135,830,135,1040],c:[[395,884,45]],i:['M174 1106L395 885','M130 1080L255 790','M201 1150L490 1025'],y:[290,1130]},
    {ad:['Kol','Sleeve'],d:'M588 925C640 895 655 782 758 778C862 782 872 890 930 925L868 1190L662 1190Z',g:[765,850,765,1140],c:[[648,850,30],[868,845,-30],[626,1060,0],[899,1060,0]],i:[],y:[665,960]}]},
  {zemin:'#D3DAD7',dolgu:RENK.kirmizi,cizgi:RENK.kirmizi,parcalar:[
    {ad:['Drape gövde','Draped body'],d:'M120 170L415 80Q465 205 600 190L705 78L905 255Q800 420 880 640Q935 860 765 990L560 880Q470 1110 215 1165Q80 900 178 700Q240 460 120 170Z',g:[330,300,250,960],c:[[840,440,0],[178,700,0],[905,760,0]],
      i:['M600 190Q520 420 200 640','M625 180Q600 480 190 820','M655 140Q690 560 330 1120','M690 100Q790 560 660 930','M300 330a62 88 18 1 0 .1 0Z'],y:[400,300]},
    {ad:['Verev biye','Bias strip'],d:'M590 1115L915 1035L932 1100L607 1182Z',g:[650,1140,870,1085],c:[],i:[],y:null}]},
  {zemin:'#C7D4F4',dolgu:RENK.mavi,saydam:.42,cizgi:RENK.mavi,parcalar:[
    {ad:['Astar','Slip'],d:'M375 80L440 80Q500 205 560 80L625 80L648 235Q620 420 725 1180L275 1180Q380 420 352 235Z',g:[500,330,500,1100],c:[[372,420,0],[628,420,0]],i:[],y:[455,1040]},
    {ad:['Volan 1','Flounce 1'],d:halka(325,470,85,262),g:[120,470,220,470],c:[[325,732,90]],i:['M325 645a175 175 0 1 1 .1 0'],y:null},
    {ad:['Volan 2','Flounce 2'],d:halka(675,710,105,280),g:[675,840,675,960],c:[[395,710,0]],i:['M675 902a192 192 0 1 1 .1 0'],y:null},
    {ad:['Volan 3','Flounce 3'],d:halka(330,965,65,215),g:[145,965,235,965],c:[[330,1180,90]],i:['M330 1105a140 140 0 1 1 .1 0'],y:null}]},
  {zemin:RENK.mavi,dolgu:'#F7F9F8',cizgi:RENK.mavi,parcalar:[
    {ad:['Beden','Body'],d:'M90 175Q190 185 235 82L415 118Q585 390 500 700Q470 838 350 862L90 862Z',g:[150,280,150,790],c:[[484,340,0],[515,560,0],[90,520,0]],i:['M235 82Q300 480 350 862','M320 98Q440 460 430 830'],y:[185,560]},
    {ad:['Kol','Sleeve'],d:'M605 345C640 150 700 78 768 78C840 78 900 150 930 345C978 560 905 712 858 765L678 765C625 712 556 560 605 345Z',g:[768,190,768,680],c:[[643,215,0],[893,215,0],[590,540,0],[943,540,0]],i:['M690 765L675 600','M730 765L722 560','M806 765L814 560','M846 765L861 600'],y:[640,430]},
    {ad:['Roba','Yoke'],d:'M90 945L545 945Q535 1045 470 1088Q280 1045 90 1088Z',g:[140,985,420,985],c:[[320,945,90]],i:[],y:[150,1035]},
    {ad:['Yaka','Collar'],d:'M90 1150Q300 1122 520 1152L514 1205Q300 1178 90 1205Z',g:[140,1175,460,1168],c:[],i:[],y:null},
    {ad:['Manşet','Cuff'],d:'M650 850L900 850L900 925L650 925Z',g:[690,888,860,888],c:[[775,850,90]],i:[],y:null},
    {ad:['Kuş','Gusset'],d:'M775 990L882 1097L775 1204L668 1097Z',g:[775,1035,775,1160],c:[],i:[],y:null}]},
  {zemin:RENK.yesil,dolgu:'#CFE3D6',dolgu2:RENK.murekkep,cizgi:RENK.yesil,parcalar:[
    {ad:['Ön','Front'],k:1,d:'M80 130L290 72L385 95Q335 220 412 330L392 700L172 722L80 420Z',g:[230,250,230,640],c:[[362,220,0],[402,520,0]],i:['M120 440L330 330','M290 72L172 722'],y:[255,440]},
    {ad:['Yan','Side'],d:'M476 332Q525 318 566 292L592 700L450 700Z',g:[522,390,522,650],c:[[464,510,0],[579,510,0]],i:[],y:null},
    {ad:['Arka','Back'],d:'M642 98L732 74Q784 108 836 74L926 98Q880 220 936 330L906 700L662 700L632 330Q688 220 642 98Z',g:[784,200,784,640],c:[[663,220,0],[905,220,0]],i:['M650 300L918 300'],y:[680,440]},
    {ad:['Üst kol','Top sleeve'],k:1,d:'M82 905C130 870 150 792 232 788C322 792 340 872 396 908L352 1190L148 1190Z',g:[235,860,235,1140],c:[[132,846,30],[340,848,-30]],i:['M112 1040L374 1040'],y:[260,980]},
    {ad:['Alt kol','Under sleeve'],d:'M456 905Q528 962 602 905L572 1190L482 1190Z',g:[528,980,528,1150],c:[],i:[],y:null},
    {ad:['Yaka','Collar'],k:1,d:'M668 792Q790 758 922 792L944 880Q790 850 648 880Z',g:[715,822,875,822],c:[],i:[],y:null},
    {ad:['Kemer','Belt'],k:1,d:'M660 955L915 955L948 990L915 1025L660 1025Z',g:[700,990,880,990],c:[],i:[],y:null},
    {ad:['Cep','Pocket'],d:'M680 1090L915 1090L915 1190L680 1190Z',g:[720,1140,875,1140],c:[],i:[],y:null}]},
  {zemin:'#DDE5DF',dolgu:RENK.yesil,dolgu2:'#8FBFA6',cizgi:RENK.yesil,parcalar:[
    {ad:['Ön','Front'],d:'M95 128L305 92L338 330Q350 372 425 385L352 1175L132 1190L72 510Z',g:[225,250,225,1090],c:[[84,390,0],[96,790,0],[389,780,0]],i:['M112 235Q205 245 230 105'],y:[250,440]},
    {ad:['Arka','Back'],d:'M540 165L735 78L782 350Q808 425 925 440L830 1190L590 1175L505 600Z',g:[690,260,690,1090],c:[[522,380,0],[540,840,0],[880,800,0]],i:['M532 280L760 235'],y:[715,400]},
    {ad:['Cep','Pocket'],k:1,d:'M575 470L745 440L772 585L700 650L604 622Z',g:[668,490,688,600],c:[],i:['M590 485L738 459L761 578L699 634L615 609Z'],y:null},
    {ad:['Cep','Pocket'],k:1,d:'M150 640L322 668L298 815L215 862L128 790Z',g:[232,690,218,820],c:[],i:['M164 656L305 679L284 806L216 844L143 783Z'],y:null},
    {ad:['Kemer','Waistband'],k:1,d:'M55 1010L940 868L950 932L65 1074Z',g:[160,1026,850,915],c:[[500,939,80]],i:['M60 1022L942 880','M64 1062L948 920'],y:null}]}
];
const KALIP_SLUG={'pattern-no-1':0,'drape-study':1,'sheer-layers':2,'white-volume':3,'opposing-textures':4,'reconstruction':5};
function kalipSec(i){const s=(typeof TASARIMLAR!=='undefined'&&TASARIMLAR[i]&&TASARIMLAR[i].slug);
  return KALIPLAR[(s in KALIP_SLUG)?KALIP_SLUG[s]:i%KALIPLAR.length];}
function _ok(g,renk,k){const[x1,y1,x2,y2]=g,a=Math.atan2(y2-y1,x2-x1),u=15;
  const uc=(x,y,b)=>`M${x} ${y}L${(x-u*Math.cos(b-.4)).toFixed(1)} ${(y-u*Math.sin(b-.4)).toFixed(1)}M${x} ${y}L${(x-u*Math.cos(b+.4)).toFixed(1)} ${(y-u*Math.sin(b+.4)).toFixed(1)}`;
  return `<path d="M${x1} ${y1}L${x2} ${y2}${uc(x2,y2,a)}${uc(x1,y1,a+Math.PI)}" fill="none" stroke="${renk}" stroke-width="${k}"/>`;}
function _cit(c,renk,k){return c.map(([x,y,a])=>{const r=a*Math.PI/180,dx=12*Math.cos(r),dy=12*Math.sin(r);
  return `<path d="M${(x-dx).toFixed(1)} ${(y-dy).toFixed(1)}L${(x+dx).toFixed(1)} ${(y+dy).toFixed(1)}" stroke="${renk}" stroke-width="${k}"/>`;}).join('');}
/* Poster: düz renk zemin, dikiş paylı kesilmiş parçalar */
function kalipPoster(i,dilNo){
  const k=kalipSec(i);
  const ic=k.parcalar.map((p,n)=>{
    const f=(p.k&&k.dolgu2)||k.dolgu;
    const koyu=[RENK.kirmizi,RENK.mavi,RENK.yesil,RENK.murekkep].includes(f);
    const im=k.saydam?RENK.mavi:koyu?'#F4F7F5':RENK.murekkep;
    const b=/M(-?[\d.]+) (-?[\d.]+)/.exec(p.d),ref=p.g?[(p.g[0]+p.g[2])/2,(p.g[1]+p.g[3])/2]:[+b[1],+b[2]];
    const dx=((ref[0]-500)*.045).toFixed(0),dy=((ref[1]-625)*.045).toFixed(0);
    return `<g class="parca" style="--dx:${dx}px;--dy:${dy}px">`+
      `<path d="${p.d}" fill="${f}" stroke="${f}" stroke-width="28" stroke-linejoin="miter" stroke-miterlimit="3"${k.saydam?` style="mix-blend-mode:multiply" opacity="${k.saydam}"`:''}/>`+
      `<path d="${p.d}" fill="none" stroke="${im}" stroke-width="2" stroke-dasharray="11 7"/>`+
      p.i.map(d=>`<path d="${d}" fill="none" stroke="${im}" stroke-width="1.6" stroke-dasharray="3 6"/>`).join('')+
      _ok(p.g,im,2)+_cit(p.c,im,3)+
      (p.y?`<text x="${p.y[0]}" y="${p.y[1]}" fill="${im}" font-family="Archivo,Helvetica,Arial,sans-serif" font-size="25" font-weight="600">${n+1}<tspan x="${p.y[0]}" dy="29" font-weight="400" font-size="21">${p.ad[dilNo||0]}</tspan></text>`:'')+
      `</g>`;}).join('');
  return `<svg class="kalip" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1250" width="1000" height="1250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="1000" height="1250" fill="${k.zemin}"/>${ic}</svg>`;
}
/* Pafta: bütün tasarımlar üst üste, her biri kendi çizgi tipiyle */
const PAFTA_YER=[[20,-250,1.12,-4],[430,-190,1.05,7],[760,-260,1.14,-3],[190,-210,1.08,3],[960,-170,1,-8],[600,-280,1.16,5]];
const CIZGI_TIP=['','16 8','3 7','22 6 3 6','10 5','2 5 12 5'];
function paftaSvg(adet){
  let g='';
  for(let i=0;i<adet;i++){const k=kalipSec(i),y=PAFTA_YER[i%6],ds=CIZGI_TIP[i%6];
    g+=`<g class="pf" data-i="${i}" style="--pf:${k.cizgi}" transform="translate(${y[0]} ${y[1]}) scale(${y[2]}) rotate(${y[3]} 500 625)">`+
      k.parcalar.map(p=>`<path class="pf-dolgu" d="${p.d}"/><path class="pf-hat" d="${p.d}"${ds?` stroke-dasharray="${ds}"`:''}/>`+
        p.i.map(d=>`<path class="pf-ic" d="${d}"/>`).join('')+`<g class="pf-im">${_ok(p.g,'currentColor',1.6)}${_cit(p.c,'currentColor',2.4)}</g>`).join('')+`</g>`;}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${g}</svg>`;
}
/* ===== Beden serisi: temel beden kalıbı, göğüs/bel ölçüsünden çizilir (cm) ===== */
const BEDENLER=[[34,80,64],[36,84,68],[38,88,72],[40,92,76],[42,96,80],[44,100,84]];
function bedenParca(gogus,bel){
  const e=gogus/4+1.5,ko=gogus/10+11.5,yk=gogus/20+2.6,om=gogus/8+7.2,L=41+(gogus-88)*.06,b=bel/4+4,f=n=>n.toFixed(2);
  const on=`M0 ${f(yk+1.2)}Q${f(yk*.85)} ${f(yk+1)} ${f(yk)} 0L${f(om)} 4.4Q${f(om-2.6)} ${f(ko*.72)} ${f(e)} ${f(ko)}L${f(b)} ${f(L)}Q${f(b/2)} ${f(L+1.4)} 0 ${f(L+1.4)}Z`;
  const pens=`M${f(b*.42-1.5)} ${f(L+1.2)}L${f(e*.42)} ${f(ko+5)}L${f(b*.42+1.5)} ${f(L+1.2)}`;
  const arka=`M0 1.8Q${f(yk*.7)} 1.8 ${f(yk+.4)} 0L${f(om+.6)} 3.9Q${f(om-1)} ${f(ko*.7)} ${f(e-.6)} ${f(ko)}L${f(b-.8)} ${f(L)}L0 ${f(L)}Z`;
  const kw=gogus/6+2.6,kt=ko*.72,kb=gogus/9+3;
  const kol=`M${f(-kw)} ${f(kt)}C${f(-kw*.55)} ${f(kt*.82)} ${f(-kw*.52)} 0 0 0C${f(kw*.52)} 0 ${f(kw*.6)} ${f(kt*.86)} ${f(kw)} ${f(kt)}L${f(kb)} 46L${f(-kb)} 46Z`;
  return [['on',on,pens,3,4],['arka',arka,'',42,4],['kol',kol,'',98,2]];
}
function bedenSvg(secili){
  const ciz=(b,akt)=>bedenParca(b[1],b[2]).map(p=>`<g transform="translate(${p[3]} ${p[4]})"><path class="${akt?'bd-secili':'bd-hat'}" d="${p[1]}"/>${akt&&p[2]?`<path class="bd-pens" d="${p[2]}"/>`:''}</g>`).join('');
  return `<svg viewBox="-2 0 124 54" aria-hidden="true" focusable="false">${ciz(BEDENLER[secili],true)}${BEDENLER.map((b,i)=>i===secili?'':ciz(b,false)).join('')}</svg>`;
}
