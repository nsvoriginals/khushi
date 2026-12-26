import { icon } from './icons.js';
import { DEFAULT_WA_MESSAGE, waLink } from './layout.js';
import { escapeHtml, formatINR, PRICE_PLACEHOLDER } from '../lib/util.js';

/** Price label that never invents a figure: [to be confirmed] until set. */
export function priceLabel(svc = {}) {
  const n = Number(svc.priceFrom) || 0;
  if (n > 0) return `From ${formatINR(n)}`;
  return svc.priceNote || PRICE_PLACEHOLDER;
}

/** Compact price row used in treatment-cost overview panels. */
export function costRow(svc) {
  return `<li>
    <a href="/services/${escapeHtml(svc.slug)}">
      <span class="cost-list-icon">${icon(svc.icon)}</span>
      <span class="cost-list-name">${escapeHtml(svc.name)}<small>${escapeHtml(svc.category)}</small></span>
      <span class="cost-list-price">Price: ${escapeHtml(priceLabel(svc))}</span>
      ${icon('arrow-up-right')}
    </a>
  </li>`;
}

/**
 * Dentist portraits are illustrative placeholders until the clinic supplies
 * confirmed photos. Existing DB doctors have image: "" so they map to the
 * bundled placeholder portraits by position.
 */
export const ILLUSTRATIVE_DOCTOR_IMAGES = [
  '/images/doctor-ananya.webp',
  '/images/doctor-karthik.webp',
];

export function doctorImage(doc = {}, index = 0) {
  if (doc.image) return doc.image;
  return ILLUSTRATIVE_DOCTOR_IMAGES[index] || '';
}

export function doctorCard(doc = {}, index = 0) {
  const src = doctorImage(doc, index);
  const fallback = !doc.image && Boolean(src);
  const name = doc.name || 'Dentist [to be confirmed]';
  const role = doc.role || '[to be confirmed]';
  const qualifications = doc.qualifications || '[to be confirmed]';
  const photo = src
    ? `<figure class="doctor-photo doctor-photo-${(index % 2) + 1}">
        <img src="${escapeHtml(src)}" alt="${
          fallback
            ? 'Illustrative placeholder portrait — not an actual dentist at Khushi Dental Clinic'
            : `Portrait of ${escapeHtml(name)}`
        }" width="760" height="608" loading="lazy">
        <span class="doctor-num" aria-hidden="true">Profile ${String(index + 1).padStart(2, '0')}</span>
        <span class="media-tag">${fallback ? 'Illustrative placeholder' : 'Photo — clinic to confirm'}</span>
      </figure>`
    : `<div class="doctor-photo doctor-photo-empty">
        <span class="doctor-monogram" aria-hidden="true">${icon('tooth')}</span>
        <span class="media-tag">Illustrative placeholder</span>
      </div>`;
  return `<article class="doctor-card">
    ${photo}
    <div class="doctor-body">
      <span class="doctor-role">Dentist profile</span>
      <h3>${escapeHtml(name)}</h3>
      <p class="doctor-qual">${icon('shield')} <span>Qualifications: ${escapeHtml(qualifications)}</span></p>
      <p class="doctor-note">Role and experience: ${escapeHtml(role)}. Profile details are [to be confirmed] until the clinic confirms them.</p>
      <a class="doctor-link" href="/contact">Ask the clinic ${icon('arrow-right')}</a>
    </div>
  </article>`;
}

/** Dark side card that keeps the team section honest about unconfirmed details. */
export function doctorTeamAside(db) {
  const s = db.settings;
  const msg = 'Hi Khushi Dental Clinic, I would like to ask about the dentists and their qualifications.';
  return `<aside class="team-aside-card">
    <p class="eyebrow"><span class="eyebrow-dot"></span>Your visit</p>
    <h3>Dentist details are [to be confirmed]</h3>
    <p>Dentist names, qualifications, experience and special interests have not been confirmed by the clinic yet. Call or WhatsApp the clinic and the team will help with your question.</p>
    <ul class="team-aside-list">
      <li>${icon('check')} <span>Ask for the dentist’s name and qualifications</span></li>
      <li>${icon('check')} <span>Ask about the treatment you need</span></li>
      <li>${icon('check')} <span>Clinic timings: [to be confirmed]</span></li>
    </ul>
    <div class="team-aside-actions">
      <a class="btn btn-gold" href="/book">${icon('calendar')} Request an appointment</a>
      <a class="btn btn-ghost" data-wa href="${waLink(s, msg)}" data-wa-msg="${escapeHtml(msg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
    </div>
  </aside>`;
}

export function serviceCard(svc, index = 0) {
  const price = priceLabel(svc);
  return `<a class="service-card" href="/services/${escapeHtml(svc.slug)}" data-category="${escapeHtml(svc.category)}">
    <div class="service-card-top">
      <span class="service-icon">${icon(svc.icon)}</span>
      <span class="service-index">${String(index + 1).padStart(2, '0')}</span>
    </div>
    <h3>${escapeHtml(svc.name)}</h3>
    <p>${escapeHtml(svc.summary || '')}</p>
    <div class="service-card-foot">
      <span class="service-price">Price: ${escapeHtml(price)}</span>
      <span class="service-arrow" aria-hidden="true">${icon('arrow-up-right')}</span>
    </div>
  </a>`;
}

/** Confirmed-only note about the dentist team (names/quals are unconfirmed). */
export function doctorNote() {
  return `<div class="placeholder-note">
    <p><strong>Dentist details:</strong> dentist names, qualifications and experience are [to be confirmed].</p>
  </div>`;
}

export function faqList(faqs = [], prefix = 'faq', openFirst = true) {
  if (!faqs.length) return '';
  return `<div class="faq-list">
    ${faqs
      .map((f, i) => {
        const open = openFirst && i === 0 ? ' open' : '';
        return `<details class="faq-item"${open}>
          <summary class="faq-q" id="${escapeHtml(prefix)}-q${i}">
            <span>${escapeHtml(f.q)}</span>
            <span class="faq-icon" aria-hidden="true">${icon('plus')}</span>
          </summary>
          <div class="faq-a">
            <p>${escapeHtml(f.a)}</p>
          </div>
        </details>`;
      })
      .join('')}
  </div>`;
}

export function sectionHead({ eyebrow, title, text = '', linkHref = '', linkLabel = '', center = false }) {
  return `<div class="section-head${center ? ' is-center' : ''}">
    <div class="section-head-main">
      <p class="eyebrow"><span class="eyebrow-dot"></span>${escapeHtml(eyebrow)}</p>
      <h2>${escapeHtml(title)}</h2>
    </div>
    ${
      text || linkHref
        ? `<div class="section-head-side">${text ? `<p>${escapeHtml(text)}</p>` : ''}${
            linkHref ? `<a class="text-link" href="${escapeHtml(linkHref)}">${escapeHtml(linkLabel)} ${icon('arrow-right')}</a>` : ''
          }</div>`
        : ''
    }
  </div>`;
}

export function mapEmbed(settings) {
  const q = encodeURIComponent(settings.mapQuery || `${settings.clinicName}, ${settings.area}, ${settings.city}`);
  return `<iframe class="map-frame" title="Map to ${escapeHtml(settings.clinicName)}" src="https://www.google.com/maps?q=${q}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
}

/**
 * Location map showcase with toolbar, directions actions, a decorative
 * fallback behind the Google Maps iframe and a landmark strip.
 */
export function mapShowcase(settings) {
  const s = settings;
  const q = s.mapQuery || `${s.clinicName}, ${s.area}, ${s.city}`;
  const mapsSearch = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
  const address = `${s.addressLine1}, ${s.addressLine2}, ${s.city} ${s.pincode}`;
  return `<div class="map-card map-showcase map-card-wide">
    <div class="map-toolbar">
      <div class="map-toolbar-id">
        <span class="map-toolbar-icon">${icon('map-pin')}</span>
        <div>
          <strong>${escapeHtml(s.clinicName)}</strong>
          <small>${escapeHtml(s.addressLine2)} · ${escapeHtml(s.area)}, ${escapeHtml(s.city)} ${escapeHtml(s.pincode)}</small>
        </div>
      </div>
      <div class="map-toolbar-actions">
        <a class="btn btn-sm" href="${directions}" target="_blank" rel="noopener">${icon('map-pin')} Get directions</a>
        <a class="btn btn-outline btn-sm" href="${mapsSearch}" target="_blank" rel="noopener">Open in Google Maps ${icon('arrow-up-right')}</a>
      </div>
    </div>
    <div class="map-canvas">
      <div class="map-fallback" aria-hidden="true">
        <svg class="map-roads" viewBox="0 0 800 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <pattern id="kx-map-grid" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M44 0H0V44" fill="none" stroke="currentColor" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="800" height="460" fill="url(#kx-map-grid)"/>
          <path class="road road-lg" d="M-20 340 C 120 300, 220 360, 360 280 S 620 180, 840 220"/>
          <path class="road" d="M180 -20 C 190 120, 280 200, 250 480"/>
          <path class="road" d="M520 -20 C 480 130, 560 240, 520 480"/>
          <path class="road road-sm" d="M-20 150 C 160 170, 300 120, 460 150 S 680 110, 840 140"/>
          <path class="road road-sm" d="M-20 400 C 180 380, 400 430, 600 390 S 760 370, 840 380"/>
        </svg>
        <span class="map-fallback-tag">Map preview · live map loads here</span>
        <div class="map-fallback-center">
          <span class="map-fallback-pin">${icon('tooth')}</span>
          <strong>${escapeHtml(s.clinicName)}</strong>
          <small>${escapeHtml(s.area)}, ${escapeHtml(s.city)}</small>
        </div>
      </div>
      ${mapEmbed(s)}
      <a class="map-label" target="_blank" rel="noopener" href="${mapsSearch}">
        <span class="map-label-icon">${icon('tooth')}</span>
        <span><strong>${escapeHtml(s.clinicName)}</strong><small>${escapeHtml(address)}</small></span>
        ${icon('arrow-up-right')}
      </a>
    </div>
    <ul class="map-landmarks">
      <li>
        <span class="map-landmark-icon">${icon('map-pin')}</span>
        <div><small>Address</small><strong>${escapeHtml(s.addressLine1)}</strong></div>
      </li>
      <li>
        <span class="map-landmark-icon">${icon('tooth')}</span>
        <div><small>Landmark</small><strong>Above Achireddy Sweet House</strong></div>
      </li>
      <li>
        <span class="map-landmark-icon">${icon('shield')}</span>
        <div><small>Nearby</small><strong>Beside Indian Oil petrol pump</strong></div>
      </li>
    </ul>
  </div>`;
}
