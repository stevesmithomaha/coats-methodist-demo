(function(){
  var t=document.querySelector('.nav-toggle'),l=document.getElementById('nav-links');
  if(t&&l){
    t.addEventListener('click',function(){var o=l.classList.toggle('open');t.setAttribute('aria-expanded',o);});
    l.addEventListener('click',function(e){if(e.target.closest('a')){l.classList.remove('open');t.setAttribute('aria-expanded','false');}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&l.classList.contains('open')){l.classList.remove('open');t.setAttribute('aria-expanded','false');t.focus();}});
  }
  var d=document.getElementById('lightbox');
  if(d&&d.showModal){
    var img=d.querySelector('img'),cap=d.querySelector('p');
    document.querySelectorAll('button.zoom').forEach(function(b){
      b.addEventListener('click',function(){var i=b.querySelector('img');img.src=i.src;img.alt=i.alt;cap.textContent=b.dataset.caption||'';d.showModal();});
    });
    d.querySelector('.close').addEventListener('click',function(){d.close();});
    d.addEventListener('click',function(e){if(e.target===d)d.close();});
  }
  var cal=document.getElementById('church-calendar');
  if(cal&&window.matchMedia('(max-width:640px)').matches&&cal.dataset.agenda){cal.src=cal.dataset.agenda;}
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
