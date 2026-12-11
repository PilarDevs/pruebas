(function(){
 var d=document, reducir=matchMedia('(prefers-reduced-motion: reduce)').matches;
 d.documentElement.classList.add('js');

  var items=d.querySelectorAll('.revelar');
 if(reducir||!('IntersectionObserver' in window)){
  items.forEach(function(e){e.classList.add('visible')});
 }else{
  var io=new IntersectionObserver(function(es){
   es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}});
  },{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  items.forEach(function(e){io.observe(e)});
 }


 var capas=[].slice.call(d.querySelectorAll('[data-speed]')),
     hero=d.querySelector('.hero'), cab=d.querySelector('.cabecera'), espera=false;
 function frame(){
  var y=window.scrollY;
  cab.classList.toggle('scrolled',y>10);
  if(!reducir&&y<hero.offsetHeight+200){
   capas.forEach(function(c){
    c.style.transform='translate3d(0,'+(y*parseFloat(c.dataset.speed)).toFixed(1)+'px,0)';
   });
  }
  espera=false;
 }
 addEventListener('scroll',function(){if(!espera){espera=true;requestAnimationFrame(frame)}},{passive:true});
 frame();
})();
