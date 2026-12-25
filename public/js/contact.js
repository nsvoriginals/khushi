/* Khushi Dental Clinic — contact form */
(function () {
  'use strict';
  const form = document.getElementById('contactForm');
  if (!form) return;

  const $ = (sel, ctx = form) => ctx.querySelector(sel);
  const $$ = (sel, ctx = form) => Array.from(ctx.querySelectorAll(sel));
  const submit = $('#contactSubmit');
  const success = $('#contactSuccess');

  function clearErrors() {
    $$('.field-error').forEach((el) => (el.textContent = ''));
    $$('.field.has-error').forEach((el) => el.classList.remove('has-error'));
  }
  function setError(name, message) {
    const el = form.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = message;
    const input = form.querySelector(`[name="${name}"]`);
    if (input && input.closest('.field')) input.closest('.field').classList.add('has-error');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const body = {
      name: ($('#cName')?.value || '').trim(),
      phone: ($('#cPhone')?.value || '').trim(),
      email: ($('#cEmail')?.value || '').trim(),
      subject: $('#cSubject')?.value || 'General enquiry',
      message: ($('#cMessage')?.value || '').trim(),
      website: ($('#cWebsite')?.value || '').trim(),
    };

    const local = {};
    if (body.name.length < 2) local.name = 'Please enter your name.';
    const digits = body.phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(digits)) local.phone = 'Enter a valid 10-digit mobile number.';
    if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) local.email = 'Enter a valid email address, or leave it blank.';
    if (body.message.length < 5) local.message = 'Tell us a little more so we can help.';
    if (Object.keys(local).length) {
      Object.entries(local).forEach(([k, v]) => setError(k, v));
      const firstErr = $('.field.has-error input, .field.has-error textarea');
      if (firstErr) firstErr.focus();
      return;
    }

    if (submit) {
      submit.classList.add('is-loading');
      submit.disabled = true;
    }

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    })
      .then(async (r) => {
        const res = await r.json().catch(() => ({}));
        if (!r.ok) {
          const err = new Error(res.error || 'We could not send your message. Please call or WhatsApp us instead.');
          err.fields = res.fields || {};
          throw err;
        }
        return res;
      })
      .then(() => {
        form.hidden = true;
        if (success) {
          success.hidden = false;
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        if (window.KD) window.KD.toast('Message sent — thank you!');
      })
      .catch((err) => {
        Object.entries(err.fields || {}).forEach(([k, v]) => setError(k, v));
        if (err.fields && Object.keys(err.fields).length) {
          const firstErr = $('.field.has-error input, .field.has-error textarea');
          if (firstErr) firstErr.focus();
        } else {
          setError('form', err.message);
        }
        if (window.KD) window.KD.toast(err.message, 'error');
      })
      .finally(() => {
        if (submit) {
          submit.classList.remove('is-loading');
          submit.disabled = false;
        }
      });
  });

  const reset = document.getElementById('contactReset');
  if (reset) {
    reset.addEventListener('click', () => {
      form.reset();
      clearErrors();
      if (success) success.hidden = true;
      form.hidden = false;
      const first = $('#cName');
      if (first) first.focus();
    });
  }
})();
