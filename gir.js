/* Paylaşılan ya da yenilenen adresler (/works/…, /en/works/…, /about/, /museum/ …): sabit sayfa arama motoru ve
   paylaşım önizlemesi içindir, ziyaretçi sitenin aynı bölümüne geçer. JS kapalıysa sabit sayfa okunur. */
(function(){
  var y=location.pathname.split('/').filter(function(x){return x&&!/\.html?$/i.test(x);}),en=y[0]==='en'&&!!y.shift(),a=y[0],b=y[1],p=new URLSearchParams(location.search);
  if(en)p.set('lang','en');
  if(a==='works'&&b)p.set('design',decodeURIComponent(b));
  else if(a==='collections'&&b)p.set('kol',decodeURIComponent(b));
  else{var s={works:'index',collections:'index',about:'hakkimda',contact:'iletisim',museum:'muze'}[a];if(!s&&!en)return;if(s)p.set('sayfa',s);}
  try{if(document.referrer&&new URL(document.referrer).host!==location.host)sessionStorage.setItem('mv_ref',document.referrer);}catch(e){}
  document.documentElement.style.visibility='hidden';
  location.replace('/?'+p+location.hash);
})();
