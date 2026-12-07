(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var hd=$('.hd');
  addEventListener('scroll',function(){hd.classList.toggle('is-tight',scrollY>60)},{passive:true});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    $$('.plate,.cl__c,.cv__l li,.band__q,.hero__fig,.ct__r').forEach(function(e){e.setAttribute('data-rev','');io.observe(e)});
  }
  var plate=$('#plate'),ic=$('#plateIc'),h=$('#plateH'),p=$('#plateP'),c=$('#plateC'),btns=$$('.idx__b');
  var ar=['\u0660\u0661','\u0660\u0662','\u0660\u0663','\u0660\u0664','\u0660\u0665','\u0660\u0666','\u0660\u0667','\u0660\u0668','\u0660\u0669','\u0661\u0660','\u0661\u0661','\u0661\u0662'];
  function sel(i,focus){
    btns.forEach(function(b,j){b.classList.toggle('is-on',j===i);b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1});
    var b=btns[i];
    ic.src='assets/img/'+b.getAttribute('data-ic');
    h.textContent=b.getAttribute('data-h');
    p.textContent=b.getAttribute('data-p');
    c.textContent=ar[i]+' / '+ar[btns.length-1];
    plate.classList.remove('is-swap');void plate.offsetWidth;plate.classList.add('is-swap');
    if(focus)b.focus();
  }
  btns.forEach(function(b,i){
    b.tabIndex=i===0?0:-1;
    b.addEventListener('click',function(){sel(i,false)});
    b.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowDown'||e.key==='ArrowLeft')n=(i+1)%btns.length;
      else if(e.key==='ArrowUp'||e.key==='ArrowRight')n=(i-1+btns.length)%btns.length;
      else if(e.key==='Home')n=0;else if(e.key==='End')n=btns.length-1;
      if(n!==null){e.preventDefault();sel(n,true)}
    });
  });
  if(btns.length)sel(0,false);
})();
