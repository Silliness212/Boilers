// index.js
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  // Alterna la clase 'open' para mostrar/ocultar el menú off-canvas
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();         // Para que este clic no desencadene el listener global
    nav.classList.toggle('open');
  });

  // Scroll suave y cierre automático en móvil
  document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      if (window.innerWidth < 768) {
        nav.classList.remove('open');
      }
    });
  });

  // Cerrar nav al hacer clic en cualquier lugar fuera de ella
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') &&
        !nav.contains(e.target) &&
        !menuToggle.contains(e.target)) {
      nav.classList.remove('open');
    }
  });
});
