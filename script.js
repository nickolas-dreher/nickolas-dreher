/* ============================================================
   DR. NICKOLAS DREHER — Website JavaScript
   Features:
     - Sticky navbar on scroll
     - Mobile nav toggle
     - Publications carousel (prev/next + dots + keyboard)
     - Smooth scroll to sections
   ============================================================ */

(function () {
  'use strict';

  /* ── Navbar: add .scrolled class on scroll ── */
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  /* ── Mobile nav toggle ── */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close nav when clicking outside
    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Publications Carousel ── */
  const track     = document.getElementById('carouselTrack');
  const prevBtn   = document.getElementById('carouselPrev');
  const nextBtn   = document.getElementById('carouselNext');
  const dotsWrap  = document.getElementById('carouselDots');

  if (track && prevBtn && nextBtn && dotsWrap) {
    const cards = Array.from(track.querySelectorAll('.pub-card'));
    const total = cards.length;
    let currentIndex = 0;

    /* Build dot indicators */
    cards.forEach(function (_, i) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to publication ' + (i + 1));
      dot.addEventListener('click', function () { goTo(i); });
      dotsWrap.appendChild(dot);
    });

    const dots = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));

    function getCardWidth() {
      if (!cards[0]) return 0;
      const style = getComputedStyle(track);
      const gap = parseFloat(style.getPropertyValue('gap')) || 24;
      return cards[0].offsetWidth + gap;
    }

    function updateDots(index) {
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === index);
      });
    }

    function updateButtons(index) {
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === total - 1;
    }

    function goTo(index) {
      if (index < 0) index = 0;
      if (index > total - 1) index = total - 1;
      currentIndex = index;

      // Scroll so the target card is centred
      const cardW = getCardWidth();
      const trackPad = 64; // matches the 4rem padding-left on .carousel-track
      const targetScroll = (cardW * index) - (track.clientWidth / 2) + (cards[0].offsetWidth / 2) + trackPad;
      track.scrollTo({ left: Math.max(0, targetScroll), behavior: 'smooth' });

      updateDots(index);
      updateButtons(index);
    }

    prevBtn.addEventListener('click', function () { goTo(currentIndex - 1); });
    nextBtn.addEventListener('click', function () { goTo(currentIndex + 1); });

    /* Keyboard navigation when carousel is focused */
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft')  { goTo(currentIndex - 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { goTo(currentIndex + 1); e.preventDefault(); }
    });

    /* Sync dots when user drags/swipes manually */
    let scrollTimer;
    track.addEventListener('scroll', function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        const cardW = getCardWidth();
        if (cardW === 0) return;
        const newIndex = Math.round(track.scrollLeft / cardW);
        if (newIndex !== currentIndex) {
          currentIndex = Math.min(Math.max(newIndex, 0), total - 1);
          updateDots(currentIndex);
          updateButtons(currentIndex);
        }
      }, 80);
    }, { passive: true });

    /* Initialise */
    updateButtons(0);
    goTo(0);
  }

  /* ── Intersection Observer: fade-in sections on scroll ── */
  const fadeEls = document.querySelectorAll(
    '.stat-card, .timeline-item, .pub-card, .service-card'
  );

  if ('IntersectionObserver' in window && fadeEls.length) {
    // Set initial hidden state via inline style (avoids FOUC if CSS loads late)
    fadeEls.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    fadeEls.forEach(function (el) { observer.observe(el); });
  }

  /* ── Active nav link highlight on scroll ── */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function highlightNav() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navAnchors.forEach(function (a) {
      a.style.color = a.getAttribute('href') === '#' + current
        ? 'var(--green-pale)'
        : '';
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });

})();
