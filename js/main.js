/**
 * Main JavaScript untuk Website Portofolio Muhamad Farhan
 * - Manajemen Dark/Light Mode dengan persistensi localStorage
 * - Active link state & Scroll-Spy untuk Floating Sidebar (Desktop) & Bottom Bar (Mobile)
 * - Animasi scroll halus menggunakan IntersectionObserver
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initActiveNav();
  initScrollSpy();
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
 * Menerapkan class aktif pada elemen navigasi yang sesuai.
 */
function setActiveNavByKey(activeKey) {
  const navLinks = document.querySelectorAll('[data-nav]');
  if (!navLinks.length) return;

  const activeClasses = ['bg-primary-600', 'text-white', 'shadow-sm'];
  const inactiveClasses = [
    'text-slate-600',
    'dark:text-slate-300',
    'hover:bg-slate-100',
    'dark:hover:bg-slate-800',
  ];

  navLinks.forEach((link) => {
    const target = link.getAttribute('data-nav');
    if (target === activeKey) {
      link.classList.remove(...inactiveClasses);
      link.classList.add(...activeClasses);
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove(...activeClasses);
      link.classList.add(...inactiveClasses);
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * Menandai link navigasi aktif berdasarkan halaman saat ini.
 */
function initActiveNav() {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  let current = 'home';
  if (path.endsWith('about.html')) {
    current = 'about';
  } else if (path.endsWith('projects.html')) {
    current = 'projects';
  } else if (hash === '#contact') {
    current = 'contact';
  } else if (hash === '#about') {
    current = 'about';
  } else if (hash === '#projects') {
    current = 'projects';
  }

  setActiveNavByKey(current);
}

/**
 * Memantau section di index.html (#home, #about, #projects, #contact)
 * dan memperbarui state aktif pada sidebar/bottom-bar saat di-scroll.
 */
function initScrollSpy() {
  const sectionIds = ['home', 'about', 'projects', 'contact'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  // Jalankan Scroll-Spy hanya jika berada di halaman index.html (memiliki section #home & #contact)
  if (sections.length < 2 || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNavByKey(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-30% 0px -40% 0px',
    }
  );

  sections.forEach((section) => observer.observe(section));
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
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  // Jeda singkat agar transisi awal di #home terlihat halus saat halaman pertama kali dibuka
  requestAnimationFrame(() => {
    setTimeout(() => {
      targets.forEach((el) => observer.observe(el));
    }, 60);
  });
}
