/* ==========================================================================
   Khushi Dental — Clinic CMS (WordPress-style admin, vanilla JS, no deps)
   Hash routes: #/overview #/appointments #/patients #/services
                #/testimonials #/gallery #/blog #/inquiries #/settings
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Icons (inline, stroke-based, inherit currentColor)
   * ------------------------------------------------------------------ */
  const ICONS = {
    tooth: '<path d="M12 5.4C9.6 3.8 5.4 3.8 4.2 6.7 3 9.5 4.1 12.6 5 15c.8 2.1 1.2 5.6 3 5.6 1.5 0 1.7-3.1 2.5-4.7.5-1 2.5-1 3 0 .8 1.6 1 4.7 2.5 4.7 1.8 0 2.2-3.5 3-5.6.9-2.4 2-5.5.8-8.3-1.2-2.9-5.4-2.9-7.8-1.3Z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.4 3-5.5 6.5-5.5s6 2.1 6.5 5.5"/><path d="M16 4.8a3.4 3.4 0 0 1 0 6.4M18 14.8c2 .6 3.2 2.4 3.5 5.2"/>',
    inbox: '<path d="M4 13V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5V13M4 13l2.2 5.2A2 2 0 0 0 8 19.5h8a2 2 0 0 0 1.8-1.3L20 13M4 13h4.5l1 2.5h5l1-2.5H20"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4.5 17 4.6-4.4 3.4 3.2 2.5-2.3 4.5 4"/>',
    file: '<path d="M7 3.5h7l4.5 4.5v11A1.5 1.5 0 0 1 17 20.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M14 3.5V8h4.5M8.5 12.5h7M8.5 16h5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.2 12c0-.4 0-.8-.1-1.2l1.9-1.4-1.9-3.3-2.2 1a7 7 0 0 0-2-1.2l-.4-2.6h-3.8l-.4 2.6a7 7 0 0 0-2 1.2l-2.2-1-1.9 3.3 1.9 1.4a7 7 0 0 0 0 2.4l-1.9 1.4 1.9 3.3 2.2-1a7 7 0 0 0 2 1.2l.4 2.6h3.8l.4-2.6a7 7 0 0 0 2-1.2l2.2 1 1.9-3.3-1.9-1.4c.1-.4.1-.8.1-1.2Z"/>',
    star: '<path fill="currentColor" stroke="none" d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9L12 2.8Z"/>',
    whatsapp: '<path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>',
    message: '<path d="M20.5 11.5a7.7 7.7 0 0 1-8.2 7.7 8.6 8.6 0 0 1-2.9-.6L4.5 20l1.3-4.1a7.4 7.4 0 0 1-1.3-4.4 7.7 7.7 0 0 1 8-7.7 7.7 7.7 0 0 1 8 7.7Z"/><path d="M8.8 11.6h.01M12.4 11.6h.01M16 11.6h.01" stroke-width="2.4"/>',
    external: '<path d="M14 4.5h5.5V10M19 5l-8 8M18 13.5v4A1.5 1.5 0 0 1 16.5 19h-11A1.5 1.5 0 0 1 4 17.5v-11A1.5 1.5 0 0 1 5.5 5h4"/>',
    logout: '<path d="M9.5 4.5h-3A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5h3M15.5 8l4 4-4 4M19.5 12h-10"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    edit: '<path d="M4 20h4.2l10.4-10.4a2.2 2.2 0 0 0 0-3.1l-1.1-1.1a2.2 2.2 0 0 0-3.1 0L4 15.8V20Z"/><path d="m13.5 6.5 4 4"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l.8 11.7a1.5 1.5 0 0 0 1.5 1.3h6.4a1.5 1.5 0 0 0 1.5-1.3L18.5 7M10 11v5M14 11v5"/>',
    check: '<path d="m5 12.5 4.3 4.3L19 6.8"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    upload: '<path d="M12 16V4.5M7.5 9 12 4.5 16.5 9M4.5 15.5v2.8A1.7 1.7 0 0 0 6.2 20h11.6a1.7 1.7 0 0 0 1.7-1.7v-2.8"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    phone: '<path d="M21 16.5v2.6a1.4 1.4 0 0 1-1.5 1.4 17.5 17.5 0 0 1-7.6-2.7 17.2 17.2 0 0 1-5.3-5.3A17.5 17.5 0 0 1 3.9 4.8 1.4 1.4 0 0 1 5.3 3.3h2.6a1.4 1.4 0 0 1 1.4 1.2c.1.8.3 1.6.6 2.4a1.4 1.4 0 0 1-.3 1.5L8.5 9.5a14 14 0 0 0 6 6l1.1-1.1a1.4 1.4 0 0 1 1.5-.3c.8.3 1.6.5 2.4.6a1.4 1.4 0 0 1 1.4 1.8Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 6 8-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 1.9"/>',
    'arrow-right': '<path d="M4.5 12h15m-6-6 6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17 17 7M8.5 7H17v8.5"/>',
    'chevron-right': '<path d="m9.5 6 6 6-6 6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4L12 4Z"/><path d="M12 10v4.2M12 17h.01" stroke-width="2.2"/>',
    refresh: '<path d="M20 11.5A8 8 0 0 0 6.3 6.4L4 8.6M4 4.5v4.2h4.2M4 12.5a8 8 0 0 0 13.7 5.1l2.3-2.2M20 19.5v-4.2h-4.2"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8.5L2 8.5 21 3Z"/>',
  };

  function icon(name, cls) {
    const path = ICONS[name] || ICONS.tooth;
    return `<svg class="svg${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
  }

  /* ------------------------------------------------------------------ *
   *  Small helpers
   * ------------------------------------------------------------------ */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const esc = (v) =>
    String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TZ = 'Asia/Kolkata';
  const STATUS_LABELS = { new: 'New request', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled', 'no-show': 'No-show' };
  const MSG_LABELS = { unread: 'Unread', read: 'Read', replied: 'Replied' };
  const SOURCE_LABELS = { website: 'Website', whatsapp: 'WhatsApp', phone: 'Phone', 'walk-in': 'Walk-in' };
  const SERVICE_ICONS = [
    ['tooth', 'Tooth (general)'],
    ['rct', 'Root canal'],
    ['extraction', 'Extraction'],
    ['braces', 'Braces / aligners'],
    ['implant', 'Implant'],
    ['denture', 'Dentures'],
    ['crown', 'Crown / bridge'],
    ['sparkle', 'Whitening / sparkle'],
    ['smile', 'Smile'],
    ['scan', 'Digital scan'],
    ['gum', 'Gum treatment'],
    ['shield', 'Prevention / shield'],
    ['kids', 'Kids'],
  ];

  function todayIST() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
  function addDaysStr(dateStr, days) {
    const d = new Date(`${dateStr}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  }
  function dateFromStr(dateStr) {
    return new Date(`${dateStr}T12:00:00Z`);
  }
  const DATE_STYLES = {
    short: { weekday: 'short', day: 'numeric', month: 'short' },
    long: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
    numeric: { day: 'numeric', month: 'short', year: 'numeric' },
    md: { day: 'numeric', month: 'short' },
  };
  function fmtDate(dateStr, style) {
    if (!dateStr) return '—';
    const d = dateFromStr(dateStr);
    if (isNaN(d.getTime())) return String(dateStr);
    return new Intl.DateTimeFormat('en-IN', Object.assign({ timeZone: 'UTC' }, DATE_STYLES[style || 'short'])).format(d);
  }
  function fmtTime(time) {
    const parts = String(time || '').split(':');
    const h = Number(parts[0]);
    const m = parts[1] || '00';
    if (!Number.isFinite(h)) return String(time || '');
    return `${((h + 11) % 12) + 1}:${m} ${h >= 12 ? 'PM' : 'AM'}`;
  }
  function fmtDateTime(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return new Intl.DateTimeFormat('en-IN', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(d);
  }
  function timeAgo(iso) {
    const then = new Date(iso).getTime();
    if (!then) return '';
    const mins = Math.round((Date.now() - then) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.round(mins / 60);
    if (hrs < 24) return `${hrs} hr${hrs > 1 ? 's' : ''} ago`;
    const days = Math.round(hrs / 24);
    if (days === 1) return 'yesterday';
    if (days < 7) return `${days} days ago`;
    return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date(then));
  }
  function fmtPhone(phone) {
    const d = String(phone || '').replace(/\D/g, '').slice(-10);
    return d.length === 10 ? `${d.slice(0, 5)} ${d.slice(5)}` : String(phone || '');
  }
  function initials(name) {
    const words = String(name || '')
      .replace(/^Dr\.?\s+/i, '')
      .split(/\s+/)
      .filter(Boolean);
    if (!words.length) return '?';
    return (words[0][0] + (words[1] ? words[1][0] : '')).toUpperCase();
  }
  function firstName(name) {
    return String(name || '').trim().split(/\s+/)[0] || 'there';
  }
  function sourceLabel(source) {
    return SOURCE_LABELS[source] || 'Website';
  }
  function pill(status) {
    return `<span class="pill pill-${esc(status)}">${esc(STATUS_LABELS[status] || status)}</span>`;
  }
  function msgPill(status) {
    return `<span class="pill pill-${esc(status)}">${esc(MSG_LABELS[status] || status)}</span>`;
  }
  function starRow(rating) {
    const n = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    let out = '<span class="star-row" aria-label="' + n + ' out of 5">';
    for (let i = 1; i <= 5; i += 1) out += icon('star', i <= n ? '' : 'off');
    return out + '</span>';
  }
  function money(n) {
    return '₹' + (Number(n) || 0).toLocaleString('en-IN');
  }
  function matches(q, values) {
    if (!q) return true;
    return values.filter(Boolean).join(' ').toLowerCase().includes(q);
  }
  function titleFromFilename(name) {
    const base = String(name || '')
      .replace(/\.[a-z0-9]+$/i, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!base) return 'Clinic photo';
    return base.charAt(0).toUpperCase() + base.slice(1);
  }

  /* ------------------------------------------------------------------ *
   *  API layer + state
   * ------------------------------------------------------------------ */
  class HttpError extends Error {
    constructor(message, status, fields) {
      super(message);
      this.status = status;
      this.fields = fields || null;
    }
  }

  const state = {
    user: null,
    route: null,
    navToken: 0,
    viewDirty: false,
    overview: null,
    settings: null,
    apptCache: new Map(),
    msgCache: new Map(),
  };

  async function api(path, opts) {
    const { method = 'GET', body, silent401 = false } = opts || {};
    let res;
    try {
      res = await fetch('/api' + path, {
        method,
        credentials: 'same-origin',
        headers: body !== undefined ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { Accept: 'application/json' },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (err) {
      throw new HttpError('Could not reach the server. Check your connection and try again.', 0);
    }
    let data = null;
    try {
      data = await res.json();
    } catch (err) {
      /* non-JSON response */
    }
    if (res.status === 401 && !silent401) {
      state.user = null;
      state.viewDirty = false;
      state.navToken += 1;
      closeDrawer();
      renderLogin('Your session has expired. Please sign in again.');
      throw new HttpError((data && data.error) || 'Please sign in to continue.', 401);
    }
    if (!res.ok) {
      throw new HttpError((data && data.error) || `Request failed (${res.status}). Please try again.`, res.status, data && data.fields);
    }
    return data;
  }

  async function getClinicSettings(force) {
    if (!state.settings || force) {
      const data = await api('/admin/settings');
      state.settings = data.settings;
    }
    return state.settings;
  }

  function cacheAppointments(list) {
    (list || []).forEach((a) => state.apptCache.set(a.id, a));
  }
  function cacheMessages(list) {
    (list || []).forEach((m) => state.msgCache.set(m.id, m));
  }
  function mergeAppointment(updated) {
    const current = state.apptCache.get(updated.id);
    if (current) Object.assign(current, updated);
    else state.apptCache.set(updated.id, updated);
  }
  function mergeMessage(updated) {
    const current = state.msgCache.get(updated.id);
    if (current) Object.assign(current, updated);
  }

  /* ------------------------------------------------------------------ *
   *  Toasts
   * ------------------------------------------------------------------ */
  function toast(message, type) {
    const stack = $('#toasts');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' error' : '');
    el.setAttribute('role', 'status');
    el.innerHTML = icon(type === 'error' ? 'alert' : 'check') + `<span>${esc(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .25s, transform .25s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 280);
    }, 3600);
  }

  /* ------------------------------------------------------------------ *
   *  WhatsApp + phone helpers
   * ------------------------------------------------------------------ */
  function waNumber(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    return digits.length === 10 ? '91' + digits : digits;
  }
  function waUrl(phone, text) {
    return `https://wa.me/${waNumber(phone)}?text=${encodeURIComponent(text)}`;
  }
  function openWa(phone, text) {
    const a = document.createElement('a');
    a.href = waUrl(phone, text);
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  function apptWaMessage(a, s) {
    const when = `${fmtDate(a.date, 'long')} at ${fmtTime(a.time)}`;
    const clinic = s.clinicName || 'Khushi Dental Clinic';
    const first = firstName(a.name);
    if (a.status === 'cancelled') {
      return `Hi ${first}, this is ${clinic}. Your appointment (${a.ref}) for ${a.treatmentName} on ${when} has been cancelled. Please reply here if you would like to book another slot.`;
    }
    if (a.status === 'completed' || a.status === 'no-show') {
      return `Hi ${first}, thank you for visiting ${clinic}. We hope you are feeling better. If you would like a follow-up check-up or have any questions about your treatment, just reply here.`;
    }
    return `Hi ${first}, this is ${clinic}, ${s.area || 'Mallapur'}. Your appointment (${a.ref}) for ${a.treatmentName} is confirmed for ${when} with ${a.doctorName || 'our dentist'}. Please reply here if you need to reschedule.`;
  }
  function patientWaMessage(p, s) {
    const clinic = s.clinicName || 'Khushi Dental Clinic';
    const first = firstName(p.name);
    if (p.nextVisit) {
      return `Hi ${first}, this is ${clinic}, ${s.area || 'Mallapur'}. A gentle reminder about your upcoming dental appointment on ${fmtDate(p.nextVisit, 'long')}. Please reply here if you need to change the time.`;
    }
    return `Hi ${first}, this is ${clinic}, ${s.area || 'Mallapur'}. It has been a while since your last dental visit. Would you like to book a check-up this week? Reply here and we will share the available slots.`;
  }
  function messageReplyTemplate(m, s) {
    return `Hi ${firstName(m.name)}, thank you for contacting ${s.clinicName || 'Khushi Dental Clinic'}. Regarding "${m.subject}" — `;
  }

  /* ------------------------------------------------------------------ *
   *  Drawer (modal side panel)
   * ------------------------------------------------------------------ */
  let drawerCleanup = null;

  function openDrawer(opts) {
    const { title, sub = '', wide = false, body = '', foot = '' } = opts || {};
    const root = $('#drawerRoot');
    root.innerHTML =
      `<div class="overlay" data-drawer-close></div>` +
      `<aside class="drawer${wide ? ' is-wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">` +
      `<header class="drawer-head"><div><h2>${esc(title)}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="icon-btn" type="button" data-drawer-close aria-label="Close panel">${icon('x')}</button></header>` +
      `<div class="drawer-body">${body}</div>` +
      (foot ? `<footer class="drawer-foot">${foot}</footer>` : '') +
      `</aside>`;
    document.body.style.overflow = 'hidden';
    $$('[data-drawer-close]', root).forEach((el) => el.addEventListener('click', () => closeDrawer()));
    const focusable = root.querySelector('.drawer-body input:not([type="hidden"]):not([readonly]), .drawer-body select, .drawer-body textarea');
    if (focusable) setTimeout(() => focusable.focus({ preventScroll: true }), 80);
    return root.querySelector('.drawer');
  }

  function closeDrawer() {
    const root = $('#drawerRoot');
    if (!root) return;
    root.innerHTML = '';
    document.body.style.overflow = '';
    if (drawerCleanup) {
      try {
        drawerCleanup();
      } catch (err) {
        /* ignore */
      }
      drawerCleanup = null;
    }
    if (state.viewDirty && state.user && state.route) {
      state.viewDirty = false;
      reloadView({ keepScroll: true });
      refreshCounts();
    }
  }

  function markDirty() {
    state.viewDirty = true;
  }

  /* ------------------------------------------------------------------ *
   *  Form helpers
   * ------------------------------------------------------------------ */
  function clearErrors(form) {
    $$('.has-error', form).forEach((el) => el.classList.remove('has-error'));
    $$('.field-error', form).forEach((el) => (el.textContent = ''));
  }

  function showFormErrors(form, err) {
    clearErrors(form);
    const fields = (err && err.fields) || {};
    let first = null;
    let matched = 0;
    Object.keys(fields).forEach((name) => {
      const input = form.querySelector(`[name="${name}"]`);
      if (!input) return;
      const field = input.closest('.field');
      if (!field) return;
      field.classList.add('has-error');
      const slot = field.querySelector('.field-error');
      if (slot) slot.textContent = fields[name];
      matched += 1;
      if (!first) first = field.querySelector('input, select, textarea');
    });
    if (first) first.focus();
    if (!matched) toast((err && err.message) || 'Please check the form and try again.', 'error');
  }

  function bindSubmit(form, btn, handler) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (btn.classList.contains('is-loading')) return;
      clearErrors(form);
      btn.classList.add('is-loading');
      btn.disabled = true;
      try {
        await handler();
      } catch (err) {
        if (!err || err.status === 401) return;
        showFormErrors(form, err);
      } finally {
        btn.classList.remove('is-loading');
        btn.disabled = false;
      }
    });
  }

  function field(o) {
    return (
      `<div class="field${o.full ? ' full' : ''}"><label for="f-${o.name}">${o.label}</label>` +
      `<input id="f-${o.name}" name="${o.name}" type="${o.type || 'text'}" value="${esc(o.value == null ? '' : o.value)}" ${o.attrs || ''} ${o.placeholder ? `placeholder="${esc(o.placeholder)}"` : ''} autocomplete="off">` +
      (o.hint ? `<span class="hint">${o.hint}</span>` : '') +
      `<p class="field-error" data-error-for="${o.name}"></p></div>`
    );
  }

  function textareaField(o) {
    return (
      `<div class="field${o.full === false ? '' : ' full'}"><label for="f-${o.name}">${o.label}</label>` +
      `<textarea id="f-${o.name}" name="${o.name}" rows="${o.rows || 4}" ${o.attrs || ''} ${o.placeholder ? `placeholder="${esc(o.placeholder)}"` : ''}>${esc(o.value == null ? '' : o.value)}</textarea>` +
      (o.hint ? `<span class="hint">${o.hint}</span>` : '') +
      `<p class="field-error" data-error-for="${o.name}"></p></div>`
    );
  }

  function selectField(o) {
    const opts = (o.options || [])
      .map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(o.value) ? ' selected' : ''}>${esc(l)}</option>`)
      .join('');
    return (
      `<div class="field${o.full ? ' full' : ''}"><label for="f-${o.name}">${o.label}</label>` +
      `<select id="f-${o.name}" name="${o.name}" ${o.attrs || ''}>${opts}</select>` +
      (o.hint ? `<span class="hint">${o.hint}</span>` : '') +
      `<p class="field-error" data-error-for="${o.name}"></p></div>`
    );
  }

  function checkField(name, label, checked) {
    return `<label class="check-inline"><input type="checkbox" name="${name}"${checked ? ' checked' : ''}><i></i>${label}</label>`;
  }

  function pageHead(text, actions) {
    return `<div class="page-head"><p>${text}</p>${actions ? `<div class="actions">${actions}</div>` : ''}</div>`;
  }

  function tabsHtml(tabs, active) {
    return tabs
      .map(
        ([key, label, count]) =>
          `<button type="button" class="tab${key === active ? ' is-active' : ''}" data-tab="${esc(key)}">${esc(label)}${count !== undefined ? `<span>${count}</span>` : ''}</button>`,
      )
      .join('');
  }

  function emptyState(title, text) {
    return `<div class="empty"><strong>${esc(title)}</strong>${esc(text)}</div>`;
  }

  /* ------------------------------------------------------------------ *
   *  Image handling: resize in the browser, upload as data URL
   * ------------------------------------------------------------------ */
  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type)) {
        reject(new Error('Please choose a JPG, PNG, WebP or GIF image.'));
        return;
      }
      if (file.type === 'image/gif') {
        if (file.size > 4 * 1024 * 1024) {
          reject(new Error('That GIF is over 4 MB. Please use a smaller one.'));
          return;
        }
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result);
        fr.onerror = () => reject(new Error('Could not read that file.'));
        fr.readAsDataURL(file);
        return;
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        let out = '';
        if (file.type === 'image/png') {
          try {
            out = canvas.toDataURL('image/webp', 0.86);
          } catch (err) {
            out = '';
          }
        }
        if (!out || out.indexOf('data:image/webp') !== 0) {
          // JPEG fallback (also used for photos): flatten any transparency onto white first.
          ctx.globalCompositeOperation = 'destination-over';
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          out = canvas.toDataURL('image/jpeg', 0.84);
        }
        resolve(out);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('That file does not look like an image we can read.'));
      };
      img.src = url;
    });
  }

  let mediaLibraryCache = null;

  async function getMediaLibrary() {
    if (mediaLibraryCache) return mediaLibraryCache;
    const data = await api('/content');
    const set = new Set();
    (data.gallery || []).forEach((g) => set.add(g.image));
    (data.allServices || data.services || []).forEach((s) => set.add(s.image));
    (data.blog || []).forEach((p) => set.add(p.image));
    (data.doctors || []).forEach((d) => set.add(d.image));
    mediaLibraryCache = Array.from(set).filter(Boolean);
    return mediaLibraryCache;
  }

  function mediaPicker(name, value) {
    const src = value || '/images/clinic-interior.webp';
    return (
      `<div class="media-picker" data-media>` +
      `<img class="media-preview" data-media-preview src="${esc(src)}" alt="">` +
      `<div class="media-controls">` +
      `<input type="hidden" name="${esc(name)}" data-media-input value="${esc(value || '')}">` +
      `<div class="row">` +
      `<button type="button" class="btn btn-ghost btn-sm" data-media-upload>${icon('upload')} Upload image</button>` +
      `<button type="button" class="btn btn-ghost btn-sm" data-media-lib-toggle>${icon('image')} Choose from library</button>` +
      `</div>` +
      `<span class="hint">JPG, PNG or WebP. Large photos are resized to 1600px automatically.</span>` +
      `<div class="media-lib" data-media-lib hidden></div>` +
      `</div></div>`
    );
  }

  function bindMediaPickers(root) {
    $$('[data-media]', root).forEach((wrap) => {
      const input = $('[data-media-input]', wrap);
      const preview = $('[data-media-preview]', wrap);
      const lib = $('[data-media-lib]', wrap);
      const uploadBtn = $('[data-media-upload]', wrap);

      const syncLib = () => {
        $$('button', lib).forEach((b) => b.classList.toggle('is-selected', b.dataset.url === input.value));
      };
      const setValue = (url) => {
        input.value = url || '';
        preview.src = url || '/images/clinic-interior.webp';
        syncLib();
      };

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/png,image/jpeg,image/webp,image/gif';
      fileInput.hidden = true;
      wrap.appendChild(fileInput);

      uploadBtn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        if (uploadBtn.classList.contains('is-loading')) return;
        uploadBtn.classList.add('is-loading');
        uploadBtn.disabled = true;
        try {
          const dataUrl = await fileToDataUrl(file);
          const res = await api('/admin/upload', { method: 'POST', body: { dataUrl, filename: file.name } });
          setValue(res.url);
          mediaLibraryCache = null;
          toast('Image uploaded');
        } catch (err) {
          if (!err || err.status !== 401) toast((err && err.message) || 'Upload failed. Please try again.', 'error');
        } finally {
          uploadBtn.classList.remove('is-loading');
          uploadBtn.disabled = false;
          fileInput.value = '';
        }
      });

      $('[data-media-lib-toggle]', wrap).addEventListener('click', async () => {
        if (!lib.hidden) {
          lib.hidden = true;
          return;
        }
        lib.hidden = false;
        if (lib.dataset.loaded) {
          syncLib();
          return;
        }
        lib.innerHTML = '<span class="hint">Loading library…</span>';
        try {
          const images = await getMediaLibrary();
          lib.innerHTML = images.length
            ? images.map((u) => `<button type="button" data-url="${esc(u)}" title="${esc(u.split('/').pop())}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')
            : '<span class="hint">No images yet — upload one.</span>';
          lib.dataset.loaded = '1';
          $$('button', lib).forEach((b) =>
            b.addEventListener('click', () => {
              setValue(b.dataset.url);
              toast('Image selected');
            }),
          );
          syncLib();
        } catch (err) {
          lib.innerHTML = '<span class="hint">Could not load the library. Try uploading instead.</span>';
        }
      });
    });
  }

  /* ------------------------------------------------------------------ *
   *  Login + shell
   * ------------------------------------------------------------------ */
  function renderLogin(message) {
    closeDrawer();
    document.body.style.overflow = '';
    document.body.classList.remove('side-open');
    document.title = 'Staff sign in · Khushi Dental Clinic';
    const app = $('#app');
    app.innerHTML =
      `<div class="login">` +
      `<div class="login-art">` +
      `<a class="login-brand" href="/"><span class="mark">${icon('tooth')}</span><span><strong>khushi</strong><small>dental clinic · mallapur</small></span></a>` +
      `<div class="login-art-copy">` +
      `<span class="eyebrow">Clinic CMS</span>` +
      `<h1>Run the website as calmly as <em>you run the clinic.</em></h1>` +
      `<p>Appointments, patient records, treatments, reviews, photos and articles — all in one place, built for the front desk.</p>` +
      `<ul class="login-art-points">` +
      `<li><span class="dot">${icon('whatsapp')}</span>Confirm appointments over WhatsApp in one click</li>` +
      `<li><span class="dot">${icon('calendar')}</span>See today's schedule, requests and follow-ups at a glance</li>` +
      `<li><span class="dot">${icon('edit')}</span>Edit treatments, reviews, gallery and blog posts yourself</li>` +
      `</ul>` +
      `</div>` +
      `<p class="login-art-foot">© ${new Date().getFullYear()} Khushi Dental Clinic · Staff area</p>` +
      `</div>` +
      `<div class="login-panel">` +
      `<form class="login-card" id="loginForm" novalidate autocomplete="on">` +
      `<h2>Welcome back</h2>` +
      `<p>Sign in with your staff account to open the clinic dashboard.</p>` +
      `<div class="login-error" id="loginError" role="alert"${message ? '' : ' hidden'}>${esc(message || '')}</div>` +
      `<div class="field"><label for="loginEmail">Email address</label><input id="loginEmail" name="email" type="email" autocomplete="username" placeholder="you@khushidentalclinic.com" required></div>` +
      `<div class="field"><label for="loginPassword">Password</label><input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Your password" required></div>` +
      `<button class="btn btn-primary btn-lg btn-block" type="submit" id="loginBtn">Sign in ${icon('arrow-right')}</button>` +
      `<p class="login-hint">Demo login — email <code>admin@khushidental.com</code>, password <code class="demo-link" id="demoPass" title="Click to fill">Khushi@2026</code>. Change it before going live (see README).</p>` +
      `<a class="login-back" href="/">${icon('arrow-right')} Back to the website</a>` +
      `</form>` +
      `</div>` +
      `</div>`;

    const form = $('#loginForm');
    const errBox = $('#loginError');
    const btn = $('#loginBtn');
    $('#demoPass').addEventListener('click', () => {
      $('#loginEmail').value = 'admin@khushidental.com';
      $('#loginPassword').value = 'Khushi@2026';
      $('#loginPassword').focus();
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = form.elements.email.value.trim();
      const password = form.elements.password.value;
      if (!email || !password) {
        errBox.textContent = 'Please enter your email address and password.';
        errBox.hidden = false;
        return;
      }
      errBox.hidden = true;
      btn.classList.add('is-loading');
      btn.disabled = true;
      try {
        const data = await api('/auth/login', { method: 'POST', body: { email, password }, silent401: true });
        state.user = data.user;
        renderShell();
      } catch (err) {
        errBox.textContent = (err && err.message) || 'Could not sign in. Please try again.';
        errBox.hidden = false;
        btn.classList.remove('is-loading');
        btn.disabled = false;
        form.elements.password.select();
      }
    });
    const first = $('#loginEmail');
    if (first) setTimeout(() => first.focus(), 80);
  }

  const NAV = [
    { group: '', items: [{ key: 'overview', label: 'Overview', icon: 'grid' }] },
    {
      group: 'Front desk',
      items: [
        { key: 'appointments', label: 'Appointments', icon: 'calendar', badge: 'appointments' },
        { key: 'patients', label: 'Patients', icon: 'users' },
        { key: 'inquiries', label: 'Inquiries', icon: 'inbox', badge: 'inquiries' },
      ],
    },
    {
      group: 'Website',
      items: [
        { key: 'services', label: 'Services', icon: 'tooth' },
        { key: 'testimonials', label: 'Testimonials', icon: 'star' },
        { key: 'gallery', label: 'Gallery', icon: 'image' },
        { key: 'blog', label: 'Blog', icon: 'file' },
      ],
    },
    { group: 'System', items: [{ key: 'settings', label: 'Settings', icon: 'settings' }] },
  ];

  function sidebarHtml() {
    return NAV.map((section) => {
      const links = section.items
        .map(
          (it) =>
            `<a class="side-link" href="#/${it.key}" data-route="${it.key}" data-nav-link="${it.key}">${icon(it.icon)}<span>${esc(it.label)}</span>${it.badge ? `<span class="side-count" data-badge="${it.badge}" hidden></span>` : ''}</a>`,
        )
        .join('');
      return `${section.group ? `<p class="side-label">${esc(section.group)}</p>` : ''}${links}`;
    }).join('');
  }

  function renderShell() {
    document.body.classList.remove('side-open');
    const user = state.user || {};
    const app = $('#app');
    app.innerHTML =
      `<div class="shell">` +
      `<aside class="sidebar" id="sidebar" aria-label="Admin navigation">` +
      `<a class="side-brand" href="#/overview"><span class="mark">${icon('tooth')}</span><span><strong>khushi</strong><small>clinic cms</small></span></a>` +
      `<nav class="side-nav">${sidebarHtml()}</nav>` +
      `<div class="side-foot">` +
      `<a href="/" target="_blank" rel="noopener">${icon('external')} View website</a>` +
      `<a href="#" data-logout>${icon('logout')} Sign out</a>` +
      `</div>` +
      `</aside>` +
      `<div class="side-scrim" data-side-close></div>` +
      `<div class="main">` +
      `<header class="topbar">` +
      `<button type="button" class="icon-btn side-toggle" data-side-open aria-label="Open menu">${icon('menu')}</button>` +
      `<div class="topbar-title"><h1 id="pageTitle">Overview</h1><span class="topbar-sub" id="pageSub"></span></div>` +
      `<div class="topbar-actions">` +
      `<a class="btn btn-ghost btn-sm" href="/book" target="_blank" rel="noopener">${icon('calendar')} Booking page</a>` +
      `<span class="user-chip" title="${esc(user.email || '')}"><span class="avatar">${esc(initials(user.name))}</span><span>${esc(user.name || 'Staff')}</span></span>` +
      `<button type="button" class="icon-btn" data-logout title="Sign out" aria-label="Sign out">${icon('logout')}</button>` +
      `</div>` +
      `</header>` +
      `<div class="view" id="view" tabindex="-1"></div>` +
      `</div>` +
      `</div>`;

    $$('[data-logout]', app).forEach((el) =>
      el.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
          await api('/auth/logout', { method: 'POST', silent401: true });
        } catch (err) {
          /* sign out locally even if the request fails */
        }
        state.user = null;
        state.viewDirty = false;
        renderLogin();
      }),
    );
    $('[data-side-open]', app).addEventListener('click', () => document.body.classList.add('side-open'));
    $('[data-side-close]', app).addEventListener('click', () => document.body.classList.remove('side-open'));
    $$('[data-nav-link]', app).forEach((a) => a.addEventListener('click', () => document.body.classList.remove('side-open')));

    navigate(routeFromHash(), { initial: true });
    refreshCounts();
  }

  /* ------------------------------------------------------------------ *
   *  Routing
   * ------------------------------------------------------------------ */
  const ROUTES = {
    overview: { title: 'Overview', sub: 'Clinic at a glance', render: viewOverview },
    appointments: { title: 'Appointments', sub: 'Requests, confirmations & schedule', render: viewAppointments },
    patients: { title: 'Patients', sub: 'Everyone who has booked or visited', render: viewPatients },
    services: { title: 'Services', sub: 'Treatments, pricing & page content', render: viewServices },
    testimonials: { title: 'Testimonials', sub: 'Patient reviews shown on the website', render: viewTestimonials },
    gallery: { title: 'Gallery', sub: 'Photos of the clinic and our patients', render: viewGallery },
    blog: { title: 'Blog', sub: 'Articles & dental health advice', render: viewBlog },
    inquiries: { title: 'Inquiries', sub: 'Messages from the contact form', render: viewInquiries },
    settings: { title: 'Settings', sub: 'Clinic details used across the website', render: viewSettings },
  };

  function routeFromHash() {
    const raw = String(location.hash || '').replace(/^#\/?/, '').split('?')[0];
    return ROUTES[raw] ? raw : 'overview';
  }

  function go(route) {
    const target = '#/' + route;
    if (location.hash === target) navigate(route);
    else location.hash = target;
  }

  function setView(html) {
    const view = $('#view');
    view.innerHTML = `<div class="view-root">${html}</div>`;
    return view.firstElementChild;
  }

  function isCurrent(token) {
    return token === state.navToken;
  }

  function navigate(route, opts) {
    if (!state.user) return;
    const options = opts || {};
    if (!ROUTES[route]) route = 'overview';
    state.viewDirty = false;
    closeDrawer();
    state.route = route;
    document.body.classList.remove('side-open');
    const meta = ROUTES[route];
    const token = (state.navToken += 1);
    document.title = `${meta.title} · Khushi Clinic CMS`;
    $$('[data-route]').forEach((a) => a.classList.toggle('is-active', a.dataset.route === route));
    const titleEl = $('#pageTitle');
    const subEl = $('#pageSub');
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.sub;
    const view = $('#view');
    const prevScroll = window.scrollY || 0;
    view.innerHTML = '<div class="view-loading">Loading…</div>';
    window.scrollTo(0, options.keepScroll ? prevScroll : 0);
    Promise.resolve()
      .then(() => meta.render())
      .then(() => {
        if (isCurrent(token)) window.scrollTo(0, options.keepScroll ? prevScroll : 0);
      })
      .catch((err) => {
        if (!isCurrent(token) || (err && err.status === 401)) return;
        view.innerHTML =
          `<div class="view-root"><div class="widget"><div class="empty"><strong>We couldn't load this page</strong>${esc((err && err.message) || 'Something went wrong.')}` +
          `<div style="margin-top:14px"><button type="button" class="btn btn-ghost" data-retry>${icon('refresh')} Try again</button></div></div></div></div>`;
        const retry = $('[data-retry]', view);
        if (retry) retry.addEventListener('click', () => reloadView());
      });
  }

  function reloadView(opts) {
    navigate(state.route || 'overview', opts);
  }

  function refreshAfterChange() {
    state.viewDirty = false;
    closeDrawer();
    reloadView({ keepScroll: true });
    refreshCounts();
  }

  /* ------------------------------------------------------------------ *
   *  Sidebar badges
   * ------------------------------------------------------------------ */
  function setBadge(key, count) {
    const el = document.querySelector(`[data-badge="${key}"]`);
    if (!el) return;
    el.textContent = count > 99 ? '99+' : String(count);
    el.hidden = !count;
  }

  function updateCountsFromOverview(d) {
    if (!d || !d.stats) return;
    setBadge('appointments', d.stats.newRequests);
    setBadge('inquiries', d.stats.unreadMessages);
  }

  async function refreshCounts() {
    try {
      const d = await api('/admin/overview');
      state.overview = d;
      cacheAppointments(d.todayAppointments);
      cacheAppointments(d.upcomingAppointments);
      cacheMessages(d.recentMessages);
      updateCountsFromOverview(d);
    } catch (err) {
      /* badges are non-critical */
    }
  }

  /* ------------------------------------------------------------------ *
   *  Shared row renderers
   * ------------------------------------------------------------------ */
  function apptListRow(a, showDate) {
    const parts = fmtTime(a.time).split(' ');
    const box = showDate
      ? `<span class="list-time">${new Intl.DateTimeFormat('en-IN', { day: 'numeric', timeZone: 'UTC' }).format(dateFromStr(a.date))}<small>${new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone: 'UTC' }).format(dateFromStr(a.date))}</small></span>`
      : `<span class="list-time">${parts[0]}<small>${parts[1] || ''}</small></span>`;
    return (
      `<button type="button" class="list-row" data-appt="${esc(a.id)}">${box}` +
      `<span class="list-main"><strong>${esc(a.name)}</strong><small>${esc(a.treatmentName)}${showDate ? ` · ${esc(fmtTime(a.time))}` : ` · ${esc(a.doctorName || 'First available')}`}</small></span>` +
      `<span class="list-side">${pill(a.status)}<span class="source-tag">${esc(sourceLabel(a.source))}</span></span></button>`
    );
  }

  function msgListRow(m) {
    return (
      `<button type="button" class="list-row" data-msg="${esc(m.id)}">` +
      `<span class="avatar">${esc(initials(m.name))}</span>` +
      `<span class="list-main"><strong>${esc(m.name)}</strong><small>${esc(m.subject)} — ${esc(m.message)}</small></span>` +
      `<span class="list-side">${msgPill(m.status)}</span></button>`
    );
  }

  function statCard(ic, tone, label, value, note) {
    return (
      `<div class="stat"><div class="stat-top"><span class="stat-label">${esc(label)}</span><span class="stat-icon${tone ? ' ' + tone : ''}">${icon(ic)}</span></div>` +
      `<strong>${value}</strong><small>${note}</small></div>`
    );
  }

  async function findAppointment(id) {
    if (state.apptCache.has(id)) return state.apptCache.get(id);
    const data = await api('/admin/appointments');
    cacheAppointments(data.appointments);
    return state.apptCache.get(id) || null;
  }

  async function findMessage(id) {
    if (state.msgCache.has(id)) return state.msgCache.get(id);
    const data = await api('/admin/messages');
    cacheMessages(data.messages);
    return state.msgCache.get(id) || null;
  }

  /* ------------------------------------------------------------------ *
   *  Appointments — drawers, slot picker, shared actions
   * ------------------------------------------------------------------ */
  function loadSlotPicker(mount, opts) {
    const { date, doctorId, current, keep } = opts || {};
    mount.innerHTML = '<p class="slot-hint">Checking available slots…</p>';
    return api(`/availability?date=${encodeURIComponent(date)}&doctorId=${encodeURIComponent(doctorId || 'any')}`)
      .then((data) => {
        const slots = data.slots.map((s) => {
          const own = current && date === current.date && s.time === current.time;
          return { time: s.time, label: s.label, available: s.available || own };
        });
        let selected = keep && slots.some((s) => s.time === keep && s.available) ? keep : '';
        if (!selected) {
          const own = current && date === current.date ? slots.find((s) => s.time === current.time && s.available) : null;
          const open = own || slots.find((s) => s.available);
          selected = open ? open.time : '';
        }
        const periods = [
          { label: 'Morning', test: (t) => t < '12:00' },
          { label: 'Afternoon', test: (t) => t >= '12:00' && t < '17:00' },
          { label: 'Evening', test: (t) => t >= '17:00' },
        ];
        let html = '';
        periods.forEach((p) => {
          const list = slots.filter((s) => p.test(s.time));
          if (!list.length) return;
          html +=
            `<div class="slot-group"><p class="slot-hint"><strong>${p.label}</strong></p><div class="slot-select">` +
            list
              .map(
                (s) =>
                  `<label class="slot-option"><input type="radio" name="time" value="${s.time}"${s.time === selected ? ' checked' : ''}${s.available ? '' : ' disabled'}><span>${esc(s.label)}</span></label>`,
              )
              .join('') +
            `</div></div>`;
        });
        if (!selected) html += `<p class="slot-hint" style="color:var(--danger)">No open slots left on this date. Please pick another day.</p>`;
        mount.innerHTML = html;
        return selected;
      })
      .catch((err) => {
        if (err && err.status === 401) return '';
        // An existing appointment can always keep its current slot (e.g. while editing an old record).
        if (current && date === current.date) {
          mount.innerHTML =
            `<div class="slot-select"><label class="slot-option"><input type="radio" name="time" value="${esc(current.time)}" checked><span>${esc(fmtTime(current.time))}</span></label></div>` +
            `<p class="slot-hint">Current slot. ${esc((err && err.message) || 'Pick a new date above to reschedule.')}</p>`;
          return current.time;
        }
        mount.innerHTML = `<p class="slot-hint" style="color:var(--danger)">${esc((err && err.message) || 'Could not load slots for this date.')}</p>`;
        return '';
      });
  }

  async function deleteAppointment(appt) {
    if (!window.confirm(`Delete ${appt.name}'s appointment on ${fmtDate(appt.date)} at ${fmtTime(appt.time)}? This cannot be undone.`)) return false;
    try {
      await api(`/admin/appointments/${appt.id}`, { method: 'DELETE' });
      state.apptCache.delete(appt.id);
      toast('Appointment deleted');
      return true;
    } catch (err) {
      if (err.status !== 401) toast(err.message || 'Could not delete the appointment.', 'error');
      return false;
    }
  }

  async function openAppointmentForm() {
    let content;
    let s;
    try {
      [content, s] = await Promise.all([api('/content'), getClinicSettings()]);
    } catch (err) {
      if (err.status !== 401) toast(err.message || 'Could not open the appointment form.', 'error');
      return;
    }
    const today = todayIST();
    const maxDate = addDaysStr(today, 59);
    const services = (content.allServices || content.services || []).filter((sv) => sv.active !== false);
    const doctors = content.doctors || [];
    const serviceOpts = services.map((sv) => [sv.id, `${sv.name} · from ${money(sv.priceFrom)}`]);
    const doctorOpts = [['any', 'First available dentist']].concat(doctors.map((d) => [d.id, `${d.name} — ${d.role}`]));

    const body =
      `<form id="drawerForm" class="form-grid" novalidate autocomplete="off">` +
      field({ name: 'name', label: 'Patient name *', placeholder: 'e.g. Ramesh Kumar' }) +
      field({ name: 'phone', label: 'Mobile number *', type: 'tel', attrs: 'inputmode="numeric" maxlength="14"', placeholder: '10-digit mobile number' }) +
      field({ name: 'email', label: 'Email', type: 'email', placeholder: 'Optional', full: true }) +
      selectField({ name: 'treatmentId', label: 'Treatment *', options: serviceOpts, value: services[0] ? services[0].id : '', full: true }) +
      selectField({ name: 'doctorId', label: 'Dentist', options: doctorOpts, value: 'any' }) +
      selectField({ name: 'source', label: 'Booking source', options: [['phone', 'Phone call'], ['whatsapp', 'WhatsApp'], ['walk-in', 'Walk-in'], ['website', 'Website']], value: 'phone' }) +
      `<div class="field"><label for="f-date">Date *</label><input id="f-date" name="date" type="date" value="${today}" min="${today}" max="${maxDate}"><p class="field-error" data-error-for="date"></p></div>` +
      `<div class="field full"><span class="field-label">Time slot *</span><div data-slot-mount></div><p class="field-error" data-error-for="time"></p></div>` +
      textareaField({ name: 'notes', label: 'Notes <small>(optional)</small>', rows: 2, attrs: 'maxlength="500"', placeholder: 'What did the patient mention on the call?' }) +
      `</form>`;

    const drawer = openDrawer({
      title: 'Add appointment',
      sub: 'For phone calls, walk-ins and WhatsApp bookings. New entries start as "New request".',
      wide: true,
      body,
      foot:
        `<button type="button" class="btn btn-ghost" data-drawer-close>Cancel</button>` +
        `<button type="submit" form="drawerForm" class="btn btn-primary" data-submit>${icon('plus')} Add appointment</button>`,
    });

    const form = $('#drawerForm', drawer);
    const submitBtn = $('[data-submit]', drawer);
    const dateInput = form.elements.date;
    const doctorSelect = form.elements.doctorId;
    const mount = $('[data-slot-mount]', form);

    const load = () => {
      if (!dateInput.value) {
        mount.innerHTML = '<p class="slot-hint">Pick a date to see available slots.</p>';
        return;
      }
      const keep = (form.querySelector('input[name="time"]:checked') || {}).value || null;
      loadSlotPicker(mount, { date: dateInput.value, doctorId: doctorSelect.value, current: null, keep });
    };
    dateInput.addEventListener('change', load);
    doctorSelect.addEventListener('change', load);
    load();

    bindSubmit(form, submitBtn, async () => {
      const time = (form.querySelector('input[name="time"]:checked') || {}).value || '';
      const payload = {
        name: form.elements.name.value.trim(),
        phone: form.elements.phone.value.trim(),
        email: form.elements.email.value.trim(),
        treatmentId: form.elements.treatmentId.value,
        doctorId: doctorSelect.value,
        date: dateInput.value,
        time,
        notes: form.elements.notes.value.trim(),
        source: form.elements.source.value,
      };
      const res = await api('/admin/appointments', { method: 'POST', body: payload });
      if (res.appointment) state.apptCache.set(res.appointment.id, res.appointment);
      toast(`Appointment ${res.appointment?.ref ? '· ' + res.appointment.ref + ' ' : ''}added as a new request`);
      refreshAfterChange();
    });
  }

  async function openAppointmentDrawer(appt) {
    let s;
    try {
      s = await getClinicSettings();
    } catch (err) {
      if (err.status === 401) return;
      s = { clinicName: 'Khushi Dental Clinic', area: 'Mallapur' };
    }
    const today = todayIST();
    const maxDate = addDaysStr(today, 59);
    const statusOptions = Object.keys(STATUS_LABELS).map((k) => [k, STATUS_LABELS[k]]);
    const detail =
      `<dl class="detail-list">` +
      `<dt>Phone</dt><dd><a href="tel:+91${esc(appt.phone)}">+91 ${esc(fmtPhone(appt.phone))}</a></dd>` +
      `<dt>Email</dt><dd>${appt.email ? `<a href="mailto:${esc(appt.email)}">${esc(appt.email)}</a>` : '—'}</dd>` +
      `<dt>Treatment</dt><dd>${esc(appt.treatmentName)}</dd>` +
      `<dt>Dentist</dt><dd>${esc(appt.doctorName || 'First available')}</dd>` +
      `<dt>Source</dt><dd>${esc(sourceLabel(appt.source))} · ref ${esc(appt.ref || '—')}</dd>` +
      `<dt>Requested</dt><dd>${esc(fmtDateTime(appt.createdAt))}</dd>` +
      (appt.notes ? `<dt>Notes</dt><dd>${esc(appt.notes)}</dd>` : '') +
      `</dl>`;

    const body =
      `<form id="drawerForm" class="form-grid" novalidate autocomplete="off">` +
      `<div class="full">${detail}</div>` +
      selectField({ name: 'status', label: 'Status', options: statusOptions, value: appt.status }) +
      `<div class="field"><label for="f-date">Move to date</label><input id="f-date" name="date" type="date" value="${esc(appt.date)}" min="${today}" max="${maxDate}"><p class="field-error" data-error-for="date"></p></div>` +
      `<div class="field full"><span class="field-label">Time slot</span><div data-slot-mount></div><p class="field-error" data-error-for="time"></p></div>` +
      textareaField({ name: 'notes', label: 'Front-desk notes <small>(staff only)</small>', rows: 2, value: appt.notes || '', attrs: 'maxlength="600"', placeholder: 'Allergies, preferences, what was discussed…' }) +
      `</form>`;

    const waLabel = appt.status === 'new' ? 'Confirm on WhatsApp' : 'WhatsApp patient';
    const drawer = openDrawer({
      title: appt.name,
      sub: `${appt.treatmentName} · ${esc(fmtDate(appt.date, 'long'))} at ${esc(fmtTime(appt.time))}`,
      wide: true,
      body,
      foot:
        `<button type="button" class="btn btn-danger left" data-act="delete">${icon('trash')} Delete</button>` +
        `<button type="button" class="btn btn-wa" data-act="wa">${icon('whatsapp')} <span data-wa-label>${waLabel}</span></button>` +
        `<button type="button" class="btn btn-ghost" data-drawer-close>Close</button>` +
        `<button type="submit" form="drawerForm" class="btn btn-primary" data-submit>${icon('check')} Save changes</button>`,
    });

    const form = $('#drawerForm', drawer);
    const submitBtn = $('[data-submit]', drawer);
    const dateInput = form.elements.date;
    const statusSelect = form.elements.status;
    const mount = $('[data-slot-mount]', form);

    const load = () => {
      if (!dateInput.value) {
        mount.innerHTML = '<p class="slot-hint">Pick a date to see available slots.</p>';
        return;
      }
      const keep = (form.querySelector('input[name="time"]:checked') || {}).value || null;
      loadSlotPicker(mount, { date: dateInput.value, doctorId: appt.doctorId || 'any', current: appt, keep });
    };
    dateInput.addEventListener('change', load);
    load();

    bindSubmit(form, submitBtn, async () => {
      const time = (form.querySelector('input[name="time"]:checked') || {}).value || '';
      const date = dateInput.value;
      if (!date) throw new HttpError('Pick a date.', 422, { date: 'Please pick a date.' });
      const dateChanged = date !== appt.date;
      const timeChanged = Boolean(time) && time !== appt.time;
      if (dateChanged && !time) throw new HttpError('Pick a time slot.', 422, { time: 'Please pick a slot for the new date.' });
      const moved = dateChanged || timeChanged;
      const payload = { status: statusSelect.value, notes: form.elements.notes.value.trim() };
      if (moved) {
        payload.date = date;
        payload.time = time || appt.time;
      }
      const res = await api(`/admin/appointments/${appt.id}`, { method: 'PATCH', body: payload });
      mergeAppointment(res.appointment);
      toast(moved ? 'Appointment rescheduled.' : 'Appointment updated.');
      refreshAfterChange();
    });

    $('[data-act="delete"]', drawer).addEventListener('click', async () => {
      const ok = await deleteAppointment(appt);
      if (ok) {
        state.viewDirty = true;
        closeDrawer();
      }
    });

    $('[data-act="wa"]', drawer).addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      if (btn.classList.contains('is-loading')) return;
      try {
        if (statusSelect.value === 'new') {
          btn.classList.add('is-loading');
          btn.disabled = true;
          const res = await api(`/admin/appointments/${appt.id}`, { method: 'PATCH', body: { status: 'confirmed' } });
          mergeAppointment(res.appointment);
          statusSelect.value = 'confirmed';
          $('[data-wa-label]', btn).textContent = 'WhatsApp patient';
          markDirty();
          toast('Appointment marked as confirmed');
          btn.classList.remove('is-loading');
          btn.disabled = false;
        }
        const time = (form.querySelector('input[name="time"]:checked') || {}).value || appt.time;
        const date = dateInput.value || appt.date;
        openWa(appt.phone, apptWaMessage({ name: appt.name, ref: appt.ref, treatmentName: appt.treatmentName, doctorName: appt.doctorName, date, time, status: statusSelect.value }, s));
      } catch (err) {
        btn.classList.remove('is-loading');
        btn.disabled = false;
        if (err.status !== 401) toast(err.message || 'Could not update the appointment.', 'error');
      }
    });
  }

  async function listWhatsApp(row) {
    const appt = state.apptCache.get(row.dataset.waAppt);
    if (!appt) return;
    let s;
    try {
      s = await getClinicSettings();
    } catch (err) {
      if (err.status === 401) return;
      s = { clinicName: 'Khushi Dental Clinic', area: 'Mallapur' };
    }
    if (appt.status === 'new') {
      try {
        const res = await api(`/admin/appointments/${appt.id}`, { method: 'PATCH', body: { status: 'confirmed' } });
        mergeAppointment(res.appointment);
        toast('Appointment marked as confirmed');
        openWa(appt.phone, apptWaMessage(appt, s));
        reloadView({ keepScroll: true });
        refreshCounts();
      } catch (err) {
        if (err.status !== 401) toast(err.message || 'Could not confirm the appointment.', 'error');
      }
      return;
    }
    openWa(appt.phone, apptWaMessage(appt, s));
  }

  /* ------------------------------------------------------------------ *
   *  View: Overview
   * ------------------------------------------------------------------ */
  async function viewOverview() {
    const token = state.navToken;
    const d = await api('/admin/overview');
    if (!isCurrent(token)) return;
    state.overview = d;
    cacheAppointments(d.todayAppointments);
    cacheAppointments(d.upcomingAppointments);
    cacheMessages(d.recentMessages);
    updateCountsFromOverview(d);

    const st = d.stats;
    const hour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: 'numeric', hour12: false }).format(new Date()));
    const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    const first = String(state.user?.name || 'Doctor').replace(/^Dr\.?\s+/i, '').split(/\s+/)[0] || 'Doctor';
    const maxTrend = Math.max(1, ...d.trend.map((t) => t.total));
    const peak = d.trend.reduce((best, t) => (t.total > best.total ? t : best), d.trend[0] || { total: 0, weekday: '' });
    const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

    let todayLine = 'There are no appointments booked for today yet.';
    if (st.todayCount && st.newRequests) {
      todayLine = `You have <strong>${plural(st.todayCount, 'appointment')}</strong> on the schedule today and <strong>${plural(st.newRequests, 'new request')}</strong> waiting for confirmation.`;
    } else if (st.todayCount) {
      todayLine = `You have <strong>${plural(st.todayCount, 'appointment')}</strong> on the schedule today. The front desk is all caught up.`;
    } else if (st.newRequests) {
      todayLine = `Nothing is booked for today yet, and <strong>${plural(st.newRequests, 'new request')}</strong> ${st.newRequests === 1 ? 'is' : 'are'} waiting for confirmation.`;
    }

    const html =
      `<div class="welcome">` +
      `<div><p class="eyebrow">${esc(fmtDate(todayIST(), 'long'))}</p>` +
      `<h2>${greet}, <em>${esc(first)}.</em></h2>` +
      `<p>${todayLine}</p></div>` +
      `<div class="welcome-actions">` +
      `<button type="button" class="btn btn-gold" data-act="add-appt">${icon('plus')} Add appointment</button>` +
      `<a class="btn btn-ghost" href="/" target="_blank" rel="noopener">${icon('external')} View website</a>` +
      `</div></div>` +
      `<div class="stat-grid">` +
      statCard('calendar', '', "Today's appointments", st.todayCount, `${plural(st.upcomingWeek, 'more booking')} in the next 7 days`) +
      statCard('inbox', 'gold', 'New requests', st.newRequests, st.newRequests ? 'Waiting for confirmation' : 'All caught up') +
      statCard('users', 'blue', 'Patients', st.totalPatients, `<b>+${st.newPatientsThisMonth}</b> new this month`) +
      statCard('message', 'coral', 'Unread inquiries', st.unreadMessages, st.unreadMessages ? 'Reply from the Inquiries tab' : 'Inbox is clear') +
      `</div>` +
      `<div class="overview-grid"><div class="stack">` +
      `<div class="widget"><div class="widget-head"><h2>Appointments · last 7 days</h2><span class="topbar-sub">${peak.total ? `Busiest: ${esc(peak.weekday)} (${peak.total})` : 'No bookings yet'}</span></div>` +
      `<div class="widget-body"><div class="chart">` +
      d.trend
        .map(
          (t) =>
            `<div class="chart-col${t.date === d.today ? ' is-today' : ''}"><div class="chart-bar-wrap"><div class="chart-bar" style="height:${Math.max(6, Math.round((t.total / maxTrend) * 100))}%"><span>${t.total}</span></div></div><small><b>${esc(t.weekday)}</b>${esc(t.label)}</small></div>`,
        )
        .join('') +
      `</div></div></div>` +
      `<div class="widget"><div class="widget-head"><h2>Today's schedule</h2><a class="link" href="#/appointments">All appointments ${icon('arrow-right')}</a></div>` +
      (d.todayAppointments.length
        ? `<div class="list">${d.todayAppointments.map((a) => apptListRow(a, false)).join('')}</div>`
        : emptyState('Nothing booked for today', 'Phone bookings and walk-ins you add will appear here.')) +
      `</div>` +
      (d.upcomingAppointments.length
        ? `<div class="widget"><div class="widget-head"><h2>Coming up in the next 7 days</h2><a class="link" href="#/appointments">Manage ${icon('arrow-right')}</a></div><div class="list">${d.upcomingAppointments.map((a) => apptListRow(a, true)).join('')}</div></div>`
        : '') +
      `</div><div class="stack">` +
      `<div class="widget"><div class="widget-head"><h2>Quick actions</h2></div><div class="widget-body quick-list">` +
      `<button type="button" class="btn btn-primary btn-block" data-act="add-appt">${icon('plus')} New appointment</button>` +
      `<a class="btn btn-ghost btn-block" href="#/gallery">${icon('image')} Upload gallery photos</a>` +
      `<a class="btn btn-ghost btn-block" href="#/blog">${icon('file')} Write a blog post</a>` +
      `<a class="btn btn-ghost btn-block" href="#/settings">${icon('settings')} Edit clinic details</a>` +
      `</div></div>` +
      `<div class="widget"><div class="widget-head"><h2>Most booked treatments</h2></div>` +
      (d.topTreatments.length
        ? `<div class="list">${d.topTreatments
            .map(
              (t) =>
                `<div class="list-row"><span class="list-main"><strong>${esc(t.name)}</strong></span><span class="list-side"><span class="pill pill-gold no-dot">${plural(t.count, 'booking')}</span></span></div>`,
            )
            .join('')}</div>`
        : emptyState('No bookings yet', 'Treatment trends appear after the first few appointments.')) +
      `</div>` +
      `<div class="widget"><div class="widget-head"><h2>Recent inquiries</h2><a class="link" href="#/inquiries">Open inbox ${icon('arrow-right')}</a></div>` +
      (d.recentMessages.length
        ? `<div class="list">${d.recentMessages.map((m) => msgListRow(m)).join('')}</div>`
        : emptyState('No inquiries yet', 'Messages sent from the contact page land here.')) +
      `</div></div></div>`;

    const root = setView(html);

    root.addEventListener('click', async (e) => {
      if (e.target.closest('[data-act="add-appt"]')) {
        openAppointmentForm();
        return;
      }
      const msgEl = e.target.closest('[data-msg]');
      if (msgEl) {
        const m = await findMessage(msgEl.dataset.msg);
        if (m) openMessageDrawer(m);
        return;
      }
      const apptEl = e.target.closest('[data-appt]');
      if (apptEl) {
        const a = await findAppointment(apptEl.dataset.appt);
        if (a) openAppointmentDrawer(a);
      }
    });
  }

  /* ------------------------------------------------------------------ *
   *  View: Appointments
   * ------------------------------------------------------------------ */
  async function viewAppointments() {
    const token = state.navToken;
    const data = await api('/admin/appointments');
    if (!isCurrent(token)) return;
    const appointments = data.appointments;
    const today = data.today;
    cacheAppointments(appointments);

    const isUpcoming = (a) => a.date > today && (a.status === 'new' || a.status === 'confirmed');
    const counts = {
      all: appointments.length,
      today: appointments.filter((a) => a.date === today).length,
      upcoming: appointments.filter(isUpcoming).length,
      new: appointments.filter((a) => a.status === 'new').length,
      confirmed: appointments.filter((a) => a.status === 'confirmed').length,
      completed: appointments.filter((a) => a.status === 'completed').length,
      cancelled: appointments.filter((a) => a.status === 'cancelled').length,
      'no-show': appointments.filter((a) => a.status === 'no-show').length,
    };
    const tabDefs = [
      ['all', 'All', counts.all],
      ['today', 'Today', counts.today],
      ['upcoming', 'Upcoming', counts.upcoming],
      ['new', 'New', counts.new],
      ['confirmed', 'Confirmed', counts.confirmed],
      ['completed', 'Completed', counts.completed],
      ['cancelled', 'Cancelled', counts.cancelled],
      ['no-show', 'No-show', counts['no-show']],
    ];
    let activeTab = 'all';
    let query = '';

    const html =
      pageHead(
        'Every online, WhatsApp, phone and walk-in booking in one list. Open a row to change its status, reschedule, add notes or message the patient on WhatsApp.',
        `<button type="button" class="btn btn-primary" data-act="add-appt">${icon('plus')} Add appointment</button>`,
      ) +
      `<div class="widget"><div class="toolbar">` +
      `<div class="tabs" data-tabs>${tabsHtml(tabDefs, activeTab)}</div><span class="spacer"></span>` +
      `<label class="search">${icon('search')}<input type="search" placeholder="Search name, phone, ref…" aria-label="Search appointments" data-search></label>` +
      `</div><div class="table-wrap" data-table></div></div>`;

    const root = setView(html);
    const tableWrap = $('[data-table]', root);

    function rowHtml(a) {
      return (
        `<tr data-appt="${esc(a.id)}" style="cursor:pointer">` +
        `<td><div class="cell-main"><span class="avatar">${esc(initials(a.name))}</span><div class="cell-title"><strong>${esc(a.name)}</strong><small>${esc(fmtPhone(a.phone))} · ${esc(a.ref || '—')}</small></div></div></td>` +
        `<td><div class="cell-title"><strong>${esc(a.treatmentName)}</strong><small>${esc(a.doctorName || 'First available')}</small></div></td>` +
        `<td><div class="cell-title"><strong>${esc(fmtDate(a.date, 'short'))}</strong><small>${esc(fmtTime(a.time))}</small></div></td>` +
        `<td><span class="source-tag">${esc(sourceLabel(a.source))}</span></td>` +
        `<td>${pill(a.status)}</td>` +
        `<td class="cell-actions">` +
        `<button type="button" class="icon-btn" data-wa-appt="${esc(a.id)}" title="WhatsApp patient" aria-label="WhatsApp ${esc(a.name)}">${icon('whatsapp')}</button>` +
        `<button type="button" class="icon-btn" data-appt-edit="${esc(a.id)}" title="Edit appointment" aria-label="Edit appointment for ${esc(a.name)}">${icon('edit')}</button>` +
        `<button type="button" class="icon-btn danger" data-appt-del="${esc(a.id)}" title="Delete appointment" aria-label="Delete appointment for ${esc(a.name)}">${icon('trash')}</button>` +
        `</td></tr>`
      );
    }

    function renderTable() {
      const list = appointments.filter((a) => {
        if (activeTab === 'today' && a.date !== today) return false;
        if (activeTab === 'upcoming' && !isUpcoming(a)) return false;
        if (activeTab !== 'all' && activeTab !== 'today' && activeTab !== 'upcoming' && a.status !== activeTab) return false;
        return matches(query, [a.name, a.phone, a.ref, a.treatmentName, a.doctorName, a.email]);
      });
      if (!list.length) {
        tableWrap.innerHTML = emptyState(
          'No appointments found',
          appointments.length ? 'Try a different tab or search term.' : 'Bookings from the website and ones you add will appear here.',
        );
        return;
      }
      tableWrap.innerHTML =
        `<table class="list-table"><thead><tr><th>Patient</th><th>Treatment</th><th>When</th><th>Source</th><th>Status</th><th class="cell-actions">Actions</th></tr></thead><tbody>` +
        list.map(rowHtml).join('') +
        `</tbody></table><div class="table-foot"><span>Showing ${list.length} of ${appointments.length} appointment${appointments.length === 1 ? '' : 's'}</span><span>Times shown in IST</span></div>`;
    }
    renderTable();

    const tabsEl = $('[data-tabs]', root);
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      activeTab = btn.dataset.tab;
      $$('.tab', tabsEl).forEach((t) => t.classList.toggle('is-active', t === btn));
      renderTable();
    });
    $('[data-search]', root).addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      renderTable();
    });

    root.addEventListener('click', async (e) => {
      if (e.target.closest('[data-act="add-appt"]')) {
        openAppointmentForm();
        return;
      }
      const del = e.target.closest('[data-appt-del]');
      if (del) {
        e.stopPropagation();
        const appt = state.apptCache.get(del.dataset.apptDel);
        if (appt) {
          const ok = await deleteAppointment(appt);
          if (ok) {
            refreshAfterChange();
          }
        }
        return;
      }
      const wa = e.target.closest('[data-wa-appt]');
      if (wa) {
        e.stopPropagation();
        listWhatsApp(wa);
        return;
      }
      const row = e.target.closest('tr[data-appt]');
      if (row) {
        const appt = state.apptCache.get(row.dataset.appt);
        if (appt) openAppointmentDrawer(appt);
      }
    });
  }

  /* ------------------------------------------------------------------ *
   *  View: Patients
   * ------------------------------------------------------------------ */
  async function openPatientDrawer(p) {
    let s;
    try {
      s = await getClinicSettings();
    } catch (err) {
      if (err.status === 401) return;
      s = { clinicName: 'Khushi Dental Clinic', area: 'Mallapur' };
    }
    const body =
      `<form id="drawerForm" class="form-grid" novalidate autocomplete="off">` +
      field({ name: 'name', label: 'Full name *', value: p.name }) +
      `<div class="field"><label for="f-phone">Mobile number <small>(cannot be changed)</small></label><input id="f-phone" type="tel" value="${esc(fmtPhone(p.phone))}" readonly><span class="hint">Mobile number is how patients and appointments are matched.</span></div>` +
      field({ name: 'email', label: 'Email', type: 'email', value: p.email || '', placeholder: 'Optional' }) +
      field({ name: 'area', label: 'Area / locality', value: p.area || '', placeholder: 'e.g. Nacharam' }) +
      textareaField({ name: 'notes', label: 'Clinical & front-desk notes <small>(staff only)</small>', rows: 4, value: p.notes || '', attrs: 'maxlength="1000"', placeholder: 'Allergies, anxiety, preferred timings, treatment history…' }) +
      `</form>`;
    const drawer = openDrawer({
      title: p.name,
      sub: `Patient since ${esc(fmtDate(String(p.createdAt || '').slice(0, 10), 'short'))} · ${p.completedVisits || 0} completed visit${p.completedVisits === 1 ? '' : 's'}`,
      body,
      foot:
        `<button type="button" class="btn btn-wa left" data-act="wa">${icon('whatsapp')} WhatsApp patient</button>` +
        `<button type="button" class="btn btn-ghost" data-drawer-close>Close</button>` +
        `<button type="submit" form="drawerForm" class="btn btn-primary" data-submit>${icon('check')} Save patient</button>`,
    });
    const form = $('#drawerForm', drawer);
    const submitBtn = $('[data-submit]', drawer);
    bindSubmit(form, submitBtn, async () => {
      const payload = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        area: form.elements.area.value.trim(),
        notes: form.elements.notes.value.trim(),
      };
      const res = await api(`/admin/patients/${p.id}`, { method: 'PATCH', body: payload });
      Object.assign(p, res.patient);
      toast('Patient details saved.');
      refreshAfterChange();
    });
    $('[data-act="wa"]', drawer).addEventListener('click', () => {
      openWa(p.phone, patientWaMessage(p, s));
    });
  }

  async function viewPatients() {
    const token = state.navToken;
    const data = await api('/admin/patients');
    if (!isCurrent(token)) return;
    const patients = data.patients;
    const today = data.today;
    const monthKey = today.slice(0, 7);
    const counts = {
      all: patients.length,
      upcoming: patients.filter((p) => p.nextVisit).length,
      visited: patients.filter((p) => p.completedVisits > 0).length,
      fresh: patients.filter((p) => String(p.createdAt || '').slice(0, 7) === monthKey).length,
    };
    const tabDefs = [
      ['all', 'All', counts.all],
      ['upcoming', 'Has upcoming visit', counts.upcoming],
      ['visited', 'Visited', counts.visited],
      ['fresh', 'New this month', counts.fresh],
    ];
    let activeTab = 'all';
    let query = '';

    const html =
      pageHead(
        'Everyone who has booked online or been added by the front desk. Open a patient to update contact details, add notes or send a WhatsApp follow-up.',
        `<a class="btn btn-ghost" href="#/appointments">${icon('calendar')} Go to appointments</a>`,
      ) +
      `<div class="widget"><div class="toolbar"><div class="tabs" data-tabs>${tabsHtml(tabDefs, activeTab)}</div><span class="spacer"></span>` +
      `<label class="search">${icon('search')}<input type="search" placeholder="Search name, phone, area…" aria-label="Search patients" data-search></label></div>` +
      `<div class="table-wrap" data-table></div></div>`;
    const root = setView(html);
    const tableWrap = $('[data-table]', root);

    function rowHtml(p) {
      return (
        `<tr data-patient="${esc(p.id)}" style="cursor:pointer">` +
        `<td><div class="cell-main"><span class="avatar">${esc(initials(p.name))}</span><div class="cell-title"><strong>${esc(p.name)}</strong><small>${esc(p.area || 'Mallapur')}</small></div></div></td>` +
        `<td><div class="cell-title"><strong>${esc(fmtPhone(p.phone))}</strong><small>${esc(p.email || '—')}</small></div></td>` +
        `<td><div class="cell-title"><strong>${p.visits} booking${p.visits === 1 ? '' : 's'}</strong><small>${p.completedVisits} completed</small></div></td>` +
        `<td>${p.lastVisit ? esc(fmtDate(p.lastVisit, 'numeric')) : '<span class="source-tag">—</span>'}</td>` +
        `<td>${p.nextVisit ? `<strong style="font-weight:750">${esc(fmtDate(p.nextVisit, 'numeric'))}</strong>` : '<span class="source-tag">—</span>'}</td>` +
        `<td class="cell-actions">` +
        `<button type="button" class="icon-btn" data-wa-patient="${esc(p.id)}" title="WhatsApp ${esc(p.name)}" aria-label="WhatsApp ${esc(p.name)}">${icon('whatsapp')}</button>` +
        `<a class="icon-btn" href="tel:+91${esc(p.phone)}" title="Call ${esc(p.name)}" aria-label="Call ${esc(p.name)}" data-row-link>${icon('phone')}</a>` +
        `<button type="button" class="icon-btn" data-edit-patient="${esc(p.id)}" title="Edit patient" aria-label="Edit ${esc(p.name)}">${icon('edit')}</button>` +
        `</td></tr>`
      );
    }

    function renderTable() {
      const list = patients.filter((p) => {
        if (activeTab === 'upcoming' && !p.nextVisit) return false;
        if (activeTab === 'visited' && !(p.completedVisits > 0)) return false;
        if (activeTab === 'fresh' && String(p.createdAt || '').slice(0, 7) !== monthKey) return false;
        return matches(query, [p.name, p.phone, p.email, p.area]);
      });
      if (!list.length) {
        tableWrap.innerHTML = emptyState(
          'No patients found',
          patients.length ? 'Try a different tab or search term.' : 'Patients are created automatically when someone books an appointment.',
        );
        return;
      }
      tableWrap.innerHTML =
        `<table class="list-table"><thead><tr><th>Patient</th><th>Contact</th><th>Visits</th><th>Last visit</th><th>Next visit</th><th class="cell-actions">Actions</th></tr></thead><tbody>` +
        list.map(rowHtml).join('') +
        `</tbody></table><div class="table-foot"><span>Showing ${list.length} of ${patients.length} patient${patients.length === 1 ? '' : 's'}</span><span>Sorted by next visit</span></div>`;
    }
    renderTable();

    const tabsEl = $('[data-tabs]', root);
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      activeTab = btn.dataset.tab;
      $$('.tab', tabsEl).forEach((t) => t.classList.toggle('is-active', t === btn));
      renderTable();
    });
    $('[data-search]', root).addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      renderTable();
    });

    const findPatient = (id) => patients.find((p) => p.id === id) || null;

    root.addEventListener('click', async (e) => {
      if (e.target.closest('[data-row-link]')) return;
      const wa = e.target.closest('[data-wa-patient]');
      if (wa) {
        e.stopPropagation();
        const p = findPatient(wa.dataset.waPatient);
        if (!p) return;
        let s;
        try {
          s = await getClinicSettings();
        } catch (err) {
          s = { clinicName: 'Khushi Dental Clinic', area: 'Mallapur' };
        }
        openWa(p.phone, patientWaMessage(p, s));
        return;
      }
      const edit = e.target.closest('[data-edit-patient]');
      const row = e.target.closest('tr[data-patient]');
      const id = edit ? edit.dataset.editPatient : row ? row.dataset.patient : null;
      const p = id ? findPatient(id) : null;
      if (p) openPatientDrawer(p);
    });
  }

  /* ------------------------------------------------------------------ *
   *  View: Services
   * ------------------------------------------------------------------ */
  async function openServiceDrawer(existing) {
    const svc = existing || {
      name: '',
      slug: '',
      category: 'General',
      icon: 'tooth',
      tagline: '',
      summary: '',
      priceFrom: '',
      priceNote: '',
      duration: '',
      sessions: '',
      featured: false,
      active: true,
      image: '/images/treatment-tools.webp',
      overview: [],
      benefits: [],
      steps: [],
      aftercare: [],
      faqs: [],
    };
    const cats = ['General', 'Surgical', 'Orthodontics', 'Restorative', 'Cosmetic', 'Preventive', 'Kids'];
    const body =
      `<form id="drawerForm" class="form-grid" novalidate autocomplete="off">` +
      `<div class="form-section-title">Basics</div>` +
      field({ name: 'name', label: 'Treatment name *', value: svc.name, placeholder: 'e.g. Root Canal Treatment' }) +
      field({
        name: 'slug',
        label: 'URL slug',
        value: existing ? svc.slug : '',
        placeholder: 'auto from name',
        hint: existing ? `Page URL: /services/${esc(svc.slug)}` : 'Leave blank and we will build it from the name.',
      }) +
      field({ name: 'category', label: 'Category', value: svc.category, attrs: 'list="svcCats"' }) +
      `<datalist id="svcCats">${cats.map((c) => `<option value="${c}"></option>`).join('')}</datalist>` +
      selectField({ name: 'icon', label: 'Icon', options: SERVICE_ICONS, value: svc.icon }) +
      field({ name: 'tagline', label: 'Tagline', value: svc.tagline, full: true, placeholder: 'One short line shown on the treatment cards' }) +
      textareaField({ name: 'summary', label: 'Short summary', value: svc.summary, rows: 2, attrs: 'maxlength="400"', hint: 'Shown on the services listing, related cards and in search results.' }) +
      `<div class="field"><label for="f-priceFrom">Price from (₹)</label><input id="f-priceFrom" name="priceFrom" type="number" min="0" step="50" value="${esc(svc.priceFrom)}" autocomplete="off"><p class="field-error" data-error-for="priceFrom"></p></div>` +
      field({ name: 'priceNote', label: 'Price note', value: svc.priceNote, placeholder: 'e.g. per tooth · composite filling' }) +
      field({ name: 'duration', label: 'Chair time', value: svc.duration, placeholder: 'e.g. 45–60 min' }) +
      field({ name: 'sessions', label: 'Visits needed', value: svc.sessions, placeholder: 'e.g. 1–2 visits' }) +
      `<div class="field full"><span class="field-label">Cover image</span>${mediaPicker('image', svc.image)}<p class="field-error" data-error-for="image"></p></div>` +
      `<div class="form-section-title">Treatment page content</div>` +
      textareaField({ name: 'overview', label: 'Overview paragraphs', value: (svc.overview || []).join('\n'), rows: 4, hint: 'One paragraph per line.' }) +
      textareaField({ name: 'benefits', label: 'Benefits', value: (svc.benefits || []).join('\n'), rows: 4, hint: 'One benefit per line.' }) +
      textareaField({
        name: 'steps',
        label: 'How it works',
        value: (svc.steps || []).map((st) => `${st.title} | ${st.text}`).join('\n'),
        rows: 5,
        hint: 'One step per line, written as <strong>Title | Description</strong>.',
      }) +
      textareaField({ name: 'aftercare', label: 'Aftercare advice', value: (svc.aftercare || []).join('\n'), rows: 3, hint: 'One tip per line.' }) +
      textareaField({
        name: 'faqs',
        label: 'Frequently asked questions',
        value: (svc.faqs || []).map((f) => `${f.q} | ${f.a}`).join('\n'),
        rows: 5,
        hint: 'One FAQ per line, written as <strong>Question | Answer</strong>. These also power the FAQ accordion on the treatment page.',
      }) +
      `<div class="field full"><span class="field-label">Visibility</span><div class="check-row">${checkField('active', 'Visible on the website', svc.active !== false)}${checkField('featured', 'Feature on the home page', Boolean(svc.featured))}</div></div>` +
      `</form>`;

    const drawer = openDrawer({
      title: existing ? `Edit: ${svc.name}` : 'Add a treatment',
      sub: existing ? 'Changes appear on the website immediately after saving.' : 'Create a new treatment page with pricing, steps and FAQs.',
      wide: true,
      body,
      foot:
        (existing ? `<button type="button" class="btn btn-danger left" data-act="delete">${icon('trash')} Delete</button>` : '') +
        `<button type="button" class="btn btn-ghost" data-drawer-close>Cancel</button>` +
        `<button type="submit" form="drawerForm" class="btn btn-primary" data-submit>${icon('check')} ${existing ? 'Save changes' : 'Add treatment'}</button>`,
    });
    const form = $('#drawerForm', drawer);
    const submitBtn = $('[data-submit]', drawer);
    const val = (k) => String((form.elements[k] && form.elements[k].value) || '').trim();
    bindMediaPickers(drawer);

    bindSubmit(form, submitBtn, async () => {
      const payload = {
        name: val('name'),
        slug: val('slug'),
        category: val('category') || 'General',
        icon: val('icon'),
        tagline: val('tagline'),
        summary: val('summary'),
        priceFrom: Number(val('priceFrom')) || 0,
        priceNote: val('priceNote'),
        duration: val('duration'),
        sessions: val('sessions'),
        image: val('image'),
        overview: val('overview'),
        benefits: val('benefits'),
        steps: val('steps'),
        aftercare: val('aftercare'),
        faqs: val('faqs'),
        active: form.elements.active.checked,
        featured: form.elements.featured.checked,
      };
      if (existing) await api(`/admin/services/${existing.id}`, { method: 'PUT', body: payload });
      else await api('/admin/services', { method: 'POST', body: payload });
      mediaLibraryCache = null;
      toast(existing ? 'Treatment updated.' : 'Treatment added to the website.');
      refreshAfterChange();
    });

    if (existing) {
      $('[data-act="delete"]', drawer).addEventListener('click', async () => {
        const ok = window.confirm(
          `Delete "${existing.name}"? It will be removed from the website. Existing appointments keep the treatment name, but the treatment page will stop working. This cannot be undone.`,
        );
        if (!ok) return;
        try {
          await api(`/admin/services/${existing.id}`, { method: 'DELETE' });
          mediaLibraryCache = null;
          toast('Treatment deleted.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not delete the treatment.', 'error');
        }
      });
    }
  }

  async function viewServices() {
    const token = state.navToken;
    const data = await api('/admin/services');
    if (!isCurrent(token)) return;
    const items = data.items;
    const counts = {
      all: items.length,
      active: items.filter((s) => s.active !== false).length,
      inactive: items.filter((s) => s.active === false).length,
      featured: items.filter((s) => s.featured).length,
    };
    const tabDefs = [
      ['all', 'All', counts.all],
      ['active', 'Live', counts.active],
      ['featured', 'Featured', counts.featured],
      ['inactive', 'Hidden', counts.inactive],
    ];
    let activeTab = 'all';
    let query = '';

    const html =
      pageHead(
        'Treatments, prices and the content of each treatment page. Featured treatments also appear on the home page and in the header menu.',
        `<a class="btn btn-ghost" href="/services" target="_blank" rel="noopener">${icon('external')} View services page</a><button type="button" class="btn btn-primary" data-act="add-service">${icon('plus')} Add treatment</button>`,
      ) +
      `<div class="widget"><div class="toolbar"><div class="tabs" data-tabs>${tabsHtml(tabDefs, activeTab)}</div><span class="spacer"></span>` +
      `<label class="search">${icon('search')}<input type="search" placeholder="Search treatments…" aria-label="Search treatments" data-search></label></div>` +
      `<div class="table-wrap" data-table></div></div>`;
    const root = setView(html);
    const tableWrap = $('[data-table]', root);

    function rowHtml(s) {
      return (
        `<tr data-service="${esc(s.id)}" style="cursor:pointer">` +
        `<td><div class="cell-main"><img class="thumb" src="${esc(s.image)}" alt="" loading="lazy"><div class="cell-title"><strong>${esc(s.name)}</strong><small>/services/${esc(s.slug)}</small></div></div></td>` +
        `<td>${esc(s.category)}</td>` +
        `<td><div class="cell-title"><strong>${money(s.priceFrom)}</strong><small>${esc(s.priceNote || '')}</small></div></td>` +
        `<td>${esc(s.duration || '—')}</td>` +
        `<td><span class="pill ${s.active !== false ? 'pill-live' : 'pill-off'}">${s.active !== false ? 'Live' : 'Hidden'}</span>${s.featured ? ' <span class="pill pill-gold no-dot">Featured</span>' : ''}</td>` +
        `<td class="cell-actions">` +
        `<a class="icon-btn" href="/services/${esc(s.slug)}" target="_blank" rel="noopener" title="Open treatment page" aria-label="Open ${esc(s.name)} page" data-row-link>${icon('eye')}</a>` +
        `<button type="button" class="icon-btn" data-edit-service="${esc(s.id)}" title="Edit treatment" aria-label="Edit ${esc(s.name)}">${icon('edit')}</button>` +
        `<button type="button" class="icon-btn danger" data-del-service="${esc(s.id)}" title="Delete treatment" aria-label="Delete ${esc(s.name)}">${icon('trash')}</button>` +
        `</td></tr>`
      );
    }

    function renderTable() {
      const list = items.filter((s) => {
        if (activeTab === 'active' && s.active === false) return false;
        if (activeTab === 'inactive' && s.active !== false) return false;
        if (activeTab === 'featured' && !s.featured) return false;
        return matches(query, [s.name, s.slug, s.category, s.tagline]);
      });
      if (!list.length) {
        tableWrap.innerHTML = emptyState('No treatments found', items.length ? 'Try a different tab or search term.' : 'Add your first treatment to get started.');
        return;
      }
      tableWrap.innerHTML =
        `<table class="list-table"><thead><tr><th>Treatment</th><th>Category</th><th>Price from</th><th>Chair time</th><th>Status</th><th class="cell-actions">Actions</th></tr></thead><tbody>` +
        list.map(rowHtml).join('') +
        `</tbody></table><div class="table-foot"><span>Showing ${list.length} of ${items.length} treatment${items.length === 1 ? '' : 's'}</span><span>Featured: ${counts.featured}</span></div>`;
    }
    renderTable();

    const tabsEl = $('[data-tabs]', root);
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      activeTab = btn.dataset.tab;
      $$('.tab', tabsEl).forEach((t) => t.classList.toggle('is-active', t === btn));
      renderTable();
    });
    $('[data-search]', root).addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      renderTable();
    });

    root.addEventListener('click', async (e) => {
      if (e.target.closest('[data-act="add-service"]')) {
        openServiceDrawer(null);
        return;
      }
      if (e.target.closest('[data-row-link]')) return;
      const del = e.target.closest('[data-del-service]');
      if (del) {
        e.stopPropagation();
        const s = items.find((x) => x.id === del.dataset.delService);
        if (!s) return;
        const ok = window.confirm(
          `Delete "${s.name}"? It will be removed from the website. Existing appointments keep the treatment name, but the treatment page will stop working. This cannot be undone.`,
        );
        if (!ok) return;
        try {
          await api(`/admin/services/${s.id}`, { method: 'DELETE' });
          mediaLibraryCache = null;
          toast('Treatment deleted.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not delete the treatment.', 'error');
        }
        return;
      }
      const edit = e.target.closest('[data-edit-service]');
      const row = e.target.closest('tr[data-service]');
      const id = edit ? edit.dataset.editService : row ? row.dataset.service : null;
      const svc = id ? items.find((x) => x.id === id) : null;
      if (svc) openServiceDrawer(svc);
    });
  }

  /* ------------------------------------------------------------------ *
   *  View: Testimonials
   * ------------------------------------------------------------------ */
  function openTestimonialDrawer(existing) {
    const t = existing || {
      name: '',
      area: '',
      treatment: '',
      rating: 5,
      date: todayIST(),
      text: '',
      approved: true,
      featured: false,
    };
    const body =
      `<form id="drawerForm" class="form-grid" novalidate autocomplete="off">` +
      field({ name: 'name', label: 'Patient name *', value: t.name, placeholder: 'e.g. Sravani M.' }) +
      field({ name: 'area', label: 'Area', value: t.area, placeholder: 'e.g. Nacharam' }) +
      field({ name: 'treatment', label: 'Treatment taken', value: t.treatment, placeholder: 'e.g. Root Canal Treatment', attrs: 'list="tstTreatments"' }) +
      `<datalist id="tstTreatments">${(state.serviceNames || []).map((n) => `<option value="${esc(n)}"></option>`).join('')}</datalist>` +
      selectField({
        name: 'rating',
        label: 'Star rating',
        value: t.rating,
        options: [
          [5, '5 — Excellent'],
          [4, '4 — Very good'],
          [3, '3 — Good'],
          [2, '2 — Fair'],
          [1, '1 — Poor'],
        ],
      }) +
      field({ name: 'date', label: 'Review date', type: 'date', value: t.date, attrs: `max="${todayIST()}"` }) +
      textareaField({ name: 'text', label: 'Review text *', rows: 6, value: t.text, attrs: 'maxlength="2000"', placeholder: 'What did the patient say? Keep their words natural.' }) +
      `<div class="field full"><span class="field-label">Visibility</span><div class="check-row">${checkField('approved', 'Show this review on the website', t.approved !== false)}${checkField('featured', 'Feature this review on the home page', Boolean(t.featured))}</div></div>` +
      `</form>`;
    const drawer = openDrawer({
      title: existing ? 'Edit testimonial' : 'Add testimonial',
      sub: 'Only publish reviews you actually received from patients — and with their permission.',
      body,
      foot:
        (existing ? `<button type="button" class="btn btn-danger left" data-act="delete">${icon('trash')} Delete</button>` : '') +
        `<button type="button" class="btn btn-ghost" data-drawer-close>Cancel</button>` +
        `<button type="submit" form="drawerForm" class="btn btn-primary" data-submit>${icon('check')} ${existing ? 'Save changes' : 'Add testimonial'}</button>`,
    });
    const form = $('#drawerForm', drawer);
    const submitBtn = $('[data-submit]', drawer);
    const val = (k) => String((form.elements[k] && form.elements[k].value) || '').trim();
    bindSubmit(form, submitBtn, async () => {
      const payload = {
        name: val('name'),
        area: val('area'),
        treatment: val('treatment'),
        rating: Number(val('rating')) || 5,
        date: val('date') || todayIST(),
        text: val('text'),
        approved: form.elements.approved.checked,
        featured: form.elements.featured.checked,
      };
      if (existing) await api(`/admin/testimonials/${existing.id}`, { method: 'PUT', body: payload });
      else await api('/admin/testimonials', { method: 'POST', body: payload });
      toast(existing ? 'Testimonial updated.' : 'Testimonial added.');
      refreshAfterChange();
    });
    if (existing) {
      $('[data-act="delete"]', drawer).addEventListener('click', async () => {
        if (!window.confirm(`Delete the review by ${existing.name}? This cannot be undone.`)) return;
        try {
          await api(`/admin/testimonials/${existing.id}`, { method: 'DELETE' });
          toast('Testimonial deleted.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not delete the testimonial.', 'error');
        }
      });
    }
  }

  async function viewTestimonials() {
    const token = state.navToken;
    const data = await api('/admin/testimonials');
    if (!isCurrent(token)) return;
    const items = data.items;
    const [content] = await Promise.all([api('/content')]);
    state.serviceNames = (content.allServices || []).map((s) => s.name);
    const counts = {
      all: items.length,
      approved: items.filter((t) => t.approved).length,
      hidden: items.filter((t) => !t.approved).length,
      featured: items.filter((t) => t.featured).length,
    };
    const tabDefs = [
      ['all', 'All', counts.all],
      ['approved', 'Published', counts.approved],
      ['featured', 'Featured', counts.featured],
      ['hidden', 'Hidden', counts.hidden],
    ];
    let activeTab = 'all';
    let query = '';

    const html =
      pageHead(
        'Reviews shown on the home page and testimonials section. Keep them genuine — copy the patient\'s own words and hide any review they later ask you to remove.',
        `<button type="button" class="btn btn-primary" data-act="add-testimonial">${icon('plus')} Add testimonial</button>`,
      ) +
      `<div class="widget"><div class="toolbar"><div class="tabs" data-tabs>${tabsHtml(tabDefs, activeTab)}</div><span class="spacer"></span>` +
      `<label class="search">${icon('search')}<input type="search" placeholder="Search reviews…" aria-label="Search testimonials" data-search></label></div>` +
      `<div class="table-wrap" data-table></div></div>`;
    const root = setView(html);
    const tableWrap = $('[data-table]', root);

    function rowHtml(t) {
      return (
        `<tr data-testimonial="${esc(t.id)}" style="cursor:pointer">` +
        `<td><div class="cell-main"><span class="avatar">${esc(initials(t.name))}</span><div class="cell-title"><strong>${esc(t.name)}</strong><small>${esc(t.area || 'Mallapur')}</small></div></div></td>` +
        `<td><div class="cell-title">${starRow(t.rating)}<small>${esc(t.treatment || 'Dental care')}</small></div></td>` +
        `<td><div class="clamp">${esc(t.text)}</div></td>` +
        `<td>${esc(fmtDate(t.date, 'numeric'))}</td>` +
        `<td><span class="pill ${t.approved ? 'pill-live' : 'pill-off'}">${t.approved ? 'Published' : 'Hidden'}</span>${t.featured ? ' <span class="pill pill-gold no-dot">Featured</span>' : ''}</td>` +
        `<td class="cell-actions">` +
        `<button type="button" class="icon-btn" data-edit-testimonial="${esc(t.id)}" title="Edit review" aria-label="Edit review by ${esc(t.name)}">${icon('edit')}</button>` +
        `<button type="button" class="icon-btn danger" data-del-testimonial="${esc(t.id)}" title="Delete review" aria-label="Delete review by ${esc(t.name)}">${icon('trash')}</button>` +
        `</td></tr>`
      );
    }

    function renderTable() {
      const list = items.filter((t) => {
        if (activeTab === 'approved' && !t.approved) return false;
        if (activeTab === 'hidden' && t.approved) return false;
        if (activeTab === 'featured' && !t.featured) return false;
        return matches(query, [t.name, t.area, t.treatment, t.text]);
      });
      if (!list.length) {
        tableWrap.innerHTML = emptyState('No testimonials found', items.length ? 'Try a different tab or search term.' : 'Add your first patient review.');
        return;
      }
      tableWrap.innerHTML =
        `<table class="list-table"><thead><tr><th>Patient</th><th>Rating</th><th>Review</th><th>Date</th><th>Status</th><th class="cell-actions">Actions</th></tr></thead><tbody>` +
        list.map(rowHtml).join('') +
        `</tbody></table><div class="table-foot"><span>Showing ${list.length} of ${items.length} review${items.length === 1 ? '' : 's'}</span><span>Published: ${counts.approved}</span></div>`;
    }
    renderTable();

    const tabsEl = $('[data-tabs]', root);
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      activeTab = btn.dataset.tab;
      $$('.tab', tabsEl).forEach((t) => t.classList.toggle('is-active', t === btn));
      renderTable();
    });
    $('[data-search]', root).addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      renderTable();
    });

    root.addEventListener('click', async (e) => {
      if (e.target.closest('[data-act="add-testimonial"]')) {
        openTestimonialDrawer(null);
        return;
      }
      const del = e.target.closest('[data-del-testimonial]');
      if (del) {
        e.stopPropagation();
        const t = items.find((x) => x.id === del.dataset.delTestimonial);
        if (!t) return;
        if (!window.confirm(`Delete the review by ${t.name}? This cannot be undone.`)) return;
        try {
          await api(`/admin/testimonials/${t.id}`, { method: 'DELETE' });
          toast('Testimonial deleted.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not delete the testimonial.', 'error');
        }
        return;
      }
      const edit = e.target.closest('[data-edit-testimonial]');
      const row = e.target.closest('tr[data-testimonial]');
      const id = edit ? edit.dataset.editTestimonial : row ? row.dataset.testimonial : null;
      const t = id ? items.find((x) => x.id === id) : null;
      if (t) openTestimonialDrawer(t);
    });
  }

  /* ------------------------------------------------------------------ *
   *  View: Gallery
   * ------------------------------------------------------------------ */
  async function openGalleryDrawer(existing) {
    const g = existing || { title: '', category: 'Clinic', image: '', sort: 50 };
    const cats = ['Clinic', 'Smiles', 'Technology', 'Kids', 'Treatment', 'Team'];
    const body =
      `<form id="drawerForm" class="form-grid" novalidate autocomplete="off">` +
      field({ name: 'title', label: 'Photo title *', value: g.title, full: true, placeholder: 'e.g. The waiting lounge' }) +
      field({ name: 'category', label: 'Category', value: g.category, attrs: 'list="galCats"', hint: 'Groups photos in the filter bar on the gallery page.' }) +
      `<datalist id="galCats">${cats.map((c) => `<option value="${esc(c)}"></option>`).join('')}</datalist>` +
      `<div class="field"><label for="f-sort">Sort order</label><input id="f-sort" name="sort" type="number" min="0" max="999" value="${esc(g.sort)}" autocomplete="off"><span class="hint">Lower numbers appear first.</span><p class="field-error" data-error-for="sort"></p></div>` +
      `<div class="field full"><span class="field-label">Photo</span>${mediaPicker('image', g.image)}<p class="field-error" data-error-for="image"></p></div>` +
      `</form>`;
    const drawer = openDrawer({
      title: existing ? 'Edit photo' : 'Add a photo',
      sub: 'Landscape photos look best in the gallery grid. Wide shots are cropped neatly.',
      body,
      foot:
        (existing ? `<button type="button" class="btn btn-danger left" data-act="delete">${icon('trash')} Delete</button>` : '') +
        `<button type="button" class="btn btn-ghost" data-drawer-close>Cancel</button>` +
        `<button type="submit" form="drawerForm" class="btn btn-primary" data-submit>${icon('check')} ${existing ? 'Save photo' : 'Add photo'}</button>`,
    });
    const form = $('#drawerForm', drawer);
    const submitBtn = $('[data-submit]', drawer);
    const val = (k) => String((form.elements[k] && form.elements[k].value) || '').trim();
    bindMediaPickers(drawer);

    bindSubmit(form, submitBtn, async () => {
      if (!val('image')) throw new HttpError('Please upload or choose a photo.', 422, { image: 'Upload or choose a photo first.' });
      const payload = {
        title: val('title'),
        category: val('category') || 'Clinic',
        image: val('image'),
        sort: Number(val('sort')) || 0,
      };
      if (existing) await api(`/admin/gallery/${existing.id}`, { method: 'PUT', body: payload });
      else await api('/admin/gallery', { method: 'POST', body: payload });
      mediaLibraryCache = null;
      toast(existing ? 'Photo updated.' : 'Photo added to the gallery.');
      refreshAfterChange();
    });

    if (existing) {
      $('[data-act="delete"]', drawer).addEventListener('click', async () => {
        if (!window.confirm(`Remove "${existing.title}" from the gallery? The image file stays in your library.`)) return;
        try {
          await api(`/admin/gallery/${existing.id}`, { method: 'DELETE' });
          mediaLibraryCache = null;
          toast('Photo removed from the gallery.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not remove the photo.', 'error');
        }
      });
    }
  }

  async function viewGallery() {
    const token = state.navToken;
    const data = await api('/admin/gallery');
    if (!isCurrent(token)) return;
    const items = data.items;
    const cats = Array.from(new Set(items.map((g) => g.category).filter(Boolean)));
    const tabDefs = [['all', 'All', items.length]].concat(cats.map((c) => [c, c, items.filter((g) => g.category === c).length]));
    let activeTab = 'all';
    let query = '';

    const html =
      pageHead(
        'Photos on the public gallery page. Every photo you upload is resized to 1600px and stored on the server, so the website stays fast.',
        `<button type="button" class="btn btn-primary" data-act="upload">${icon('upload')} Upload photos</button><input type="file" id="galleryFiles" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden>`,
      ) +
      `<div class="widget"><div class="toolbar"><div class="tabs" data-tabs>${tabsHtml(tabDefs, activeTab)}</div><span class="spacer"></span>` +
      `<label class="search">${icon('search')}<input type="search" placeholder="Search photos…" aria-label="Search photos" data-search></label></div>` +
      `<div data-list></div></div>`;
    const root = setView(html);
    const listWrap = $('[data-list]', root);

    function cardHtml(g) {
      return (
        `<article class="media-card">` +
        `<div class="media-card-img"><img src="${esc(g.image)}" alt="${esc(g.title)}" loading="lazy"><span class="media-card-tag">${esc(g.category)}</span></div>` +
        `<div class="media-card-body"><strong>${esc(g.title)}</strong><small>Sort order ${esc(g.sort)}</small></div>` +
        `<div class="media-card-foot">` +
        `<a class="icon-btn" href="/gallery" target="_blank" rel="noopener" title="Open public gallery" aria-label="Open public gallery">${icon('eye')}</a>` +
        `<button type="button" class="icon-btn" data-edit-photo="${esc(g.id)}" title="Edit photo" aria-label="Edit ${esc(g.title)}">${icon('edit')}</button>` +
        `<button type="button" class="icon-btn danger" data-del-photo="${esc(g.id)}" title="Remove photo" aria-label="Remove ${esc(g.title)}">${icon('trash')}</button>` +
        `</div></article>`
      );
    }

    function renderList() {
      const list = items.filter((g) => {
        if (activeTab !== 'all' && g.category !== activeTab) return false;
        return matches(query, [g.title, g.category]);
      });
      if (!list.length) {
        listWrap.innerHTML = emptyState(
          'No photos found',
          items.length ? 'Try a different category or search term.' : 'Upload a few photos of the clinic to fill the gallery.',
        );
        return;
      }
      listWrap.innerHTML = `<div class="media-grid">${list.map(cardHtml).join('')}</div>`;
    }
    renderList();

    const tabsEl = $('[data-tabs]', root);
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      activeTab = btn.dataset.tab;
      $$('.tab', tabsEl).forEach((t) => t.classList.toggle('is-active', t === btn));
      renderList();
    });
    $('[data-search]', root).addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      renderList();
    });

    const fileInput = $('#galleryFiles', root);
    const uploadBtn = $('[data-act="upload"]', root);
    uploadBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', async () => {
      const files = Array.from(fileInput.files || []);
      if (!files.length) return;
      uploadBtn.classList.add('is-loading');
      uploadBtn.disabled = true;
      let added = 0;
      let sort = items.reduce((max, g) => Math.max(max, Number(g.sort) || 0), 0);
      for (const file of files) {
        try {
          const dataUrl = await fileToDataUrl(file);
          const up = await api('/admin/upload', { method: 'POST', body: { dataUrl, filename: file.name } });
          sort += 1;
          await api('/admin/gallery', {
            method: 'POST',
            body: { title: titleFromFilename(file.name), category: 'Clinic', image: up.url, sort },
          });
          added += 1;
        } catch (err) {
          if (err.status === 401) return;
          toast(`${file.name}: ${err.message || 'upload failed'}`, 'error');
        }
      }
      mediaLibraryCache = null;
      if (added) {
        toast(`${added} photo${added === 1 ? '' : 's'} added — click any photo to edit its title and category.`);
        refreshAfterChange();
      } else {
        uploadBtn.classList.remove('is-loading');
        uploadBtn.disabled = false;
      }
      fileInput.value = '';
    });

    root.addEventListener('click', async (e) => {
      const del = e.target.closest('[data-del-photo]');
      if (del) {
        const g = items.find((x) => x.id === del.dataset.delPhoto);
        if (!g) return;
        if (!window.confirm(`Remove "${g.title}" from the gallery? The image file stays in your library.`)) return;
        try {
          await api(`/admin/gallery/${g.id}`, { method: 'DELETE' });
          mediaLibraryCache = null;
          toast('Photo removed from the gallery.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not remove the photo.', 'error');
        }
        return;
      }
      const edit = e.target.closest('[data-edit-photo]');
      if (edit) {
        const g = items.find((x) => x.id === edit.dataset.editPhoto);
        if (g) openGalleryDrawer(g);
      }
    });
  }

  /* ------------------------------------------------------------------ *
   *  View: Blog
   * ------------------------------------------------------------------ */
  function openBlogDrawer(existing) {
    const p = existing || {
      title: '',
      slug: '',
      category: 'Dental health',
      date: todayIST(),
      readMins: 4,
      image: '/images/clinic-interior.webp',
      excerpt: '',
      content: '',
      published: true,
    };
    const cats = ['Dental health', 'Treatments', 'Prevention', 'Kids dentistry', 'Costs & insurance', 'Braces & aligners'];
    const mdButtons = [
      ['h2', 'Heading'],
      ['h3', 'Sub-heading'],
      ['li', 'Bullet'],
      ['quote', 'Quote'],
      ['p', 'Paragraph break'],
    ];
    const body =
      `<form id="drawerForm" class="form-grid" novalidate autocomplete="off">` +
      field({ name: 'title', label: 'Article title *', value: p.title, full: true, placeholder: 'e.g. Do you really need that root canal?' }) +
      field({ name: 'slug', label: 'URL slug', value: existing ? p.slug : '', placeholder: 'auto from title', hint: existing ? `Page URL: /blog/${esc(p.slug)}` : 'Leave blank and we will build it from the title.' }) +
      field({ name: 'category', label: 'Category', value: p.category, attrs: 'list="blogCats"' }) +
      `<datalist id="blogCats">${cats.map((c) => `<option value="${esc(c)}"></option>`).join('')}</datalist>` +
      field({ name: 'date', label: 'Publish date', type: 'date', value: p.date }) +
      `<div class="field"><label for="f-readMins">Read time (minutes)</label><input id="f-readMins" name="readMins" type="number" min="1" max="40" value="${esc(p.readMins)}" autocomplete="off"><p class="field-error" data-error-for="readMins"></p></div>` +
      `<div class="field full"><span class="field-label">Cover image</span>${mediaPicker('image', p.image)}<p class="field-error" data-error-for="image"></p></div>` +
      textareaField({ name: 'excerpt', label: 'Short excerpt', rows: 2, value: p.excerpt, attrs: 'maxlength="400"', hint: 'One or two lines shown on the blog listing, related cards and in Google results.' }) +
      `<div class="field full"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><label for="f-content">Article body</label><div class="md-tools">${mdButtons
        .map(([key, label]) => `<button type="button" class="btn btn-ghost btn-sm" data-md="${key}">${label}</button>`)
        .join('')}</div></div>` +
      `<textarea id="f-content" name="content" rows="16" spellcheck="true" placeholder="Write the article here…">${esc(p.content || '')}</textarea>` +
      `<span class="hint">Leave a blank line between paragraphs. Start a line with <strong>##</strong> for a heading, <strong>###</strong> for a sub-heading, <strong>-</strong> for a bullet point and <strong>&gt;</strong> for a quote.</span>` +
      `<p class="field-error" data-error-for="content"></p></div>` +
      `<div class="field full"><span class="field-label">Visibility</span><div class="check-row">${checkField('published', 'Published — visible on the blog', p.published !== false)}</div></div>` +
      `</form>`;

    const drawer = openDrawer({
      title: existing ? 'Edit article' : 'Write an article',
      sub: 'Plain, honest answers rank well. Write like you would explain it to a nervous patient sitting in your chair.',
      wide: true,
      body,
      foot:
        (existing ? `<button type="button" class="btn btn-danger left" data-act="delete">${icon('trash')} Delete</button>` : '') +
        `<button type="button" class="btn btn-ghost" data-drawer-close>Cancel</button>` +
        `<button type="submit" form="drawerForm" class="btn btn-primary" data-submit>${icon('check')} ${existing ? 'Save article' : 'Publish article'}</button>`,
    });
    const form = $('#drawerForm', drawer);
    const submitBtn = $('[data-submit]', drawer);
    const textarea = form.elements.content;
    const val = (k) => String((form.elements[k] && form.elements[k].value) || '').trim();
    bindMediaPickers(drawer);

    const snippets = { h2: '## ', h3: '### ', li: '- ', quote: '> ', p: '\n\n' };
    $$('[data-md]', drawer).forEach((btn) =>
      btn.addEventListener('click', () => {
        const key = btn.dataset.md;
        const prefix = snippets[key] || '';
        const start = typeof textarea.selectionStart === 'number' ? textarea.selectionStart : textarea.value.length;
        const end = typeof textarea.selectionEnd === 'number' ? textarea.selectionEnd : start;
        const before = textarea.value.slice(0, start);
        const after = textarea.value.slice(end);
        let insert = prefix;
        if (key !== 'p') {
          if (before && !before.endsWith('\n\n')) insert = (before.endsWith('\n') ? '\n' : '\n\n') + prefix;
          else if (!before) insert = prefix;
        }
        textarea.value = before + insert + after;
        const pos = before.length + insert.length;
        textarea.focus();
        textarea.setSelectionRange(pos, pos);
      }),
    );

    bindSubmit(form, submitBtn, async () => {
      const payload = {
        title: val('title'),
        slug: val('slug'),
        category: val('category') || 'Dental health',
        date: val('date') || todayIST(),
        readMins: Number(val('readMins')) || 4,
        image: val('image'),
        excerpt: val('excerpt'),
        content: form.elements.content.value,
        published: form.elements.published.checked,
      };
      if (existing) await api(`/admin/blog/${existing.id}`, { method: 'PUT', body: payload });
      else await api('/admin/blog', { method: 'POST', body: payload });
      mediaLibraryCache = null;
      toast(existing ? 'Article saved.' : payload.published ? 'Article published.' : 'Draft saved.');
      refreshAfterChange();
    });

    if (existing) {
      $('[data-act="delete"]', drawer).addEventListener('click', async () => {
        if (!window.confirm(`Delete "${existing.title}"? This cannot be undone.`)) return;
        try {
          await api(`/admin/blog/${existing.id}`, { method: 'DELETE' });
          mediaLibraryCache = null;
          toast('Article deleted.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not delete the article.', 'error');
        }
      });
    }
  }

  async function viewBlog() {
    const token = state.navToken;
    const data = await api('/admin/blog');
    if (!isCurrent(token)) return;
    const items = data.items;
    const counts = {
      all: items.length,
      published: items.filter((p) => p.published).length,
      drafts: items.filter((p) => !p.published).length,
    };
    const tabDefs = [
      ['all', 'All', counts.all],
      ['published', 'Published', counts.published],
      ['drafts', 'Drafts', counts.drafts],
    ];
    let activeTab = 'all';
    let query = '';

    const html =
      pageHead(
        'Articles that answer real patient questions. Each published post also gets its own page with structured data, so it can show up in Google search.',
        `<a class="btn btn-ghost" href="/blog" target="_blank" rel="noopener">${icon('external')} View blog</a><button type="button" class="btn btn-primary" data-act="add-post">${icon('plus')} Write an article</button>`,
      ) +
      `<div class="widget"><div class="toolbar"><div class="tabs" data-tabs>${tabsHtml(tabDefs, activeTab)}</div><span class="spacer"></span>` +
      `<label class="search">${icon('search')}<input type="search" placeholder="Search articles…" aria-label="Search articles" data-search></label></div>` +
      `<div class="table-wrap" data-table></div></div>`;
    const root = setView(html);
    const tableWrap = $('[data-table]', root);

    function rowHtml(p) {
      return (
        `<tr data-post="${esc(p.id)}" style="cursor:pointer">` +
        `<td><div class="cell-main"><img class="thumb" src="${esc(p.image)}" alt="" loading="lazy"><div class="cell-title"><strong>${esc(p.title)}</strong><small>/blog/${esc(p.slug)}</small></div></div></td>` +
        `<td>${esc(p.category)}</td>` +
        `<td>${esc(fmtDate(p.date, 'numeric'))}</td>` +
        `<td>${esc(p.readMins)} min</td>` +
        `<td><span class="pill ${p.published ? 'pill-live' : 'pill-off'}">${p.published ? 'Published' : 'Draft'}</span></td>` +
        `<td class="cell-actions">` +
        (p.published
          ? `<a class="icon-btn" href="/blog/${esc(p.slug)}" target="_blank" rel="noopener" title="Open article" aria-label="Open ${esc(p.title)}" data-row-link>${icon('eye')}</a>`
          : '') +
        `<button type="button" class="icon-btn" data-edit-post="${esc(p.id)}" title="Edit article" aria-label="Edit ${esc(p.title)}">${icon('edit')}</button>` +
        `<button type="button" class="icon-btn danger" data-del-post="${esc(p.id)}" title="Delete article" aria-label="Delete ${esc(p.title)}">${icon('trash')}</button>` +
        `</td></tr>`
      );
    }

    function renderTable() {
      const list = items.filter((p) => {
        if (activeTab === 'published' && !p.published) return false;
        if (activeTab === 'drafts' && p.published) return false;
        return matches(query, [p.title, p.slug, p.category, p.excerpt]);
      });
      if (!list.length) {
        tableWrap.innerHTML = emptyState('No articles found', items.length ? 'Try a different tab or search term.' : 'Write your first article — answers to common dental questions work best.');
        return;
      }
      tableWrap.innerHTML =
        `<table class="list-table"><thead><tr><th>Article</th><th>Category</th><th>Date</th><th>Read</th><th>Status</th><th class="cell-actions">Actions</th></tr></thead><tbody>` +
        list.map(rowHtml).join('') +
        `</tbody></table><div class="table-foot"><span>Showing ${list.length} of ${items.length} article${items.length === 1 ? '' : 's'}</span><span>Published: ${counts.published}</span></div>`;
    }
    renderTable();

    const tabsEl = $('[data-tabs]', root);
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      activeTab = btn.dataset.tab;
      $$('.tab', tabsEl).forEach((t) => t.classList.toggle('is-active', t === btn));
      renderTable();
    });
    $('[data-search]', root).addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      renderTable();
    });

    root.addEventListener('click', async (e) => {
      if (e.target.closest('[data-act="add-post"]')) {
        openBlogDrawer(null);
        return;
      }
      if (e.target.closest('[data-row-link]')) return;
      const del = e.target.closest('[data-del-post]');
      if (del) {
        e.stopPropagation();
        const p = items.find((x) => x.id === del.dataset.delPost);
        if (!p) return;
        if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
        try {
          await api(`/admin/blog/${p.id}`, { method: 'DELETE' });
          mediaLibraryCache = null;
          toast('Article deleted.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not delete the article.', 'error');
        }
        return;
      }
      const edit = e.target.closest('[data-edit-post]');
      const row = e.target.closest('tr[data-post]');
      const id = edit ? edit.dataset.editPost : row ? row.dataset.post : null;
      const p = id ? items.find((x) => x.id === id) : null;
      if (p) openBlogDrawer(p);
    });
  }

  /* ------------------------------------------------------------------ *
   *  View: Inquiries (contact-form messages)
   * ------------------------------------------------------------------ */
  async function openMessageDrawer(m) {
    let s;
    try {
      s = await getClinicSettings();
    } catch (err) {
      if (err.status === 401) return;
      s = { clinicName: 'Khushi Dental Clinic', area: 'Mallapur' };
    }
    const body =
      `<dl class="detail-list">` +
      `<dt>Phone</dt><dd><a href="tel:+91${esc(m.phone)}">+91 ${esc(fmtPhone(m.phone))}</a></dd>` +
      `<dt>Email</dt><dd>${m.email ? `<a href="mailto:${esc(m.email)}">${esc(m.email)}</a>` : '—'}</dd>` +
      `<dt>Received</dt><dd>${esc(fmtDateTime(m.createdAt))}</dd>` +
      `<dt>Status</dt><dd data-msg-status>${msgPill(m.status)}</dd>` +
      `</dl>` +
      `<div class="tabs" data-msg-tabs style="margin-bottom:12px">${['unread', 'read', 'replied']
        .map((st) => `<button type="button" class="tab${m.status === st ? ' is-active' : ''}" data-msg-set="${st}">${MSG_LABELS[st]}</button>`)
        .join('')}</div>` +
      `<div class="inquiry-message">${esc(m.message)}</div>` +
      `<div class="field"><label for="replyText">WhatsApp reply <small>(edit before sending)</small></label>` +
      `<textarea id="replyText" rows="3">${esc(messageReplyTemplate(m, s))}</textarea>` +
      `<span class="hint">The inquiry is marked as “Replied” and the message opens in WhatsApp — press send there to deliver it.</span></div>`;

    const drawer = openDrawer({
      title: m.name,
      sub: `${esc(m.subject)} · ${esc(timeAgo(m.createdAt))}`,
      body,
      foot:
        `<button type="button" class="btn btn-danger left" data-act="delete">${icon('trash')} Delete</button>` +
        `<button type="button" class="btn btn-wa" data-act="reply">${icon('whatsapp')} Send on WhatsApp</button>` +
        `<button type="button" class="btn btn-ghost" data-drawer-close>Close</button>`,
    });
    const tabs = $('[data-msg-tabs]', drawer);
    const replyBox = $('#replyText', drawer);

    tabs.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-msg-set]');
      if (!btn || btn.classList.contains('is-active')) return;
      const status = btn.dataset.msgSet;
      try {
        const res = await api(`/admin/messages/${m.id}`, { method: 'PATCH', body: { status } });
        mergeMessage(res.message);
        $$('.tab', tabs).forEach((t) => t.classList.toggle('is-active', t === btn));
        $('[data-msg-status]', drawer).innerHTML = msgPill(status);
        markDirty();
        toast(`Marked as ${MSG_LABELS[status].toLowerCase()}`);
      } catch (err) {
        if (err.status !== 401) toast(err.message || 'Could not update the message.', 'error');
      }
    });

    $('[data-act="reply"]', drawer).addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      if (btn.classList.contains('is-loading')) return;
      const text = replyBox.value.trim();
      if (!text) {
        toast('Write a reply before opening WhatsApp.', 'error');
        replyBox.focus();
        return;
      }
      btn.classList.add('is-loading');
      btn.disabled = true;
      try {
        if (m.status !== 'replied') {
          const res = await api(`/admin/messages/${m.id}`, { method: 'PATCH', body: { status: 'replied' } });
          mergeMessage(res.message);
          $$('.tab', tabs).forEach((t) => t.classList.toggle('is-active', t.dataset.msgSet === 'replied'));
          $('[data-msg-status]', drawer).innerHTML = msgPill('replied');
          markDirty();
        }
        openWa(m.phone, text);
      } catch (err) {
        if (err.status !== 401) toast(err.message || 'Could not update the message.', 'error');
      } finally {
        btn.classList.remove('is-loading');
        btn.disabled = false;
      }
    });

    $('[data-act="delete"]', drawer).addEventListener('click', async () => {
      if (!window.confirm(`Delete the inquiry from ${m.name}? This cannot be undone.`)) return;
      try {
        await api(`/admin/messages/${m.id}`, { method: 'DELETE' });
        state.msgCache.delete(m.id);
        toast('Inquiry deleted.');
        refreshAfterChange();
      } catch (err) {
        if (err.status !== 401) toast(err.message || 'Could not delete the inquiry.', 'error');
      }
    });
  }

  async function viewInquiries() {
    const token = state.navToken;
    const data = await api('/admin/messages');
    if (!isCurrent(token)) return;
    const messages = data.messages;
    cacheMessages(messages);
    const counts = {
      all: messages.length,
      unread: messages.filter((m) => m.status === 'unread').length,
      read: messages.filter((m) => m.status === 'read').length,
      replied: messages.filter((m) => m.status === 'replied').length,
    };
    const tabDefs = [
      ['all', 'All', counts.all],
      ['unread', 'Unread', counts.unread],
      ['read', 'Read', counts.read],
      ['replied', 'Replied', counts.replied],
    ];
    let activeTab = 'all';
    let query = '';

    const html =
      pageHead(
        'Messages sent from the contact page. Open one to read it in full, mark it read and reply on WhatsApp in a click.',
        counts.unread ? `<span class="pill pill-unread">${counts.unread} unread</span>` : `<span class="pill pill-live">Inbox clear</span>`,
      ) +
      `<div class="widget"><div class="toolbar"><div class="tabs" data-tabs>${tabsHtml(tabDefs, activeTab)}</div><span class="spacer"></span>` +
      `<label class="search">${icon('search')}<input type="search" placeholder="Search name, phone, subject…" aria-label="Search inquiries" data-search></label></div>` +
      `<div class="table-wrap" data-table></div></div>`;
    const root = setView(html);
    const tableWrap = $('[data-table]', root);

    function rowHtml(m) {
      return (
        `<tr data-message="${esc(m.id)}" style="cursor:pointer">` +
        `<td><div class="cell-main"><span class="avatar">${esc(initials(m.name))}</span><div class="cell-title"><strong>${esc(m.name)}</strong><small>${esc(fmtPhone(m.phone))}${m.email ? ` · ${esc(m.email)}` : ''}</small></div></div></td>` +
        `<td><div class="cell-title"><strong>${esc(m.subject)}</strong><span class="clamp">${esc(m.message)}</span></div></td>` +
        `<td><div class="cell-title"><strong style="font-weight:650">${esc(timeAgo(m.createdAt))}</strong><small>${esc(fmtDateTime(m.createdAt))}</small></div></td>` +
        `<td>${msgPill(m.status)}</td>` +
        `<td class="cell-actions">` +
        `<button type="button" class="icon-btn" data-wa-msg="${esc(m.id)}" title="Reply on WhatsApp" aria-label="Reply to ${esc(m.name)} on WhatsApp">${icon('whatsapp')}</button>` +
        `<button type="button" class="icon-btn" data-edit-msg="${esc(m.id)}" title="Open inquiry" aria-label="Open inquiry from ${esc(m.name)}">${icon('mail')}</button>` +
        `<button type="button" class="icon-btn danger" data-del-msg="${esc(m.id)}" title="Delete inquiry" aria-label="Delete inquiry from ${esc(m.name)}">${icon('trash')}</button>` +
        `</td></tr>`
      );
    }

    function renderTable() {
      const list = messages.filter((m) => {
        if (activeTab !== 'all' && m.status !== activeTab) return false;
        return matches(query, [m.name, m.phone, m.email, m.subject, m.message]);
      });
      if (!list.length) {
        tableWrap.innerHTML = emptyState(
          'No inquiries found',
          messages.length ? 'Try a different tab or search term.' : 'When someone sends the contact form, their message lands here.',
        );
        return;
      }
      tableWrap.innerHTML =
        `<table class="list-table"><thead><tr><th>From</th><th>Message</th><th>Received</th><th>Status</th><th class="cell-actions">Actions</th></tr></thead><tbody>` +
        list.map(rowHtml).join('') +
        `</tbody></table><div class="table-foot"><span>Showing ${list.length} of ${messages.length} inquir${messages.length === 1 ? 'y' : 'ies'}</span><span>Unread: ${counts.unread}</span></div>`;
    }
    renderTable();

    const tabsEl = $('[data-tabs]', root);
    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tab]');
      if (!btn) return;
      activeTab = btn.dataset.tab;
      $$('.tab', tabsEl).forEach((t) => t.classList.toggle('is-active', t === btn));
      renderTable();
    });
    $('[data-search]', root).addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      renderTable();
    });

    root.addEventListener('click', async (e) => {
      const del = e.target.closest('[data-del-msg]');
      if (del) {
        e.stopPropagation();
        const m = state.msgCache.get(del.dataset.delMsg);
        if (!m) return;
        if (!window.confirm(`Delete the inquiry from ${m.name}? This cannot be undone.`)) return;
        try {
          await api(`/admin/messages/${m.id}`, { method: 'DELETE' });
          state.msgCache.delete(m.id);
          toast('Inquiry deleted.');
          refreshAfterChange();
        } catch (err) {
          if (err.status !== 401) toast(err.message || 'Could not delete the inquiry.', 'error');
        }
        return;
      }
      const wa = e.target.closest('[data-wa-msg]');
      if (wa) {
        e.stopPropagation();
        const m = state.msgCache.get(wa.dataset.waMsg);
        if (!m) return;
        let s;
        try {
          s = await getClinicSettings();
        } catch (err) {
          s = { clinicName: 'Khushi Dental Clinic' };
        }
        const url = waUrl(m.phone, messageReplyTemplate(m, s));
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
        openMessageDrawer(m);
        return;
      }
      const edit = e.target.closest('[data-edit-msg]');
      const row = e.target.closest('tr[data-message]');
      const id = edit ? edit.dataset.editMsg : row ? row.dataset.message : null;
      const m = id ? state.msgCache.get(id) : null;
      if (m) openMessageDrawer(m);
    });
  }

  /* ------------------------------------------------------------------ *
   *  View: Settings
   * ------------------------------------------------------------------ */
  async function viewSettings() {
    const token = state.navToken;
    const settings = await getClinicSettings(true);
    if (!isCurrent(token)) return;
    const s = settings;
    const social = s.social || {};

    const html =
      pageHead(
        'Clinic name, phone numbers, address, timings and social links used across the website, WhatsApp messages and Google listing data. Changes go live the moment you save.',
        `<a class="btn btn-ghost" href="/" target="_blank" rel="noopener">${icon('external')} Open website</a>`,
      ) +
      `<div class="settings-grid">` +
      `<form id="settingsForm" novalidate autocomplete="off">` +
      `<div class="widget settings-card"><h3>Clinic details</h3><p>Name and short description shown across the site and in search results.</p><div class="form-grid">` +
      field({ name: 'clinicName', label: 'Clinic name *', value: s.clinicName }) +
      field({ name: 'area', label: 'Area / locality', value: s.area, placeholder: 'e.g. Mallapur' }) +
      field({ name: 'tagline', label: 'Tagline', value: s.tagline, full: true, placeholder: 'e.g. Gentle dentistry for every smile.' }) +
      field({ name: 'announcement', label: 'Top-bar announcement', value: s.announcement, full: true, hint: 'Shown in the slim bar at the top of every page. Keep it short and current.' }) +
      `</div></div>` +
      `<div class="widget settings-card"><h3>Phone, WhatsApp &amp; email</h3><p>These numbers power the call buttons, WhatsApp chat links and contact page.</p><div class="form-grid">` +
      field({ name: 'phonePrimary', label: 'Primary phone *', type: 'tel', value: s.phonePrimary, attrs: 'maxlength="14"' }) +
      field({ name: 'phoneSecondary', label: 'Second phone', type: 'tel', value: s.phoneSecondary || '', attrs: 'maxlength="14"' }) +
      field({ name: 'phoneTertiary', label: 'Third phone', type: 'tel', value: s.phoneTertiary || '', attrs: 'maxlength="14"' }) +
      field({ name: 'whatsapp', label: 'WhatsApp number *', type: 'tel', value: s.whatsapp || '', attrs: 'maxlength="15"', hint: 'With country code, digits only — e.g. 919985043999.' }) +
      field({ name: 'email', label: 'Email address *', type: 'email', value: s.email, full: true }) +
      `</div></div>` +
      `<div class="widget settings-card"><h3>Address &amp; map</h3><p>Shown in the footer, contact page and the Google structured data for your clinic.</p><div class="form-grid">` +
      field({ name: 'addressLine1', label: 'Address line 1', value: s.addressLine1, full: true, placeholder: 'Building / flat / landmark' }) +
      field({ name: 'addressLine2', label: 'Address line 2', value: s.addressLine2, full: true, placeholder: 'Area / road / landmark' }) +
      field({ name: 'city', label: 'City', value: s.city }) +
      field({ name: 'state', label: 'State', value: s.state }) +
      field({ name: 'pincode', label: 'PIN code', value: s.pincode, attrs: 'maxlength="10" inputmode="numeric"' }) +
      field({ name: 'mapQuery', label: 'Google Maps search text', value: s.mapQuery, hint: 'Used for the embedded map and “Get directions” link.' }) +
      `</div></div>` +
      `<div class="widget settings-card"><h3>Opening hours</h3><p>Displayed on the website and in Google data. Online booking uses its own fixed slot rules (Mon–Sat 10 AM–8 PM, lunch 2–3 PM; Sunday 10 AM–1 PM).</p><div class="form-grid">` +
      field({ name: 'hoursWeekday', label: 'Monday to Saturday', value: s.hoursWeekday, full: true, placeholder: 'e.g. Mon – Sat · 10:00 AM – 8:00 PM' }) +
      field({ name: 'hoursSunday', label: 'Sunday', value: s.hoursSunday, full: true, placeholder: 'e.g. Sunday · 10:00 AM – 1:00 PM' }) +
      `</div></div>` +
      `<div class="widget settings-card"><h3>Trust numbers</h3><p>Shown on the home page and in structured data. Only publish numbers you can stand behind — inflated ratings can trigger a Google penalty.</p><div class="form-grid">` +
      `<div class="field"><label for="f-rating">Google rating (0–5)</label><input id="f-rating" name="rating" type="number" min="0" max="5" step="0.1" value="${esc(s.rating)}"><p class="field-error" data-error-for="rating"></p></div>` +
      `<div class="field"><label for="f-reviewCount">Number of reviews</label><input id="f-reviewCount" name="reviewCount" type="number" min="0" step="1" value="${esc(s.reviewCount)}"><p class="field-error" data-error-for="reviewCount"></p></div>` +
      `<div class="field"><label for="f-patientsCount">Patients treated</label><input id="f-patientsCount" name="patientsCount" type="number" min="0" step="1" value="${esc(s.patientsCount)}"><p class="field-error" data-error-for="patientsCount"></p></div>` +
      `<div class="field"><label for="f-yearsCount">Years of experience</label><input id="f-yearsCount" name="yearsCount" type="number" min="0" step="1" value="${esc(s.yearsCount)}"><p class="field-error" data-error-for="yearsCount"></p></div>` +
      `</div></div>` +
      `<div class="widget settings-card"><h3>Social links</h3><p>Shown in the footer icon row. Leave blank until the clinic has a real page ready.</p><div class="form-grid">` +
      field({ name: 'facebook', label: 'Facebook page URL', type: 'url', value: social.facebook || '', full: true, placeholder: 'https://www.facebook.com/…' }) +
      field({ name: 'instagram', label: 'Instagram profile URL', type: 'url', value: social.instagram || '', full: true, placeholder: 'https://www.instagram.com/…' }) +
      field({ name: 'youtube', label: 'YouTube channel URL', type: 'url', value: social.youtube || '', full: true, placeholder: 'https://www.youtube.com/…' }) +
      `</div></div>` +
      `<div class="settings-save"><span class="topbar-sub" data-saved>Last saved ${esc(timeAgo(s.updatedAt))}</span><button class="btn btn-primary btn-lg" type="submit" data-submit>${icon('check')} Save changes</button></div>` +
      `</form>` +
      `<aside class="stack settings-aside">` +
      `<div class="widget"><div class="widget-head"><h2>Live website</h2></div><div class="widget-body quick-list">` +
      `<a class="btn btn-ghost btn-block" href="/" target="_blank" rel="noopener">${icon('external')} Home page</a>` +
      `<a class="btn btn-ghost btn-block" href="/contact" target="_blank" rel="noopener">${icon('external')} Contact page</a>` +
      `<a class="btn btn-ghost btn-block" href="/book" target="_blank" rel="noopener">${icon('external')} Booking page</a>` +
      `</div></div>` +
      `<div class="widget"><div class="widget-head"><h2>Signed-in staff</h2></div><div class="widget-body">` +
      `<div class="kv"><span>Name</span><strong>${esc(state.user?.name || '—')}</strong></div>` +
      `<div class="kv"><span>Email</span><strong>${esc(state.user?.email || '—')}</strong></div>` +
      `<div class="kv"><span>Role</span><strong>Administrator</strong></div>` +
      `<p style="margin-top:10px">Passwords are stored as salted scrypt hashes. To change the login, follow the “Change the admin password” steps in the README.</p>` +
      `</div></div>` +
      `<div class="widget"><div class="widget-head"><h2>Where the data lives</h2></div><div class="widget-body">` +
      `<p>Appointments, patients, inquiries, content and settings are saved on the clinic’s own server. Copy <code>data/db.json</code> (or your database backup) regularly, and keep the admin password private.</p>` +
      `</div></div>` +
      `</aside></div>`;

    const root = setView(html);
    const form = $('#settingsForm', root);
    const submitBtn = $('[data-submit]', root);
    const val = (k) => String((form.elements[k] && form.elements[k].value) || '').trim();

    bindSubmit(form, submitBtn, async () => {
      const payload = {
        clinicName: val('clinicName'),
        area: val('area'),
        tagline: val('tagline'),
        announcement: val('announcement'),
        phonePrimary: val('phonePrimary'),
        phoneSecondary: val('phoneSecondary'),
        phoneTertiary: val('phoneTertiary'),
        whatsapp: val('whatsapp'),
        email: val('email'),
        addressLine1: val('addressLine1'),
        addressLine2: val('addressLine2'),
        city: val('city'),
        state: val('state'),
        pincode: val('pincode'),
        mapQuery: val('mapQuery'),
        hoursWeekday: val('hoursWeekday'),
        hoursSunday: val('hoursSunday'),
        rating: Number(val('rating')) || 0,
        reviewCount: Number(val('reviewCount')) || 0,
        patientsCount: Number(val('patientsCount')) || 0,
        yearsCount: Number(val('yearsCount')) || 0,
        social: { facebook: val('facebook'), instagram: val('instagram'), youtube: val('youtube') },
      };
      const res = await api('/admin/settings', { method: 'PUT', body: payload });
      state.settings = res.settings;
      const savedEl = $('[data-saved]', root);
      if (savedEl) savedEl.textContent = 'Last saved just now';
      toast('Settings saved — the website is updated.');
    });
  }

  /* ------------------------------------------------------------------ *
   *  Boot
   * ------------------------------------------------------------------ */
  async function boot() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
    window.addEventListener('hashchange', () => {
      if (!state.user) return;
      const route = routeFromHash();
      if (route !== state.route) navigate(route);
    });
    try {
      const data = await api('/auth/me', { silent401: true });
      if (data && data.user) {
        state.user = data.user;
        renderShell();
      } else {
        renderLogin();
      }
    } catch (err) {
      renderLogin();
    }
  }

  boot();
})();
