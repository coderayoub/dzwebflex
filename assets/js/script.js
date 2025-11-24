// DZ Web Flow Interactions
const ready = (fn) => document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn);

ready(() => {
  const navLinks = document.querySelector('.nav-links');
  const burger = document.querySelector('.burger');
  const scrollTop = document.getElementById('scrollTop');
  const langToggle = document.querySelector('.lang-toggle');
  const modal = document.getElementById('productModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalProduct = document.getElementById('modalProduct');
  const modalClose = document.querySelector('.modal-close');
  let currentLang = localStorage.getItem('dz-lang') || 'en';

  // Mobile navigation
  if (burger) {
    burger.addEventListener('click', () => navLinks.classList.toggle('show'));
  }

  // Scroll top
  window.addEventListener('scroll', () => {
    if (window.scrollY > 320) scrollTop.classList.add('show');
    else scrollTop.classList.remove('show');
  });

  scrollTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Language toggle
  function applyLanguage(lang) {
    document.body.classList.toggle('lang-ar', lang === 'ar');
    document.documentElement.lang = lang;
    document.querySelectorAll('.i18n').forEach(el => {
      const text = el.dataset[lang];
      if (text) {
        if (el.placeholder !== undefined) el.placeholder = text;
        else el.textContent = text;
      }
    });
    if (langToggle) langToggle.textContent = lang === 'ar' ? 'EN' : 'AR';
    localStorage.setItem('dz-lang', lang);
  }

  langToggle?.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    applyLanguage(currentLang);
  });

  applyLanguage(currentLang);

  // Slider duplication for smooth loop
  document.querySelectorAll('.slider-track').forEach(track => {
    track.innerHTML += track.innerHTML;
  });

  // Modal handling
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modalTitle.textContent = btn.dataset.title;
      modalProduct.value = btn.dataset.title;
      modal.classList.add('active');
    });
  });

  modalClose?.addEventListener('click', () => modal.classList.remove('active'));
  modal?.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

  // Simple reveal animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('fade-in');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});