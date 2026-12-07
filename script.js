// Olivia S. Watson · Creative Portfolio
// Interactive navigation and project category filtering.
const mobileToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
const dropdownToggle = document.querySelector('.nav-dropdown-toggle');
const dropdownGroup = document.querySelector('.nav-group');

mobileToggle?.addEventListener('click', () => {
  const open = primaryNav.classList.toggle('is-open');
  mobileToggle.setAttribute('aria-expanded', String(open));
  mobileToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
dropdownToggle?.addEventListener('click', () => {
  const open = dropdownGroup.classList.toggle('is-open');
  dropdownToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('#primary-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    primaryNav.classList.remove('is-open');
    dropdownGroup.classList.remove('is-open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    dropdownToggle?.setAttribute('aria-expanded', 'false');
  });
});
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.work-card')];
function setFilter(category) {
  filters.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
}
filters.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
const categories = {'producing':'producing','art-department':'art','photography':'photo','pr':'pr'};
document.querySelectorAll('#portfolio-menu a').forEach(link => {
  link.addEventListener('click', () => {
    const id = link.getAttribute('href')?.slice(1);
    if (categories[id]) setFilter(categories[id]);
    else if (id === 'portfolio') setFilter('all');
  });
});
window.addEventListener('hashchange', () => {
  const hash = location.hash.slice(1);
  if (hash in categories) setFilter(categories[hash]);
});
if (location.hash.slice(1) in categories) setFilter(categories[location.hash.slice(1)]);
document.querySelector('#year').textContent = new Date().getFullYear();
