import { icon } from './icons.js';
import { ctaBand, layout, telLink, waLink } from './layout.js';
import { faqList, sectionHead, serviceCard } from './components.js';
import { escapeHtml, formatINR, formatPhoneDisplay } from '../lib/util.js';

export function renderServiceDetail({ db, service, related = [], origin = '', path = '' }) {
  const s = db.settings;
  const svc = service;
  const waMsg = `Hi Khushi Dental Clinic, I'd like to book a ${svc.name} appointment. Could you share the next available slot?`;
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
  const procedureSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: svc.name,
    description: svc.summary,
    procedureType: 'https://schema.org/TherapeuticProcedure',
    howPerformed: (svc.steps || []).map((st) => `${st.title}: ${st.text}`).join(' '),
    preparation: 'Book a consultation for an examination and a written estimate. No special preparation is usually needed unless advised by your dentist.',
    followup: (svc.aftercare || []).join(' '),
    image: `${origin}${svc.image}`,
  };
  const faqSchema = svc.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: svc.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

  const body = `
  <section class="svc-hero">
    <div class="svc-hero-bg" aria-hidden="true"></div>
    <div class="container svc-hero-grid">
      <div class="svc-hero-copy">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>${icon('chevron-right')}<a href="/services">Services</a>${icon('chevron-right')}<span aria-current="page">${escapeHtml(svc.name)}</span>
        </nav>
        <p class="eyebrow reveal"><span class="eyebrow-dot"></span>${escapeHtml(svc.category)} dentistry · Mallapur</p>
        <h1 class="display reveal" style="--d:60ms">${escapeHtml(svc.name)}</h1>
        <p class="svc-tagline reveal" style="--d:100ms">${escapeHtml(svc.tagline || '')}</p>
        <p class="lead reveal" style="--d:140ms">${escapeHtml(svc.summary || '')}</p>
        <div class="hero-actions reveal" style="--d:190ms">
          <a class="btn btn-primary btn-lg" href="/book?treatment=${encodeURIComponent(svc.id)}">Book this treatment ${icon('arrow-right')}</a>
          <a class="btn btn-whatsapp btn-lg" data-wa href="${waHref}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
        </div>
        <ul class="svc-hero-facts reveal" style="--d:240ms">
          <li><small>Starts from</small><strong>${formatINR(svc.priceFrom)}</strong></li>
          <li><small>Chair time</small><strong>${escapeHtml(svc.duration || 'Varies')}</strong></li>
          <li><small>Sittings</small><strong>${escapeHtml(svc.sessions || 'Varies')}</strong></li>
        </ul>
      </div>
      <div class="svc-hero-media reveal" style="--d:150ms">
        <div class="svc-hero-photo">
          <img src="${escapeHtml(svc.image)}" alt="${escapeHtml(svc.name)} at Khushi Dental Clinic, Mallapur" width="700" height="800" fetchpriority="high">
        </div>
        <div class="svc-float-card">
          <span class="svc-float-icon">${icon(svc.icon)}</span>
          <div><small>Starting from</small><strong>${formatINR(svc.priceFrom)}</strong><span>${escapeHtml(svc.priceNote || '')}</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section svc-body">
    <div class="container svc-layout">
      <div class="svc-main">
        <div class="svc-block reveal">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Overview</p>
          <h2 class="display-sm">${escapeHtml(svc.tagline || svc.name)}</h2>
          ${(svc.overview || []).map((p) => `<p class="svc-p">${escapeHtml(p)}</p>`).join('')}
        </div>

        ${
          svc.benefits?.length
            ? `<div class="svc-block reveal">
                <p class="eyebrow"><span class="eyebrow-dot"></span>Why patients choose it</p>
                <h2 class="display-sm">What this treatment does for you</h2>
                <ul class="benefit-grid">
                  ${svc.benefits.map((b) => `<li><span class="benefit-icon">${icon('check')}</span><span>${escapeHtml(b)}</span></li>`).join('')}
                </ul>
              </div>`
            : ''
        }

        ${
          svc.steps?.length
            ? `<div class="svc-block reveal">
                <p class="eyebrow"><span class="eyebrow-dot"></span>Step by step</p>
                <h2 class="display-sm">How it works at Khushi</h2>
                <ol class="svc-steps">
                  ${svc.steps
                    .map(
                      (st, i) => `<li>
                        <span class="svc-step-num">${String(i + 1).padStart(2, '0')}</span>
                        <div><h3>${escapeHtml(st.title)}</h3><p>${escapeHtml(st.text)}</p></div>
                      </li>`,
                    )
                    .join('')}
                </ol>
              </div>`
            : ''
        }

        ${
          svc.aftercare?.length
            ? `<div class="svc-block reveal">
                <div class="aftercare-card">
                  <p class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span>Aftercare</p>
                  <h2 class="display-sm">${icon('heart')} Looking after it at home</h2>
                  <ul class="check-list">
                    ${svc.aftercare.map((a) => `<li><span>${icon('check')}</span>${escapeHtml(a)}</li>`).join('')}
                  </ul>
                </div>
              </div>`
            : ''
        }

        ${
          svc.faqs?.length
            ? `<div class="svc-block reveal">
                <p class="eyebrow"><span class="eyebrow-dot"></span>Questions, answered</p>
                <h2 class="display-sm">${escapeHtml(svc.name)} — FAQs</h2>
                ${faqList(svc.faqs, 'svc-detail-faq')}
              </div>`
            : ''
        }
      </div>

      <aside class="svc-aside" aria-label="Book this treatment">
        <div class="booking-widget reveal">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Book this treatment</p>
          <h3>${escapeHtml(svc.name)}</h3>
          <div class="widget-price">
            <small>Starting from</small>
            <strong>${formatINR(svc.priceFrom)}</strong>
            <span>${escapeHtml(svc.priceNote || '')}</span>
          </div>
          <dl class="widget-facts">
            <div><dt>Chair time</dt><dd>${escapeHtml(svc.duration || 'Varies')}</dd></div>
            <div><dt>Sittings</dt><dd>${escapeHtml(svc.sessions || 'Varies')}</dd></div>
            <div><dt>Consultation</dt><dd>₹500 <small>(adjusted against treatment)</small></dd></div>
          </dl>
          <a class="btn btn-primary btn-block btn-lg" href="/book?treatment=${encodeURIComponent(svc.id)}">${icon('calendar')} Book online</a>
          <a class="btn btn-whatsapp btn-block" data-wa href="${waHref}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Book on WhatsApp</a>
          <a class="widget-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Or call ${formatPhoneDisplay(s.phonePrimary)}</a>
          <p class="widget-note">${icon('check')} Written quote before treatment · No online payment now</p>
        </div>
        <div class="widget-help reveal" style="--d:80ms">
          <strong>Not sure if this is right for you?</strong>
          <p>Send us a WhatsApp message describing your symptoms. We will tell you honestly whether you need this, something simpler, or just a check-up.</p>
          <a class="text-link" data-wa href="${waLink(s, `Hi Khushi Dental Clinic, I have a question about ${svc.name}: `)}" data-wa-msg="${escapeHtml(`Hi Khushi Dental Clinic, I have a question about ${svc.name}: `)}" target="_blank" rel="noopener">Ask a question ${icon('arrow-right')}</a>
        </div>
      </aside>
    </div>
  </section>

  ${
    related.length
      ? `<section class="section related-section">
          <div class="container">
            ${sectionHead({
              eyebrow: 'Related care',
              title: 'Treatments patients often ask about <em>alongside this one.</em>',
              linkHref: '/services',
              linkLabel: 'View all treatments',
            })}
            <div class="service-grid">
              ${related.map((sv, i) => serviceCard(sv, i)).join('')}
            </div>
          </div>
        </section>`
      : ''
  }

  ${ctaBand(db, {
    title: `Ready to get your ${svc.name.toLowerCase()} sorted?`,
    text: 'Book a slot online or message us on WhatsApp. We will confirm the appointment, the dentist and the estimated cost before you come in.',
  })}`;

  return layout({
    db,
    title: `${svc.name} in Mallapur, Hyderabad — Cost, Process & Booking`,
    description: `${svc.summary} ${svc.name} at Khushi Dental Clinic, Mallapur starts from ${formatINR(svc.priceFrom)}. ${svc.duration || ''} ${svc.sessions || ''}. Book on WhatsApp or online.`.trim(),
    active: 'services',
    origin,
    path,
    body,
    jsonLd: [breadcrumbSchema, procedureSchema, faqSchema],
    preloadImage: svc.image,
  });
}
