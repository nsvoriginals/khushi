import { icon } from './icons.js';
import { DEFAULT_WA_MESSAGE, ctaBand, layout, telLink, waLink } from './layout.js';
import { doctorCard, faqList, mapEmbed, reviewCard, sectionHead, serviceCard, stars } from './components.js';
import { getNextAvailableSlot, isClinicOpenNow } from '../lib/booking.js';
import { escapeHtml, formatPhoneDisplay } from '../lib/util.js';

const HOME_FAQ = [
  {
    q: 'Do I need an appointment, or can I just walk in?',
    a: 'Walk-ins are welcome and we will always try to fit you in. Booking ahead — on WhatsApp or through this website — means you get a slot with the dentist you want and spend less time in the waiting lounge. Dental emergencies get same-day priority; call us first so we can keep a chair ready.',
  },
  {
    q: 'What will my treatment cost?',
    a: 'A consultation is ₹500 and includes a full examination. Before any treatment starts you receive an itemised written estimate, including which parts are optional. Every treatment page on this site shows a starting price. For braces, aligners and implants we offer EMI options — just ask at the desk.',
  },
  {
    q: 'I am terrified of dental treatment. Will it hurt?',
    a: 'You are not alone — a lot of our patients tell us this on their first visit. We use a numbing gel before any injection, check that the area is properly numb before we begin, and agree on a pause signal you can use at any time. Most people are surprised by how uneventful it feels.',
  },
  {
    q: 'Do you take cards, UPI or insurance?',
    a: 'We accept cash, UPI and debit/credit cards. We are not a cashless insurance network, but we provide detailed itemised bills and treatment summaries that you can submit for reimbursement. Our front desk is happy to help with the paperwork.',
  },
  {
    q: 'How do I book an appointment?',
    a: 'Three easy ways: tap "Book on WhatsApp" anywhere on this site, use the online booking form (it takes about a minute), or call us on 99850 43999. You will receive a booking reference immediately and a confirmation from our team.',
  },
  {
    q: 'Where exactly is the clinic in Mallapur?',
    a: 'We are at #3-4-98/231/A, above Achireddy Sweet House, beside the Indian Oil petrol pump in Mallapur, Hyderabad 500076. If you are coming from Nacharam or Uppal, we are a short drive from the Mallapur junction. Use the directions button below and we will guide you.',
  },
];

function countLabel(n) {
  const num = Number(n) || 0;
  if (num >= 1000) return `${(num / 1000).toFixed(num >= 10000 ? 0 : 1).replace('.0', '')}k+`;
  return `${num}+`;
}

export function renderHome({ db, origin = '' }) {
  const s = db.settings;
  const nextSlot = getNextAvailableSlot(10);
  const openNow = isClinicOpenNow();
  const activeServices = db.services.filter((x) => x.active);
  const bySlug = Object.fromEntries(activeServices.map((x) => [x.slug, x]));
  const homeSlugs = [
    'root-canal-treatment',
    'dental-implants',
    'braces-aligners',
    'teeth-whitening',
    'smile-makeover',
    'bridges-crowns',
    'kids-dentistry',
    'preventive-dentistry',
  ];
  const homeServices = homeSlugs.map((slug) => bySlug[slug]).filter(Boolean);
  if (homeServices.length < 8) {
    activeServices.forEach((sv) => {
      if (homeServices.length < 8 && !homeServices.includes(sv) && sv.featured) homeServices.push(sv);
    });
  }
  const featuredReviews = [...db.testimonials.filter((t) => t.approved)].sort((a, b) => Number(b.featured) - Number(a.featured));
  const gallerySorted = [...db.gallery].sort((a, b) => (a.sort || 0) - (b.sort || 0));
  const findGallery = (img) => gallerySorted.find((g) => g.image === img) || null;
  const homeGalleryImages = ['/images/clinic-interior.webp', '/images/clinic-operatory.webp', '/images/treatment-scan.webp', '/images/smile-laugh.webp', '/images/kid-aligner.webp'];
  const homeGallery = homeGalleryImages
    .map((img) => findGallery(img) || { image: img, title: 'Khushi Dental Clinic', category: 'Clinic' })
    .map((g, i) => ({ ...g, cls: `g-item-${i + 1}` }));

  const waDefault = waLink(s);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const years = Math.max(1, Math.round(Number(s.yearsCount) || 12));
  const patients = Math.max(0, Math.round(Number(s.patientsCount) || 0));
  const rating = Number(s.rating) || 4.9;
  const reviewCount = Math.max(0, Math.round(Number(s.reviewCount) || 0));

  const heroPerks = [
    ['shield', 'Numbing first', 'Comfort checked before we start'],
    ['check', 'Written quotes', 'Itemised estimate before treatment'],
    ['sparkle', 'Sterile by habit', 'Sealed instruments opened in front of you'],
    ['clock', 'Same-day care', 'Emergency slots kept open daily'],
  ];

  const body = `
  <section class="hero hero-gold">
    <div class="hero-texture" aria-hidden="true"></div>
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow eyebrow-light hero-in" style="--d:0ms"><span class="eyebrow-dot"></span>Khushi Dental Clinic · Mallapur, Hyderabad</p>
        <h1 class="display hero-title hero-in" style="--d:90ms">A healthier smile starts with a <em>calmer</em> visit.</h1>
        <p class="lead hero-in" style="--d:190ms">Precision dentistry, honest pricing and zero surprises — in a clinic that feels nothing like one.</p>
        <div class="hero-actions hero-in" style="--d:290ms">
          <a class="btn btn-gold btn-lg" data-wa href="${waDefault}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">${icon('whatsapp')} Book on WhatsApp</a>
          <a class="btn btn-ghost btn-lg" href="/book">Book online ${icon('arrow-right')}</a>
        </div>
        <div class="hero-proof hero-in" style="--d:390ms">
          <div class="proof-faces" aria-hidden="true">
            <img src="/images/smile-laugh.webp" alt="" width="44" height="44">
            <img src="/images/smile-man.webm" alt="" width="44" height="44">
            <img src="/images/smile-young.webp" alt="" width="44" height="44">
          </div>
          <div class="proof-copy">
            <div class="proof-rating">${stars(5)}<strong>${rating.toFixed(1)}</strong><span>from ${reviewCount} Google reviews</span></div>
            <p>Trusted by ${countLabel(patients)} patients across Mallapur &amp; Nacharam</p>
          </div>
        </div>
      </div>

      <div class="hero-visual hero-in" style="--d:220ms">
        <div class="hero-photo-main">
          <img src="/images/hero-smile.webp" alt="A patient smiling warmly after treatment at Khushi Dental Clinic, Mallapur" width="640" height="800" fetchpriority="high">
        </div>
        <div class="hero-photo-inset">
          <img src="/images/dentist-consult.webp" alt="A dentist explaining a treatment plan to a patient" width="400" height="300">
        </div>
        <div class="hero-status-card">
          <div class="status-row"><span class="status-dot${openNow ? ' is-open' : ''}" data-open-dot></span><strong data-open-label>${openNow ? 'Open now' : 'Closed now'}</strong></div>
          <p data-setting="hoursWeekday">${escapeHtml(s.hoursWeekday)}</p>
          <a href="/contact">Get directions ${icon('arrow-right')}</a>
        </div>
        <div class="hero-slot-card">
          <span class="hero-slot-icon">${icon('calendar')}</span>
          <div class="hero-slot-text">
            <small>Next available slot</small>
            <strong data-next-slot>${nextSlot ? escapeHtml(nextSlot.label) : 'Call us for today'}</strong>
          </div>
          <a class="hero-slot-btn" data-next-slot-link href="${nextSlot ? `/book?date=${nextSlot.date}&time=${nextSlot.time}` : '/book'}">Book ${icon('arrow-right')}</a>
        </div>
        <div class="hero-seal" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs><path id="sealCircle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs>
            <text><textPath href="#sealCircle" startOffset="0">GENTLE CARE · HONEST PRICING · </textPath></text>
          </svg>
          <span>${icon('tooth')}</span>
        </div>
      </div>
    </div>
    <div class="container">
      <ul class="hero-perks hero-in" style="--d:520ms">
        ${heroPerks.map(([ic, title, text]) => `<li><span class="perk-icon">${icon(ic)}</span><div><strong>${title}</strong><small>${text}</small></div></li>`).join('')}
      </ul>
    </div>
  </section>

  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      ${[0, 1].map(() => activeServices.map((sv) => `<span>${escapeHtml(sv.name)}</span><i>${icon('tooth')}</i>`).join('')).join('')}
    </div>
  </div>

  <section class="stat-strip" aria-label="Khushi Dental Clinic at a glance">
    <div class="container stat-grid">
      <div class="stat reveal">
        <strong><span data-count="${years}" data-suffix="+">${years}+</span></strong>
        <small>Years of gentle care</small>
      </div>
      <div class="stat reveal" style="--d:90ms">
        <strong><span data-count="${patients}" data-suffix="+" data-compact>${countLabel(patients)}</span></strong>
        <small>Smiles cared for</small>
      </div>
      <div class="stat reveal" style="--d:180ms">
        <strong><span data-count="${rating}" data-decimals="1">${rating.toFixed(1)}</span><i aria-hidden="true">★</i></strong>
        <small>${reviewCount} Google reviews</small>
      </div>
      <div class="stat reveal" style="--d:270ms">
        <strong><span data-count="${activeServices.length}">${activeServices.length}</span></strong>
        <small>Treatments under one roof</small>
      </div>
    </div>
  </section>

  <section class="section services-section" id="treatments">
    <div class="container">
      ${sectionHead({
        eyebrow: 'What we treat',
        title: 'Everything your smile needs, <em>under one roof.</em>',
        linkHref: '/services',
        linkLabel: `Explore all ${activeServices.length} treatments`,
      })}
      <div class="service-grid">
        ${homeServices.map((sv, i) => serviceCard(sv, i)).join('')}
      </div>
      <p class="services-foot reveal">Also treating: ${['Dental Fillings', 'Wisdom Teeth Removal', 'Dentures', 'Advanced Gum Treatment', 'Digital Smile Designing'].map((n) => {
        const found = bySlug[Object.keys(bySlug).find((k) => bySlug[k].name === n)];
        return found ? `<a href="/services/${found.slug}">${escapeHtml(n)}</a>` : escapeHtml(n);
      }).join('<span>·</span>')} <a class="text-link" href="/services">See all ${activeServices.length} treatments ${icon('arrow-right')}</a></p>
    </div>
  </section>

  <section class="section principles principles-dark" id="difference">
    <div class="container split-grid">
      <div class="principles-copy">
        <p class="eyebrow eyebrow-light reveal"><span class="eyebrow-dot"></span>The Khushi difference</p>
        <h2 class="display reveal" style="--d:70ms">No surprises. <em>Ever.</em></h2>
        <p class="lead reveal" style="--d:140ms">You will know what is happening, why, what it costs and how long it takes — before we pick up a single instrument.</p>
        <a class="text-link reveal" style="--d:210ms" href="/about">How we practise ${icon('arrow-right')}</a>
      </div>
      <ol class="promise-list">
        <li class="reveal">
          <span class="promise-num">01</span>
          <div><h3>We numb before we work.</h3><p>Numbing gel first, checked before we start. You feel pressure, not pain — raise your hand any time to pause.</p></div>
        </li>
        <li class="reveal" style="--d:110ms">
          <span class="promise-num">02</span>
          <div><h3>The price comes before the treatment.</h3><p>A written, itemised estimate — with the optional extras marked. If the plan changes midway, we stop and talk first.</p></div>
        </li>
        <li class="reveal" style="--d:220ms">
          <span class="promise-num">03</span>
          <div><h3>One dentist, start to finish.</h3><p>The dentist who examines you treats you, reviews you and answers your WhatsApp questions afterwards.</p></div>
        </li>
      </ol>
    </div>
  </section>

  <section class="section story-band">
    <div class="container story-grid">
      <div class="story-media reveal reveal-scale">
        <img class="story-img-main" src="/images/clinic-interior.webp" alt="The bright, calm interior of Khushi Dental Clinic in Mallapur" loading="lazy" width="720" height="820">
        <img class="story-img-small" src="/images/dentist-patient.webp" alt="A dentist treating a patient at Khushi Dental Clinic" loading="lazy" width="380" height="300">
        <div class="story-badge"><strong>${s.yearsCount}+</strong><span>years of<br>gentle care</span></div>
      </div>
      <div class="story-copy">
        <p class="eyebrow eyebrow-light reveal"><span class="eyebrow-dot"></span>Inside the clinic</p>
        <h2 class="display reveal" style="--d:70ms">Less like a hospital. More like a <em>living room</em> with great equipment.</h2>
        <p class="reveal" style="--d:140ms">Warm light, a chair you can actually relax in — and equipment you can trust.</p>
        <ul class="check-list">
          <li class="reveal"><span>${icon('check')}</span>Sealed instruments opened in front of you</li>
          <li class="reveal" style="--d:70ms"><span>${icon('check')}</span>Digital X-rays with a fraction of the radiation</li>
          <li class="reveal" style="--d:140ms"><span>${icon('check')}</span>Straight answers on what can wait and what cannot</li>
          <li class="reveal" style="--d:210ms"><span>${icon('check')}</span>A WhatsApp aftercare check after every procedure</li>
        </ul>
        <a class="btn btn-light reveal" style="--d:260ms" href="/about">Meet the team ${icon('arrow-right')}</a>
      </div>
    </div>
  </section>

  <section class="section visit-section">
    <div class="container">
      <div class="section-head is-center reveal">
        <div class="section-head-main">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Your first visit</p>
          <h2 class="display">Four easy steps to a <em>happier smile.</em></h2>
        </div>
      </div>
      <ol class="visit-steps">
        <li class="visit-step reveal">
          <span class="visit-num">01</span>
          <span class="visit-icon">${icon('whatsapp')}</span>
          <h3>Say hello</h3>
          <p>Book online or on WhatsApp and pick a slot. We confirm within minutes during clinic hours.</p>
          <span class="visit-tag">2 minutes</span>
        </li>
        <li class="visit-step reveal" style="--d:100ms">
          <span class="visit-num">02</span>
          <span class="visit-icon">${icon('users')}</span>
          <h3>We listen first</h3>
          <p>A proper look, an X-ray only if needed, and a real conversation about what you need.</p>
          <span class="visit-tag">20–30 minutes</span>
        </li>
        <li class="visit-step reveal" style="--d:200ms">
          <span class="visit-num">03</span>
          <span class="visit-icon">${icon('calendar')}</span>
          <h3>Plan and price</h3>
          <p>A written plan with options, timeline and an itemised estimate. Nothing starts until you say yes.</p>
          <span class="visit-tag">Same visit</span>
        </li>
        <li class="visit-step reveal" style="--d:300ms">
          <span class="visit-num">04</span>
          <span class="visit-icon">${icon('tooth')}</span>
          <h3>Treatment, your pace</h3>
          <p>Numbing, breaks, music or silence — whatever keeps you comfortable. We check in the next day.</p>
          <span class="visit-tag">As planned</span>
        </li>
      </ol>
    </div>
  </section>

  <section class="section team-section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'The people behind the smiles',
        title: 'Two dentists. One shared <em>bedside manner.</em>',
        text: 'Nobody leaves the room without understanding their own treatment plan.',
        linkHref: '/about',
        linkLabel: 'More about the clinic',
      })}
      <div class="team-grid">
        ${db.doctors.map((d, i) => doctorCard(d, i)).join('')}
      </div>
    </div>
  </section>

  <section class="section reviews-section">
    <div class="container">
      <div class="reviews-head">
        <div>
          <p class="eyebrow eyebrow-light reveal"><span class="eyebrow-dot"></span>In their words</p>
          <h2 class="display reveal" style="--d:70ms">Reviewed by the people who were <em>nervous.</em></h2>
        </div>
        <div class="reviews-aside reveal" style="--d:140ms">
          <div class="reviews-score">
            <strong>${rating.toFixed(1)}</strong>
            <div>${stars(s.rating)}<span>${reviewCount} Google reviews</span></div>
          </div>
          <div class="reviews-controls">
            <button type="button" class="round-btn" data-reviews-prev aria-label="Previous reviews">${icon('arrow-left')}</button>
            <button type="button" class="round-btn" data-reviews-next aria-label="Next reviews">${icon('arrow-right')}</button>
          </div>
        </div>
      </div>
      <div class="reviews-track" id="reviewsTrack" tabindex="0" aria-label="Patient reviews">
        ${featuredReviews.map((t, i) => reviewCard(t, i)).join('')}
      </div>
      <div class="reviews-foot reveal">
        <span class="muted">Reviews shared with consent. Every smile is different — results vary.</span>
        <a class="text-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`${s.clinicName} ${s.area} ${s.city} reviews`)}">Read more on Google ${icon('arrow-up-right')}</a>
      </div>
    </div>
  </section>

  <section class="section home-gallery-section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'A look inside',
        title: 'Clean, calm and <em>camera-ready.</em>',
        text: 'The lounge, the treatment rooms and a few smiles we are proud of.',
        linkHref: '/gallery',
        linkLabel: 'Open the full gallery',
      })}
      <div class="home-gallery">
        ${homeGallery
          .map(
            (g, i) => `<a class="home-gallery-item ${g.cls} reveal reveal-scale" style="--d:${i * 70}ms" href="/gallery" aria-label="${escapeHtml(g.title)}">
              <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.title)}" loading="lazy" width="800" height="600">
              <span class="hg-caption"><small>${escapeHtml(g.category)}</small>${escapeHtml(g.title)}</span>
            </a>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section faq-section">
    <div class="container faq-grid">
      <div class="faq-intro">
        <p class="eyebrow reveal"><span class="eyebrow-dot"></span>Before you ask</p>
        <h2 class="display reveal" style="--d:70ms">The questions we hear at the desk, <em>answered honestly.</em></h2>
        <p class="lead reveal" style="--d:140ms">Something else on your mind? Message us on WhatsApp — a real person from the clinic replies, not a bot.</p>
        <div class="faq-cta reveal" style="--d:210ms">
          <span class="faq-cta-icon">${icon('whatsapp')}</span>
          <div><strong>Ask us anything</strong><small>We usually reply within minutes during clinic hours</small></div>
          <a class="btn btn-gold" data-wa href="${waLink(s, 'Hi Khushi Dental Clinic, I have a question: ')}" data-wa-msg="Hi Khushi Dental Clinic, I have a question: " target="_blank" rel="noopener">Message ${icon('arrow-up-right')}</a>
        </div>
      </div>
      <div class="faq-wrap reveal" style="--d:100ms">
        ${faqList(HOME_FAQ, 'home-faq')}
      </div>
    </div>
  </section>

  <section class="section location-section" id="location">
    <div class="container location-grid">
      <div class="location-info">
        <p class="eyebrow reveal"><span class="eyebrow-dot"></span>Find us</p>
        <h2 class="display reveal" style="--d:70ms">Right in the heart of <em>Mallapur.</em></h2>
        <p class="lead reveal" style="--d:140ms">Easy to reach from Nacharam, Uppal, Habsiguda, Moula Ali and ECIL — with parking right outside.</p>
        <ul class="contact-list">
          <li class="reveal">
            <span class="contact-icon">${icon('map-pin')}</span>
            <div><small>Address</small><p data-setting="address">${escapeHtml(s.addressLine1)}<br>${escapeHtml(s.addressLine2)}, ${escapeHtml(s.city)} ${escapeHtml(s.pincode)}</p></div>
          </li>
          <li class="reveal" style="--d:70ms">
            <span class="contact-icon">${icon('clock')}</span>
            <div><small>Timings</small><p><span data-setting="hoursWeekday">${escapeHtml(s.hoursWeekday)}</span><br><span data-setting="hoursSunday">${escapeHtml(s.hoursSunday)}</span></p></div>
          </li>
          <li class="reveal" style="--d:140ms">
            <span class="contact-icon">${icon('phone')}</span>
            <div><small>Call or WhatsApp</small><p><a data-setting="phonePrimaryLink" href="${telLink(s.phonePrimary)}">${formatPhoneDisplay(s.phonePrimary)}</a>${s.phoneSecondary ? ` · <a data-setting="phoneSecondaryLink" href="${telLink(s.phoneSecondary)}">${formatPhoneDisplay(s.phoneSecondary)}</a>` : ''}<br><a data-setting="whatsappLink" data-wa href="${waDefault}" data-wa-msg="${escapeHtml(DEFAULT_WA_MESSAGE)}" target="_blank" rel="noopener">Message on WhatsApp ${icon('arrow-up-right')}</a></p></div>
          </li>
        </ul>
        <div class="location-actions reveal" style="--d:200ms">
          <a class="btn btn-primary" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(s.mapQuery)}">${icon('map-pin')} Get directions</a>
          <a class="btn btn-outline" href="/contact">Contact page ${icon('arrow-right')}</a>
        </div>
      </div>
      <div class="map-card reveal reveal-scale" style="--d:140ms">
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
    title: 'Khushi Dental Clinic, Mallapur — Gentle, Honest Dentistry in Hyderabad',
    description: `Gentle, honest dental care in Mallapur, Hyderabad. Root canals, implants, braces, whitening & kids dentistry. Book instantly on WhatsApp or online. Rated ${s.rating}★ by ${s.reviewCount} patients.`,
    active: 'home',
    origin,
    path: '/',
    body,
    jsonLd: [faqSchema],
    preloadImage: '/images/hero-smile.webp',
  });
}
