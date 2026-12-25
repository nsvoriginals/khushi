import { icon, iconSprite } from './icons.js';
import {
  escapeHtml,
  formatINR,
  formatPhoneDisplay,
  normalizePhone,
  whatsappLink,
} from '../lib/util.js';

export const DEFAULT_WA_MESSAGE =
  "Hi Khushi Dental Clinic, I'd like to book an appointment. Could you share the available slots?";

export function waLink(settings, message = DEFAULT_WA_MESSAGE) {
  return whatsappLink(settings.whatsapp || settings.phonePrimary, message);
}

export function telLink(phone) {
  return `tel:+91${normalizePhone(phone)}`;
}

function brandMark(settings, { light = false } = {}) {
  return `<a href="/" class="brand${light ? ' brand-light' : ''}" aria-label="${escapeHtml(settings.clinicName)} — home">
    <span class="brand-mark">${icon('tooth')}<i class="brand-dot"></i></span>
    <span class="brand-text"><strong>khushi</strong><small>dental clinic · mallapur</small></span>
  </a>`;
}

function header(db, active) {
  const s = db.settings;
  const services = db.services.filter((x) => x.active);
  const links = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'about', label: 'About us', href: '/about' },
    { key: 'services', label: 'Services', href: '/services', mega: true },
    { key: 'gallery', label: 'Gallery', href: '/gallery' },
    { key: 'blog', label: 'Blog', href: '/blog' },
    { key: 'contact', label: 'Contact', href: '/contact' },
  ];

  const navHtml = links
    .map((l) => {
      if (!l.mega) {
        return `<a class="nav-link${active === l.key ? ' is-active' : ''}" href="${l.href}">${l.label}</a>`;
      }
      return `<div class="nav-item has-mega">
        <a class="nav-link${active === l.key ? ' is-active' : ''}" href="${l.href}" aria-haspopup="true">${l.label}${icon('chevron-down', 'nav-caret')}</a>
        <button class="mega-toggle" type="button" aria-label="Toggle treatments menu" aria-expanded="false">${icon('chevron-down')}</button>
        <div class="mega" role="region" aria-label="Treatments">
          <div class="mega-inner">
            <div class="mega-intro">
              <p class="eyebrow">13 treatments · one roof</p>
              <h3>Not sure what you need?</h3>
              <p>Start with a relaxed consultation. We will examine, explain and quote before anything begins.</p>
              <a class="text-link" href="/book?treatment=svc-preventive">Book a check-up ${icon('arrow-right')}</a>
            </div>
            <div class="mega-main">
              <ul class="mega-list">
                ${services
                  .map(
                    (sv) => `<li><a href="/services/${sv.slug}">${icon(sv.icon)}<span><strong>${escapeHtml(sv.name)}</strong><small>from ${formatINR(sv.priceFrom)}</small></span></a></li>`,
                  )
                  .join('')}
              </ul>
              <a class="mega-all" href="/services">View all treatments &amp; pricing ${icon('arrow-right')}</a>
            </div>
          </div>
        </div>
      </div>`;
    })
    .join('');

  return `<div class="announce">
    <div class="container announce-inner">
      <p><span class="ping" aria-hidden="true"></span>${escapeHtml(s.announcement || 'Same-day emergency dental slots available today')}</p>
      <div class="announce-links">
        <a href="${telLink(s.phonePrimary)}">${icon('phone')} ${formatPhoneDisplay(s.phonePrimary)}</a>
        <span class="announce-sep" aria-hidden="true"></span>
        <span>${escapeHtml(s.hoursWeekday)}</span>
      </div>
    </div>
  </div>
  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      ${brandMark(s)}
      <nav class="main-nav" id="mainNav" aria-label="Primary navigation">
        <div class="nav-mobile-head">
          <span class="nav-mobile-title">Menu</span>
          <button class="nav-close" type="button" data-nav-close aria-label="Close menu">${icon('close')}</button>
        </div>
        <div class="nav-links">${navHtml}</div>
        <div class="nav-mobile-cta">
          <a class="btn btn-whatsapp btn-block" data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')} Book on WhatsApp</a>
          <a class="btn btn-outline-dark btn-block" href="${telLink(s.phonePrimary)}">${icon('phone')} Call ${formatPhoneDisplay(s.phonePrimary)}</a>
          <a class="nav-mobile-mail" href="mailto:${escapeHtml(s.email)}">${icon('mail')} ${escapeHtml(s.email)}</a>
        </div>
      </nav>
      <div class="header-actions">
        <a class="header-call" href="${telLink(s.phonePrimary)}">
          <span class="header-call-icon">${icon('phone')}</span>
          <span><small>Call us</small><strong>${formatPhoneDisplay(s.phonePrimary)}</strong></span>
        </a>
        <a class="btn btn-primary btn-sm header-book" href="/book">Book appointment ${icon('arrow-up-right')}</a>
        <button class="nav-toggle" id="navToggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav">
          ${icon('menu')}<span>Menu</span>
        </button>
      </div>
    </div>
  </header>
  <div class="nav-scrim" id="navScrim" aria-hidden="true"></div>`;
}

function footer(db) {
  const s = db.settings;
  const services = db.services.filter((x) => x.active);
  const year = new Date().getFullYear();
  const quick = [
    ['/about', 'About the clinic'],
    ['/services', 'All treatments'],
    ['/gallery', 'Gallery'],
    ['/blog', 'Dental blog'],
    ['/contact', 'Contact & directions'],
    ['/book', 'Book an appointment'],
  ];
  const socials = [
    ['facebook', 'Facebook', s.social?.facebook],
    ['instagram', 'Instagram', s.social?.instagram],
    ['youtube', 'YouTube', s.social?.youtube],
  ].filter(([, , url]) => url);

  return `<footer class="site-footer">
    <div class="container footer-top">
      <div class="footer-brand">
        ${brandMark(s, { light: true })}
        <p class="footer-blurb">A neighbourhood dental clinic in Mallapur where the explanation is as important as the treatment. Gentle hands, honest quotes, and a team that remembers your name.</p>
        <div class="footer-socials">
          ${socials.map(([ic, label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener" aria-label="${label}">${icon(ic)}</a>`).join('')}
        </div>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul>${quick.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>
      </div>
      <div class="footer-col">
        <h4>Treatments</h4>
        <ul>${services.slice(0, 7).map((sv) => `<li><a href="/services/${sv.slug}">${escapeHtml(sv.name)}</a></li>`).join('')}</ul>
        <a class="footer-more" href="/services">+ ${Math.max(services.length - 7, 1)} more treatments</a>
      </div>
      <div class="footer-col footer-visit">
        <h4>Visit us</h4>
        <address>
          ${escapeHtml(s.addressLine1)}<br>
          ${escapeHtml(s.addressLine2)}<br>
          ${escapeHtml(s.city)}, ${escapeHtml(s.state)} ${escapeHtml(s.pincode)}
        </address>
        <p class="footer-contact"><a href="${telLink(s.phonePrimary)}">${formatPhoneDisplay(s.phonePrimary)}</a>${s.phoneSecondary ? `, <a href="${telLink(s.phoneSecondary)}">${formatPhoneDisplay(s.phoneSecondary)}</a>` : ''}</p>
        <p class="footer-contact"><a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></p>
        <p class="footer-hours">${icon('clock')} <span>${escapeHtml(s.hoursWeekday)}<br>${escapeHtml(s.hoursSunday)}</span></p>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>© ${year} ${escapeHtml(s.clinicName)}, Mallapur. All rights reserved.</p>
      <p class="footer-note">Caring for smiles across Mallapur, Nacharam, Uppal, Habsiguda &amp; Moula Ali.</p>
      <a class="footer-admin" href="/admin">${icon('lock')} Staff login</a>
    </div>
  </footer>`;
}

function floatingActions(db) {
  const s = db.settings;
  return `<a class="wa-float" data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener" aria-label="Chat with Khushi Dental Clinic on WhatsApp">
      ${icon('whatsapp')}<span class="wa-float-label">Chat with us</span>
    </a>
    <nav class="mobile-bar" aria-label="Quick actions">
      <a href="${telLink(s.phonePrimary)}">${icon('phone')}<span>Call</span></a>
      <a class="mobile-bar-wa" data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a>
      <a href="/book">${icon('calendar')}<span>Book</span></a>
    </nav>
    <div class="toast-stack" id="toastStack" aria-live="polite"></div>`;
}

function dentistSchema(db, origin) {
  const s = db.settings;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${origin}/#clinic`,
    name: s.clinicName,
    url: `${origin}/`,
    image: `${origin}/images/clinic-interior.webp`,
    logo: `${origin}/favicon.svg`,
    description: s.tagline,
    telephone: `+91-${normalizePhone(s.phonePrimary)}`,
    email: s.email,
    priceRange: '₹₹',
    medicalSpecialty: 'Dentistry',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${s.addressLine1}, ${s.addressLine2}`,
      addressLocality: s.city,
      addressRegion: s.state,
      postalCode: s.pincode,
      addressCountry: 'IN',
    },
    areaServed: ['Mallapur', 'Nacharam', 'Uppal', 'Habsiguda', 'Moula Ali', 'ECIL', 'Hyderabad'],
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:30', closes: '20:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '10:00', closes: '13:00' },
    ],
  };
  if (Number(s.reviewCount) > 0 && Number(s.rating) > 0) {
    schema.aggregateRating = { '@type': 'AggregateRating', ratingValue: Number(s.rating), reviewCount: Number(s.reviewCount) };
  }
  const sameAs = [s.social?.facebook, s.social?.instagram, s.social?.youtube].filter(Boolean);
  if (sameAs.length) schema.sameAs = sameAs;
  return schema;
}

/**
 * Full HTML document shell shared by every public page.
 */
export function layout({
  db,
  title = '',
  description = '',
  active = '',
  origin = '',
  path = '/',
  body = '',
  jsonLd = [],
  bodyClass = '',
  scripts = [],
  noindex = false,
  preloadImage = '',
}) {
  const s = db.settings;
  const fullTitle = title.includes(s.clinicName) ? title : `${title} | ${s.clinicName}, Mallapur`;
  const desc = (description || `${s.clinicName} in Mallapur, Hyderabad offers gentle, honest dental care — root canals, implants, braces, whitening and kids dentistry. Book on WhatsApp or online.`).slice(0, 300);
  const canonical = `${origin}${path === '/' ? '/' : path}`;
  const ogImage = `${origin}${preloadImage || '/images/hero-smile.webp'}`;
  const schemas = [dentistSchema(db, origin), ...jsonLd.filter(Boolean)];
  const currentYear = new Date().getFullYear();

  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(desc)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(s.clinicName)}">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(desc)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#0c0a08">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  ${preloadImage ? `<link rel="preload" as="image" href="${escapeHtml(preloadImage)}" fetchpriority="high">` : ''}
  <link rel="stylesheet" href="/css/site.css">
  <link rel="stylesheet" href="/css/sections.css">
  <link rel="stylesheet" href="/css/pages.css">
  <link rel="stylesheet" href="/css/responsive.css">
  <script type="application/ld+json">${JSON.stringify(schemas)}</script>
</head>
<body class="${escapeHtml(bodyClass)}" data-year="${currentYear}">
  ${iconSprite()}
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(db, active)}
  <main id="main">
    ${body}
  </main>
  ${footer(db)}
  ${floatingActions(db)}
  <script src="/js/site.js" defer></script>
  ${scripts.map((src) => `<script src="${escapeHtml(src)}" defer></script>`).join('\n  ')}
</body>
</html>`;
}

/** Small reusable page-hero used on inner pages. */
export function pageHero({ eyebrow, title, intro = '', crumbs = [], accent = '' }) {
  return `<section class="page-hero">
    <div class="container page-hero-inner">
      <div class="page-hero-copy reveal">
        ${crumbs.length ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([label, href], i) => (href ? `<a href="${href}">${escapeHtml(label)}</a>${icon('chevron-right')}` : `<span aria-current="page">${escapeHtml(label)}</span>`)).join('')}</nav>` : ''}
        <p class="eyebrow"><span class="eyebrow-dot"></span>${escapeHtml(eyebrow)}</p>
        <h1 class="display">${title}${accent ? ` <em>${accent}</em>` : ''}</h1>
        ${intro ? `<p class="lead">${intro}</p>` : ''}
      </div>
    </div>
    <div class="page-hero-blob" aria-hidden="true"></div>
  </section>`;
}

/** Final call-to-action band used at the bottom of most pages. */
export function ctaBand(db, { title = 'A happier smile is one message away.', text = 'Tell us what is bothering you — or simply book a check-up. We will take it from there.' } = {}) {
  const s = db.settings;
  const msg = "Hi Khushi Dental Clinic, I'd like to book an appointment.";
  return `<section class="cta-band">
    <div class="container">
      <div class="cta-card reveal">
        <div class="cta-copy">
          <p class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span>We are accepting new patients</p>
          <h2 class="display">${title}</h2>
          <p>${text}</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-whatsapp btn-lg" data-wa href="${waLink(s, msg)}" data-wa-msg="${escapeHtml(msg)}" target="_blank" rel="noopener">${icon('whatsapp')} Book on WhatsApp</a>
          <a class="btn btn-light btn-lg" href="/book">Book online ${icon('arrow-right')}</a>
          <a class="cta-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Or call ${formatPhoneDisplay(s.phonePrimary)}</a>
        </div>
        <span class="cta-ornament" aria-hidden="true">${icon('tooth')}</span>
      </div>
    </div>
  </section>`;
}
