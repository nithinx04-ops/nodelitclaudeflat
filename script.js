// NodeLit — minimal interaction layer (no scroll-story / cinematic animation)
document.getElementById('year').textContent = new Date().getFullYear();

// Header solidify on scroll
const header = document.getElementById('siteHeader');
const onScroll = () => {
  if (window.scrollY > 40) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
};
document.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu toggle
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

const heroImg = document.getElementById('heroImg');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced && heroImg) {
  let ticking = false;
  document.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const shift = Math.min(y * 0.15, 100);
        const scale = 1.02 + Math.min(y * 0.0001, 0.05);
        heroImg.style.transform = `translateY(${shift}px) scale(${scale})`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}
