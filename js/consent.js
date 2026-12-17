/* Piškotki: Google oznaka (Analytics) se naloži šele, ko obiskovalec klikne »Sprejmi«. */
(function(){
  var ID='GTM-PR3R3B2K', KEY='bd-piskotki';
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag=gtag;

  function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function set(v){try{localStorage.setItem(KEY,v);}catch(e){}}

  function load(){
    if(window.__bdTag)return;window.__bdTag=1;
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+ID;
    document.head.appendChild(s);
    gtag('js',new Date());
  }
  function wipe(){ /* ob preklicu pobriše piškotke Analytics */
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(/^_ga|^_gid|^_gat/.test(n)){
        ['', '; domain=.'+location.hostname.replace(/^www\./,''), '; domain='+location.hostname].forEach(function(d){
          document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d;
        });
      }
    });
  }

  var bar;
  function show(){
    if(bar){bar.hidden=false;return;}
    bar=document.createElement('div');
    bar.className='ck';bar.setAttribute('role','dialog');bar.setAttribute('aria-label','Piškotki');
    bar.innerHTML='<span class="ck-t"><i aria-hidden="true"></i>Smem šteti obiske z Google Analytics?</span>'+
      '<span class="ck-b"><button type="button" class="ck-y" data-v="da">Sprejmi</button><button type="button" class="ck-n" data-v="ne">Zavrni</button></span>';
    bar.addEventListener('click',function(e){
      var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;
      var was=get();set(v);bar.hidden=true;
      if(v==='da')load();
      else if(was==='da'){wipe();location.reload();}
    });
    document.body.appendChild(bar);
  }

  /* povezava v nogi za spremembo odločitve */
  function footLink(){
    var f=document.querySelector('.foot');if(!f)return;
    var a=document.createElement('button');a.type='button';a.className='ck-link';a.textContent='Piškotki';
    a.addEventListener('click',show);f.appendChild(a);
  }

  var v=get();
  if(v==='da')load();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  function init(){footLink();if(!v)show();}
})();
