import { icon } from './icons.js';
import { DEFAULT_WA_MESSAGE, ctaBand, layout, pageHero, telLink, waLink } from './layout.js';
import { faqList, mapEmbed, sectionHead } from './components.js';
import { addDays, escapeHtml, formatPhoneDisplay, PREFERRED_TIMES, todayIST } from '../lib/util.js';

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
  const otherPhones = [s.phoneSecondary, s.phoneTertiary].filter(Boolean);

  const body = `
  ${pageHero({
    eyebrow: 'Contact us',
    title: 'Contact Khushi Dental Clinic',
    intro: 'Call, WhatsApp, email or visit us in Mallapur, Hyderabad. Clinic timings and availability are [to be confirmed] — please contact us to ask.',
    crumbs: [['Home', '/'], ['Contact', null]],
  })}

  <section class="section contact-section">
    <div class="container contact-grid">
      <div class="contact-info">
        <div class="contact-tiles">
          <a class="contact-tile" href="${telLink(s.phonePrimary)}">
            <span class="contact-tile-icon">${icon('phone')}</span>
            <div>
              <small>Call the clinic</small>
              <strong>${formatPhoneDisplay(s.phonePrimary)}</strong>
              <p>${otherPhones.length ? `Also: ${otherPhones.map((p) => formatPhoneDisplay(p)).join(' · ')}` : 'Phone numbers'}</p>
            </div>
            ${icon('arrow-up-right')}
          </a>
          <a class="contact-tile" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">
            <span class="contact-tile-icon">${icon('whatsapp')}</span>
            <div>
              <small>WhatsApp</small>
              <strong>Message ${formatPhoneDisplay(s.phonePrimary)}</strong>
              <p>Ask a question or request an appointment</p>
            </div>
            ${icon('arrow-up-right')}
          </a>
          <a class="contact-tile contact-tile-wide" href="mailto:${escapeHtml(s.email)}">
            <span class="contact-tile-icon">${icon('mail')}</span>
            <div>
              <small>Email us</small>
              <strong>${escapeHtml(s.email)}</strong>
              <p>Send your question by email</p>
            </div>
            ${icon('arrow-up-right')}
          </a>
          <a class="contact-tile contact-tile-wide" href="${directions}" target="_blank" rel="noopener">
            <span class="contact-tile-icon">${icon('map-pin')}</span>
            <div>
              <small>Visit us</small>
              <strong>Mallapur, Hyderabad</strong>
              <p>${escapeHtml(s.addressLine1)}, ${escapeHtml(s.addressLine2)}</p>
            </div>
            ${icon('arrow-up-right')}
          </a>
        </div>

        <div class="hours-card">
          <h3>${icon('clock')} Clinic timings</h3>
          <dl>
            <div><dt>Monday – Saturday</dt><dd>[to be confirmed]</dd></div>
            <div><dt>Sunday</dt><dd>[to be confirmed]</dd></div>
          </dl>
          <p class="hours-tip">${icon('clock')} <span>Clinic timings and availability are [to be confirmed]. Please call or WhatsApp the clinic to ask.</span></p>
        </div>
      </div>

      <div class="form-card">
        <div class="form-card-head">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Send a message</p>
          <h2>How can we help?</h2>
          <p>Share your question and the clinic will get back to you. For urgent dental concerns, please call or WhatsApp the clinic instead.</p>
        </div>
        <form id="contactForm" class="form" novalidate>
          <div class="field hp-field" aria-hidden="true">
            <label for="cWebsite">Leave this empty</label>
            <input id="cWebsite" name="website" type="text" tabindex="-1" autocomplete="off">
          </div>
          <div class="form-grid">
            <div class="field">
              <label for="cName">Your name <span aria-hidden="true">*</span></label>
              <input id="cName" name="name" type="text" autocomplete="name" placeholder="Your full name" required maxlength="80">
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
                <option>Billing question</option>
                <option>Feedback or complaint</option>
              </select>
              <small class="field-error" data-error-for="subject"></small>
            </div>
            <div class="field field-full">
              <label for="cMessage">Your message <span aria-hidden="true">*</span></label>
              <textarea id="cMessage" name="message" rows="5" maxlength="1500" placeholder="Tell us briefly what you would like to ask." required></textarea>
              <small class="field-error" data-error-for="message"></small>
            </div>
          </div>
          <p class="field-error" data-error-for="form"></p>
          <div class="form-actions">
            <button type="submit" class="btn btn-lg" id="contactSubmit">Send message ${icon('arrow-right')}</button>
            <span class="form-secure">${icon('lock')} Your details are sent to the clinic only.</span>
          </div>
        </form>
        <div class="form-success" id="contactSuccess" hidden>
          <span class="success-mark">${icon('check')}</span>
          <h3>Message sent — thank you!</h3>
          <p>We have received your message. The clinic will get back to you using the details you shared.</p>
          <div class="success-actions">
            <a class="btn" data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')} Message us on WhatsApp</a>
            <button type="button" class="btn" id="contactReset">Send another message</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section contact-map-section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Getting here',
        title: 'Above Achireddy Sweet House, beside the Indian Oil petrol pump',
        text: 'Find us at #3-4-98/231/A, above Achireddy Sweet House, beside the Indian Oil petrol pump, Mallapur, Hyderabad 500076.',
      })}
      <div class="map-card map-card-wide">
        ${mapEmbed(s)}
        <span class="map-label map-label-static">
          <span class="map-label-icon">${icon('tooth')}</span>
          <span><strong>${escapeHtml(s.clinicName)}</strong><small>${escapeHtml(s.addressLine1)}, ${escapeHtml(s.addressLine2)}, ${escapeHtml(s.city)} ${escapeHtml(s.pincode)}</small></span>
        </span>
      </div>
    </div>
  </section>

  ${ctaBand(db, { title: 'In pain or need to speak to someone?', text: 'Call or WhatsApp the clinic. Clinic timings and availability are [to be confirmed].' })}`;

  return layout({
    db,
    title: 'Contact Us & Directions — Khushi Dental Clinic, Mallapur',
    description: `Contact Khushi Dental Clinic, Mallapur, Hyderabad. Call ${formatPhoneDisplay(s.phonePrimary)}, WhatsApp us, or visit above Achireddy Sweet House beside the Indian Oil petrol pump, Mallapur 500076.`,
    active: 'contact',
    origin,
    path: '/contact',
    body,
    scripts: ['/js/contact.js'],
  });
}

// ---------------------------------------------------------------------------
// Appointment request page
// ---------------------------------------------------------------------------
export function renderBook({ db, origin = '', prefill = {} }) {
  const s = db.settings;
  const services = db.services.filter((x) => x.active);
  const today = todayIST();
  const maxDate = addDays(today, 59);
  const waMsg = 'Hi Khushi Dental Clinic, I would like to request an appointment.\nName:\nTreatment:\nPreferred date & time:';

  const preTreatment = services.some((sv) => sv.id === prefill.treatment) ? prefill.treatment : '';
  const preDate = /^\d{4}-\d{2}-\d{2}$/.test(prefill.date || '') && prefill.date >= today && prefill.date <= maxDate ? prefill.date : '';
  const preTime = PREFERRED_TIMES.includes(prefill.time) ? prefill.time : 'Any time';

  const bookingData = {
    today,
    maxDate,
    phone: s.phonePrimary,
    preferredTimes: PREFERRED_TIMES,
    prefill: { treatment: preTreatment, date: preDate, time: preTime },
  };

  const bookingFaq = [
    {
      q: 'Do I need to pay anything to request an appointment?',
      a: 'No payment is collected on this website. Treatment prices and consultation fees are [to be confirmed]. Please contact the clinic to ask.',
    },
    {
      q: 'How do I change or cancel my request?',
      a: 'Call or WhatsApp the clinic with your reference number. Rescheduling and cancellation terms are [to be confirmed].',
    },
    {
      q: 'What are the clinic timings?',
      a: 'Clinic timings are [to be confirmed]. The clinic will contact you to confirm your appointment date and time.',
    },
    {
      q: 'Can I request an appointment for someone else?',
      a: 'Yes. Enter the patient’s name and a phone number where you can be reached, and add any details in the notes.',
    },
  ];

  const body = `
  ${pageHero({
    eyebrow: 'Appointments',
    title: 'Request an appointment',
    intro: 'Choose a treatment, your preferred date and time of day, and share your details. The clinic will contact you to confirm. Clinic timings and availability are [to be confirmed].',
    crumbs: [['Home', '/'], ['Request an appointment', null]],
  })}

  <section class="section booking-section">
    <div class="container booking-layout" id="bookingLayout">
      <div class="booking-card">
        <form id="bookingForm" class="form" novalidate>
          <div class="hp-field" aria-hidden="true">
            <label for="bWebsite">Leave this empty</label>
            <input id="bWebsite" name="website" type="text" tabindex="-1" autocomplete="off">
          </div>
          <div class="form-grid">
            <div class="field field-full">
              <label for="bTreatment">Treatment <span aria-hidden="true">*</span></label>
              <select id="bTreatment" name="treatmentId" required>
                <option value="">Select a treatment</option>
                ${services
                  .map(
                    (sv) => `<option value="${escapeHtml(sv.id)}"${sv.id === preTreatment ? ' selected' : ''}>${escapeHtml(sv.name)}</option>`,
                  )
                  .join('')}
              </select>
              <small class="field-error" data-error-for="treatmentId"></small>
            </div>
            <div class="field">
              <label for="bDate">Preferred date <span aria-hidden="true">*</span></label>
              <input id="bDate" name="date" type="date" min="${today}" max="${maxDate}" value="${escapeHtml(preDate)}" required>
              <small class="field-error" data-error-for="date"></small>
            </div>
            <div class="field">
              <label for="bTime">Preferred time of day <span aria-hidden="true">*</span></label>
              <select id="bTime" name="preferredTime" required>
                ${PREFERRED_TIMES.map(
                  (t) => `<option value="${escapeHtml(t)}"${t === preTime ? ' selected' : ''}>${escapeHtml(t)}</option>`,
                ).join('')}
              </select>
              <small class="field-error" data-error-for="preferredTime"></small>
            </div>
            <div class="field">
              <label for="bName">Full name <span aria-hidden="true">*</span></label>
              <input id="bName" name="name" type="text" autocomplete="name" placeholder="Your full name" required maxlength="80">
              <small class="field-error" data-error-for="name"></small>
            </div>
            <div class="field">
              <label for="bPhone">Mobile number <span aria-hidden="true">*</span></label>
              <input id="bPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="10-digit mobile number" required maxlength="14">
              <small class="field-error" data-error-for="phone"></small>
            </div>
            <div class="field field-full">
              <label for="bEmail">Email <small>(optional)</small></label>
              <input id="bEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="120">
              <small class="field-error" data-error-for="email"></small>
            </div>
            <div class="field field-full">
              <label for="bNotes">Anything the clinic should know? <small>(optional)</small></label>
              <textarea id="bNotes" name="notes" rows="3" maxlength="500" placeholder="Add any details about your request."></textarea>
              <small class="field-error" data-error-for="notes"></small>
            </div>
          </div>
          <label class="checkbox consent" for="bConsent">
            <input type="checkbox" id="bConsent" name="consent" required>
            <span>It is okay to contact me by phone, WhatsApp or email about this appointment request.</span>
          </label>
          <p class="field-error" data-error-for="form"></p>
          <div class="form-actions">
            <button type="submit" class="btn btn-lg" id="bookingSubmit">${icon('calendar')} <span>Send appointment request</span></button>
            <span class="form-secure">${icon('lock')} No payment is collected on this website.</span>
          </div>
        </form>

        <div class="booking-success" id="bookingSuccess" hidden>
          <span class="success-mark">${icon('check')}</span>
          <p class="eyebrow"><span class="eyebrow-dot"></span>Appointment request sent</p>
          <h2>Thank you, <span data-success="firstName"></span>!</h2>
          <p class="lead">Your request has been saved. The clinic will contact you using the details you shared. Clinic timings and availability are [to be confirmed].</p>
          <div class="success-ref"><small>Reference</small><strong data-success="ref"></strong></div>
          <dl class="success-details">
            <div><dt>Treatment</dt><dd data-success="treatment"></dd></div>
            <div><dt>Preferred date</dt><dd data-success="date"></dd></div>
            <div><dt>Preferred time</dt><dd data-success="time"></dd></div>
            <div><dt>Name</dt><dd data-success="name"></dd></div>
            <div><dt>Mobile</dt><dd data-success="phone"></dd></div>
          </dl>
          <div class="success-actions">
            <a class="btn btn-lg" id="successWa" href="#" target="_blank" rel="noopener">${icon('whatsapp')} Send details on WhatsApp</a>
            <a class="btn btn-lg" href="/">Back to home</a>
            <button type="button" class="btn" id="bookAnother">Send another request</button>
          </div>
          <p class="booking-fineprint">Need to change something? Call <a href="${telLink(s.phonePrimary)}">${formatPhoneDisplay(s.phonePrimary)}</a> or WhatsApp the clinic with reference <strong data-success="ref"></strong>.</p>
        </div>
      </div>

      <aside class="booking-aside" aria-label="Appointment request information">
        <div class="aside-card">
          <p class="eyebrow"><span class="eyebrow-dot"></span>What happens next</p>
          <h2>How appointment requests work</h2>
          <ol class="steps-list">
            <li>
              <span class="step-num">1</span>
              <div><h3>Send your request</h3><p>Share the treatment, preferred date and time of day, and your contact details.</p></div>
            </li>
            <li>
              <span class="step-num">2</span>
              <div><h3>The clinic contacts you</h3><p>The clinic team will get in touch to confirm your appointment and answer questions.</p></div>
            </li>
            <li>
              <span class="step-num">3</span>
              <div><h3>Confirm the details</h3><p>Clinic timings, availability, prices and dentist details are [to be confirmed] until the clinic confirms them with you.</p></div>
            </li>
          </ol>
        </div>
        <div class="aside-card">
          <h3>Prefer to call or WhatsApp?</h3>
          <p>Share your name, treatment and preferred date and time of day, and the clinic will help you with your request.</p>
          <a class="btn" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Message on WhatsApp ${icon('arrow-up-right')}</a>
          <a class="aside-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Call ${formatPhoneDisplay(s.phonePrimary)}</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="section faq-section">
    <div class="container faq-grid">
      <div class="faq-intro">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Before you request</p>
        <h2>Appointment request questions</h2>
        <p class="lead">Anything else? Call or WhatsApp the clinic and we will help.</p>
        <a class="btn" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
      </div>
      <div class="faq-wrap">
        ${faqList(bookingFaq, 'book-faq')}
      </div>
    </div>
  </section>

  ${ctaBand(db, { title: 'Need help with your request?', text: 'Call or WhatsApp the clinic and share your preferred date and treatment.' })}

  <script type="application/json" id="bookingData">${safeJson(bookingData)}</script>`;

  return layout({
    db,
    title: 'Request an Appointment — Khushi Dental Clinic, Mallapur, Hyderabad',
    description: `Request an appointment at Khushi Dental Clinic, Mallapur, Hyderabad. Choose a treatment, preferred date and time of day. Clinic timings and prices: [to be confirmed].`,
    active: 'book',
    origin,
    path: '/book',
    body,
    scripts: ['/js/booking.js'],
  });
}
