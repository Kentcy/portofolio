/**
 * Main JavaScript untuk Website Portofolio Muhamad Farhan
 * - Manajemen Dark/Light Mode dengan persistensi localStorage
 * - Active link state & Scroll-Spy untuk Floating Sidebar (Desktop) & Bottom Bar (Mobile)
 * - Animasi scroll halus menggunakan IntersectionObserver
 */

const skillCategoryData = {
  web: {
    stack: [
      { name: 'HTML5', highlighted: true },
      { name: 'CSS3', highlighted: true },
      { name: 'JavaScript', highlighted: true },
      { name: 'Tailwind CSS', highlighted: true },
      { name: 'Materialize CSS', highlighted: false },
      { name: 'Responsive Design', highlighted: false },
      { name: 'GitHub Pages', highlighted: false },
    ],
    tools: ['VS Code', 'Git', 'GitHub', 'Live Server', 'Chrome DevTools'],
  },
  uiux: {
    stack: [
      { name: 'Figma', highlighted: true },
      { name: 'Wireframing', highlighted: true },
      { name: 'Prototyping', highlighted: true },
      { name: 'UI/UX Design', highlighted: false },
      { name: 'User Flow', highlighted: false },
      { name: 'Mockup Design', highlighted: false },
    ],
    tools: ['Figma', 'Canva', 'Design System'],
  },
  backend: {
    stack: [
      { name: 'Python', highlighted: true },
      { name: 'Django', highlighted: true },
      { name: 'Machine Learning (Dasar)', highlighted: false },
      { name: 'Data Preprocessing', highlighted: false },
      { name: 'Decision Support System (SPK)', highlighted: false },
    ],
    tools: ['PowerShell', 'Git', 'GitHub', 'Microsoft Excel'],
  },
  tools: {
    stack: [
      { name: 'Git & GitHub', highlighted: true },
      { name: 'VS Code', highlighted: true },
      { name: 'Figma', highlighted: true },
      { name: 'PowerShell', highlighted: false },
      { name: 'Microsoft Word', highlighted: false },
      { name: 'Microsoft Excel', highlighted: false },
      { name: 'Microsoft PowerPoint', highlighted: false },
    ],
    tools: ['Canva', 'GitHub Pages', 'Pull Request Workflow'],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initActiveNav();
  initScrollSpy();
  initScrollReveal();
  initSkillCategorySwitcher();
  initDetailToggles();
  initMoreLists();
  initAchievementMore();
  initCertificateLightbox();
  initBackgroundMusicPlayer();
  initEducationGallery();
});

/**
 * Membuka dan menutup detail kartu secara independen.
 */
function initDetailToggles() {
  const toggles = document.querySelectorAll('[data-detail-toggle]');
  if (!toggles.length) return;

  toggles.forEach((toggle) => {
    const panelId = toggle.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    const label = toggle.querySelector('[data-detail-toggle-label]');

    if (!panel || !label) {
      console.error('Detail toggle is missing its panel or label.');
      return;
    }

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(isExpanded));
      label.textContent = isExpanded ? 'Sembunyikan' : 'Lihat Detail';
      panel.classList.toggle('is-open', isExpanded);
      panel.setAttribute('aria-hidden', String(!isExpanded));
      panel.inert = !isExpanded;
    });
  });
}

/**
 * Menampilkan kartu tambahan pada tiap daftar secara terpisah.
 */
function initMoreLists() {
  const toggles = document.querySelectorAll('[data-more-toggle]');
  if (!toggles.length) return;

  toggles.forEach((toggle) => {
    const panelId = toggle.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    const label = toggle.querySelector('[data-more-toggle-label]');
    const expandedLabel = toggle.getAttribute('data-expanded-label');
    const collapsedLabel = toggle.getAttribute('data-collapsed-label');

    if (!panel || !label || !expandedLabel || !collapsedLabel) {
      console.error('More-items toggle is missing its panel, label, or label text.');
      return;
    }

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(isExpanded));
      label.textContent = isExpanded ? expandedLabel : collapsedLabel;
      panel.classList.toggle('is-open', isExpanded);
      panel.setAttribute('aria-hidden', String(!isExpanded));
      panel.inert = !isExpanded;
    });
  });
}

/**
 * Menampilkan item pencapaian tambahan secara terpisah dari daftar lainnya.
 */
function initAchievementMore() {
  const toggle = document.querySelector('[data-achievement-more-toggle]');
  if (!toggle) return;

  const panelId = toggle.getAttribute('aria-controls');
  const panel = panelId ? document.getElementById(panelId) : null;
  const label = toggle.querySelector('[data-achievement-more-label]');

  if (!panel || !label) {
    console.error('Achievement toggle is missing its panel or label.');
    return;
  }

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(isExpanded));
    label.textContent = isExpanded ? 'Tampilkan Lebih Sedikit' : 'Lihat Selengkapnya';
    panel.classList.toggle('is-open', isExpanded);
    panel.setAttribute('aria-hidden', String(!isExpanded));
    panel.inert = !isExpanded;
  });
}

/**
 * Membuka lightbox sertifikat PDF maupun gambar.
 */
function initCertificateLightbox() {
  const triggers = document.querySelectorAll('[data-cert-open]');
  if (!triggers.length) return;

  const modal = document.getElementById('certificate-lightbox');
  const title = document.getElementById('certificate-lightbox-title');
  const issuer = document.getElementById('certificate-lightbox-issuer');
  const date = document.getElementById('certificate-lightbox-date');
  const description = document.getElementById('certificate-lightbox-description');
  const image = document.getElementById('certificate-lightbox-image');
  const pdf = document.getElementById('certificate-lightbox-pdf');
  const fallback = document.getElementById('certificate-lightbox-fallback');
  const closeButton = modal && modal.querySelector('[data-certificate-lightbox-close]');
  const originalLink = document.getElementById('certificate-lightbox-original');
  const originalLabel = document.getElementById('certificate-lightbox-original-label');
  const verifyLink = document.getElementById('certificate-lightbox-verify');

  if (
    !modal || !title || !issuer || !date || !description || !image || !pdf ||
    !fallback || !closeButton || !originalLink || !originalLabel || !verifyLink
  ) {
    console.error('Certificate lightbox is missing a required element.');
    return;
  }

  let lastTrigger = null;
  let activeFormat = null;

  const closeModal = () => {
    if (!modal.classList.contains('is-open')) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modal.inert = true;
    document.body.classList.remove('overflow-hidden');
    if (lastTrigger) lastTrigger.focus();
  };

  image.addEventListener('error', () => {
    if (activeFormat !== 'image') return;
    image.classList.add('hidden');
    fallback.textContent = 'Gambar sertifikat tidak dapat dimuat.';
    fallback.classList.remove('hidden');
  });

  pdf.addEventListener('load', () => {
    if (activeFormat === 'pdf' && modal.classList.contains('is-open')) closeButton.focus();
  });

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const card = trigger.closest(
        '[data-cert-title][data-cert-issuer][data-cert-date][data-cert-desc]'
      );
      const file = trigger.dataset.certFile || (card && card.dataset.certFile);

      if (!card || !file) {
        console.error('Certificate lightbox trigger is missing certificate data.');
        return;
      }

      const extension = file.split(/[?#]/, 1)[0].split('.').pop().toLowerCase();
      const isPdf = extension === 'pdf';
      const isImage = ['png', 'jpg', 'jpeg'].includes(extension);

      if (!isPdf && !isImage) {
        console.error(`Unsupported certificate file format: ${extension}`);
        return;
      }

      lastTrigger = trigger;
      title.textContent = card.dataset.certTitle;
      issuer.textContent = `Penerbit: ${card.dataset.certIssuer}`;
      date.textContent = `Tanggal: ${card.dataset.certDate}`;
      description.textContent = card.dataset.certDesc;
      fallback.classList.add('hidden');
      image.classList.add('hidden');
      pdf.classList.add('hidden');
      originalLink.href = file;

      if (isPdf) {
        activeFormat = 'pdf';
        pdf.src = file;
        pdf.title = `Sertifikat ${card.dataset.certTitle}`;
        pdf.classList.remove('hidden');
        originalLabel.textContent = 'Buka PDF di Tab Baru';
      } else {
        activeFormat = 'image';
        image.src = file;
        image.alt = `Sertifikat ${card.dataset.certTitle}`;
        image.classList.remove('hidden');
        originalLabel.textContent = 'Buka Gambar Asli';
      }

      const verifyUrl = trigger.dataset.certUrl || card.dataset.certUrl;
      verifyLink.hidden = !verifyUrl;
      if (verifyUrl) verifyLink.href = verifyUrl;
      else verifyLink.removeAttribute('href');

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      modal.inert = false;
      document.body.classList.add('overflow-hidden');
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
}

/**
 * Mengganti teknologi dan tools sesuai kategori keahlian yang dipilih.
 */
function initSkillCategorySwitcher() {
  const section = document.getElementById('skills');
  if (!section) return;

  const categoryButtons = section.querySelectorAll('[data-skill-category]');
  const stackContainer = section.querySelector('[data-skill-stack]');
  const toolsContainer = section.querySelector('[data-skill-tools]');

  if (!categoryButtons.length || !stackContainer || !toolsContainer) {
    console.error('Skills section is missing category buttons or content containers.');
    return;
  }

  const activeClasses = [
    'border-2',
    'border-slate-900',
    'dark:border-white',
    'bg-white',
    'dark:bg-slate-800',
    'shadow-sm',
  ];
  const inactiveClasses = [
    'border',
    'border-slate-200',
    'dark:border-slate-800',
    'bg-slate-50/70',
    'dark:bg-slate-900/50',
    'hover:border-slate-400',
    'dark:hover:border-slate-600',
    'cursor-pointer',
  ];
  let renderTimeoutId = null;

  function renderChips(container, items, isStack) {
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      const chip = document.createElement('span');

      if (isStack && item.highlighted) {
        chip.className =
          'bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm';
        const sparkle = document.createElement('span');
        sparkle.className = 'mr-1';
        sparkle.setAttribute('aria-hidden', 'true');
        sparkle.textContent = '✦';
        chip.append(sparkle);
      } else if (isStack) {
        chip.className =
          'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-full px-4 py-1.5 text-sm font-medium';
      } else {
        chip.className =
          'rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300';
      }

      chip.append(document.createTextNode(isStack ? item.name : item));
      fragment.append(chip);
    });

    container.replaceChildren(fragment);
  }

  function selectCategory(button, animate) {
    const category = skillCategoryData[button.dataset.skillCategory];
    if (!category) {
      console.error(`Unknown skills category: ${button.dataset.skillCategory}`);
      return;
    }

    categoryButtons.forEach((categoryButton) => {
      const isActive = categoryButton === button;
      categoryButton.classList.remove(...activeClasses, ...inactiveClasses);
      categoryButton.classList.add(...(isActive ? activeClasses : inactiveClasses));
      categoryButton.setAttribute('aria-pressed', String(isActive));
    });

    if (renderTimeoutId !== null) {
      window.clearTimeout(renderTimeoutId);
      renderTimeoutId = null;
    }

    const updateContents = () => {
      renderChips(stackContainer, category.stack, true);
      renderChips(toolsContainer, category.tools, false);
      stackContainer.classList.remove('opacity-0');
      toolsContainer.classList.remove('opacity-0');
      renderTimeoutId = null;
    };

    if (!animate) {
      updateContents();
      return;
    }

    stackContainer.classList.add('opacity-0');
    toolsContainer.classList.add('opacity-0');
    renderTimeoutId = window.setTimeout(updateContents, 120);
  }

  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => selectCategory(button, true));
  });

  const defaultButton =
    section.querySelector('[data-skill-category="web"]') || categoryButtons[0];
  selectCategory(defaultButton, false);
}

/**
 * Mengatur pemutar musik latar di halaman About.
 */
function initBackgroundMusicPlayer() {
  const audio = document.getElementById('bg-music');
  const firstToggleButton = document.querySelector(
    '#sidebar-music-toggle, [data-music-toggle]'
  );
  if (!audio || !firstToggleButton) return;

  const toggleButtons = Array.from(
    document.querySelectorAll('#sidebar-music-toggle, [data-music-toggle]')
  );
  const player = document.querySelector('[data-music-player]');
  const progressTrack = player && player.querySelector('[data-music-progress]');
  const progressFill = player && player.querySelector('[data-music-progress-fill]');
  const currentTimeLabel = player && player.querySelector('[data-music-current-time]');
  const durationLabel = player && player.querySelector('[data-music-duration]');
  const subtitle = player && player.querySelector('[data-music-subtitle]');
  const musicIsPlayingKey = 'music_isPlaying';
  const musicCurrentTimeKey = 'music_currentTime';
  const trackTitle =
    "Merry Christmas Please Don't Call, What If I Call, About You - Bleachers, Alex Crichton, & The 1975";
  let isNavigatingAway = false;
  let storageWarningShown = false;

  if (
    player &&
    (!progressTrack || !progressFill || !currentTimeLabel || !durationLabel || !subtitle)
  ) {
    console.error('Background music player is missing a required control.');
    return;
  }

  const warnStorageFailure = (operation, error) => {
    if (storageWarningShown) return;
    storageWarningShown = true;
    console.warn(`Could not ${operation} background music state in localStorage.`, error);
  };

  const readMusicState = (key) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      warnStorageFailure('read', error);
      return null;
    }
  };

  const persistMusicState = (isPlaying) => {
    try {
      localStorage.setItem(musicIsPlayingKey, String(isPlaying));
      localStorage.setItem(
        musicCurrentTimeKey,
        String(Number.isFinite(audio.currentTime) ? audio.currentTime : 0)
      );
    } catch (error) {
      warnStorageFailure('save', error);
    }
  };

  const savedCurrentTimeValue = readMusicState(musicCurrentTimeKey);
  const savedCurrentTime = Number(savedCurrentTimeValue);
  const hasSavedCurrentTime =
    savedCurrentTimeValue !== null && Number.isFinite(savedCurrentTime) && savedCurrentTime >= 0;
  const shouldResumePlayback = readMusicState(musicIsPlayingKey) === 'true';
  let savedTimeRestored = false;

  audio.volume = 0.35;

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  const updatePlaybackState = () => {
    const isPlaying = !audio.paused;

    toggleButtons.forEach((button) => {
      button.classList.toggle('is-playing', isPlaying);
      button.setAttribute('aria-pressed', String(isPlaying));
      const playIcon = button.querySelector('[data-play-icon]');
      const pauseIcon = button.querySelector('[data-pause-icon]');
      if (playIcon) playIcon.classList.toggle('hidden', isPlaying);
      if (pauseIcon) pauseIcon.classList.toggle('hidden', !isPlaying);
    });

    if (player) player.classList.toggle('is-playing', isPlaying);
  };

  const updateProgress = () => {
    if (!progressTrack || !progressFill || !currentTimeLabel || !durationLabel) return;

    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    const currentTime = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const progress = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

    progressFill.style.width = `${progress}%`;
    currentTimeLabel.textContent = formatTime(currentTime);
    durationLabel.textContent = formatTime(duration);
    progressTrack.setAttribute('aria-valuemax', String(duration));
    progressTrack.setAttribute('aria-valuenow', String(currentTime));
    progressTrack.setAttribute(
      'aria-valuetext',
      `${formatTime(currentTime)} of ${formatTime(duration)}`
    );
  };

  const restoreSavedTime = () => {
    if (savedTimeRestored || !hasSavedCurrentTime || audio.readyState < 1) return;

    let restoredTime = savedCurrentTime;
    if (Number.isFinite(audio.duration)) {
      restoredTime = Math.min(restoredTime, Math.max(audio.duration - 0.05, 0));
    }

    try {
      audio.currentTime = restoredTime;
      savedTimeRestored = true;
      updateProgress();
    } catch (error) {
      savedTimeRestored = true;
      console.warn('Could not restore the saved background music position.', error);
    }
  };

  const handlePlayFailure = (error) => {
    updatePlaybackState();
    if (subtitle) {
      subtitle.textContent =
        error && error.name === 'NotAllowedError' ? 'Klik untuk melanjutkan musik' : 'Audio belum tersedia';
    }
    persistMusicState(false);
    console.warn('Background music could not be played.', error);
  };

  const requestPlayback = () => {
    try {
      const playRequest = audio.play();
      if (playRequest && typeof playRequest.catch === 'function') {
        playRequest.catch(handlePlayFailure);
      }
    } catch (error) {
      handlePlayFailure(error);
    }
  };

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (audio.paused) {
        requestPlayback();
      } else {
        audio.pause();
      }
    });
  });

  audio.addEventListener('play', () => {
    updatePlaybackState();
    persistMusicState(true);
  });
  audio.addEventListener('pause', () => {
    updatePlaybackState();
    if (!isNavigatingAway) persistMusicState(false);
  });
  audio.addEventListener('timeupdate', () => {
    updateProgress();
    if (!isNavigatingAway) persistMusicState(!audio.paused);
  });
  audio.addEventListener('durationchange', updateProgress);
  audio.addEventListener('loadedmetadata', () => {
    if (subtitle) subtitle.textContent = trackTitle;
    restoreSavedTime();
    updateProgress();
  });
  audio.addEventListener('error', () => {
    if (subtitle) subtitle.textContent = 'Audio belum tersedia';
    updatePlaybackState();
    updateProgress();
    if (!isNavigatingAway) persistMusicState(false);
  });

  if (progressTrack) {
    const seekToPosition = (clientX) => {
      const duration = audio.duration;
      const bounds = progressTrack.getBoundingClientRect();
      if (!Number.isFinite(duration) || duration <= 0 || bounds.width <= 0) return;

      const position = Math.min(Math.max((clientX - bounds.left) / bounds.width, 0), 1);
      audio.currentTime = position * duration;
    };

    progressTrack.addEventListener('click', (event) => {
      seekToPosition(event.clientX);
    });

    progressTrack.addEventListener('keydown', (event) => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

      let targetTime = audio.currentTime;
      if (event.key === 'ArrowLeft') {
        targetTime -= 5;
      } else if (event.key === 'ArrowRight') {
        targetTime += 5;
      } else if (event.key === 'Home') {
        targetTime = 0;
      } else if (event.key === 'End') {
        targetTime = audio.duration;
      } else {
        return;
      }

      event.preventDefault();
      audio.currentTime = Math.min(Math.max(targetTime, 0), audio.duration);
    });
  }

  const saveBeforeLeaving = () => {
    isNavigatingAway = true;
    persistMusicState(!audio.paused);
  };
  window.addEventListener('beforeunload', saveBeforeLeaving);
  window.addEventListener('pagehide', saveBeforeLeaving);

  restoreSavedTime();
  updatePlaybackState();
  updateProgress();
  if (shouldResumePlayback) requestPlayback();
}

/**
 * Mengatur pemilihan foto kampus melalui hover, klik, dan drag.
 */
function initEducationGallery() {
  const galleries = document.querySelectorAll('[data-education-gallery]');
  if (!galleries.length) return;

  galleries.forEach((gallery) => {
    const panels = Array.from(gallery.querySelectorAll('[data-education-photo]'));
    if (!panels.length) return;

    let isDragging = false;

    const selectPanel = (selectedPanel) => {
      panels.forEach((panel) => {
        const isSelected = panel === selectedPanel;
        panel.classList.toggle('is-expanded', isSelected);
        panel.setAttribute('aria-pressed', String(isSelected));
      });
    };

    const showFallback = (image, panel) => {
      const fallback = panel.querySelector('[data-education-photo-fallback]');
      if (!fallback) {
        console.error('Education gallery image is missing its fallback element.');
        return;
      }

      image.classList.add('hidden');
      fallback.classList.remove('hidden');
      fallback.classList.add('flex');
    };

    panels.forEach((panel) => {
      const image = panel.querySelector('img');
      if (!image) {
        console.error('Education gallery panel is missing its image.');
        return;
      }

      image.addEventListener('error', () => showFallback(image, panel));
      if (image.complete && image.naturalWidth === 0) showFallback(image, panel);

      panel.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') selectPanel(panel);
      });
      panel.addEventListener('pointerdown', () => {
        isDragging = true;
        selectPanel(panel);
      });
      panel.addEventListener('click', () => selectPanel(panel));
    });

    document.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      const target = document.elementFromPoint(event.clientX, event.clientY);
      const panel = target && target.closest('[data-education-photo]');
      if (panel && gallery.contains(panel)) selectPanel(panel);
    });

    const stopDragging = () => {
      isDragging = false;
    };
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);
  });
}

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
  const targets = document.querySelectorAll('.reveal, .reveal-slow, #quote .quote-line');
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
