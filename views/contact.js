import { icon } from './icons.js';
import { DEFAULT_WA_MESSAGE, ctaBand, layout, pageHero, telLink, waLink } from './layout.js';
import { faqList, mapEmbed, sectionHead } from './components.js';
import { escapeHtml, formatINR, formatPhoneDisplay } from '../lib/util.js';
import { todayIST } from '../lib/util.js';

function safeJson(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------
export function renderContact({ db, origin = '' }) {
  const s = db.settings;
  const waMsg = 'Hi Khushi Dental Clinic, I have a question: ';
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.mapQuery)}`;

  const body = `
  ${pageHero({
    eyebrow: 'Contact us',
    title: 'Talk to a human. Or just <em>drop by.</em>',
    intro: 'Questions about a toothache, a quote or your first visit? Call, WhatsApp, email or walk in — whichever feels easiest. We answer during clinic hours and get back to messages the same working day.',
    crumbs: [['Home', '/'], ['Contact', null]],
  })}

  <section class="section contact-section">
    <div class="container contact-grid">
      <div class="contact-info">
        <div class="contact-tiles">
          <a class="contact-tile reveal" href="${telLink(s.phonePrimary)}">
            <span class="contact-tile-icon">${icon('phone')}</span>
            <div><small>Call the front desk</small><strong>${formatPhoneDisplay(s.phonePrimary)}</strong><p>${s.phoneSecondary ? `Also: ${formatPhoneDisplay(s.phoneSecondary)}` : 'Mon–Sat, 9:30 AM – 8:30 PM'}</p></div>
            ${icon('arrow-up-right')}
          </a>
          <a class="contact-tile contact-tile-wa reveal" style="--d:70ms" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">
            <span class="contact-tile-icon">${icon('whatsapp')}</span>
            <div><small>WhatsApp — fastest for most things</small><strong>Chat with the clinic</strong><p>Share a photo of the tooth, ask for a quote, or book a slot</p></div>
            ${icon('arrow-up-right')}
          </a>
          <a class="contact-tile reveal" style="--d:140ms" href="mailto:${escapeHtml(s.email)}">
            <span class="contact-tile-icon">${icon('mail')}</span>
            <div><small>Email us</small><strong>${escapeHtml(s.email)}</strong><p>For reports, invoices and detailed queries</p></div>
            ${icon('arrow-up-right')}
          </a>
          <a class="contact-tile reveal" style="--d:210ms" href="${directions}" target="_blank" rel="noopener">
            <span class="contact-tile-icon">${icon('map-pin')}</span>
            <div><small>Walk in</small><strong>Mallapur, Hyderabad</strong><p>${escapeHtml(s.addressLine1)}, ${escapeHtml(s.addressLine2)}</p></div>
            ${icon('arrow-up-right')}
          </a>
        </div>

        <div class="hours-card reveal">
          <h3>${icon('clock')} Clinic hours</h3>
          <dl>
            <div><dt>Monday – Saturday</dt><dd>9:30 AM – 8:30 PM</dd></div>
            <div><dt>Sunday</dt><dd>10:00 AM – 1:00 PM <small>(by appointment)</small></dd></div>
            <div class="hours-note"><dt>Lunch break</dt><dd>2:00 PM – 3:00 PM <small>(phone lines open)</small></dd></div>
          </dl>
          <p class="hours-tip">${icon('sparkle')} <span>Dental emergency? Call us first thing in the morning — same-day slots are kept aside every day.</span></p>
        </div>
      </div>

      <div class="form-card reveal" style="--d:100ms">
        <div class="form-card-head">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Send a message</p>
          <h2 class="display">Tell us what's going on.</h2>
          <p>We usually reply within one working day. For dental pain or a broken tooth, please call or WhatsApp instead — it is much faster.</p>
        </div>
        <form id="contactForm" class="form" novalidate>
          <div class="field hp-field" aria-hidden="true">
            <label for="cWebsite">Leave this empty</label>
            <input id="cWebsite" name="website" type="text" tabindex="-1" autocomplete="off">
          </div>
          <div class="form-grid">
            <div class="field">
              <label for="cName">Your name <span aria-hidden="true">*</span></label>
              <input id="cName" name="name" type="text" autocomplete="name" placeholder="e.g. Sravani Reddy" required maxlength="80">
              <small class="field-error" data-error-for="name"></small>
            </div>
            <div class="field">
              <label for="cPhone">Mobile number <span aria-hidden="true">*</span></label>
              <input id="cPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="10-digit mobile number" required maxlength="14">
              <small class="field-error" data-error-for="phone"></small>
            </div>
            <div class="field">
              <label for="cEmail">Email <small>(optional)</small></label>
              <input id="cEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="120">
              <small class="field-error" data-error-for="email"></small>
            </div>
            <div class="field">
              <label for="cSubject">What is this about?</label>
              <select id="cSubject" name="subject">
                <option>General enquiry</option>
                <option>Appointments &amp; booking</option>
                <option>Treatment question</option>
                <option>Billing &amp; insurance</option>
                <option>Feedback or complaint</option>
              </select>
              <small class="field-error" data-error-for="subject"></small>
            </div>
            <div class="field field-full">
              <label for="cMessage">Your message <span aria-hidden="true">*</span></label>
              <textarea id="cMessage" name="message" rows="5" maxlength="1500" placeholder="Tell us briefly what you need — e.g. “I have pain in my lower right molar since 3 days. Can I get a check-up tomorrow evening?”" required></textarea>
              <small class="field-error" data-error-for="message"></small>
            </div>
          </div>
          <p class="field-error" data-error-for="form"></p>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary btn-lg" id="contactSubmit">Send message ${icon('arrow-right')}</button>
            <span class="form-secure">${icon('lock')} Your details stay with the clinic. No spam, ever.</span>
          </div>
        </form>
        <div class="form-success" id="contactSuccess" hidden>
          <span class="success-mark">${icon('check')}</span>
          <h3>Message sent — thank you!</h3>
          <p>We have received your note and will get back to you on the number you shared, usually within one working day.</p>
          <div class="success-actions">
            <a class="btn btn-whatsapp" data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')} Need a faster reply? WhatsApp us</a>
            <button type="button" class="btn btn-outline" id="contactReset">Send another message</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section contact-map-section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Getting here',
        title: 'Above Achireddy Sweet House, beside the <em>Indian Oil pump.</em>',
        text: 'Look for the Indian Oil petrol pump on the Mallapur main road — we are on the floor above the sweet shop right next to it. Parking is available on the street in front.',
      })}
      <div class="map-card map-card-wide reveal">
        ${mapEmbed(s)}
        <div class="map-label map-label-static">
          <span class="map-label-icon">${icon('tooth')}</span>
          <span><strong>${escapeHtml(s.clinicName)}</strong><small>${escapeHtml(s.addressLine1)}, ${escapeHtml(s.addressLine2)}, ${escapeHtml(s.city)} ${escapeHtml(s.pincode)}</small></span>
        </div>
      </div>
    </div>
  </section>

  ${ctaBand(db, { title: 'In pain right now? Do not wait for a form.', text: 'Call the clinic or send a WhatsApp message with your name and symptoms. We keep same-day slots for dental emergencies.' })}`;

  return layout({
    db,
    title: 'Contact Us & Directions — Khushi Dental Clinic, Mallapur',
    description: 'Contact Khushi Dental Clinic, Mallapur, Hyderabad. Call 99850 43999, WhatsApp us, or visit above Achireddy Sweet House beside Indian Oil petrol pump, Mallapur 500076.',
    active: 'contact',
    origin,
    path: '/contact',
    body,
    scripts: ['/js/contact.js'],
  });
}

// ---------------------------------------------------------------------------
// Booking page
// ---------------------------------------------------------------------------
export function renderBook({ db, origin = '', prefill = {} }) {
  const s = db.settings;
  const services = db.services.filter((x) => x.active);
  const waMsg = 'Hi Khushi Dental Clinic, I would like to book an appointment.\nName:\nTreatment:\nPreferred date & time:';

  const bookingData = {
    today: todayIST(),
    prefill: {
      treatment: prefill.treatment || '',
      doctor: prefill.doctor || '',
      date: prefill.date || '',
      time: prefill.time || '',
    },
    doctors: db.doctors.map((d) => ({ id: d.id, name: d.name })),
    services: services.map((sv) => ({ id: sv.id, slug: sv.slug, name: sv.name, priceFrom: sv.priceFrom, priceNote: sv.priceNote, duration: sv.duration })),
    phone: s.phonePrimary,
  };

  const bookingFaq = [
    { q: 'Do I need to pay anything to book online?', a: 'No. Booking online only reserves a slot. You pay the ₹500 consultation fee at the clinic, and it is adjusted against your treatment if you start within 30 days.' },
    { q: 'How do I reschedule or cancel?', a: 'Call or WhatsApp us with your booking reference at least 4 hours before your slot and we will move it free of charge. The earlier you tell us, the easier it is to give the slot to someone in pain.' },
    { q: 'What should I bring to my first visit?', a: 'Any previous X-rays or treatment reports, a list of medicines you take regularly, and your insurance card if you plan to claim reimbursement. That is all — we take care of the rest.' },
    { q: 'Can I book for my child or a parent?', a: 'Yes. Enter the patient’s name and a mobile number we can reach, and mention in the notes if a parent or attendant will accompany them.' },
  ];

  const body = `
  ${pageHero({
    eyebrow: 'Appointments',
    title: 'Book in under a minute. We’ll confirm on <em>WhatsApp.</em>',
    intro: 'Choose a treatment, pick a slot that suits you, and leave the rest to us. No online payment, no long forms — and a booking reference the moment you confirm.',
    crumbs: [['Home', '/'], ['Book an appointment', null]],
  })}

  <section class="section booking-section">
    <div class="container booking-layout" id="bookingLayout">
      <div class="booking-card reveal">
        <form id="bookingForm" novalidate>
          <div class="hp-field" aria-hidden="true">
            <label for="bWebsite">Leave this empty</label>
            <input id="bWebsite" name="website" type="text" tabindex="-1" autocomplete="off">
          </div>
          <ol class="booking-steps" aria-label="Booking progress">
            <li data-step-indicator="1" class="is-active" aria-current="step"><span>1</span><div><small>Step one</small><strong>Treatment</strong></div></li>
            <li data-step-indicator="2"><span>2</span><div><small>Step two</small><strong>Date &amp; time</strong></div></li>
            <li data-step-indicator="3"><span>3</span><div><small>Step three</small><strong>Your details</strong></div></li>
          </ol>

          <fieldset class="booking-step is-active" data-step="1">
            <legend class="step-legend">What brings you in?</legend>
            <p class="step-hint">Pick the closest match — if you are unsure, choose “Preventive Dentistry / Check-up”. We will confirm everything at the clinic.</p>
            <div class="treatment-grid" role="radiogroup" aria-label="Choose a treatment">
              ${services
                .map(
                  (sv) => `<label class="treatment-option">
                    <input type="radio" name="treatmentId" value="${escapeHtml(sv.id)}">
                    <span class="treatment-card">
                      <span class="treatment-icon">${icon(sv.icon)}</span>
                      <span class="treatment-info"><strong>${escapeHtml(sv.name)}</strong><small>${escapeHtml(sv.duration)} · from ${formatINR(sv.priceFrom)}</small></span>
                      <span class="treatment-check" aria-hidden="true">${icon('check')}</span>
                    </span>
                  </label>`,
                )
                .join('')}
            </div>
            <p class="field-error" data-error-for="treatmentId"></p>

            <div class="dentist-block">
              <h3>Prefer a particular dentist? <small>Optional</small></h3>
              <div class="dentist-options" role="radiogroup" aria-label="Choose a dentist">
                <label class="dentist-pill">
                  <input type="radio" name="doctorId" value="any" checked>
                  <span class="dentist-pill-card"><span class="dentist-pill-avatar">${icon('users')}</span><span><strong>First available</strong><small>Usually the fastest slot</small></span></span>
                </label>
                ${db.doctors
                  .map(
                    (d) => `<label class="dentist-pill">
                      <input type="radio" name="doctorId" value="${escapeHtml(d.id)}">
                      <span class="dentist-pill-card"><span class="dentist-pill-avatar">${escapeHtml(d.name.replace('Dr. ', '').split(' ').map((w) => w[0]).slice(0, 2).join(''))}</span><span><strong>${escapeHtml(d.name)}</strong><small>${escapeHtml((d.focus || [])[0] || d.role)}</small></span></span>
                    </label>`,
                  )
                  .join('')}
              </div>
            </div>

            <div class="step-actions">
              <button type="button" class="btn btn-primary btn-lg" data-booking-next="2">Continue to date &amp; time ${icon('arrow-right')}</button>
            </div>
          </fieldset>

          <fieldset class="booking-step" data-step="2">
            <legend class="step-legend">When works for you?</legend>
            <p class="step-hint">Each slot is 30 minutes. Open Monday–Saturday 10 AM–8 PM (lunch 2–3 PM) and Sunday mornings 10 AM–1 PM.</p>
            <div class="date-strip" id="dateStrip" role="radiogroup" aria-label="Choose a date"></div>
            <p class="field-error" data-error-for="date"></p>
            <div class="slots-head">
              <h3>Available times <span id="slotDateLabel"></span></h3>
              <span class="slots-legend"><i></i> Open <i class="off"></i> Taken</span>
            </div>
            <div class="slots-wrap" id="slotsWrap" aria-live="polite">
              <p class="slots-placeholder">Choose a date above to see open slots.</p>
            </div>
            <p class="field-error" data-error-for="time"></p>
            <div class="step-actions step-actions-split">
              <button type="button" class="btn btn-ghost" data-booking-back="1">${icon('arrow-left')} Back</button>
              <button type="button" class="btn btn-primary btn-lg" data-booking-next="3">Continue to your details ${icon('arrow-right')}</button>
            </div>
          </fieldset>

          <fieldset class="booking-step" data-step="3">
            <legend class="step-legend">Almost done — who are we expecting?</legend>
            <div class="form-grid">
              <div class="field">
                <label for="bName">Full name <span aria-hidden="true">*</span></label>
                <input id="bName" name="name" type="text" autocomplete="name" placeholder="e.g. Sravani Reddy" required maxlength="80">
                <small class="field-error" data-error-for="name"></small>
              </div>
              <div class="field">
                <label for="bPhone">Mobile number <span aria-hidden="true">*</span></label>
                <div class="input-prefix"><span>+91</span><input id="bPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="99850 43999" required maxlength="14"></div>
                <small class="field-error" data-error-for="phone"></small>
              </div>
              <div class="field field-full">
                <label for="bEmail">Email <small>(optional — for a written confirmation)</small></label>
                <input id="bEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="120">
                <small class="field-error" data-error-for="email"></small>
              </div>
              <div class="field field-full">
                <label for="bNotes">Anything we should know? <small>(optional)</small></label>
                <textarea id="bNotes" name="notes" rows="3" maxlength="500" placeholder="e.g. Pain in the lower right tooth for 3 days, or: I am nervous about injections."></textarea>
                <small class="field-error" data-error-for="notes"></small>
              </div>
            </div>
            <label class="checkbox consent">
              <input type="checkbox" id="bConsent" name="consent" checked>
              <span>It’s okay to contact me on WhatsApp or phone about this appointment.</span>
            </label>
            <p class="field-error" data-error-for="form"></p>
            <div class="step-actions step-actions-split">
              <button type="button" class="btn btn-ghost" data-booking-back="2">${icon('arrow-left')} Back</button>
              <button type="submit" class="btn btn-primary btn-lg" id="bookingSubmit">${icon('calendar')} <span>Confirm appointment</span></button>
            </div>
            <p class="booking-fineprint">${icon('lock')} No payment needed now. Your slot is held the moment you confirm, and our team will WhatsApp you to verify.</p>
          </fieldset>
        </form>

        <div class="booking-success" id="bookingSuccess" hidden>
          <span class="success-mark">${icon('check')}</span>
          <p class="eyebrow"><span class="eyebrow-dot"></span>Appointment requested</p>
          <h2 class="display">You’re booked, <span data-success="firstName"></span>!</h2>
          <p class="lead">We’ve saved your slot and sent a reference. Our team will confirm on WhatsApp shortly — usually within a few minutes during clinic hours.</p>
          <div class="success-ref"><small>Booking reference</small><strong data-success="ref"></strong></div>
          <dl class="success-details">
            <div><dt>Treatment</dt><dd data-success="treatment"></dd></div>
            <div><dt>Dentist</dt><dd data-success="dentist"></dd></div>
            <div><dt>Date</dt><dd data-success="date"></dd></div>
            <div><dt>Time</dt><dd data-success="time"></dd></div>
            <div><dt>Name</dt><dd data-success="name"></dd></div>
            <div><dt>Mobile</dt><dd data-success="phone"></dd></div>
          </dl>
          <div class="success-actions">
            <a class="btn btn-whatsapp btn-lg" id="successWa" href="#" target="_blank" rel="noopener">${icon('whatsapp')} Send booking details on WhatsApp</a>
            <a class="btn btn-outline btn-lg" href="/">Back to home</a>
            <button type="button" class="btn btn-ghost btn-lg" id="bookAnother">Book another appointment</button>
          </div>
          <p class="booking-fineprint">Need to change something? Call <a href="${telLink(s.phonePrimary)}">${formatPhoneDisplay(s.phonePrimary)}</a> or WhatsApp us with reference <strong data-success="ref"></strong>.</p>
        </div>
      </div>

      <aside class="booking-aside" aria-label="Booking summary">
        <div class="summary-card reveal">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Your appointment</p>
          <h3 class="summary-title">Booking summary</h3>
          <dl class="summary-list">
            <div><dt>Treatment</dt><dd data-summary="treatment">Not chosen yet</dd></div>
            <div><dt>Dentist</dt><dd data-summary="dentist">First available</dd></div>
            <div><dt>Date</dt><dd data-summary="date">Not chosen yet</dd></div>
            <div><dt>Time</dt><dd data-summary="time">Not chosen yet</dd></div>
          </dl>
          <div class="summary-price"><span>Estimated from</span><strong data-summary="price">—</strong><small data-summary="priceNote">Choose a treatment to see the starting price</small></div>
          <div class="summary-trust">
            <p>${icon('check')} Instant booking reference</p>
            <p>${icon('check')} Free reschedule — just call or WhatsApp</p>
            <p>${icon('check')} ₹500 consultation adjusted against treatment</p>
          </div>
        </div>
        <div class="wa-card reveal" style="--d:80ms">
          <span class="wa-card-icon">${icon('whatsapp')}</span>
          <div><strong>Prefer WhatsApp?</strong><p>Send your name, treatment and preferred time — we will do the rest.</p></div>
          <a class="btn btn-whatsapp" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">Open WhatsApp ${icon('arrow-up-right')}</a>
        </div>
        <a class="call-card reveal" style="--d:140ms" href="${telLink(s.phonePrimary)}">
          <span class="call-card-icon">${icon('phone')}</span>
          <div><small>Rather talk to someone?</small><strong>${formatPhoneDisplay(s.phonePrimary)}</strong></div>
          ${icon('arrow-up-right')}
        </a>
      </aside>
    </div>
  </section>

  <section class="section booking-info">
    <div class="container">
      ${sectionHead({
        eyebrow: 'After you book',
        title: 'What happens next, <em>and what to bring.</em>',
      })}
      <ol class="visit-steps visit-steps-three">
        <li class="visit-step reveal">
          <span class="visit-num">01</span>
          <span class="visit-icon">${icon('whatsapp')}</span>
          <h3>We confirm on WhatsApp</h3>
          <p>Our front desk checks the slot and messages you a confirmation — usually within a few minutes during clinic hours. Your reference number stays the same.</p>
          <span class="visit-tag">Within minutes</span>
        </li>
        <li class="visit-step reveal" style="--d:90ms">
          <span class="visit-num">02</span>
          <span class="visit-icon">${icon('calendar')}</span>
          <h3>We send a reminder</h3>
          <p>A reminder arrives 24 hours and 2 hours before your appointment. Need to move it? Reply to that message — rescheduling is free.</p>
          <span class="visit-tag">24h &amp; 2h before</span>
        </li>
        <li class="visit-step reveal" style="--d:180ms">
          <span class="visit-num">03</span>
          <span class="visit-icon">${icon('smile')}</span>
          <h3>You arrive. We listen.</h3>
          <p>Bring any old X-rays and a list of medicines you take. Come 10 minutes early for your first visit so we can update your details without rushing.</p>
          <span class="visit-tag">10 min early</span>
        </li>
      </ol>
    </div>
  </section>

  <section class="section faq-section faq-section-tight">
    <div class="container faq-grid">
      <div class="faq-intro">
        <p class="eyebrow reveal"><span class="eyebrow-dot"></span>Booking questions</p>
        <h2 class="display reveal" style="--d:60ms">A few things people ask <em>before booking.</em></h2>
        <p class="lead reveal" style="--d:120ms">Anything else? WhatsApp us — a real person from the clinic replies, usually within minutes during clinic hours.</p>
        <a class="btn btn-whatsapp reveal" style="--d:160ms; margin-top: 8px" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
      </div>
      <div class="faq-wrap reveal" style="--d:100ms">
        ${faqList(bookingFaq, 'book-faq')}
      </div>
    </div>
  </section>

  <script type="application/json" id="bookingData">${safeJson(bookingData)}</script>`;

  return layout({
    db,
    title: 'Book an Appointment Online or on WhatsApp — Mallapur, Hyderabad',
    description: 'Book a dental appointment at Khushi Dental Clinic, Mallapur in under a minute. Choose your treatment, pick a real-time slot and get an instant booking reference.',
    active: 'book',
    origin,
    path: '/book',
    body,
    scripts: ['/js/booking.js'],
    noindex: false,
  });
}
