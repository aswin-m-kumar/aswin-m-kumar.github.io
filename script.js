(function () {
  'use strict';

  const THEME_KEY = 'theme';
  const root = document.documentElement;
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    } catch (error) {
      return 'light';
    }
  }

  function updateThemeMeta(theme) {
    const meta = document.getElementById('themeColorMeta');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#070B14' : '#F4F6FB');
    }
  }

  function applyTheme(theme, persist) {
    const nextTheme = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', nextTheme);
    if (document.body) {
      document.body.setAttribute('data-theme', nextTheme);
    }

    const toggle = document.getElementById('themeToggle');
    if (toggle) {
      const isDark = nextTheme === 'dark';
      toggle.setAttribute('aria-checked', String(isDark));
      toggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }

    updateThemeMeta(nextTheme);

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, nextTheme);
      } catch (error) {}
    }
  }

  function getScrollBehavior() {
    return motionQuery.matches ? 'auto' : 'smooth';
  }

  applyTheme(getStoredTheme(), false);

  document.addEventListener('DOMContentLoaded', function () {
    const themeToggle = document.getElementById('themeToggle');

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme, true);
      });
    }

    window.addEventListener('storage', function (event) {
      if (event.key === THEME_KEY) {
        applyTheme(event.newValue === 'dark' ? 'dark' : 'light', false);
      }
    });

    const hamburger = document.getElementById('hamburger');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerLinks = document.querySelectorAll('.mobile-drawer-link');

    function setDrawer(open) {
      if (!mobileDrawer || !hamburger) return;
      mobileDrawer.classList.toggle('open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      if (open) {
        mobileDrawer.removeAttribute('inert');
      } else {
        mobileDrawer.setAttribute('inert', '');
      }
      document.body.style.overflow = open ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    }

    if (hamburger && mobileDrawer) {
      hamburger.addEventListener('click', function (event) {
        event.stopPropagation();
        setDrawer(!mobileDrawer.classList.contains('open'));
      });

      drawerLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          setDrawer(false);
        });
      });

      mobileDrawer.addEventListener('click', function (event) {
        if (event.target === mobileDrawer) {
          setDrawer(false);
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && mobileDrawer.classList.contains('open')) {
          setDrawer(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 992 && mobileDrawer.classList.contains('open')) {
          setDrawer(false);
        }
      });
    }

    const navbarWrapper = document.querySelector('.navbar-wrapper');
    const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link, .mobile-drawer-link'));

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: getScrollBehavior() });
          return;
        }

        let targetElement = null;
        try {
          targetElement = document.querySelector(targetId);
        } catch (error) {
          targetElement = null;
        }

        if (targetElement) {
          event.preventDefault();
          const navOffset = navbarWrapper ? navbarWrapper.getBoundingClientRect().height + 24 : 100;
          const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navOffset;
          window.scrollTo({ top: targetPosition, behavior: getScrollBehavior() });
        }
      });
    });

    const sections = Array.from(document.querySelectorAll('section[id]'));
    let scrollTicking = false;

    function updateActiveNav() {
      const probe = window.scrollY + 140;
      let activeId = '';

      sections.forEach(function (section) {
        const sectionTop = section.offsetTop;
        if (probe >= sectionTop && probe < sectionTop + section.offsetHeight) {
          activeId = section.id;
        }
      });

      if (!activeId && window.scrollY < 120) {
        activeId = '';
      }

      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12;
      if (nearBottom && sections.length) {
        activeId = sections[sections.length - 1].id;
      }

      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
      });
    }

    function requestNavUpdate() {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        updateActiveNav();
        scrollTicking = false;
      });
    }

    window.addEventListener('scroll', requestNavUpdate, { passive: true });
    window.addEventListener('resize', requestNavUpdate);
    updateActiveNav();

    const copyBtn = document.getElementById('copyEmailBtn');
    const emailText = document.getElementById('emailText');
    const copyToast = document.getElementById('copyToast');
    let toastTimeout;

    function showToast(message) {
      if (!copyToast) return;
      copyToast.textContent = message;
      copyToast.classList.add('show');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(function () {
        copyToast.classList.remove('show');
      }, 3000);
    }

    function fallbackCopy(text) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (copyBtn && emailText) {
      copyBtn.addEventListener('click', async function () {
        const email = emailText.textContent.trim();
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(email);
          } else {
            fallbackCopy(email);
          }
          showToast('Email copied to clipboard!');
        } catch (error) {
          try {
            fallbackCopy(email);
            showToast('Email copied to clipboard!');
          } catch (fallbackError) {
            showToast('Could not copy email. Please select it manually.');
          }
        }
      });
    }

    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('contactSubmitBtn');

    if (contactForm && submitBtn) {
      contactForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');

        try {
          const formData = new FormData(contactForm);
          const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { Accept: 'application/json' }
          });

          if (response.ok) {
            showToast('Message sent successfully!');
            contactForm.reset();
            submitBtn.textContent = 'Sent!';
          } else {
            showToast('Failed to send message. Please try again.');
            submitBtn.textContent = originalText;
          }
        } catch (error) {
          showToast('Error sending message. Please try again.');
          submitBtn.textContent = originalText;
        } finally {
          submitBtn.removeAttribute('aria-busy');
          setTimeout(function () {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
          }, 3000);
        }
      });
    }
  });
})();
