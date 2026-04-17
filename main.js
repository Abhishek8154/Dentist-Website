// ===== CUSTOM LUXURY CURSOR =====
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');

if (dot && ring) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  
  // Smooth dragging for ring
  function animateCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    
    dot.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
    ring.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`;
    
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Hover states on interactables
  const interactables = document.querySelectorAll('a, button, input, select, textarea, .service-card, .team-card, .contact-quick-item, .slider-dot');
  interactables.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  floatingCta.classList.toggle('visible', window.scrollY > 400);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ===== FLOATING CTA =====
const floatingCta = document.getElementById('floatingCta');

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.service-card, .team-card, .why-feature, .process-step, .testimonial-card, .contact-detail, .about-feature, .why-stat-card').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== HERO PARTICLES =====
const particlesContainer = document.getElementById('heroParticles');
if (particlesContainer) {
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = Math.random() * 8 + 5;
    const delay = Math.random() * 5;
    const opacity = Math.random() * 0.4 + 0.05;
    const colors = ['rgba(79,134,247', 'rgba(0,201,177', 'rgba(124,58,237'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `width:${size}px;height:${size}px;left:${x}%;top:${y}%;background:${color},${opacity});animation-duration:${dur}s;animation-delay:${delay}s;`;
    particlesContainer.appendChild(p);
  }
}

// ===== TESTIMONIALS SLIDER =====
const track = document.getElementById('testimonialsTrack');
const dotsContainer = document.getElementById('sliderDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentSlide = 0;
const slides = track ? track.querySelectorAll('.testimonial-card') : [];
const totalSlides = slides.length;
const visibleCount = window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1;

function getCardWidth() {
  if (!track || !slides[0]) return 0;
  const card = slides[0];
  const gap = 16;
  return card.offsetWidth + gap;
}

function updateSlider() {
  if (!track) return;
  const cardW = getCardWidth();
  track.style.transform = `translateX(-${currentSlide * cardW}px)`;
  document.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

if (dotsContainer && totalSlides > 0) {
  const dotCount = Math.max(1, totalSlides - visibleCount + 1);
  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => { currentSlide = i; updateSlider(); });
    dotsContainer.appendChild(dot);
  }
}

if (nextBtn) nextBtn.addEventListener('click', () => {
  const maxSlide = Math.max(0, totalSlides - visibleCount);
  currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
  updateSlider();
});

if (prevBtn) prevBtn.addEventListener('click', () => {
  const maxSlide = Math.max(0, totalSlides - visibleCount);
  currentSlide = currentSlide <= 0 ? maxSlide : currentSlide - 1;
  updateSlider();
});

// Auto-advance slider
let sliderTimer = setInterval(() => {
  if (!track) return;
  const maxSlide = Math.max(0, totalSlides - (window.innerWidth > 900 ? 3 : 1));
  currentSlide = currentSlide >= maxSlide ? 0 : currentSlide + 1;
  updateSlider();
}, 4500);



// ===== APPOINTMENT FORM =====
const form = document.getElementById('appointmentForm');
const formSuccess = document.getElementById('formSuccess');
const formSubmitBtn = document.getElementById('formSubmitBtn');

// Set minimum date to today
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formSubmitBtn.textContent = 'Booking...';
    formSubmitBtn.disabled = true;
    setTimeout(() => {
      form.style.display = 'none';
      formSuccess.classList.add('show');
    }, 1400);
  });
}

// ===== COOKIE BANNER =====
const cookieBanner = document.getElementById('cookieBanner');
const cookieAccept = document.getElementById('cookieAccept');
if (!localStorage.getItem('cookieAccepted') && cookieBanner) {
  cookieBanner.style.display = 'flex';
} else if (cookieBanner) {
  cookieBanner.classList.add('hidden');
}
if (cookieAccept) {
  cookieAccept.addEventListener('click', () => {
    localStorage.setItem('cookieAccepted', '1');
    cookieBanner.classList.add('hidden');
  });
}

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--blue)';
        }
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => navObserver.observe(s));
