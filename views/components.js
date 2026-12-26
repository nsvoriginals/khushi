import { icon } from './icons.js';
import { escapeHtml, formatINR, PRICE_PLACEHOLDER } from '../lib/util.js';

/** Price label that never invents a figure: [to be confirmed] until set. */
export function priceLabel(svc = {}) {
  const n = Number(svc.priceFrom) || 0;
  if (n > 0) return `From ${formatINR(n)}`;
  return svc.priceNote || PRICE_PLACEHOLDER;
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
