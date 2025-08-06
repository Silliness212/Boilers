// index.js

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  // Función para mostrar/ocultar el menú en móvil
  menuToggle.addEventListener('click', () => {
    if (nav.style.display === 'block') {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'block';
      nav.style.flexDirection = 'column';
    }
  });

  // Cerrar menú al hacer clic en un enlace y hacer scroll suave
  document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      if (window.innerWidth < 768) {
        nav.style.display = 'none';
      }
    });
  });
});
