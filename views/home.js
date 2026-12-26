import { icon } from './icons.js';
import { DEFAULT_WA_MESSAGE, ctaBand, layout, telLink, waLink } from './layout.js';
import { costRow, doctorCard, doctorTeamAside, faqList, mapShowcase, sectionHead, serviceCard } from './components.js';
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

const MARQUEE_ITEMS = [
  'Gentle dental care',
  'Mallapur, Hyderabad',
  'Appointments by request',
  'Call or WhatsApp',
  'Your comfort matters',
];

function marquee() {
  const run = MARQUEE_ITEMS.map(
    (text) => `<span>${escapeHtml(text)}</span><i aria-hidden="true">${icon('tooth')}</i>`,
  ).join('');
  return `<div class="marquee" aria-hidden="true">
    <div class="marquee-track">${run}${run}</div>
  </div>`;
}

export function renderHome({ db, origin = '' }) {
  const s = db.settings;
  const activeServices = db.services.filter((x) => x.active);
  const featured = activeServices.filter((x) => x.featured);
  const homeServices = [...featured];
  activeServices.forEach((sv) => {
    if (homeServices.length < 8 && !homeServices.includes(sv)) homeServices.push(sv);
  });
  const hourPlaceholder = s.hoursWeekday || '[to be confirmed]';
  const primaryPhone = formatPhoneDisplay(s.phonePrimary);
  const doctors = Array.isArray(db.doctors) ? db.doctors : [];
  const costServices = activeServices.slice(0, 6);
  const askCostMsg = 'Hi Khushi Dental Clinic, I would like to ask about treatment costs.';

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
    <div class="hero-texture" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Khushi Dental Clinic · Mallapur, Hyderabad</p>
        <h1 class="hero-title">A healthier smile starts with <em>gentle dental care</em></h1>
        <p class="lead">Khushi Dental Clinic is in Mallapur, Hyderabad. Call, WhatsApp or send an appointment request online — tell us what you need and the clinic team will help you with the next step.</p>
        <div class="hero-actions">
          <a class="btn btn-gold btn-lg" data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp us</a>
          <a class="btn btn-ghost btn-lg" href="/book">${icon('calendar')} Request an appointment</a>
          <a class="hero-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Call ${primaryPhone}</a>
        </div>
        <div class="placeholder-note placeholder-note-dark">
          <p><strong>Please note:</strong> clinic timings, availability, dentist names and qualifications, and treatment prices are [to be confirmed].</p>
        </div>
      </div>

      <div class="hero-visual" aria-label="Illustrative dental care images">
        <figure class="hero-photo-main">
          <img src="/images/hero-smile.webp" alt="Illustrative placeholder image — not an actual clinic or patient photo" width="760" height="912" fetchpriority="high">
          <span class="media-tag">Illustrative placeholder</span>
        </figure>
        <figure class="hero-photo-inset">
          <img src="/images/dentist-consult.webp" alt="Illustrative placeholder image — not an actual clinic or patient photo" width="520" height="404" loading="lazy">
          <span class="media-tag">Illustrative</span>
        </figure>

        <div class="hero-seal" aria-hidden="true">
          <svg viewBox="0 0 104 104">
            <defs>
              <path id="heroSealPath" d="M52,52 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"></path>
            </defs>
            <text><textPath href="#heroSealPath" startOffset="0">KHUSHI DENTAL CLINIC · MALLAPUR · </textPath></text>
          </svg>
          <span>${icon('tooth')}</span>
        </div>

        <div class="hero-status-card">
          <div class="status-row"><span class="status-dot" aria-hidden="true"></span><strong>Appointments by request</strong></div>
          <p>Clinic timings: ${escapeHtml(hourPlaceholder)}</p>
          <a href="${telLink(s.phonePrimary)}">Call ${primaryPhone} ${icon('arrow-up-right')}</a>
        </div>

        <a class="hero-slot-card" href="/book">
          <span class="hero-slot-icon">${icon('calendar')}</span>
          <span class="hero-slot-text">
            <small>Online request</small>
            <strong>Request a visit</strong>
          </span>
          <span class="hero-slot-btn">Book ${icon('arrow-up-right')}</span>
        </a>
      </div>
    </div>

    <div class="container">
      <ul class="hero-perks">
        <li>
          <span class="perk-icon">${icon('phone')}</span>
          <div><strong>Call the clinic</strong><small>${primaryPhone}</small></div>
        </li>
        <li>
          <span class="perk-icon">${icon('whatsapp')}</span>
          <div><strong>WhatsApp</strong><small>Message ${primaryPhone}</small></div>
        </li>
        <li>
          <span class="perk-icon">${icon('map-pin')}</span>
          <div><strong>Mallapur, Hyderabad</strong><small>Above Achireddy Sweet House</small></div>
        </li>
        <li>
          <span class="perk-icon">${icon('shield')}</span>
          <div><strong>Appointments by request</strong><small>Timings: [to be confirmed]</small></div>
        </li>
      </ul>
    </div>
  </section>

  ${marquee()}

  <section class="section services-section" id="treatments">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Treatments',
        title: 'Dental treatments at Khushi Dental Clinic',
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

  <section class="section cost-section" id="treatment-costs">
    <div class="container cost-grid">
      <div class="cost-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Treatment costs</p>
        <h2>Clear answers about <em>treatment cost</em></h2>
        <p class="lead">Treatment prices at Khushi Dental Clinic are [to be confirmed]. Tell the clinic which treatment you are considering and ask about the cost involved.</p>
        <ul class="cost-points">
          <li>
            <span class="cost-point-icon">${icon('receipt')}</span>
            <div>
              <strong>Price for each treatment</strong>
              <small>All treatment prices are [to be confirmed] until the clinic shares them.</small>
            </div>
          </li>
          <li>
            <span class="cost-point-icon">${icon('shield')}</span>
            <div>
              <strong>No payment collected online</strong>
              <small>This website only collects appointment requests — no online payment is taken.</small>
            </div>
          </li>
          <li>
            <span class="cost-point-icon">${icon('whatsapp')}</span>
            <div>
              <strong>Ask before you visit</strong>
              <small>Call or WhatsApp the clinic to ask about the treatment you need.</small>
            </div>
          </li>
        </ul>
        <div class="cost-actions">
          <a class="btn btn-gold" data-wa href="${waLink(s, askCostMsg)}" data-wa-msg="${escapeHtml(askCostMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask about cost on WhatsApp</a>
          <a class="btn btn-outline" href="/services">All ${activeServices.length} treatments ${icon('arrow-right')}</a>
        </div>
      </div>

      <div class="cost-panel">
        <div class="cost-panel-head">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot"></span>Price guide</p>
            <h3>Treatment cost overview</h3>
          </div>
          <span class="cost-status">Prices [to be confirmed]</span>
        </div>
        <ul class="cost-list">
          ${costServices.map((svc) => costRow(svc)).join('')}
        </ul>
        <p class="cost-panel-note">${icon('receipt')} <span>Treatment prices and payment options are [to be confirmed]. Contact the clinic for a confirmed answer about the treatment you need.</span></p>
      </div>
    </div>
  </section>

  <section class="story-band">
    <div class="container story-grid">
      <div class="story-media">
        <figure class="story-photo story-photo-main">
          <img class="story-img-main" src="/images/clinic-interior.webp" alt="Illustrative placeholder image — not an actual clinic or patient photo" width="640" height="704" loading="lazy">
          <span class="media-tag">Illustrative placeholder</span>
        </figure>
        <figure class="story-photo story-photo-small">
          <img class="story-img-small" src="/images/treatment-scan.webp" alt="Illustrative placeholder image — not an actual clinic or patient photo" width="560" height="420" loading="lazy">
          <span class="media-tag">Illustrative</span>
        </figure>
      </div>

      <div class="story-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span>About the clinic</p>
        <h2>A neighbourhood dental clinic in <em>Mallapur</em></h2>
        <p>Khushi Dental Clinic is located above Achireddy Sweet House, beside the Indian Oil petrol pump in Mallapur, Hyderabad. Reach us by phone, WhatsApp or the online appointment request form.</p>
        <ul class="check-list">
          <li><span>${icon('check')}</span>Call or WhatsApp ${primaryPhone}</li>
          <li><span>${icon('check')}</span>Visit us at #3-4-98/231/A, Mallapur, Hyderabad 500076</li>
          <li><span>${icon('check')}</span>Send an appointment request online at any time</li>
          <li><span>${icon('check')}</span>Timings, dentist details and prices are [to be confirmed]</li>
        </ul>
        <div class="story-actions">
          <a class="btn btn-gold" href="/about">More about the clinic ${icon('arrow-right')}</a>
          <a class="btn btn-ghost" href="/contact">Contact & directions</a>
        </div>
      </div>
    </div>
  </section>

  ${
    doctors.length
      ? `<section class="section team-section home-team" id="dentists">
          <div class="container">
            ${sectionHead({
              eyebrow: 'Our dentists',
              title: 'Meet the dental team',
              text: 'Dentist names, qualifications and experience are [to be confirmed]. The portraits below are illustrative placeholders — not photos of the clinic’s dentists.',
              linkHref: '/about',
              linkLabel: 'More about the clinic',
            })}
            <div class="team-grid team-grid-with-aside">
              ${doctors.map((doc, i) => doctorCard(doc, i)).join('')}
              ${doctorTeamAside(db)}
            </div>
          </div>
        </section>`
      : ''
  }

  <section class="section steps-section">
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
            <p>Call ${primaryPhone}, message us on WhatsApp, or fill in the online appointment request form.</p>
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
      <div class="steps-actions">
        <a class="btn btn-lg" href="/book">${icon('calendar')} Request an appointment</a>
        <a class="hero-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Or call ${primaryPhone}</a>
      </div>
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
            <div><strong>Ask us on WhatsApp</strong><small>Message ${primaryPhone}</small></div>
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
          <a class="btn btn-outline" href="/contact">Contact page ${icon('arrow-right')}</a>
        </div>
      </div>
      <div class="location-map">
        ${mapShowcase(s)}
      </div>
    </div>
  </section>

  ${ctaBand(db)}`;

  return layout({
    db,
    title: 'Khushi Dental Clinic, Mallapur, Hyderabad',
    description: `Khushi Dental Clinic, Mallapur, Hyderabad. Call or WhatsApp ${primaryPhone} to request an appointment. Clinic timings, dentist details and prices: [to be confirmed].`,
    active: 'home',
    origin,
    path: '/',
    body,
    jsonLd: [faqSchema],
  });
}
