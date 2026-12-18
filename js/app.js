// Sarvesh Shelke — Portfolio interactions
// Theme toggle, mobile nav, scroll reveal, active nav, contact form, back-to-top.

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
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0f' : '#f7f6f2');
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      toggle.title = theme === 'dark' ? 'Switch to light theme' : 'Toggle dark theme';
    }
  }

  // Default to dark theme (premium aesthetic)
  applyTheme(stored || 'dark');

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('ss-theme', next); } catch (e) {}
    });
  }

  // Follow OS changes only when user hasn't chosen
  if (window.matchMedia && !stored) {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener((e) => {
      if (document.documentElement.dataset.theme === 'dark') return;
      applyTheme(e.matches ? 'light' : 'dark');
    });
  }

  /* ---------- Nav scroll effect ---------- */
  const nav = document.getElementById('main-nav');
  let lastScrollY = window.scrollY;

  function onScroll() {
    if (nav) {
      if (window.scrollY > 10) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
    lastScrollY = window.scrollY;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById('nav-toggle');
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
  const revealEls = root.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReduced) {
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
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => {
      el.classList.add('in');
      el.style.transition = 'none';
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  const links = Array.from(root.querySelectorAll('.nav-list a[href^="#"]'));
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
      { rootMargin: '-50% 0px -55% 0px' }
    );
    sections.forEach((s) => io2.observe(s));
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          closeMenu();
        }
      }
    });
  });

  /* ---------- Contact form (Formspree AJAX) ---------- */
  const form = document.getElementById('contact-form');

  if (form) {
    // Load Formspree AJAX SDK dynamically
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@formspree/ajax@1';
    script.defer = true;
    document.head.appendChild(script);

    script.onload = () => {
      window.formspree = window.formspree || function () {
        (formspree.q = formspree.q || []).push(arguments);
      };
      formspree('initForm', {
        formElement: '#contact-form',
        formId: 'mkjbvzvd'
      });
    };
  }

  /* ---------- Back to top ---------- */
  const backTop = document.getElementById('back-top');
  if (backTop) {
    function toggleBackTop() {
      if (window.scrollY > 300) backTop.classList.add('show');
      else backTop.classList.remove('show');
    }
    window.addEventListener('scroll', toggleBackTop, { passive: true });
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
