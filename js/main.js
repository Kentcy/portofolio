/**
 * Main JavaScript untuk Website Portofolio Muhamad Farhan
 * - Manajemen Dark/Light Mode dengan persistensi localStorage
 * - Active link state untuk Floating Sidebar (Desktop) & Bottom Bar (Mobile)
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initActiveNav();
  initScrollReveal();
});

/**
 * Mengatur toggle Dark/Light Mode dan menyimpannya ke localStorage.
 */
function initThemeToggle() {
  const htmlEl = document.documentElement;
  const toggleButtons = document.querySelectorAll('[data-theme-toggle]');

  const updateIcons = (isDark) => {
    document.querySelectorAll('[data-theme-icon="sun"]').forEach((el) => {
      el.classList.toggle('hidden', !isDark);
    });
    document.querySelectorAll('[data-theme-icon="moon"]').forEach((el) => {
      el.classList.toggle('hidden', isDark);
    });
    toggleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
    });
  };

  // Sinkronkan ikon dengan state awal
  updateIcons(htmlEl.classList.contains('dark'));

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isDark = htmlEl.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateIcons(isDark);
    });
  });
}

/**
 * Menandai link navigasi aktif berdasarkan halaman & hash saat ini.
 */
function initActiveNav() {
  const navLinks = document.querySelectorAll('[data-nav]');
  if (!navLinks.length) return;

  const activeClasses = ['bg-primary-600', 'text-white', 'shadow-sm'];
  const inactiveClasses = ['text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100', 'dark:hover:bg-slate-800'];

  const setActive = () => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();

    let current = 'home';
    if (path.endsWith('about.html')) {
      current = 'about';
    } else if (path.endsWith('projects.html')) {
      current = 'projects';
    } else if (hash === '#contact') {
      current = 'contact';
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('data-nav');
      if (target === current) {
        link.classList.remove(...inactiveClasses);
        link.classList.add(...activeClasses);
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove(...activeClasses);
        link.classList.add(...inactiveClasses);
        link.removeAttribute('aria-current');
      }
    });
  };

  setActive();
  window.addEventListener('hashchange', setActive);
}

/**
 * Mengaktifkan animasi fade-in halus saat elemen masuk ke viewport.
 */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}
