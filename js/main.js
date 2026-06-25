// Milecrest site interactions

// --- Sticky nav background on scroll ---
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 20);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// --- Mobile menu toggle ---
const burger = document.getElementById('navBurger');
const mobile = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  const open = mobile.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
mobile.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    mobile.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

// --- Scroll reveal ---
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

// --- Footer year (defensive, in case of future use) ---
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
