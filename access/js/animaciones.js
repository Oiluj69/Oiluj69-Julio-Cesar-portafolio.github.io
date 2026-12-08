if ('IntersectionObserver' in window) {
  const ver = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); ver.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('#acerca h2, #proyectos h2').forEach(function (el) { el.classList.add('escribir'); ver.observe(el); });
  document.querySelectorAll('#acerca p, #acerca .tec, .tarjeta, .contact-list').forEach(function (el) { el.classList.add('aparecer'); ver.observe(el); });
}

(function () {
  var b = document.querySelector('.menu'), n = document.getElementById('menu');
  if (!b || !n) return;
  function cerrar() { n.classList.remove('abierto'); b.setAttribute('aria-expanded', 'false'); }
  b.addEventListener('click', function () {
    var a = n.classList.toggle('abierto'); b.setAttribute('aria-expanded', a ? 'true' : 'false');
  });
  n.addEventListener('click', function (e) { if (e.target.tagName === 'A') cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
})();
