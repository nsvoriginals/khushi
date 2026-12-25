import { icon } from './icons.js';
import { escapeHtml, formatDateNumeric, formatINR } from '../lib/util.js';

export function stars(rating = 5, extraClass = '') {
  const rounded = Math.round(Number(rating) || 0);
  let out = '';
  for (let i = 1; i <= 5; i += 1) out += icon('star', i <= rounded ? 'star-on' : 'star-off');
  return `<span class="stars ${extraClass}" aria-label="${rounded} out of 5 stars">${out}</span>`;
}

export function initials(name = '') {
  return String(name)
    .replace(/[^A-Za-z\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || 'K';
}

export function avatar(name, index = 0) {
  const hue = (index * 53 + 148) % 360;
  return `<span class="avatar" style="--h:${hue}" aria-hidden="true">${escapeHtml(initials(name))}</span>`;
}

export function serviceCard(svc, index = 0) {
  return `<a class="service-card reveal" href="/services/${escapeHtml(svc.slug)}" data-category="${escapeHtml(svc.category)}" style="--d:${(index % 4) * 70}ms">
    <div class="service-card-top">
      <span class="service-icon">${icon(svc.icon)}</span>
      <span class="service-index">${String(index + 1).padStart(2, '0')}</span>
    </div>
    <h3>${escapeHtml(svc.name)}</h3>
    <p>${escapeHtml(svc.summary)}</p>
    <div class="service-card-foot">
      <span class="service-price"><small>from</small> ${formatINR(svc.priceFrom)}</span>
      <span class="service-arrow" aria-hidden="true">${icon('arrow-up-right')}</span>
    </div>
  </a>`;
}

export function reviewCard(t, index = 0) {
  return `<article class="review-card reveal" style="--d:${(index % 3) * 80}ms">
    <div class="review-top">
      ${stars(t.rating)}
      <span class="review-tag">${escapeHtml(t.treatment || 'Patient review')}</span>
    </div>
    <blockquote>“${escapeHtml(t.text)}”</blockquote>
    <footer class="review-author">
      ${avatar(t.name, index)}
      <div>
        <strong>${escapeHtml(t.name)}</strong>
        <small>${escapeHtml(t.area || 'Hyderabad')}${t.date ? ` · ${escapeHtml(formatDateNumeric(t.date))}` : ''}</small>
      </div>
    </footer>
  </article>`;
}

export function doctorCard(d, index = 0) {
  const focus = (d.focus || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('');
  return `<article class="doctor-card reveal" style="--d:${index * 100}ms">
    <div class="doctor-photo">
      <img src="${escapeHtml(d.image)}" alt="${escapeHtml(d.name)}, ${escapeHtml(d.role)} at Khushi Dental Clinic" loading="lazy" width="520" height="620">
      <span class="doctor-exp">${escapeHtml(d.experience || '')}</span>
    </div>
    <div class="doctor-info">
      <div class="doctor-heading">
        <div>
          <h3>${escapeHtml(d.name)}</h3>
          <p class="doctor-role">${escapeHtml(d.role)}</p>
        </div>
        <span class="doctor-tooth" aria-hidden="true">${icon('tooth')}</span>
      </div>
      <p class="doctor-quals">${escapeHtml(d.qualifications || '')}</p>
      <p class="doctor-bio">${escapeHtml(d.bio || '')}</p>
      <div class="doctor-meta">
        <ul class="doctor-focus">${focus}</ul>
        ${d.languages ? `<p class="doctor-lang"><small>Speaks</small> ${escapeHtml(d.languages)}</p>` : ''}
      </div>
    </div>
  </article>`;
}

export function faqList(faqs = [], prefix = 'faq', openFirst = true) {
  return `<div class="faq-list" data-faq>
    ${faqs
      .map((f, i) => {
        const open = openFirst && i === 0;
        return `<div class="faq-item${open ? ' is-open' : ''}">
          <h3 class="faq-h">
            <button type="button" class="faq-q" aria-expanded="${open}" id="${prefix}-q${i}" aria-controls="${prefix}-a${i}">
              <span>${escapeHtml(f.q)}</span>
              <span class="faq-icon" aria-hidden="true">${icon('plus')}</span>
            </button>
          </h3>
          <div class="faq-a" id="${prefix}-a${i}" role="region" aria-labelledby="${prefix}-q${i}">
            <div class="faq-a-inner"><p>${escapeHtml(f.a)}</p></div>
          </div>
        </div>`;
      })
      .join('')}
  </div>`;
}

export function sectionHead({ eyebrow, title, text = '', linkHref = '', linkLabel = '', center = false, light = false }) {
  return `<div class="section-head${center ? ' is-center' : ''}${light ? ' is-light' : ''}">
    <div class="section-head-main">
      <p class="eyebrow${light ? ' eyebrow-light' : ''}"><span class="eyebrow-dot"></span>${eyebrow}</p>
      <h2 class="display">${title}</h2>
    </div>
    ${text || linkHref ? `<div class="section-head-side"><p>${text}</p>${linkHref ? `<a class="text-link" href="${linkHref}">${linkLabel} ${icon('arrow-right')}</a>` : ''}</div>` : ''}
  </div>`;
}

export function mapEmbed(settings) {
  const q = encodeURIComponent(settings.mapQuery || `${settings.clinicName}, ${settings.area}, ${settings.city}`);
  return `<iframe class="map-frame" title="Map to ${escapeHtml(settings.clinicName)}" src="https://www.google.com/maps?q=${q}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
}
