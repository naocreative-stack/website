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

// Cookie / privacy notice
const banner = document.querySelector('.cookie-banner');
if (banner) {
  if (localStorage.getItem('se-cookie-ok')) {
    banner.classList.add('hidden');
  }
  const okBtn = banner.querySelector('button');
  if (okBtn) okBtn.addEventListener('click', () => {
    localStorage.setItem('se-cookie-ok', '1');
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
document.querySelectorAll('.logo img, .card-img, .partner-logo, .card-logo').forEach(img => {
  img.addEventListener('error', () => { img.style.display = 'none'; });
});
