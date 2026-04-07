// js/main.js
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Close menu when clicking a link
  document.querySelectorAll('.nav-item a').forEach(link => {
    link.addEventListener('click', () => {
      if (hamburger) hamburger.classList.remove('active');
      if (navMenu) navMenu.classList.remove('active');
    });
  });

  // Basic Form Validation for Contact Page
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('nombre').value.trim();
      const email = document.getElementById('correo').value.trim();
      const message = document.getElementById('mensaje').value.trim();
      
      if (!name || !email || !message) {
        alert('Por favor, completa todos los campos requeridos.');
        return;
      }
      
      // Simular envío
      const btnSubmit = contactForm.querySelector('button[type="submit"]');
      const originalText = btnSubmit.textContent;
      btnSubmit.textContent = 'Enviando...';
      btnSubmit.disabled = true;
      
      setTimeout(() => {
        alert('Mensaje enviado correctamente. Nos pondremos en contacto pronto.');
        contactForm.reset();
        btnSubmit.textContent = originalText;
        btnSubmit.disabled = false;
      }, 1500);
    });
  }

  // Scroll Animations Logic
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Opcional: Descomenta la siguiente línea si quieres que la animación se ejecute solo una vez
        // observer.unobserve(entry.target);
      }
    });
  };

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});
