/* Sıkı paketlenmiş 3B dosyaları açar (.paket). Kayıpsızdır: çıkan veri asıl dosyayla aynıdır, yalnızca inen boyut küçülür.
   Yapı: [toplam u32][başlık boyu u32][başlık JSON][veri]. h: olduğu gibi, v: köşe verisi (fark), i: üçgen sırası */
const PAKET=(function(){
  function coz(b){
    const g=new Uint8Array(b),n=new DataView(b).getUint32(4,true),J=JSON.parse(new TextDecoder().decode(g.subarray(8,8+n))),c=new ArrayBuffer(J.n),C=new Uint8Array(c),D=new DataView(c);let o=8+n;
    J.b.forEach(([tur,y,s,e,t,adim])=>{
      if(tur==='h'){C.set(g.subarray(o,o+s),y);o+=s;return;}
      if(tur==='i'){t=e;let en=0;for(let i=0;i<s;i++){let d=0;for(let j=t-1;j>=0;j--)d=d*256+g[o+j*s+i];const x=en-d;if(x===en)en++;t===2?D.setUint16(y+i*2,x,true):D.setUint32(y+i*4,x,true);}o+=s*t;return;}
      for(let k=0;k<e;k++){let v=0;for(let i=0;i<s;i++){let z=0;for(let j=t-1;j>=0;j--)z=(z<<8|g[o+j*s+i])>>>0;v+=(z>>>1)^-(z&1);const a=y+i*adim+k*t;t===1?C[a]=v:t===2?D.setUint16(a,v&65535,true):D.setUint32(a,(v|=0)>>>0,true);}o+=s*t;}
    });
    return c;
  }
  /* ilerle(0..1): toplam boy dosyanın ilk dört baytındadır, sunucu sıkıştırsa da doğru kalır */
  async function al(url,ilerle){
    const y=await fetch(url);if(!y.ok)throw new Error(url);
    if(!ilerle||!y.body||!y.body.getReader)return coz(await y.arrayBuffer());
    const r=y.body.getReader(),p=[];let n=0,top=0;
    for(;;){const {done,value}=await r.read();if(done)break;p.push(value);n+=value.length;if(!top&&value.length>3)top=new DataView(value.buffer,value.byteOffset).getUint32(0,true);if(top)ilerle(Math.min(1,n/top));}
    const b=new Uint8Array(n);n=0;p.forEach(q=>{b.set(q,n);n+=q.length;});return coz(b.buffer);
  }
  return {coz,al};
})();
