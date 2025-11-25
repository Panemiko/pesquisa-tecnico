document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  btn.addEventListener('click', function(){
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // Fecha o menu ao clicar em um link (mobile)
  nav.addEventListener('click', function(e){
    if(e.target.tagName === 'A'){
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
    }
  });
});
