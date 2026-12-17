/* legal pages: follow the site's saved language and theme, and switch language in place */
(function(){
  var H=document.documentElement,lang='ar';
  try{if(localStorage.getItem('ettqan-theme')==='dark')H.dataset.theme='dark';if(localStorage.getItem('ettqan-lang')==='en')lang='en'}catch(e){}
  function set(l){
    lang=l;H.lang=l;H.dir=l==='en'?'ltr':'rtl';
    document.querySelectorAll('[data-l]').forEach(function(el){el.hidden=el.getAttribute('data-l')!==l});
    var t=document.querySelector('[data-title-'+l+']');if(t)document.title=t.getAttribute('data-title-'+l);
  }
  document.addEventListener('DOMContentLoaded',function(){
    set(lang);
    var b=document.getElementById('lang');
    if(b)b.addEventListener('click',function(){var n=lang==='en'?'ar':'en';try{localStorage.setItem('ettqan-lang',n)}catch(e){}set(n)});
  });
})();
