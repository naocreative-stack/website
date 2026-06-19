/* Serve Enfield — shared scripts */

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', mainNav.classList.contains('open'));
  });
}

// Cookie consent + Google Analytics (GA4)
// Analytics only loads after the visitor clicks "Accept". Declining loads nothing.
const GA_MEASUREMENT_ID = 'G-G68B7QL97X';

function loadGoogleAnalytics() {
  if (window.__seGaLoaded) return;
  window.__seGaLoaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
}

const banner = document.querySelector('.cookie-banner');
if (banner) {
  const consent = localStorage.getItem('se-analytics-consent');
  if (consent === 'granted') {
    loadGoogleAnalytics();
    banner.classList.add('hidden');
  } else if (consent === 'denied') {
    banner.classList.add('hidden');
  }
  const acceptBtn = banner.querySelector('.cookie-accept');
  const declineBtn = banner.querySelector('.cookie-decline');
  if (acceptBtn) acceptBtn.addEventListener('click', () => {
    localStorage.setItem('se-analytics-consent', 'granted');
    loadGoogleAnalytics();
    banner.classList.add('hidden');
  });
  if (declineBtn) declineBtn.addEventListener('click', () => {
    localStorage.setItem('se-analytics-consent', 'denied');
    banner.classList.add('hidden');
  });
}

// Card filters (Serve page + Local Churches page)
const filterSelects = document.querySelectorAll('.filters select');
if (filterSelects.length) {
  const cards = document.querySelectorAll('.project-card');
  const dayHeadings = document.querySelectorAll('.day-heading');
  const emptyMsg = document.querySelector('.filter-empty');
  const apply = () => {
    const active = {};
    filterSelects.forEach(s => { if (s.value) active[s.dataset.filter] = s.value; });
    let anyVisible = false;
    cards.forEach(card => {
      const show = Object.entries(active).every(([k, v]) =>
        (card.dataset[k] || '').split(' ').includes(v));
      card.style.display = show ? '' : 'none';
      if (show) anyVisible = true;
    });
    // Hide a day heading (and its grid) when none of its cards are visible
    dayHeadings.forEach(h => {
      const grid = h.nextElementSibling;
      const visible = grid && [...grid.querySelectorAll('.project-card')]
        .some(c => c.style.display !== 'none');
      h.style.display = visible ? '' : 'none';
      if (grid) grid.style.display = visible ? '' : 'none';
    });
    if (emptyMsg) emptyMsg.hidden = anyVisible;
  };
  filterSelects.forEach(s => s.addEventListener('change', apply));
}

// Image fallback: hide any image whose file isn't in images/ yet
document.querySelectorAll('.logo img, .card-img, .partner-logo, .card-logo, .logo-strip-row img').forEach(img => {
  img.addEventListener('error', () => { img.style.display = 'none'; });
});
