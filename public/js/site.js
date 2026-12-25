/* Khushi Dental Clinic — shared site interactions (vanilla JS, no deps) */
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const money = (n) => '₹' + (Number(n) || 0).toLocaleString('en-IN');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Toasts ---------------- */
  function toast(message, type = 'info') {
    const stack = $('#toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' is-error' : '');
    el.setAttribute('role', 'status');
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .3s, transform .3s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 320);
    }, 3800);
  }

  /* ---------------- Sticky header ---------------- */
  const header = $('#siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- Mobile navigation drawer ---------------- */
  const navToggle = $('#navToggle');
  const navClose = $('[data-nav-close]');
  const navScrim = $('#navScrim');
  const mainNav = $('#mainNav');

  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    if (navToggle) navToggle.setAttribute('aria-expanded', String(open));
    if (navScrim) navScrim.setAttribute('aria-hidden', String(!open));
    if (mainNav) mainNav.setAttribute('aria-hidden', String(!open && window.innerWidth <= 1020));
  }
  function closeNav() {
    setNav(false);
  }
  if (navToggle) navToggle.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  if (navClose) navClose.addEventListener('click', closeNav);
  if (navScrim) navScrim.addEventListener('click', closeNav);
  if (mainNav) {
    $$('a', mainNav).forEach((a) =>
      a.addEventListener('click', (e) => {
        if (a.closest('.mega-toggle')) return;
        if (a.tagName === 'A' && a.getAttribute('href') && window.innerWidth <= 1020) {
          const anchor = a.getAttribute('href');
          if (anchor.startsWith('#')) return;
          closeNav();
        }
      }),
    );
  }

  // Mega menu toggle (mobile / keyboard)
  $$('.mega-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const item = btn.closest('.has-mega');
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNav();
      $$('.has-mega.is-open').forEach((el) => el.classList.remove('is-open'));
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1020) closeNav();
  });

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = $$('.reveal');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------------- FAQ accordions ---------------- */
  $$('[data-faq]').forEach((list) => {
    $$('.faq-q', list).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });
  });

  /* ---------------- Reviews carousel buttons ---------------- */
  const track = $('#reviewsTrack');
  if (track) {
    const prev = $('[data-reviews-prev]');
    const next = $('[data-reviews-next]');
    const step = () => {
      const card = $('.review-card', track);
      return card ? card.getBoundingClientRect().width + 18 : track.clientWidth * 0.8;
    };
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    };
    if (prev) prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  /* ---------------- Phone fields: digits only ---------------- */
  $$('input[type="tel"]').forEach((input) => {
    input.addEventListener('input', () => {
      input.value = input.value.replace(/[^\d\s+-]/g, '').slice(0, 14);
    });
  });

  /* ---------------- Live content hydration ---------------- */
  function waHref(number, message) {
    const digits = String(number || '').replace(/\D/g, '');
    return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  }

  function hydrate(data) {
    const s = data.settings || {};
    const waNumber = s.whatsapp || s.phonePrimary;
    if (waNumber) {
      $$('[data-wa]').forEach((a) => {
        const msg = a.getAttribute('data-wa-msg') || '';
        a.setAttribute('href', waHref(waNumber, msg));
      });
    }
    const addressEls = $$('[data-setting="address"]');
    if (addressEls.length && s.addressLine1) {
      const esc = (v) => String(v || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      addressEls.forEach((el) => {
        el.innerHTML = `${esc(s.addressLine1)}<br>${esc(s.addressLine2)}, ${esc(s.city)} ${esc(s.pincode)}`;
      });
    }
    if (s.hoursWeekday) $$('[data-setting="hoursWeekday"]').forEach((el) => (el.textContent = s.hoursWeekday));
    if (s.hoursSunday) $$('[data-setting="hoursSunday"]').forEach((el) => (el.textContent = s.hoursSunday));

    // Open / closed indicator
    const dot = $('[data-open-dot]');
    const label = $('[data-open-label]');
    if (dot && label) {
      dot.classList.toggle('is-open', Boolean(data.openNow));
      label.textContent = data.openNow ? 'Open now' : 'Closed now';
    }
    // Next slot
    const ns = data.nextSlot;
    const nsLabel = $('[data-next-slot]');
    const nsLink = $('[data-next-slot-link]');
    if (nsLabel) nsLabel.textContent = ns ? ns.label : 'Call us for today';
    if (nsLink) nsLink.setAttribute('href', ns ? `/book?date=${ns.date}&time=${ns.time}` : '/book');
  }

  fetch('/api/content', { headers: { Accept: 'application/json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('content'))))
    .then(hydrate)
    .catch(() => {});

  /* ---------------- Scroll progress bar ---------------- */
  const progressBar = $('#scrollProgress');
  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${value})`;
      ticking = false;
    };
    const onScrollProgress = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateProgress);
    };
    window.addEventListener('scroll', onScrollProgress, { passive: true });
    window.addEventListener('resize', onScrollProgress);
    updateProgress();
  }

  /* ---------------- Stat counters ---------------- */
  const counters = $$('[data-count]');
  if (counters.length) {
    const formatCount = (value, el) => {
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || '';
      let text;
      if (el.hasAttribute('data-compact') && value >= 1000) {
        const k = value / 1000;
        text = (k >= 10 ? Math.round(k).toString() : k.toFixed(1).replace(/\.0$/, '')) + 'k';
      } else if (decimals > 0) {
        text = value.toFixed(decimals);
      } else {
        text = Math.round(value).toLocaleString('en-IN');
      }
      return text + suffix;
    };
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const runCounter = (el) => {
        const target = parseFloat(el.dataset.count || '0');
        if (!Number.isFinite(target)) return;
        const duration = Number(el.dataset.duration || 1700);
        const easeOut = (t) => 1 - Math.pow(1 - t, 4);
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          el.textContent = formatCount(target * easeOut(t), el);
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = formatCount(target, el);
        };
        requestAnimationFrame(tick);
      };
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            runCounter(entry.target);
          });
        },
        { threshold: 0.55 },
      );
      counters.forEach((el) => {
        el.textContent = formatCount(0, el);
        counterObserver.observe(el);
      });
    }
  }

  /* ---------------- Hero pointer parallax ---------------- */
  const heroVisual = $('.hero-gold .hero-visual');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (heroVisual && finePointer && !reduceMotion) {
    const hero = heroVisual.closest('.hero');
    if (hero) {
      hero.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroVisual.style.setProperty('--mx', x.toFixed(3));
        heroVisual.style.setProperty('--my', y.toFixed(3));
      });
      hero.addEventListener('pointerleave', () => {
        heroVisual.style.setProperty('--mx', '0');
        heroVisual.style.setProperty('--my', '0');
      });
    }
  }

  /* ---------------- Service card spotlight ---------------- */
  if (finePointer && !reduceMotion) {
    $$('.service-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--x', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
        card.style.setProperty('--y', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
      });
    });
  }

  /* ---------------- Expose helpers ---------------- */
  window.KD = { toast, money, waHref, $, $$ };
})();
