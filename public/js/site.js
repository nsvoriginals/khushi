/* Khushi Dental Clinic — shared interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------------- Toasts (plain text, no animation) ---------------- */
  function toast(message, type = 'info') {
    const stack = $('#toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' is-error' : '');
    el.setAttribute('role', 'status');
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 4200);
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
    if (mainNav) {
      if (window.innerWidth <= 1020) mainNav.setAttribute('aria-hidden', String(!open));
      else mainNav.removeAttribute('aria-hidden');
    }
  }
  function closeNav() {
    if (!document.body.classList.contains('nav-open')) return;
    setNav(false);
  }

  if (navToggle) navToggle.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  if (navClose) navClose.addEventListener('click', closeNav);
  if (navScrim) navScrim.addEventListener('click', closeNav);

  if (mainNav) {
    $$('a', mainNav).forEach((a) =>
      a.addEventListener('click', () => {
        if (a.closest('.mega-toggle')) return;
        const href = a.getAttribute('href') || '';
        if (window.innerWidth <= 1020 && href && !href.startsWith('#')) closeNav();
      }),
    );
  }

  /* ---------------- Treatments mega menu toggle (mobile / keyboard) ---------------- */
  $$('.mega-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const item = btn.closest('.has-mega');
      if (!item) return;
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeNav();
    $$('.has-mega.is-open').forEach((el) => el.classList.remove('is-open'));
    $$('.mega-toggle[aria-expanded="true"]').forEach((el) => el.setAttribute('aria-expanded', 'false'));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1020) closeNav();
  });

  /* ---------------- Phone fields: digits only, max 10 ---------------- */
  $$('input[type="tel"]').forEach((input) => {
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(0, 10);
    });
  });

  /* ---------------- Live content hydration (WhatsApp number only) ---------------- */
  function waHref(number, message) {
    const digits = String(number || '').replace(/\D/g, '');
    return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  }

  function hydrate(data) {
    const s = (data && data.settings) || {};
    const waNumber = s.whatsapp || s.phonePrimary;
    if (!waNumber) return;
    $$('[data-wa]').forEach((a) => {
      const msg = a.getAttribute('data-wa-msg') || '';
      a.setAttribute('href', waHref(waNumber, msg));
    });
  }

  fetch('/api/content', { headers: { Accept: 'application/json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('content'))))
    .then(hydrate)
    .catch(() => {});

  window.KD = { toast, waHref, $, $$ };
})();
