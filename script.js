/* ============================================================
   THE GRAND OVEN — MAIN SCRIPT
   Est. 1887 · 17B Park Street, Kolkata
============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initReveal();
  initTestimonials();
  initMenuFilter();
  initAccordion();
  initActiveNav();
  initOrderTabs();
  initLegalSidebar();
  initHeroBg();
  initForms();
});

/* ——————————————————————————————————————
   HEADER: shadow on scroll
—————————————————————————————————————— */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ——————————————————————————————————————
   MOBILE NAV: toggle drawer
—————————————————————————————————————— */
function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav    = document.getElementById('mobile-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = toggle.classList.toggle('open');
    nav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    toggle.setAttribute('aria-expanded', open);
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      nav.classList.remove('open');
      document.body.style.overflow = '';
      toggle.setAttribute('aria-expanded', false);
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
      toggle.classList.remove('open');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ——————————————————————————————————————
   SCROLL REVEAL: intersection observer
—————————————————————————————————————— */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ——————————————————————————————————————
   TESTIMONIALS: auto-advancing slider
—————————————————————————————————————— */
function initTestimonials() {
  const track   = document.getElementById('t-track');
  const prevBtn = document.getElementById('t-prev');
  const nextBtn = document.getElementById('t-next');
  const dots    = document.querySelectorAll('.t-dot');
  if (!track) return;

  const slides = track.querySelectorAll('.testimonial-slide');
  let current = 0;
  let timer;

  function goTo(idx) {
    current = ((idx % slides.length) + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5500);
  }

  prevBtn?.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); resetTimer(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetTimer(); }));

  // Touch/swipe
  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = tx - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 48) { goTo(current + (dx > 0 ? 1 : -1)); resetTimer(); }
  });

  resetTimer();
}

/* ——————————————————————————————————————
   MENU FILTER: show/hide categories
—————————————————————————————————————— */
function initMenuFilter() {
  const tabs     = document.querySelectorAll('.filter-tab');
  const sections = document.querySelectorAll('.menu-section[data-cat]');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      sections.forEach(s => {
        if (filter === 'all' || s.dataset.cat === filter) {
          s.style.display = '';
          s.style.animation = 'fadeUp 0.4s ease forwards';
        } else {
          s.style.display = 'none';
        }
      });
    });
  });
}

/* ——————————————————————————————————————
   ACCORDION: expand/collapse FAQ
—————————————————————————————————————— */
function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');

  items.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    const body    = item.querySelector('.accordion-body');
    if (!trigger || !body) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all first
      items.forEach(i => {
        i.classList.remove('open');
        const b = i.querySelector('.accordion-body');
        if (b) b.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

/* ——————————————————————————————————————
   ACTIVE NAV: highlight current page
—————————————————————————————————————— */
function initActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html') || (href !== '' && page.startsWith(href))) {
      link.classList.add('active');
    }
  });
}

/* ——————————————————————————————————————
   ORDER TABS: booking vs custom order
—————————————————————————————————————— */
function initOrderTabs() {
  const tabs   = document.querySelectorAll('.order-type-tab');
  const panels = document.querySelectorAll('.order-form-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.dataset.tab;
      panels.forEach(panel => {
        panel.style.display = panel.dataset.panel === target ? '' : 'none';
      });
    });
  });
}

/* ——————————————————————————————————————
   LEGAL SIDEBAR: highlight active section
—————————————————————————————————————— */
function initLegalSidebar() {
  const links = document.querySelectorAll('.legal-nav-link');
  if (!links.length) return;

  const ids = Array.from(links).map(l => l.getAttribute('href').replace('#', ''));
  const els = ids.map(id => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
      }
    });
  }, { rootMargin: '-15% 0px -75% 0px' });

  els.forEach(el => observer.observe(el));
}

/* ——————————————————————————————————————
   HERO: trigger Ken Burns
—————————————————————————————————————— */
function initHeroBg() {
  const bg = document.querySelector('.hero-bg');
  if (bg) requestAnimationFrame(() => bg.classList.add('loaded'));
}

/* ——————————————————————————————————————
   FORMS: submit feedback
—————————————————————————————————————— */
function initForms() {
  document.querySelectorAll('form[data-feedback]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      if (!btn) return;

      const original = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = '✓ Received — we will be in touch shortly';
        btn.style.background = 'var(--sage)';

        setTimeout(() => {
          btn.textContent = original;
          btn.style.background = '';
          btn.disabled = false;
          form.reset();
        }, 4500);
      }, 1100);
    });
  });
}