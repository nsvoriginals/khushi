import { icon } from './icons.js';
import { DEFAULT_WA_MESSAGE, ctaBand, hasPublishedPosts, layout, pageHero, telLink, waLink } from './layout.js';
import { costRow, doctorCard, doctorTeamAside, faqList, mapShowcase, sectionHead, serviceCard } from './components.js';
import { escapeHtml, formatPhoneDisplay } from '../lib/util.js';

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
export function renderAbout({ db, origin = '' }) {
  const s = db.settings;
  const doctors = Array.isArray(db.doctors) ? db.doctors : [];
  const activeServices = db.services.filter((x) => x.active);
  const primaryPhone = formatPhoneDisplay(s.phonePrimary);
  const askCostMsg = 'Hi Khushi Dental Clinic, I would like to ask about treatment costs.';
  const doctorCards = doctors.map((doc, i) => doctorCard(doc, i)).join('');

  const body = `
  ${pageHero({
    eyebrow: 'About us',
    title: 'About Khushi Dental Clinic',
    intro: 'Khushi Dental Clinic is a dental clinic in Mallapur, Hyderabad. Call, WhatsApp or send an appointment request online.',
    crumbs: [['Home', '/'], ['About us', null]],
    actions: `<a class="btn btn-gold btn-lg" href="/book">${icon('calendar')} Request an appointment</a>
      <a class="btn btn-ghost btn-lg" href="/contact">Contact & directions</a>`,
  })}

  <section class="section about-story">
    <div class="container about-grid">
      <div class="about-media">
        <figure class="about-img-main">
          <img src="/images/clinic-interior.webp" alt="Illustrative placeholder image — not an actual clinic or patient photo" width="640" height="704" loading="lazy">
          <span class="media-tag">Illustrative placeholder</span>
        </figure>
        <figure class="about-img-small">
          <img src="/images/treatment-scan.webp" alt="Illustrative placeholder image — not an actual clinic or patient photo" width="520" height="390" loading="lazy">
          <span class="media-tag">Illustrative</span>
        </figure>
      </div>

      <div class="about-copy prose">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Clinic information</p>
        <h2>Dental care in <em>Mallapur</em>, Hyderabad</h2>
        <p>Khushi Dental Clinic is located at ${escapeHtml(s.addressLine1)}, ${escapeHtml(s.addressLine2)}, ${escapeHtml(s.city)}, ${escapeHtml(s.state)} ${escapeHtml(s.pincode)}.</p>
        <p>For appointments or questions, call <a href="${telLink(s.phonePrimary)}">${primaryPhone}</a>, message us on WhatsApp, or email <a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a>.</p>
        <p>Clinic timings, availability, dentist names and qualifications, and treatment details and prices are [to be confirmed]. Please contact the clinic and we will share confirmed information.</p>
        <div class="placeholder-note">
          <p><strong>Not yet confirmed:</strong> clinic timings, availability, dentist names and qualifications, and treatment prices are [to be confirmed].</p>
        </div>
        <div class="about-actions">
          <a class="btn" href="/book">${icon('calendar')} Request an appointment</a>
          <a class="btn btn-outline" href="/contact">Contact the clinic ${icon('arrow-right')}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section about-details">
    <div class="container about-details-grid">
      <aside class="hero-facts" aria-label="Confirmed clinic details">
        <h2>Clinic details</h2>
        <dl class="facts-list">
          <div>
            <dt>Clinic</dt>
            <dd>${escapeHtml(s.clinicName)}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>${escapeHtml(s.addressLine1)}, ${escapeHtml(s.addressLine2)}, ${escapeHtml(s.city)}, ${escapeHtml(s.state)} ${escapeHtml(s.pincode)}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href="${telLink(s.phonePrimary)}">${primaryPhone}</a></dd>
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
            <dd><a data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${primaryPhone}</a></dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></dd>
          </div>
          <div>
            <dt>Timings</dt>
            <dd>[to be confirmed]</dd>
          </div>
          <div>
            <dt>Dentist names &amp; qualifications</dt>
            <dd>[to be confirmed]</dd>
          </div>
          <div>
            <dt>Treatment prices</dt>
            <dd>[to be confirmed]</dd>
          </div>
        </dl>
      </aside>

      <aside class="about-connect-card" aria-label="Talk to the clinic">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Talk to the clinic</p>
        <h2>Questions before you visit?</h2>
        <p>Call, WhatsApp or email the clinic. The team can help with appointment requests and treatment questions.</p>
        <ul class="about-connect-list">
          <li>
            <a href="${telLink(s.phonePrimary)}">
              <span class="contact-icon">${icon('phone')}</span>
              <span><small>Call</small><strong>${primaryPhone}</strong></span>
              ${icon('arrow-up-right')}
            </a>
          </li>
          <li>
            <a data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">
              <span class="contact-icon">${icon('whatsapp')}</span>
              <span><small>WhatsApp</small><strong>Message the clinic</strong></span>
              ${icon('arrow-up-right')}
            </a>
          </li>
          <li>
            <a href="mailto:${escapeHtml(s.email)}">
              <span class="contact-icon">${icon('mail')}</span>
              <span><small>Email</small><strong>${escapeHtml(s.email)}</strong></span>
              ${icon('arrow-up-right')}
            </a>
          </li>
        </ul>
        <a class="btn btn-gold btn-block" href="/book">${icon('calendar')} Request an appointment</a>
      </aside>
    </div>
  </section>

  ${
    doctors.length
      ? `<section class="section team-section">
          <div class="container">
            ${sectionHead({
              eyebrow: 'Our dentists',
              title: 'Meet the dental team',
              text: 'Dentist names, qualifications and experience are [to be confirmed]. The portraits below are illustrative placeholders — not photos of the clinic’s dentists.',
              linkHref: '/contact',
              linkLabel: 'Contact the clinic',
            })}
            <div class="team-grid team-grid-with-aside">
              ${doctorCards}
              ${doctorTeamAside(db)}
            </div>
          </div>
        </section>`
      : ''
  }

  <section class="section about-treatments">
    <div class="container about-treatments-grid">
      <div>
        <p class="eyebrow"><span class="eyebrow-dot"></span>Treatments &amp; costs</p>
        <h2>Dental treatments at Khushi Dental Clinic</h2>
        <p class="lead">Browse the treatments listed at the clinic. Treatment details and prices are [to be confirmed].</p>
        <div class="treatment-pills">
          ${activeServices.map((sv) => `<a href="/services/${escapeHtml(sv.slug)}">${escapeHtml(sv.name)} ${icon('arrow-up-right')}</a>`).join('')}
        </div>
      </div>
      <aside class="about-cost-card">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Treatment costs</p>
        <h3>Ask about the cost of your treatment</h3>
        <p>Treatment prices are [to be confirmed]. Contact the clinic to ask about the treatment you need. No payment is collected on this website.</p>
        <div class="about-cost-actions">
          <a class="btn btn-gold" data-wa href="${waLink(s, askCostMsg)}" data-wa-msg="${escapeHtml(askCostMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask about cost</a>
          <a class="btn btn-ghost" href="/services">All treatments ${icon('arrow-right')}</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="section about-map">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Find us',
        title: 'Visit the clinic in Mallapur',
        text: 'Above Achireddy Sweet House, beside the Indian Oil petrol pump in Mallapur, Hyderabad.',
        linkHref: '/contact',
        linkLabel: 'Contact & directions',
      })}
      ${mapShowcase(s)}
    </div>
  </section>

  ${ctaBand(db)}`;

  return layout({
    db,
    title: 'About Us — Khushi Dental Clinic, Mallapur, Hyderabad',
    description: `About Khushi Dental Clinic, ${s.addressLine2}, ${s.city}. Call or WhatsApp ${primaryPhone}. Timings, dentist details and prices: [to be confirmed].`,
    active: 'about',
    origin,
    path: '/about',
    body,
  });
}

// ---------------------------------------------------------------------------
// Services listing
// ---------------------------------------------------------------------------
export function renderServices({ db, origin = '' }) {
  const s = db.settings;
  const active = db.services.filter((x) => x.active);
  const categories = ['All', ...Array.from(new Set(active.map((x) => x.category)))];

  const generalFaq = [
    {
      q: 'How do I know which treatment I need?',
      a: 'Please contact the clinic to discuss your concern and arrange an appointment. Treatment details are [to be confirmed].',
    },
    {
      q: 'What will my treatment cost?',
      a: 'Treatment prices are [to be confirmed]. Please call or WhatsApp the clinic to ask about the treatment you are considering.',
    },
    {
      q: 'Are payment plans available?',
      a: 'This is [to be confirmed]. Please contact the clinic to ask.',
    },
  ];

  const askWaMsg = 'Hi Khushi Dental Clinic, I am not sure which treatment I need. Can I share my concern?';
  const askCostMsg = 'Hi Khushi Dental Clinic, I would like to ask about treatment costs.';

  const body = `
  ${pageHero({
    eyebrow: 'Treatments',
    title: 'Dental treatments at Khushi Dental Clinic',
    intro: 'Treatment details, durations and prices are [to be confirmed]. Contact the clinic to ask about any treatment.',
    crumbs: [['Home', '/'], ['Services', null]],
    actions: `<a class="btn btn-gold btn-lg" href="/book">${icon('calendar')} Request an appointment</a>
      <a class="btn btn-ghost btn-lg" data-wa href="${waLink(s, askWaMsg)}" data-wa-msg="${escapeHtml(askWaMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>`,
  })}

  <section class="section services-page">
    <div class="container">
      <div class="filter-row" role="tablist" aria-label="Filter treatments by category">
        ${categories.map((c, i) => `<button type="button" class="chip${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
      </div>
      <div class="service-grid" id="servicesGrid">
        ${active.map((sv, i) => serviceCard(sv, i)).join('')}
      </div>
      <p class="filter-empty" id="filterEmpty" hidden>No treatments in this category yet. Try “All”.</p>
      <p class="price-note">All treatment details and prices are [to be confirmed]. Please <a href="/contact">contact the clinic</a> to ask.</p>
    </div>
  </section>

  <section class="section cost-section services-cost-section" id="treatment-costs">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Treatment costs',
        title: 'Treatment cost overview',
        text: 'Prices for dental treatments at Khushi Dental Clinic are [to be confirmed]. Ask the clinic about the treatment you need.',
        linkHref: '/contact',
        linkLabel: 'Contact the clinic',
      })}
      <div class="cost-panel cost-panel-wide">
        <div class="cost-panel-head">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot"></span>Price guide</p>
            <h3>All ${active.length} treatments at a glance</h3>
          </div>
          <span class="cost-status">Prices [to be confirmed]</span>
        </div>
        <ul class="cost-list cost-list-2col">
          ${active.map((svc) => costRow(svc)).join('')}
        </ul>
        <div class="cost-panel-foot">
          <p class="cost-panel-note">${icon('receipt')} <span>Treatment prices and payment options are [to be confirmed]. No payment is collected on this website.</span></p>
          <a class="btn btn-gold" data-wa href="${waLink(s, askCostMsg)}" data-wa-msg="${escapeHtml(askCostMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask about cost on WhatsApp</a>
        </div>
      </div>
    </div>
  </section>

  <section class="help-band">
    <div class="container">
      ${sectionHead({
        eyebrow: 'Not sure what you need?',
        title: 'Talk to the clinic about your concern',
        text: 'Share what you are experiencing and the clinic team will help you arrange an appointment. Treatment details are [to be confirmed].',
      })}
      <div class="help-actions">
        <a class="btn btn-whatsapp btn-lg" data-wa href="${waLink(s, askWaMsg)}" data-wa-msg="${escapeHtml(askWaMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
        <a class="btn btn-ghost btn-lg" href="/book">Request an appointment ${icon('arrow-right')}</a>
        <a class="hero-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Or call ${formatPhoneDisplay(s.phonePrimary)}</a>
      </div>
    </div>
  </section>

  <section class="section faq-section">
    <div class="container faq-grid">
      <div class="faq-intro">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Good to know</p>
        <h2>Questions about treatments and pricing</h2>
        <p class="lead">If something is not answered here, contact the clinic and we will tell you what is confirmed.</p>
        <a class="text-link" href="/contact">Contact the clinic ${icon('arrow-right')}</a>
      </div>
      <div class="faq-wrap">
        ${faqList(generalFaq, 'svc-faq')}
      </div>
    </div>
  </section>

  ${ctaBand(db)}`;

  return layout({
    db,
    title: 'Dental Treatments — Khushi Dental Clinic, Mallapur, Hyderabad',
    description: 'Dental treatments at Khushi Dental Clinic, Mallapur, Hyderabad. Treatment details and prices: [to be confirmed]. Call or WhatsApp to ask about a treatment.',
    active: 'services',
    origin,
    path: '/services',
    body,
    scripts: ['/js/services.js'],
  });
}

// ---------------------------------------------------------------------------
// Gallery (all images are illustrative placeholders)
// ---------------------------------------------------------------------------
export function renderGallery({ db, origin = '' }) {
  const items = [...db.gallery].sort((a, b) => (a.sort || 0) - (b.sort || 0));
  const categories = ['All', ...Array.from(new Set(items.map((g) => g.category)))];

  const body = `
  ${pageHero({
    eyebrow: 'Gallery',
    title: 'Gallery',
    intro: 'Every image in this gallery is an illustrative placeholder — not a photograph of the clinic, its team or its patients. Real clinic photos: [to be confirmed].',
    crumbs: [['Home', '/'], ['Gallery', null]],
  })}

  <section class="section gallery-page">
    <div class="container">
      <div class="filter-row" role="tablist" aria-label="Filter gallery">
        ${categories.map((c, i) => `<button type="button" class="chip${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-gallery-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
      </div>
      <div class="gallery-masonry" id="galleryMasonry">
        ${items
          .map(
            (g) => `<a class="gallery-tile" href="${escapeHtml(g.image)}" data-category="${escapeHtml(g.category)}" data-lightbox data-image="${escapeHtml(g.image)}" data-title="${escapeHtml(g.title)}" data-label="${escapeHtml(g.category)}" aria-label="Open image: ${escapeHtml(g.title)}">
              <img src="${escapeHtml(g.image)}" alt="Illustrative placeholder image — not an actual clinic or patient photo" loading="lazy" width="700" height="525">
              <span class="gallery-tile-caption">
                <span class="gallery-badge">${escapeHtml(g.category)}</span>
                <strong>${escapeHtml(g.title)}</strong>
              </span>
            </a>`,
          )
          .join('')}
      </div>
      <p class="gallery-note">All ${items.length} images are illustrative placeholders, not actual clinic or patient photos. Real clinic photos are [to be confirmed]. <a class="text-link" href="/contact">Contact the clinic ${icon('arrow-right')}</a></p>
    </div>
  </section>

  <div class="lightbox" id="lightbox" hidden role="dialog" aria-modal="true" aria-label="Gallery image viewer">
    <button type="button" class="lb-close" data-lb-close aria-label="Close image viewer">${icon('close')}</button>
    <button type="button" class="lb-nav lb-prev" data-lb-prev aria-label="Previous image">${icon('arrow-left')}</button>
    <figure class="lb-figure">
      <img id="lbImage" src="" alt="Illustrative placeholder image — not an actual clinic or patient photo">
      <figcaption>
        <small id="lbLabel"></small>
        <strong id="lbTitle"></strong>
        <span class="lb-count" id="lbCount"></span>
      </figcaption>
    </figure>
    <button type="button" class="lb-nav lb-next" data-lb-next aria-label="Next image">${icon('arrow-right')}</button>
  </div>

  ${ctaBand(db, { title: 'Prefer to visit in person?', text: 'Call or WhatsApp the clinic to ask about visiting. Clinic timings are [to be confirmed].' })}`;

  return layout({
    db,
    title: 'Gallery — Khushi Dental Clinic, Mallapur, Hyderabad',
    description: 'Illustrative placeholder gallery for Khushi Dental Clinic, Mallapur, Hyderabad. Images are placeholders, not actual clinic or patient photos.',
    active: 'gallery',
    origin,
    path: '/gallery',
    body,
    scripts: ['/js/gallery.js'],
  });
}

// ---------------------------------------------------------------------------
// 404 / error
// ---------------------------------------------------------------------------
export function renderNotFound({ db, origin = '', path = '/', status = 404, message = '' }) {
  const s = db.settings;
  const notFound = status === 404;
  const body = `
  <section class="notfound">
    <div class="container notfound-inner">
      <p class="notfound-code">${status}</p>
      <p class="eyebrow"><span class="eyebrow-dot"></span>${notFound ? 'Page not found' : 'Something went wrong'}</p>
      <h1>${notFound ? 'This page could not be found' : 'Something went wrong on our side'}</h1>
      <p class="lead">${escapeHtml(message || 'The link may be old, or the page may have moved. Use the links below to get back on track, or contact the clinic.')}</p>
      <div class="notfound-actions">
        <a class="btn btn-gold btn-lg" href="/">Back to home ${icon('arrow-right')}</a>
        <a class="btn btn-ghost btn-lg" data-wa href="${waLink(s)}" data-wa-msg="Hi Khushi Dental Clinic, I need some help." target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp us</a>
        <a class="btn btn-ghost btn-lg" href="${telLink(s.phonePrimary)}">${icon('phone')} Call ${formatPhoneDisplay(s.phonePrimary)}</a>
      </div>
      <div class="notfound-links">
        <span>Popular pages:</span>
        <a href="/services">Treatments</a>
        <a href="/book">Request an appointment</a>
        <a href="/gallery">Gallery</a>
        <a href="/contact">Contact</a>
        ${hasPublishedPosts(db) ? '<a href="/blog">Blog</a>' : ''}
      </div>
    </div>
  </section>`;

  return layout({
    db,
    title: notFound ? 'Page not found' : 'Something went wrong',
    description: 'The page you were looking for is not here.',
    active: '',
    origin,
    path,
    body,
    noindex: true,
  });
}
