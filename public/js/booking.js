/* Khushi Dental Clinic — single-step appointment request form */
(function () {
  'use strict';

  const dataEl = document.getElementById('bookingData');
  const form = document.getElementById('bookingForm');
  if (!dataEl || !form) return;

  let data = {};
  try {
    data = JSON.parse(dataEl.textContent || '{}');
  } catch (e) {
    data = {};
  }

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function dateLong(str) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(str || ''))) return String(str || '');
    const [y, m, d] = str.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return `${DAYS[dt.getUTCDay()]}, ${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`;
  }

  const submitBtn = $('#bookingSubmit');
  const successPanel = $('#bookingSuccess');
  const aside = $('.booking-aside');
  const preferredTimes = Array.isArray(data.preferredTimes) && data.preferredTimes.length ? data.preferredTimes : ['Any time', 'Morning', 'Afternoon', 'Evening'];

  /* ---------- Errors ---------- */
  function clearErrors() {
    $$('.field-error', form).forEach((el) => (el.textContent = ''));
    $$('.has-error', form).forEach((el) => el.classList.remove('has-error'));
  }
  function setError(name, message) {
    const el = form.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = message;
    const input = form.querySelector(`[name="${name}"]`);
    if (input) {
      const field = input.closest('.field') || input.closest('.checkbox');
      if (field) field.classList.add('has-error');
    }
  }

  function formPayload() {
    return {
      treatmentId: ($('#bTreatment')?.value || '').trim(),
      date: ($('#bDate')?.value || '').trim(),
      preferredTime: ($('#bTime')?.value || '').trim(),
      name: ($('#bName')?.value || '').trim(),
      phone: ($('#bPhone')?.value || '').trim(),
      email: ($('#bEmail')?.value || '').trim(),
      notes: ($('#bNotes')?.value || '').trim(),
      consent: Boolean($('#bConsent')?.checked),
      website: ($('#bWebsite')?.value || '').trim(),
      source: 'website',
    };
  }

  function validate(body) {
    const local = {};
    if (!body.treatmentId) local.treatmentId = 'Please choose a treatment.';
    if (!body.date) local.date = 'Please pick a preferred date.';
    else if (data.today && body.date < data.today) local.date = 'Please pick today or a later date.';
    else if (data.maxDate && body.date > data.maxDate) local.date = `Please pick a date within the next 60 days.`;
    if (!body.preferredTime || !preferredTimes.includes(body.preferredTime)) local.preferredTime = 'Please choose a preferred time of day.';
    if (body.name.length < 2) local.name = 'Please enter your full name.';
    const digits = body.phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) local.phone = 'Enter a valid 10-digit mobile number.';
    if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) local.email = 'Enter a valid email address, or leave it blank.';
    if (!body.consent) local.consent = 'Please allow the clinic to contact you about this request.';
    return local;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const body = formPayload();
    const local = validate(body);
    if (Object.keys(local).length) {
      Object.entries(local).forEach(([k, v]) => setError(k, v));
      if (local.consent) setError('form', local.consent);
      const first = $('.has-error input, .has-error select, .has-error textarea', form);
      if (first) first.focus({ preventScroll: false });
      return;
    }

    if (submitBtn) {
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;
    }

    fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        treatmentId: body.treatmentId,
        date: body.date,
        preferredTime: body.preferredTime,
        name: body.name,
        phone: body.phone,
        email: body.email,
        notes: body.notes,
        consent: body.consent,
        website: body.website,
        source: 'website',
      }),
    })
      .then(async (r) => {
        const res = await r.json().catch(() => ({}));
        if (!r.ok) {
          const err = new Error(res.error || 'We could not send your request. Please try again or call the clinic.');
          err.fields = res.fields || {};
          throw err;
        }
        return res;
      })
      .then((res) => {
        showSuccess(res);
      })
      .catch((err) => {
        const fields = err.fields || {};
        if (Object.keys(fields).length) {
          Object.entries(fields).forEach(([k, v]) => setError(k === 'time' ? 'preferredTime' : k, v));
          const first = $('.has-error input, .has-error select, .has-error textarea', form);
          if (first) first.focus({ preventScroll: false });
        } else {
          setError('form', err.message);
        }
        if (window.KD?.toast) window.KD.toast(err.message || 'Please check the highlighted fields.', 'error');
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
    const appt = (res && res.appointment) || {};
    const first = String(appt.name || '').trim().split(/\s+/)[0] || 'there';
    const set = (key, val) => $$(`[data-success="${key}"]`).forEach((el) => (el.textContent = val));
    set('firstName', first);
    set('ref', appt.ref || '');
    set('treatment', appt.treatmentName || '');
    set('date', appt.date ? dateLong(appt.date) : '');
    set('time', appt.time || 'Any time');
    set('name', appt.name || '');
    set('phone', appt.phone ? `+91 ${appt.phone}` : '');

    const wa = $('#successWa');
    if (wa) wa.href = (res && res.whatsappUrl) || '#';

    form.hidden = true;
    if (successPanel) {
      successPanel.hidden = false;
      successPanel.scrollIntoView({ block: 'start' });
    }
    if (aside) aside.classList.add('is-hidden');
    if (window.KD?.toast) window.KD.toast('Appointment request sent — reference ' + (appt.ref || ''));
  }

  const another = $('#bookAnother');
  if (another) {
    another.addEventListener('click', () => {
      if (successPanel) successPanel.hidden = true;
      if (aside) aside.classList.remove('is-hidden');
      form.hidden = false;
      form.reset();
      clearErrors();
      const nameInput = $('#bName');
      if (nameInput) nameInput.focus();
    });
  }
})();
