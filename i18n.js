(function(){
  var els=[].slice.call(document.querySelectorAll('[data-en]'));
  els.forEach(function(el){
    el.dataset.tr = el.tagName==='META' ? el.getAttribute('content') : el.innerHTML;
  });
  function set(l){
    els.forEach(function(el){
      var v=l==='en'?el.dataset.en:el.dataset.tr;
      if(el.tagName==='META')el.setAttribute('content',v);else el.innerHTML=v;
    });
    document.documentElement.lang=l;
    [].forEach.call(document.querySelectorAll('.lang button'),function(b){b.setAttribute('aria-pressed',b.dataset.set===l)});
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
  var start=saved||((navigator.language||'').toLowerCase().indexOf('tr')===0?'tr':'en');
  [].forEach.call(document.querySelectorAll('.lang button'),function(b){b.addEventListener('click',function(){set(b.dataset.set)})});
  if(start==='en')set('en');
  var bar=document.querySelector('.bar');
  function onS(){if(bar)bar.classList.toggle('stuck',window.scrollY>8)}
  addEventListener('scroll',onS,{passive:true});onS();
  if('IntersectionObserver' in window){
    var links={};
    [].forEach.call(document.querySelectorAll('.nav a[href^="#"]'),function(a){links[a.getAttribute('href').slice(1)]=a});
    var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){for(var k in links)links[k].classList.remove('on');var a=links[e.target.id];if(a)a.classList.add('on')}})},{rootMargin:'-40% 0px -55% 0px'});
    [].forEach.call(document.querySelectorAll('main section[id]'),function(x){spy.observe(x)});
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{threshold:.06});
      [].forEach.call(document.querySelectorAll('main section'),function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add('rv');rv.observe(x)}});
    }
  }
})();