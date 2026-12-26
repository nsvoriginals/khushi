import { icon, iconSprite } from './icons.js';
import {
  escapeHtml,
  formatPhoneDisplay,
  normalizePhone,
  whatsappLink,
} from '../lib/util.js';

export const DEFAULT_WA_MESSAGE =
  "Hi Khushi Dental Clinic, I'd like to request an appointment. My preferred date and time: ";

export function waLink(settings, message = DEFAULT_WA_MESSAGE) {
  return whatsappLink(settings.whatsapp || settings.phonePrimary, message);
}

export function telLink(phone) {
  return `tel:+91${normalizePhone(phone)}`;
}

function brandMark(settings, { light = false } = {}) {
  return `<a href="/" class="brand${light ? ' brand-light' : ''}" aria-label="${escapeHtml(settings.clinicName)} — home">
    <span class="brand-mark">${icon('tooth')}<i class="brand-dot"></i></span>
    <span class="brand-text"><strong>Khushi Dental</strong><small>Mallapur, Hyderabad</small></span>
  </a>`;
}

/** Blog stays out of navigation while no articles are published. */
export function hasPublishedPosts(db) {
  return Array.isArray(db.blog) && db.blog.some((p) => p.published);
}

function header(db, active) {
  const s = db.settings;
  const services = db.services.filter((x) => x.active);
  const links = [
    { key: 'home', label: 'Home', href: '/' },
    { key: 'about', label: 'About us', href: '/about' },
    { key: 'services', label: 'Services', href: '/services', mega: true },
    { key: 'gallery', label: 'Gallery', href: '/gallery' },
    ...(hasPublishedPosts(db) ? [{ key: 'blog', label: 'Blog', href: '/blog' }] : []),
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
              <p class="eyebrow"><span class="eyebrow-dot"></span>Treatments</p>
              <h3>Looking for a treatment?</h3>
              <p>Treatment details and prices are [to be confirmed]. Contact the clinic and we will help you find the right appointment.</p>
              <a class="text-link" href="/book">Request an appointment ${icon('arrow-right')}</a>
            </div>
            <div class="mega-main">
              <ul class="mega-list">
                ${services
                  .map(
                    (sv) => `<li><a href="/services/${escapeHtml(sv.slug)}">${icon(sv.icon)}<span><strong>${escapeHtml(sv.name)}</strong><small>Price: [to be confirmed]</small></span></a></li>`,
                  )
                  .join('')}
              </ul>
              <a class="mega-all" href="/services">View all ${services.length} treatments ${icon('arrow-right')}</a>
            </div>
          </div>
        </div>
      </div>`;
    })
    .join('');

  return `<div class="announce">
    <div class="container announce-inner">
      <p><span class="ping" aria-hidden="true"></span>${escapeHtml(s.announcement || 'Clinic timings: [to be confirmed]')}</p>
      <div class="announce-links">
        <a href="${telLink(s.phonePrimary)}">${icon('phone')} ${formatPhoneDisplay(s.phonePrimary)}</a>
        <span class="announce-sep" aria-hidden="true"></span>
        <a href="${waLink(s)}" data-wa data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp</a>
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
          <a class="btn btn-whatsapp btn-block" data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp us</a>
          <a class="btn btn-block" href="${telLink(s.phonePrimary)}">${icon('phone')} Call ${formatPhoneDisplay(s.phonePrimary)}</a>
          <a class="nav-mobile-mail" href="mailto:${escapeHtml(s.email)}">${icon('mail')} ${escapeHtml(s.email)}</a>
        </div>
      </nav>
      <div class="header-actions">
        <a class="header-call" href="${telLink(s.phonePrimary)}">
          <span class="header-call-icon">${icon('phone')}</span>
          <span><small>Call the clinic</small><strong>${formatPhoneDisplay(s.phonePrimary)}</strong></span>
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
    ...(hasPublishedPosts(db) ? [['/blog', 'Blog']] : []),
    ['/contact', 'Contact & directions'],
    ['/book', 'Request an appointment'],
  ];
  const phones = [s.phonePrimary, s.phoneSecondary, s.phoneTertiary].filter(Boolean);
  const shownServices = services.slice(0, 7);

  return `<footer class="site-footer">
    <div class="container footer-top">
      <div class="footer-brand">
        ${brandMark(s, { light: true })}
        <p>Khushi Dental Clinic is in Mallapur, Hyderabad. Call, WhatsApp or send an appointment request online. Clinic timings and treatment details are [to be confirmed].</p>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul>${quick.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>
      </div>
      <div class="footer-col">
        <h4>Treatments</h4>
        <ul>${shownServices.map((sv) => `<li><a href="/services/${escapeHtml(sv.slug)}">${escapeHtml(sv.name)}</a></li>`).join('')}</ul>
        ${services.length > shownServices.length ? `<a class="footer-more" href="/services">+ ${services.length - shownServices.length} more treatments</a>` : ''}
      </div>
      <div class="footer-col footer-visit">
        <h4>Visit us</h4>
        <address>
          ${escapeHtml(s.addressLine1)}<br>
          ${escapeHtml(s.addressLine2)}<br>
          ${escapeHtml(s.city)}, ${escapeHtml(s.state)} ${escapeHtml(s.pincode)}
        </address>
        <p class="footer-contact">${phones
          .map((p) => `<a href="${telLink(p)}">${formatPhoneDisplay(p)}</a>`)
          .join(' · ')}</p>
        <p class="footer-contact"><a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a></p>
        <p class="footer-hours">${icon('clock')} <span>Timings: ${escapeHtml(s.hoursWeekday || '[to be confirmed]')}</span></p>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>© ${year} ${escapeHtml(s.clinicName)}, Mallapur. All rights reserved.</p>
      <a class="footer-admin" href="/admin">${icon('lock')} Staff login</a>
    </div>
  </footer>`;
}

function floatingActions(db) {
  const s = db.settings;
  return `<nav class="mobile-bar" aria-label="Quick actions">
      <a href="${telLink(s.phonePrimary)}">${icon('phone')}<span>Call</span></a>
      <a data-wa href="${waLink(s)}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a>
      <a href="/book">${icon('calendar')}<span>Book</span></a>
    </nav>
    <div class="toast-stack" id="toastStack" aria-live="polite"></div>`;
}

function clinicSchema(db, origin) {
  const s = db.settings;
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${origin}/#clinic`,
    name: s.clinicName,
    url: `${origin}/`,
    logo: `${origin}/favicon.svg`,
    description: s.tagline,
    telephone: `+91-${normalizePhone(s.phonePrimary)}`,
    email: s.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${s.addressLine1}, ${s.addressLine2}`,
      addressLocality: s.city,
      addressRegion: s.state,
      postalCode: s.pincode,
      addressCountry: 'IN',
    },
  };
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
}) {
  const s = db.settings;
  const fullTitle = title.includes(s.clinicName) ? title : `${title} | ${s.clinicName}, Mallapur`;
  const desc = (
    description ||
    `${s.clinicName}, ${s.addressLine2}, ${s.city}. Call or WhatsApp ${formatPhoneDisplay(s.phonePrimary)} to request an appointment. Timings and treatment details: [to be confirmed].`
  ).slice(0, 300);
  const canonical = `${origin}${path === '/' ? '/' : path}`;
  const schemas = [clinicSchema(db, origin), ...jsonLd.filter(Boolean)].filter(Boolean);

  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(desc)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(s.clinicName)}">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(desc)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta name="theme-color" content="#0D0B09">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/tokens.css">
  <link rel="stylesheet" href="/css/site.css">
  <link rel="stylesheet" href="/css/sections.css">
  <link rel="stylesheet" href="/css/pages.css">
  <link rel="stylesheet" href="/css/responsive.css">
  ${schemas.length ? `<script type="application/ld+json">${JSON.stringify(schemas)}</script>` : ''}
</head>
<body class="${escapeHtml(bodyClass)}">
  ${iconSprite()}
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

/** Small reusable page-hero used on inner pages. Plain dark banner with glow only. */
export function pageHero({ eyebrow, title, intro = '', crumbs = [], actions = '' }) {
  return `<section class="page-hero">
    <div class="container page-hero-inner">
      <div class="page-hero-copy">
        ${
          crumbs.length
            ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs
                .map(([label, href]) =>
                  href
                    ? `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>${icon('chevron-right')}`
                    : `<span aria-current="page">${escapeHtml(label)}</span>`,
                )
                .join('')}</nav>`
            : ''
        }
        <p class="eyebrow"><span class="eyebrow-dot"></span>${escapeHtml(eyebrow)}</p>
        <h1>${escapeHtml(title)}</h1>
        ${intro ? `<p class="lead">${escapeHtml(intro)}</p>` : ''}
        ${actions ? `<div class="page-hero-actions">${actions}</div>` : ''}
      </div>
    </div>
  </section>`;
}

/** Final call-to-action band used at the bottom of most pages. */
export function ctaBand(
  db,
  {
    title = 'Need an appointment or have a question?',
    text = 'Call or WhatsApp the clinic, or send an appointment request online. Clinic timings, availability and treatment details are [to be confirmed].',
  } = {},
) {
  const s = db.settings;
  const msg = "Hi Khushi Dental Clinic, I'd like to request an appointment.";
  return `<section class="cta-band">
    <div class="container">
      <div class="cta-card">
        <div class="cta-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Contact the clinic</p>
          <h2>${escapeHtml(title)}</h2>
          <p>${escapeHtml(text)}</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-whatsapp btn-lg" data-wa href="${waLink(s, msg)}" data-wa-msg="${escapeHtml(msg)}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp us</a>
          <a class="btn btn-ghost btn-lg" href="/book">Request an appointment ${icon('arrow-right')}</a>
          <a class="cta-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Or call ${formatPhoneDisplay(s.phonePrimary)}</a>
        </div>
      </div>
    </div>
  </section>`;
}
