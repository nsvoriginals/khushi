import { icon } from './icons.js';
import { ctaBand, layout, telLink, waLink } from './layout.js';
import { doctorNote, faqList, priceLabel, sectionHead, serviceCard } from './components.js';
import { escapeHtml, formatPhoneDisplay, PRICE_PLACEHOLDER } from '../lib/util.js';

export function renderServiceDetail({ db, service, related = [], origin = '', path = '' }) {
  const s = db.settings;
  const svc = service;
  const waMsg = `Hi Khushi Dental Clinic, I would like to ask about ${svc.name}.`;
  const waHref = waLink(s, waMsg);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}/services` },
      { '@type': 'ListItem', position: 3, name: svc.name, item: `${origin}/services/${svc.slug}` },
    ],
  };

  const price = priceLabel(svc);
  const chairTime = svc.duration || PRICE_PLACEHOLDER;
  const sittings = svc.sessions || PRICE_PLACEHOLDER;
  const hasOverview = Array.isArray(svc.overview) && svc.overview.length > 0;
  const hasBenefits = Array.isArray(svc.benefits) && svc.benefits.length > 0;
  const hasSteps = Array.isArray(svc.steps) && svc.steps.length > 0;
  const hasAftercare = Array.isArray(svc.aftercare) && svc.aftercare.length > 0;
  const hasFaqs = Array.isArray(svc.faqs) && svc.faqs.length > 0;
  const hasDetails = hasOverview || hasBenefits || hasSteps || hasAftercare || hasFaqs;

  const detailBlocks = hasDetails
    ? `
        ${
          hasOverview
            ? `<div class="svc-block">
                <p class="eyebrow"><span class="eyebrow-dot"></span>Overview</p>
                <h2>About ${escapeHtml(svc.name)}</h2>
                ${svc.overview.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              </div>`
            : ''
        }
        ${
          hasBenefits
            ? `<div class="svc-block">
                <p class="eyebrow"><span class="eyebrow-dot"></span>Benefits</p>
                <h2>What this treatment may help with</h2>
                <ul>${svc.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
              </div>`
            : ''
        }
        ${
          hasSteps
            ? `<div class="svc-block">
                <p class="eyebrow"><span class="eyebrow-dot"></span>Steps</p>
                <h2>How it works</h2>
                <ol class="steps-list">
                  ${svc.steps
                    .map(
                      (st, i) => `<li>
                        <span class="step-num">${i + 1}</span>
                        <div><h3>${escapeHtml(st.title)}</h3><p>${escapeHtml(st.text)}</p></div>
                      </li>`,
                    )
                    .join('')}
                </ol>
              </div>`
            : ''
        }
        ${
          hasAftercare
            ? `<div class="svc-block">
                <p class="eyebrow"><span class="eyebrow-dot"></span>Aftercare</p>
                <h2>Looking after it at home</h2>
                <ul>${svc.aftercare.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
              </div>`
            : ''
        }
        ${
          hasFaqs
            ? `<div class="svc-block">
                <p class="eyebrow"><span class="eyebrow-dot"></span>Questions</p>
                <h2>${escapeHtml(svc.name)} FAQs</h2>
                ${faqList(svc.faqs, 'svc-detail-faq')}
              </div>`
            : ''
        }`
    : `<div class="placeholder-note">
        <p><strong>Detailed information is [to be confirmed].</strong> Overview, benefits, steps, aftercare and FAQs for ${escapeHtml(svc.name)} are [to be confirmed]. Please call or WhatsApp the clinic to ask about this treatment.</p>
      </div>
      ${doctorNote()}`;

  const body = `
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>${icon('chevron-right')}<a href="/services">Services</a>${icon('chevron-right')}<span aria-current="page">${escapeHtml(svc.name)}</span>
        </nav>
        <p class="eyebrow"><span class="eyebrow-dot"></span>${escapeHtml(svc.category)} · Mallapur, Hyderabad</p>
        <h1>${escapeHtml(svc.name)}</h1>
        ${svc.tagline ? `<p class="lead">${escapeHtml(svc.tagline)}</p>` : ''}
        <p class="lead">${escapeHtml(svc.summary || '')}</p>
        <div class="hero-actions">
          <a class="btn btn-lg" href="/book?treatment=${encodeURIComponent(svc.id)}">${icon('calendar')} Request this treatment</a>
          <a class="btn btn-lg" data-wa href="${waHref}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
          <a class="hero-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Call ${formatPhoneDisplay(s.phonePrimary)}</a>
        </div>
      </div>

      <aside class="hero-facts" aria-label="Treatment facts">
        <h2>At a glance</h2>
        <dl class="facts-list">
          <div>
            <dt>Price</dt>
            <dd>${escapeHtml(price)}</dd>
          </div>
          <div>
            <dt>Price note</dt>
            <dd>${escapeHtml(svc.priceNote || PRICE_PLACEHOLDER)}</dd>
          </div>
          <div>
            <dt>Chair time</dt>
            <dd>${escapeHtml(chairTime)}</dd>
          </div>
          <div>
            <dt>Sittings</dt>
            <dd>${escapeHtml(sittings)}</dd>
          </div>
          <div>
            <dt>Dentist</dt>
            <dd>[to be confirmed]</dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>

  <section class="section svc-body">
    <div class="container split-grid">
      <div class="prose svc-main">
        ${detailBlocks}
      </div>

      <aside class="svc-aside" aria-label="Request this treatment">
        <div class="booking-card">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Request an appointment</p>
          <h2>${escapeHtml(svc.name)}</h2>
          <p>Send a request with your preferred date and time of day. The clinic will contact you to confirm.</p>
          <dl class="facts-list">
            <div>
              <dt>Price</dt>
              <dd>${escapeHtml(price)}</dd>
            </div>
            <div>
              <dt>Chair time</dt>
              <dd>${escapeHtml(chairTime)}</dd>
            </div>
            <div>
              <dt>Sittings</dt>
              <dd>${escapeHtml(sittings)}</dd>
            </div>
          </dl>
          <div class="help-actions booking-card-actions">
            <a class="btn btn-lg" href="/book?treatment=${encodeURIComponent(svc.id)}">${icon('calendar')} Request this treatment</a>
            <a class="btn" data-wa href="${waHref}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
          </div>
          <p class="booking-fineprint">Appointment requests are reviewed by the clinic. Online payment is not collected on this website.</p>
        </div>
      </aside>
    </div>
  </section>

  ${
    related.length
      ? `<section class="section">
          <div class="container">
            ${sectionHead({
              eyebrow: 'Other treatments',
              title: 'Other treatments at the clinic',
              linkHref: '/services',
              linkLabel: 'View all treatments',
            })}
            <div class="service-grid">
              ${related.map((item, i) => serviceCard(item, i)).join('')}
            </div>
          </div>
        </section>`
      : ''
  }

  ${ctaBand(db, {
    title: `Have a question about ${svc.name}?`,
    text: 'Call or WhatsApp the clinic, or send an appointment request online. Treatment details and prices are [to be confirmed].',
  })}`;

  return layout({
    db,
    title: `${svc.name} — Khushi Dental Clinic, Mallapur, Hyderabad`,
    description: `${svc.name} at Khushi Dental Clinic, Mallapur, Hyderabad. Treatment details and prices: [to be confirmed]. Call or WhatsApp ${formatPhoneDisplay(s.phonePrimary)}.`,
    active: 'services',
    origin,
    path,
    body,
    jsonLd: [breadcrumbSchema],
  });
}
