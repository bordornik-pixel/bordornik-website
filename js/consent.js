/* Piškotki in Google Analytics (Googlov način soglasja v2).
   Oznaka se naloži takoj. Dokler obiskovalec ne sprejme, Google dobi samo anonimne signale brez piškotkov
   (iz njih oceni tudi obiske ljudi, ki so piškotke zavrnili). Po kliku »Sprejmi vse« se vklopijo piškotki Analytics. */
(function(){
  var ID='G-BM4G5E9YDC', KEY='bd-piskotki';
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag=gtag;

  function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function set(v){try{localStorage.setItem(KEY,v);}catch(e){}}

  var v=get();
  gtag('consent','default',{
    analytics_storage: v==='da'?'granted':'denied',
    ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied',
    wait_for_update:500
  });
  gtag('js',new Date());
  gtag('config',ID);
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
  document.head.appendChild(s);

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
  function choose(x){
    var was=get();set(x);
    if(x==='da')gtag('consent','update',{analytics_storage:'granted'});
    else{gtag('consent','update',{analytics_storage:'denied'});if(was==='da')wipe();}
    gtag('event','piskotki_'+(x==='da'?'sprejeti':'zavrnjeni'));
    if(bar){bar.classList.add('out');setTimeout(function(){bar.hidden=true;bar.classList.remove('out');},300);}
  }

  var EN=(document.documentElement.lang||"").slice(0,2)==="en";
  var T=EN?{label:"Cookies",tag:"// cookies",text:"With your permission, I use Google Analytics to count visits, so I know which content is useful to you. I do not sell data and I do not show ads.",yes:"Accept all",no:"Reject"}
         :{label:"Piškotki",tag:"// piškotki",text:"Z vašim dovoljenjem z Google Analytics štejem obiske, da vem, katere vsebine so vam koristne. Podatkov ne prodajam in ne prikazujem oglasov.",yes:"Sprejmi vse",no:"Zavrni"};
  var X={ru:{"label":"Файлы cookie","tag":"// cookies","text":"С вашего разрешения я считаю посещения с помощью Google Analytics, чтобы понимать, какие материалы вам полезны. Я не продаю данные и не показываю рекламу.","yes":"Принять все","no":"Отклонить"},
         uk:{"label":"Файли cookie","tag":"// cookies","text":"З вашого дозволу я рахую відвідування за допомогою Google Analytics, щоб розуміти, які матеріали вам корисні. Я не продаю дані й не показую реклами.","yes":"Прийняти всі","no":"Відхилити"}};
  T=X[(document.documentElement.lang||"").slice(0,2)]||T;
  var bar;
  function show(){
    if(bar){bar.hidden=false;return;}
    bar=document.createElement('div');
    bar.className='ck';bar.setAttribute('role','dialog');bar.setAttribute('aria-label',T.label);
    bar.innerHTML='<div class="ck-in">'+
      '<div class="ck-tx"><b>'+T.tag+'</b><p>'+T.text+'</p></div>'+
      '<div class="ck-b"><button type="button" class="btn ck-y" data-v="da">'+T.yes+'</button><button type="button" class="btn ghost ck-n" data-v="ne">'+T.no+'</button></div>'+
      '</div>';
    bar.addEventListener('click',function(e){
      var x=e.target.getAttribute&&e.target.getAttribute('data-v');if(x)choose(x);
    });
    document.body.appendChild(bar);
  }

  /* povezava v nogi za spremembo odločitve */
  function footLink(){
    var f=document.querySelector('.foot');if(!f)return;
    var a=document.createElement('button');a.type='button';a.className='ck-link';a.textContent=T.label;
    a.addEventListener('click',show);f.appendChild(a);
  }
  function init(){footLink();if(!v)show();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
