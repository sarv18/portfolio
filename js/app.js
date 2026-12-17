// Sarvesh Shelke — Portfolio interactions
// Theme toggle, mobile nav, scroll reveal, active nav highlight.

(function () {
  const root = document.getElementById('root');
  if (!root) return;

  /* ---------- Theme ---------- */
  const toggle = document.getElementById('theme-toggle');
  const meta = document.querySelector('meta[name="theme-color"]');
  const stored = (() => {
    try { return localStorage.getItem('ss-theme'); } catch (e) { return null; }
  })();

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0b10' : '#f7f6f2');
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      toggle.title = theme === 'dark' ? 'Switch to light theme' : 'Toggle dark theme';
    }
  }

  applyTheme(document.documentElement.dataset.theme || 'light');

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('ss-theme', next); } catch (e) {}
    });
  }

  // Follow OS changes only when the user hasn't chosen a theme.
  if (window.matchMedia && !stored) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      applyTheme(e.matches ? 'dark' : 'light');
    });
  }

  /* ---------- Mobile menu ---------- */
  const navToggle = root.querySelector('.nav-toggle');
  const navList = root.querySelector('.nav-list');

  function closeMenu() {
    if (!navToggle) return;
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    if (navList) navList.classList.remove('open');
  }

  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      navToggle.classList.toggle('active', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navList.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = root.querySelectorAll('.section, .tl-card, .card, .skill-group, .contact-card');
  if ('IntersectionObserver' in window) {
    revealEls.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Active nav link on scroll ---------- */
  const links = Array.from(root.querySelectorAll('.nav-list a'));
  const sections = links
    .map((a) => root.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const io2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-45% 0px -55% 0px' }
    );
    sections.forEach((s) => io2.observe(s));
  }

  /* ---------- Footer year ---------- */
  const yearEl = root.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
