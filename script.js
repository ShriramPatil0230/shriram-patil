/* ═══════════════════════════════════════════════════════════════
   SHRIRAM PATIL — PORTFOLIO · script.js
═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. FOOTER YEAR ─────────────────────────────────────── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ── 2. THEME TOGGLE ────────────────────────────────────── */
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  // Persist preference
  const savedTheme = localStorage.getItem('sp-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('sp-theme', next);
  });


  /* ── 3. HAMBURGER MENU ──────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  // Close on link click (mobile)
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger?.contains(e.target) && !navLinks?.contains(e.target)) {
      hamburger?.classList.remove('open');
      navLinks?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
    }
  });


  /* ── 4. ACTIVE NAV LINK on scroll ──────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function setActiveNav() {
    const scrollY = window.scrollY + 80;
    let currentId = '';

    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop) currentId = sec.id;
    });

    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();


  /* ── 5. NAVBAR SHRINK ───────────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });


  /* ── 6. SCROLL-REVEAL (data-aos) ────────────────────────── */
  function revealOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  // Fallback for browsers without IntersectionObserver
  if ('IntersectionObserver' in window) {
    revealOnScroll();
  } else {
    document.querySelectorAll('[data-aos]').forEach(el => {
      el.classList.add('revealed');
    });
  }


  /* ── 7. PROJECT FILTER ───────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update button state
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        if (show) {
          card.removeAttribute('hidden');
          // Re-trigger animation
          card.classList.remove('revealed');
          requestAnimationFrame(() => card.classList.add('revealed'));
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });

    // Keyboard: activate on Space
    btn.addEventListener('keydown', e => {
      if (e.key === ' ') { e.preventDefault(); btn.click(); }
    });
  });


  /* ── 8. DOWNLOAD RESUME BUTTON ──────────────────────────── */
  const dlBtn = document.getElementById('download-resume');
  dlBtn?.addEventListener('click', () => {
    // Replace 'Shriram-Patil-Resume.pdf' with actual file path when deploying
    const link = document.createElement('a');
    link.href = 'Shriram-Patil-Resume.pdf';
    link.download = 'Shriram-Patil-Resume.pdf';
    link.setAttribute('aria-label', 'Download Shriram Patil resume');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });


  /* ── 9. CONTACT FORM VALIDATION ─────────────────────────── */
  const form       = document.getElementById('contact-form');
  const cfName     = document.getElementById('cf-name');
  const cfEmail    = document.getElementById('cf-email');
  const cfMessage  = document.getElementById('cf-message');
  const cfSubmit   = document.getElementById('cf-submit');
  const formSuccess = document.getElementById('form-success');

  function showError(input, errorId, message) {
    const el = document.getElementById(errorId);
    if (!el) return;
    input.classList.add('error');
    el.textContent = message;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errorId);
  }

  function clearError(input, errorId) {
    const el = document.getElementById(errorId);
    if (!el) return;
    input.classList.remove('error');
    el.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  function validateEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  // Live validation on blur
  cfName?.addEventListener('blur', () => {
    cfName.value.trim()
      ? clearError(cfName, 'cf-name-error')
      : showError(cfName, 'cf-name-error', 'Name is required.');
  });

  cfEmail?.addEventListener('blur', () => {
    const v = cfEmail.value.trim();
    if (!v) showError(cfEmail, 'cf-email-error', 'Email is required.');
    else if (!validateEmail(v)) showError(cfEmail, 'cf-email-error', 'Enter a valid email address.');
    else clearError(cfEmail, 'cf-email-error');
  });

  cfMessage?.addEventListener('blur', () => {
    cfMessage.value.trim().length >= 10
      ? clearError(cfMessage, 'cf-message-error')
      : showError(cfMessage, 'cf-message-error', 'Message must be at least 10 characters.');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (!cfName?.value.trim()) {
      showError(cfName, 'cf-name-error', 'Name is required.'); valid = false;
    } else {
      clearError(cfName, 'cf-name-error');
    }

    const emailVal = cfEmail?.value.trim();
    if (!emailVal) {
      showError(cfEmail, 'cf-email-error', 'Email is required.'); valid = false;
    } else if (!validateEmail(emailVal)) {
      showError(cfEmail, 'cf-email-error', 'Enter a valid email address.'); valid = false;
    } else {
      clearError(cfEmail, 'cf-email-error');
    }

    if (!cfMessage?.value.trim() || cfMessage.value.trim().length < 10) {
      showError(cfMessage, 'cf-message-error', 'Message must be at least 10 characters.'); valid = false;
    } else {
      clearError(cfMessage, 'cf-message-error');
    }

    if (!valid) {
      // Focus first invalid field
      form.querySelector('.error')?.focus();
      return;
    }

    // Simulate submission (replace with fetch() to a real endpoint)
    cfSubmit.textContent = 'Sending…';
    cfSubmit.disabled = true;

    setTimeout(() => {
      form.reset();
      formSuccess.removeAttribute('hidden');
      cfSubmit.textContent = 'Send Message →';
      cfSubmit.disabled = false;
      formSuccess.focus();

      // Hide success after 5s
      setTimeout(() => formSuccess.setAttribute('hidden', ''), 5000);
    }, 900);
  });


  /* ── 10. SMOOTH SCROLL for anchor links ─────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

}); // end DOMContentLoaded
