document.addEventListener('DOMContentLoaded', function() {
    <script data-cfasync="false" src="/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js"></script><script>
  /* ── DATA ── */
  const products = [
    { id:1, name:'Bouquet Romántico', desc:'Rosas rojas y peonías con follaje verde fresco. Ideal para declarar amor.', price:'$8.500', category:'bouquet', badge:'Más vendido', img:'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=500&auto=format&fit=crop' },
    { id:2, name:'Caja Primaveral', desc:'Mix de flores de temporada en caja kraft. Un regalo memorable.', price:'$12.000', category:'caja', badge:'', img:'https://images.unsplash.com/photo-1562931088-12f4e0823c74?w=500&auto=format&fit=crop' },
    { id:3, name:'Bouquet Pastel', desc:'Tulipanes, ranúnculos y gypsophila en tonos suaves y delicados.', price:'$9.200', category:'bouquet', badge:'Nuevo', img:'https://images.unsplash.com/photo-1490750967868-88df5691cc87?w=500&auto=format&fit=crop' },
    { id:4, name:'Centro de Mesa', desc:'Arreglo elaborado para eventos y celebraciones. Impacto visual garantizado.', price:'$18.000', category:'evento', badge:'', img:'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=500&auto=format&fit=crop' },
    { id:5, name:'Caja Luxury', desc:'Rosas ecuatorianas premium en caja negra. El regalo más sofisticado.', price:'$22.000', category:'caja', badge:'Premium', img:'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=500&auto=format&fit=crop' },
    { id:6, name:'Bouquet Silvestre', desc:'Flores silvestres y hierbas aromáticas para un look natural y único.', price:'$7.500', category:'bouquet', badge:'', img:'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=500&auto=format&fit=crop' },
  ];

  /* ── MARQUEE ── */
  const items = ['Flores frescas cada día','Envíos a domicilio','Pedidos especiales','Bodas y eventos','Bouquets artesanales'];
  const marqueeTrackEl = document.getElementById('marqueeTrack');
  const allItems = [...items, ...items]; // duplicate for infinite loop
  allItems.forEach(t => {
    const span = document.createElement('span');
    span.className = 'marquee-item';
    span.innerHTML = `<span class="marquee-dot">✦</span> ${t}`;
    marqueeTrackEl.appendChild(span);
  });

  /* ── CAROUSEL ── */
  const track = document.getElementById('carouselTrack');
  const dotsWrap = document.getElementById('carouselDots');
  const progressBar = document.getElementById('progressBar');
  const SLIDE_DURATION = 5000; // 5 segundos
  let currentIndex = 0;
  let autoTimer = null;
  let progressTimer = null;
  let progressStart = null;

  // Calcular cuántas slides se ven según el viewport
  function visibleCount() {
    const w = window.innerWidth;
    if (w <= 600) return 1;
    if (w <= 900) return 2;
    return 3;
  }

  // Generar slides
  products.forEach((p, i) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    slide.innerHTML = `
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-price">${p.price}</div>
      </div>
    `;
    slide.addEventListener('click', () => openLightbox(p));
    track.appendChild(slide);
  });

  // Generar dots (uno por slide posible)
  function buildDots() {
    dotsWrap.innerHTML = '';
    const maxIndex = products.length - visibleCount();
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
      dot.setAttribute('aria-label', `Ir a slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function updateDots() {
    dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }

  function getSlideWidth() {
    const slides = track.querySelectorAll('.carousel-slide');
    if (!slides.length) return 0;
    const style = getComputedStyle(slides[0]);
    return slides[0].offsetWidth + parseInt(style.marginRight || 0);
  }

  function goTo(index) {
    const maxIndex = products.length - visibleCount();
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    track.style.transform = `translateX(-${currentIndex * getSlideWidth()}px)`;
    updateDots();
    resetProgress();
  }

  function next() { goTo(currentIndex + 1 >= products.length - visibleCount() + 1 ? 0 : currentIndex + 1); }
  function prev() { goTo(currentIndex <= 0 ? products.length - visibleCount() : currentIndex - 1); }

  // Barra de progreso animada
  function resetProgress() {
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    clearTimeout(autoTimer);
    cancelAnimationFrame(progressTimer);

    // Pequeño delay para reiniciar la animación CSS
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        progressBar.style.transition = `width ${SLIDE_DURATION}ms linear`;
        progressBar.style.width = '100%';
      });
    });

    autoTimer = setTimeout(() => next(), SLIDE_DURATION);
  }

  // Pausa al hacer hover
  document.getElementById('carouselViewport').addEventListener('mouseenter', () => {
    clearTimeout(autoTimer);
    progressBar.style.animationPlayState = 'paused';
    // Freeza la barra en su posición actual
    const computed = getComputedStyle(progressBar);
    progressBar.style.transition = 'none';
    progressBar.style.width = computed.width;
  });
  document.getElementById('carouselViewport').addEventListener('mouseleave', () => {
    resetProgress();
  });

  // Flechas
  document.getElementById('carouselPrev').addEventListener('click', () => { prev(); });
  document.getElementById('carouselNext').addEventListener('click', () => { next(); });

  // Swipe táctil
  let touchStartX = 0;
  document.getElementById('carouselViewport').addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  document.getElementById('carouselViewport').addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  });

  // Init
  buildDots();
  resetProgress();

  // Recalcular en resize
  window.addEventListener('resize', () => {
    buildDots();
    goTo(currentIndex);
  });

  /* ── LIGHTBOX ── */
  function openLightbox(p) {
    document.getElementById('lightboxImg').src = p.img;
    document.getElementById('lightboxName').textContent = p.name;
    document.getElementById('lightboxDesc').textContent = p.desc;
    document.getElementById('lightboxPrice').textContent = p.price;
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === document.getElementById('lightbox')) closeLightbox();
  });
  function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── NAVBAR scroll ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ── HAMBURGER ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  function closeMobile() { mobileMenu.classList.remove('open'); }

  /* ── SCROLL REVEAL ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  function observeAll() {
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
  observeAll();
  // Re-observe product cards after render
  setTimeout(observeAll, 100);

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ── FORM ── */
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
  });
</script>  



    });
