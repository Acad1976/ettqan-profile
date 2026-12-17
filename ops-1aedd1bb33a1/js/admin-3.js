document.documentElement.style.overflow='hidden';
/* slow start: if the sign-in check is still waiting after 12 s, say so and offer a reload */
(function(){var tm=setTimeout(function(){var w=document.getElementById('ag-w'),g=document.getElementById('adm-gate');
 if(!g||!w||w.hidden||document.getElementById('ag-slow'))return;
 var p=document.createElement('p');p.id='ag-slow';p.style.cssText='font-size:.85rem;color:#5d6477;max-width:300px';
 p.textContent='التحميل أبطأ من المعتاد. غالباً الاتصال بطيء، انتظر شوي أو أعد تحميل الصفحة.';
 var b=document.createElement('button');b.type='button';b.textContent='إعادة التحميل';b.style.cssText='height:42px;padding:0 18px';
 b.addEventListener('click',function(){location.reload()});w.appendChild(p);w.appendChild(b)},12000);
 addEventListener('load',function(){var g=document.getElementById('adm-gate');if(!g)clearTimeout(tm)});})();
