import { icon } from './icons.js';
import { DEFAULT_WA_MESSAGE, ctaBand, layout, telLink, waLink } from './layout.js';
import { faqList, mapEmbed, sectionHead, serviceCard } from './components.js';
import { escapeHtml, formatPhoneDisplay } from '../lib/util.js';

// Confirmed-only answers. Anything unconfirmed stays an explicit placeholder.
const HOME_FAQ = [
  {
    q: 'How do I request an appointment?',
    a: 'Use the appointment request form on this website, message us on WhatsApp, or call 99850 43999. Share your preferred date and time of day and the clinic will contact you.',
  },
  {
    q: 'What are the clinic timings?',
    a: 'Clinic timings are [to be confirmed]. Please call or WhatsApp the clinic to ask about timings and availability.',
  },
  {
    q: 'What will my treatment cost?',
    a: 'Treatment details and prices are [to be confirmed]. Please contact the clinic to ask about the treatment you need.',
  },
  {
    q: 'Who are the dentists at the clinic?',
    a: 'Dentist names, qualifications and experience are [to be confirmed].',
  },
  {
    q: 'Where is Khushi Dental Clinic located?',
    a: 'We are at #3-4-98/231/A, above Achireddy Sweet House, beside the Indian Oil petrol pump, Mallapur, Hyderabad 500076.',
  },
  {
    q: 'Can I contact the clinic on WhatsApp?',
    a: 'Yes. Message us on WhatsApp at 99850 43999 or call the same number.',
  },
];

export function renderHome({ db, origin = '' }) {
  const s = db.settings;
  const activeServices = db.services.filter((x) => x.active);
  const featured = activeServices.filter((x) => x.featured);
  const homeServices = [...featured];
  activeServices.forEach((sv) => {
    if (homeServices.length < 8 && !homeServices.includes(sv)) homeServices.push(sv);
  });
  const hourPlaceholder = s.hoursWeekday || '[to be confirmed]';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const body = `
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Khushi Dental Clinic · Mallapur, Hyderabad</p>
        <h1>Dental care in Mallapur, Hyderabad.</h1>
        <p class="lead">Call, WhatsApp or send an appointment request online. Clinic timings, dentist details and treatment prices are [to be confirmed] — please contact us and we will share what you need to know.</p>
        <div class="hero-actions">
          <a class="btn btn-lg" data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp us</a>
          <a class="btn btn-lg" href="/book">${icon('calendar')} Request an appointment</a>
          <a class="hero-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Call ${formatPhoneDisplay(s.phonePrimary)}</a>
        </div>
        <div class="placeholder-note">
          <p><strong>Please note:</strong> clinic timings, availability, dentist names and qualifications, and treatment prices are [to be confirmed].</p>
        </div>
      </div>

      <aside class="hero-facts" aria-label="Confirmed clinic details">
        <h2>Clinic details</h2>
        <dl class="facts-list">
          <div>
            <dt>Phone</dt>
            <dd><a href="${telLink(s.phonePrimary)}">${formatPhoneDisplay(s.phonePrimary)}</a></dd>
          </div>
          <div>
            <dt>Other numbers</dt>
            <dd>
              <a href="${telLink(s.phoneSecondary)}">${formatPhoneDisplay(s.phoneSecondary)}</a><br>
              <a href="${telLink(s.phoneTertiary)}">${formatPhoneDisplay(s.phoneTertiary)}</a>
            </dd>
          </div>
          <div>
            <dt>WhatsApp</dt>
            <dd><a data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">Message ${formatPhoneDisplay(s.phonePrimary)}</a></dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>${escapeHtml(s.addressLine1)}, ${escapeHtml(s.addressLine2)}, ${escapeHtml(s.city)} ${escapeHtml(s.pincode)}</dd>
          </div>
          <div>
            <dt>Timings</dt>
            <dd>${escapeHtml(hourPlaceholder)}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="section" id="treatments">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Treatments',
        title: 'Treatments at Khushi Dental Clinic',
        text: 'Treatment details and prices are [to be confirmed]. Contact the clinic to ask about any treatment.',
        linkHref: '/services',
        linkLabel: `View all ${activeServices.length} treatments`,
      })}
      <div class="service-grid">
        ${homeServices.map((sv, i) => serviceCard(sv, i)).join('')}
      </div>
      <p class="price-note">All treatment details and prices are [to be confirmed]. <a class="text-link" href="/services">See all ${activeServices.length} treatments ${icon('arrow-right')}</a></p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Appointments',
        title: 'How to request an appointment',
        text: 'Requests are reviewed by the clinic team. Clinic timings and availability are [to be confirmed].',
      })}
      <ol class="steps-list">
        <li>
          <span class="step-num">1</span>
          <div>
            <h3>Contact the clinic</h3>
            <p>Call ${formatPhoneDisplay(s.phonePrimary)}, message us on WhatsApp, or fill in the online appointment request form.</p>
          </div>
        </li>
        <li>
          <span class="step-num">2</span>
          <div>
            <h3>Share your preference</h3>
            <p>Tell us the treatment, your preferred date and whether you prefer morning, afternoon or evening.</p>
          </div>
        </li>
        <li>
          <span class="step-num">3</span>
          <div>
            <h3>The clinic gets back to you</h3>
            <p>The clinic team will contact you to confirm your appointment. Confirmed timings are [to be confirmed].</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section class="section faq-section">
    <div class="container faq-grid">
      <div class="faq-intro">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Questions</p>
        <h2>Questions people ask before getting in touch</h2>
        <p class="lead">If your question is not answered here, call or message the clinic. Anything not yet confirmed is marked [to be confirmed].</p>
        <div class="faq-cta">
          <div class="faq-cta-copy">
            <span class="faq-cta-icon">${icon('whatsapp')}</span>
            <div><strong>Ask us on WhatsApp</strong><small>Message ${formatPhoneDisplay(s.phonePrimary)}</small></div>
          </div>
          <a class="btn" data-wa href="${waLink(s, 'Hi Khushi Dental Clinic, I have a question: ')}" data-wa-msg="Hi Khushi Dental Clinic, I have a question: " target="_blank" rel="noopener">${icon('whatsapp')} Message the clinic ${icon('arrow-up-right')}</a>
        </div>
      </div>
      <div class="faq-wrap">
        ${faqList(HOME_FAQ, 'home-faq')}
      </div>
    </div>
  </section>

  <section class="section location-section" id="location">
    <div class="container location-grid">
      <div class="location-info">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Find us</p>
        <h2>Visit the clinic in Mallapur</h2>
        <p class="lead">We are above Achireddy Sweet House, beside the Indian Oil petrol pump in Mallapur, Hyderabad.</p>
        <ul class="contact-list">
          <li>
            <span class="contact-icon">${icon('map-pin')}</span>
            <div>
              <small>Address</small>
              <p>${escapeHtml(s.addressLine1)}<br>${escapeHtml(s.addressLine2)}, ${escapeHtml(s.city)} ${escapeHtml(s.pincode)}</p>
            </div>
          </li>
          <li>
            <span class="contact-icon">${icon('clock')}</span>
            <div>
              <small>Timings</small>
              <p>[to be confirmed] — please call or WhatsApp to ask.</p>
            </div>
          </li>
          <li>
            <span class="contact-icon">${icon('phone')}</span>
            <div>
              <small>Call or WhatsApp</small>
              <p>
                <a href="${telLink(s.phonePrimary)}">${formatPhoneDisplay(s.phonePrimary)}</a> ·
                <a href="${telLink(s.phoneSecondary)}">${formatPhoneDisplay(s.phoneSecondary)}</a> ·
                <a href="${telLink(s.phoneTertiary)}">${formatPhoneDisplay(s.phoneTertiary)}</a><br>
                <a data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">Message on WhatsApp ${icon('arrow-up-right')}</a>
              </p>
            </div>
          </li>
        </ul>
        <div class="location-actions">
          <a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(s.mapQuery)}">${icon('map-pin')} Get directions</a>
          <a class="btn" href="/contact">Contact page ${icon('arrow-right')}</a>
        </div>
      </div>
      <div class="map-card">
        ${mapEmbed(s)}
        <a class="map-label" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.mapQuery)}">
          <span class="map-label-icon">${icon('tooth')}</span>
          <span><strong>${escapeHtml(s.clinicName)}</strong><small>${escapeHtml(s.addressLine2)}, ${escapeHtml(s.area)}</small></span>
          ${icon('arrow-up-right')}
        </a>
      </div>
    </div>
  </section>

  ${ctaBand(db)}`;

  return layout({
    db,
    title: 'Khushi Dental Clinic, Mallapur, Hyderabad',
    description: `Khushi Dental Clinic, Mallapur, Hyderabad. Call or WhatsApp ${formatPhoneDisplay(s.phonePrimary)} to request an appointment. Clinic timings, dentist details and prices: [to be confirmed].`,
    active: 'home',
    origin,
    path: '/',
    body,
    jsonLd: [faqSchema],
  });
}
