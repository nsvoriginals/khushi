/* Khushi Dental Clinic — 3-step booking wizard (vanilla JS) */
(function () {
  'use strict';

  const dataEl = document.getElementById('bookingData');
  const form = document.getElementById('bookingForm');
  if (!dataEl || !form) return;

  let data;
  try {
    data = JSON.parse(dataEl.textContent);
  } catch (e) {
    return;
  }

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const money = (n) => '₹' + (Number(n) || 0).toLocaleString('en-IN');

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const parseDate = (str) => {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  };
  const toISO = (dt) => dt.toISOString().slice(0, 10);
  const addDays = (str, n) => {
    const dt = parseDate(str);
    dt.setUTCDate(dt.getUTCDate() + n);
    return toISO(dt);
  };
  const dateLong = (str) => {
    const dt = parseDate(str);
    return `${DAYS[dt.getUTCDay()]}, ${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`;
  };
  const dateShort = (str) => {
    const dt = parseDate(str);
    return `${DAYS_SHORT[dt.getUTCDay()]}, ${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]}`;
  };
  const time12 = (t) => {
    let [h, m] = t.split(':').map(Number);
    const suf = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${String(m).padStart(2, '0')} ${suf}`;
  };

  const servicesById = Object.fromEntries(data.services.map((s) => [s.id, s]));
  const doctorsById = Object.fromEntries(data.doctors.map((d) => [d.id, d]));

  const state = {
    step: 1,
    treatmentId: '',
    doctorId: 'any',
    date: '',
    time: '',
    slots: [],
    loadingDate: '',
  };

  /* ---------- DOM refs ---------- */
  const steps = $$('.booking-step', form);
  const indicators = $$('[data-step-indicator]', form);
  const dateStrip = $('#dateStrip');
  const slotsWrap = $('#slotsWrap');
  const slotDateLabel = $('#slotDateLabel');
  const submitBtn = $('#bookingSubmit');
  const successPanel = $('#bookingSuccess');
  const layout = $('#bookingLayout');

  /* ---------- Prefill ---------- */
  const pre = data.prefill || {};
  let wanted = String(pre.treatment || '').trim();
  if (wanted) {
    const match =
      servicesById[wanted] ||
      data.services.find((s) => s.slug === wanted) ||
      data.services.find((s) => s.name.toLowerCase() === wanted.toLowerCase()) ||
      data.services.find((s) => s.name.toLowerCase().includes(wanted.toLowerCase()));
    if (match) {
      state.treatmentId = match.id;
      const radio = form.querySelector(`input[name="treatmentId"][value="${CSS.escape(match.id)}"]`);
      if (radio) radio.checked = true;
    }
  }
  if (pre.doctor && (pre.doctor === 'any' || doctorsById[pre.doctor])) {
    state.doctorId = pre.doctor;
    const radio = form.querySelector(`input[name="doctorId"][value="${CSS.escape(pre.doctor)}"]`);
    if (radio) radio.checked = true;
  }
  const today = data.today;
  const maxDate = addDays(today, 59);
  if (pre.date && /^\d{4}-\d{2}-\d{2}$/.test(pre.date) && pre.date >= today && pre.date <= maxDate) {
    state.date = pre.date;
    if (pre.time && /^\d{2}:\d{2}$/.test(pre.time)) state.time = pre.time;
  }

  /* ---------- Summary ---------- */
  function updateSummary() {
    const svc = servicesById[state.treatmentId];
    const doc = state.doctorId !== 'any' ? doctorsById[state.doctorId] : null;
    const set = (key, val) => $$(`[data-summary="${key}"]`).forEach((el) => (el.textContent = val));
    set('treatment', svc ? svc.name : 'Not chosen yet');
    set('dentist', doc ? doc.name : 'First available');
    set('date', state.date ? dateLong(state.date) : 'Not chosen yet');
    set('time', state.time ? time12(state.time) : 'Not chosen yet');
    set('price', svc ? money(svc.priceFrom) : '—');
    set('priceNote', svc ? svc.priceNote || 'Final quote after examination' : 'Choose a treatment to see the starting price');
  }

  /* ---------- Errors ---------- */
  function clearErrors(scope = form) {
    $$('.field-error', scope).forEach((el) => (el.textContent = ''));
    $$('.field.has-error', scope).forEach((el) => el.classList.remove('has-error'));
  }
  function setError(name, message, scope = form) {
    const el = scope.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = message;
    const input = scope.querySelector(`[name="${name}"]`);
    if (input && input.closest('.field')) input.closest('.field').classList.add('has-error');
  }
  function showErrors(fields = {}, message = '') {
    clearErrors();
    Object.entries(fields).forEach(([k, v]) => setError(k, v));
    if (message && !Object.keys(fields).length) setError('form', message);
    else if (message && fields) setError('form', message);
    if (fields.treatmentId) goStep(1);
    else if (fields.date || fields.time) goStep(2);
  }

  /* ---------- Step navigation ---------- */
  function goStep(n) {
    state.step = n;
    steps.forEach((s) => s.classList.toggle('is-active', Number(s.dataset.step) === n));
    indicators.forEach((li) => {
      const idx = Number(li.dataset.stepIndicator);
      li.classList.toggle('is-active', idx === n);
      li.classList.toggle('is-done', idx < n);
      if (idx === n) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    if (n === 2) renderDateStrip();
    const card = $('.booking-card');
    if (card) {
      const top = card.getBoundingClientRect().top + window.scrollY - 110;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  /* ---------- Date strip ---------- */
  function renderDateStrip() {
    if (!dateStrip) return;
    if (!dateStrip.children.length) {
      let html = '';
      for (let i = 0; i < 14; i += 1) {
        const iso = addDays(today, i);
        const dt = parseDate(iso);
        const dayName = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAYS_SHORT[dt.getUTCDay()];
        html += `<button type="button" class="date-chip${state.date === iso ? ' is-selected' : ''}" data-date="${iso}" role="radio" aria-checked="${state.date === iso}" aria-label="${dateLong(iso)}">
          <small>${dayName}</small><strong>${dt.getUTCDate()}</strong><span>${MONTHS[dt.getUTCMonth()]}</span>
        </button>`;
      }
      dateStrip.innerHTML = html;
    } else {
      $$('.date-chip', dateStrip).forEach((chip) => {
        const sel = chip.dataset.date === state.date;
        chip.classList.toggle('is-selected', sel);
        chip.setAttribute('aria-checked', String(sel));
      });
    }
    if (state.date && state.step === 2 && state.loadingDate !== state.date && !state.slots.length) {
      loadSlots();
    }
  }

  dateStrip?.addEventListener('click', (e) => {
    const chip = e.target.closest('.date-chip');
    if (!chip) return;
    const iso = chip.dataset.date;
    if (state.date === iso) return;
    state.date = iso;
    state.time = '';
    state.slots = [];
    clearErrors();
    renderDateStrip();
    loadSlots();
    chip.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    updateSummary();
  });

  /* ---------- Availability ---------- */
  function loadSlots() {
    if (!state.date) {
      slotsWrap.innerHTML = '<p class="slots-placeholder">Choose a date above to see open slots.</p>';
      return;
    }
    const reqDate = state.date;
    state.loadingDate = reqDate;
    slotDateLabel.textContent = `· ${dateLong(reqDate)}`;
    slotsWrap.innerHTML = '<p class="slots-placeholder">Checking available times…</p>';
    const url = `/api/availability?date=${encodeURIComponent(reqDate)}&doctorId=${encodeURIComponent(state.doctorId)}`;
    fetch(url, { headers: { Accept: 'application/json' } })
      .then(async (r) => {
        const body = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(body.error || 'Could not load slots.');
        return body;
      })
      .then((res) => {
        if (reqDate !== state.date) return;
        state.slots = res.slots || [];
        state.loadingDate = '';
        renderSlots();
      })
      .catch((err) => {
        if (reqDate !== state.date) return;
        state.loadingDate = '';
        slotsWrap.innerHTML = `<p class="slots-error">${String(err.message || 'Could not load slots. Please try again.')}</p>`;
      });
  }

  function slotGroup(time) {
    const h = Number(time.split(':')[0]);
    if (h < 12) return 'Morning';
    if (h < 17) return 'Afternoon';
    return 'Evening';
  }

  function renderSlots() {
    if (!state.slots.length) {
      slotsWrap.innerHTML = '<p class="slots-placeholder">No slots are offered on this day.</p>';
      return;
    }
    const groups = { Morning: [], Afternoon: [], Evening: [] };
    state.slots.forEach((s) => groups[slotGroup(s.time)].push(s));
    // If previously selected time is no longer available, clear it.
    if (state.time) {
      const current = state.slots.find((s) => s.time === state.time);
      if (!current || !current.available) state.time = '';
    }
    slotsWrap.innerHTML = Object.entries(groups)
      .filter(([, list]) => list.length)
      .map(
        ([label, list]) => `<div class="slot-group">
          <h4>${label}</h4>
          <div class="slot-grid">
            ${list
              .map(
                (s) =>
                  `<button type="button" class="slot-btn${state.time === s.time ? ' is-selected' : ''}" data-time="${s.time}" ${s.available ? '' : 'disabled'} aria-pressed="${state.time === s.time}">${s.label}</button>`,
              )
              .join('')}
          </div>
        </div>`,
      )
      .join('');
    updateSummary();
  }

  slotsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.slot-btn');
    if (!btn || btn.disabled) return;
    state.time = btn.dataset.time;
    clearErrors();
    renderSlots();
    updateSummary();
  });

  /* ---------- Selections ---------- */
  form.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'treatmentId') {
      state.treatmentId = t.value;
      clearErrors();
      updateSummary();
    }
    if (t.name === 'doctorId') {
      state.doctorId = t.value;
      state.time = '';
      state.slots = [];
      updateSummary();
      if (state.step === 2 && state.date) loadSlots();
    }
  });

  /* ---------- Continue / Back ---------- */
  form.addEventListener('click', (e) => {
    const nextBtn = e.target.closest('[data-booking-next]');
    if (nextBtn) {
      const to = Number(nextBtn.dataset.bookingNext);
      if (to === 2) {
        if (!state.treatmentId) {
          setError('treatmentId', 'Please choose a treatment to continue.');
          const first = form.querySelector('input[name="treatmentId"]');
          if (first) first.focus({ preventScroll: true });
          return;
        }
        clearErrors();
        goStep(2);
      }
      if (to === 3) {
        if (!state.date) {
          setError('date', 'Please pick a date.');
          return;
        }
        if (!state.time) {
          setError('time', 'Please pick an available time slot.');
          return;
        }
        clearErrors();
        goStep(3);
        const nameInput = $('#bName');
        if (nameInput && !nameInput.value) setTimeout(() => nameInput.focus({ preventScroll: true }), 60);
      }
      return;
    }
    const backBtn = e.target.closest('[data-booking-back]');
    if (backBtn) {
      clearErrors();
      goStep(Number(backBtn.dataset.bookingBack));
      if (state.step === 2) loadSlots();
    }
  });

  /* ---------- Submit ---------- */
  function payload() {
    return {
      treatmentId: state.treatmentId,
      doctorId: state.doctorId,
      date: state.date,
      time: state.time,
      name: ($('#bName')?.value || '').trim(),
      phone: ($('#bPhone')?.value || '').trim(),
      email: ($('#bEmail')?.value || '').trim(),
      notes: ($('#bNotes')?.value || '').trim(),
      consent: $('#bConsent')?.checked !== false,
      website: ($('#bWebsite')?.value || '').trim(),
      source: 'website',
    };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const body = payload();

    // Gentle client-side checks first so we don't waste a round-trip.
    const local = {};
    if (body.name.length < 2) local.name = 'Please enter your full name.';
    const digits = body.phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) local.phone = 'Enter a valid 10-digit mobile number.';
    if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) local.email = 'Enter a valid email address, or leave it blank.';
    if (!body.consent) local.form = 'Please allow us to contact you about this appointment.';
    if (Object.keys(local).length) {
      Object.entries(local).forEach(([k, v]) => setError(k, v));
      return;
    }

    if (submitBtn) {
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;
    }

    fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    })
      .then(async (r) => {
        const res = await r.json().catch(() => ({}));
        if (!r.ok) {
          const err = new Error(res.error || 'We could not confirm your appointment. Please try again or call us.');
          err.fields = res.fields || {};
          throw err;
        }
        return res;
      })
      .then((res) => {
        showSuccess(res);
      })
      .catch((err) => {
        if (err.fields) {
          clearErrors();
          Object.entries(err.fields).forEach(([k, v]) => setError(k, v));
          if (err.fields.date || err.fields.time) {
            // Slot was just taken — refresh availability and go back to step 2
            state.time = '';
            state.slots = [];
            toast(err.message || 'That slot was just taken. Please pick another time.', 'error');
            goStep(2);
            loadSlots();
            return;
          }
          if (!Object.keys(err.fields).length) setError('form', err.message);
          toast(err.message || 'Please check the highlighted fields.', 'error');
        } else {
          setError('form', err.message);
          toast(err.message, 'error');
        }
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.classList.remove('is-loading');
          submitBtn.disabled = false;
        }
      });
  });

  /* ---------- Success ---------- */
  function showSuccess(res) {
    const appt = res.appointment || {};
    const first = String(appt.name || '').trim().split(/\s+/)[0] || 'friend';
    const set = (key, val) => $$(`[data-success="${key}"]`).forEach((el) => (el.textContent = val));
    set('firstName', first);
    set('ref', appt.ref || '');
    set('treatment', appt.treatmentName || '');
    set('dentist', appt.doctorName || 'First available dentist');
    set('date', dateLong(appt.date) + (appt.date ? ` (${appt.date})` : ''));
    set('time', time12(appt.time));
    set('name', appt.name || '');
    set('phone', '+91 ' + (appt.phone || ''));

    const wa = $('#successWa');
    if (wa) wa.href = res.whatsappUrl || '#';

    if (form) form.hidden = true;
    if (successPanel) {
      successPanel.hidden = false;
      const top = successPanel.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    const aside = $('.booking-aside');
    if (aside) aside.style.display = 'none';
    if (typeof window.KD?.toast === 'function') window.KD.toast('Appointment requested — reference ' + (appt.ref || ''));
  }

  const another = $('#bookAnother');
  if (another) {
    another.addEventListener('click', () => {
      if (successPanel) successPanel.hidden = true;
      if (form) {
        form.hidden = false;
        form.reset();
        clearErrors();
      }
      const aside = $('.booking-aside');
      if (aside) aside.style.display = '';
      state.treatmentId = '';
      state.doctorId = 'any';
      state.date = '';
      state.time = '';
      state.slots = [];
      dateStrip.innerHTML = '';
      goStep(1);
      updateSummary();
    });
  }

  /* ---------- Boot ---------- */
  updateSummary();
  goStep(1);
  // If a preferred date & time were passed in the URL, keep step 1 but pre-load the slots.
  if (state.date) renderDateStrip();
  if (window.KD) window.KD.booking = { state };
})();
