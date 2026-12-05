const toggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#navbar');

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header') || event.target.closest('nav a')) setMenu(false);
});
matchMedia('(min-width:992px)').addEventListener('change', () => setMenu(false));
nav.querySelector('a.active')?.setAttribute('aria-current', 'page');

const motion = matchMedia('(prefers-reduced-motion: reduce)');
function animateNumber(element) {
  const target = Number(element.dataset.target);
  const prefix = element.dataset.prefix || '';
  const start = performance.now();
  function frame(now) {
    const progress = motion.matches ? 1 : Math.min(1, (now - start) / 950);
    element.textContent = prefix + Math.round(target * (1 - (1 - progress) ** 3));
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motion.matches) continue;
      if (entry.target.matches('[data-target]')) animateNumber(entry.target);
      else entry.target.classList.add('appeared');
    }
  });
  document.querySelectorAll('[data-aos], .cifra-numero, .act-card').forEach(el => observer.observe(el));
}
