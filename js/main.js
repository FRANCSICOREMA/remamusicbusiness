/* ==========================================================================
   REMA MUSIC BUSINESS — main.js
   Interactividad: navegación, animaciones al hacer scroll, galería/lightbox,
   carrusel de testimonios, formulario -> WhatsApp, botón "volver arriba".
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIGURACIÓN — edita estos valores para personalizar el sitio
     ------------------------------------------------------------------ */
  const CONFIG = {
    whatsappNumber: '528112852926', // Formato: código de país + lda, sin signos ni espacios
    // Enlaces de "Escuchar" por artista. Sustituye por tu Spotify/YouTube real.
    listenLinks: {
      'Edición Regia': '',
      '3 del Norte': '',
      'Grupo Crucial': ''
    }
  };

  /* ------------------------------------------------------------------
     1. Header: fondo sólido al hacer scroll
     ------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const onScrollHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  document.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ------------------------------------------------------------------
     2. Menú móvil
     ------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.classList.remove('is-active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ------------------------------------------------------------------
     3. Animaciones al hacer scroll (reveal)
     ------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-in'));
  }

  /* ------------------------------------------------------------------
     4. Carrusel de testimonios
     ------------------------------------------------------------------ */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsWrap = document.getElementById('tDots');
  let current = 0;
  let autoTimer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 't-dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', 'Ir al testimonio ' + (i + 1));
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = dotsWrap.querySelectorAll('.t-dot');

  function goToSlide(index) {
    slides[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current].classList.add('is-active');
    resetAutoplay();
  }
  function resetAutoplay() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goToSlide(current + 1), 6000);
  }
  document.getElementById('tNext').addEventListener('click', () => goToSlide(current + 1));
  document.getElementById('tPrev').addEventListener('click', () => goToSlide(current - 1));
  resetAutoplay();

  /* ------------------------------------------------------------------
     5. Lightbox de galería (fotos y video)
     ------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(type, src) {
    lightboxContent.innerHTML = '';
    if (type === 'video') {
      const video = document.createElement('video');
      video.src = src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      lightboxContent.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = src;
      img.alt = 'Imagen de la galería REMA Music';
      lightboxContent.appendChild(img);
    }
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightboxContent.innerHTML = '';
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-lightbox]').forEach((item) => {
    item.addEventListener('click', () => {
      openLightbox(item.getAttribute('data-lightbox'), item.getAttribute('data-src'));
    });
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  // Reproducción sutil en hover para los videos de la galería (desktop)
  document.querySelectorAll('.gallery-item video').forEach((video) => {
    const item = video.closest('.gallery-item');
    item.addEventListener('mouseenter', () => video.play().catch(() => {}));
    item.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
  });

  /* ------------------------------------------------------------------
     6. Botones "Ver Galería" y "Escuchar" en las tarjetas de artistas
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-open-gallery]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('galeria').scrollIntoView({ behavior: 'smooth' });
    });
  });
  document.querySelectorAll('[data-open-listen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.artist-card');
      const artistName = card.querySelector('h3').textContent.trim();
      const link = CONFIG.listenLinks[artistName];
      if (link) {
        window.open(link, '_blank', 'noopener');
      } else {
        showToast('Enlace de audio próximamente. Agrega tu Spotify/YouTube en js/main.js (CONFIG.listenLinks).');
      }
    });
  });

  /* ------------------------------------------------------------------
     7. Formulario de cotización -> WhatsApp
     ------------------------------------------------------------------ */
  const quoteForm = document.getElementById('quoteForm');

  // Si se hace clic en "Cotizar" desde una tarjeta de artista, precargar el select
  document.querySelectorAll('[data-artist]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const grupoSelect = document.getElementById('f-grupo');
      const value = btn.getAttribute('data-artist');
      if (grupoSelect) {
        [...grupoSelect.options].forEach((opt) => {
          if (opt.value === value) grupoSelect.value = value;
        });
      }
    });
  });

  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!quoteForm.checkValidity()) {
      quoteForm.reportValidity();
      return;
    }

    const data = new FormData(quoteForm);
    const nombre = data.get('nombre').trim();
    const telefono = data.get('telefono').trim();
    const correo = data.get('correo').trim();
    const fecha = data.get('fecha');
    const ciudad = data.get('ciudad').trim();
    const tipoEvento = data.get('tipoEvento');
    const invitados = data.get('invitados');
    const grupo = data.get('grupo') || 'Sin preferencia';
    const comentarios = data.get('comentarios').trim() || 'Ninguno';

    const fechaFormateada = fecha
      ? new Date(fecha + 'T00:00:00').toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })
      : 'Por confirmar';

    const message =
      '¡Hola REMA Music! Quiero solicitar una cotización:\n\n' +
      '👤 Nombre: ' + nombre + '\n' +
      '📞 Teléfono: ' + telefono + '\n' +
      '✉️ Correo: ' + correo + '\n' +
      '📅 Fecha del evento: ' + fechaFormateada + '\n' +
      '📍 Ciudad: ' + ciudad + '\n' +
      '🎉 Tipo de evento: ' + tipoEvento + '\n' +
      '👥 Número de invitados: ' + invitados + '\n' +
      '🎶 Grupo de interés: ' + grupo + '\n' +
      '💬 Comentarios: ' + comentarios;

    const url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
    showToast('Abriendo WhatsApp con tu cotización…');
    setTimeout(() => window.open(url, '_blank', 'noopener'), 500);
  });

  /* ------------------------------------------------------------------
     8. Toast
     ------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3500);
  }

  /* ------------------------------------------------------------------
     9. Botón "Volver arriba"
     ------------------------------------------------------------------ */
  const toTop = document.getElementById('toTop');
  document.addEventListener('scroll', () => {
    toTop.classList.toggle('is-visible', window.scrollY > 700);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ------------------------------------------------------------------
     10. Año dinámico en el footer
     ------------------------------------------------------------------ */
  document.getElementById('year').textContent = new Date().getFullYear();

})();
