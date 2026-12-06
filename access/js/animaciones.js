if ('IntersectionObserver' in window) {
  const ver = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); ver.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('#acerca h2, #proyectos h2').forEach(function (el) { el.classList.add('escribir'); ver.observe(el); });
  document.querySelectorAll('#acerca p, #acerca .tec, .tarjeta, .contact-list').forEach(function (el) { el.classList.add('aparecer'); ver.observe(el); });
}
