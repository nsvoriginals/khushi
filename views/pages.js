import { icon } from './icons.js';
import { ctaBand, layout, pageHero, telLink, waLink } from './layout.js';
import { doctorCard, faqList, sectionHead, serviceCard, stars } from './components.js';
import { escapeHtml, formatPhoneDisplay } from '../lib/util.js';

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
export function renderAbout({ db, origin = '' }) {
  const s = db.settings;
  const since = Math.max(2000, new Date().getFullYear() - (Number(s.yearsCount) || 12));

  const values = [
    ['heart', 'We listen before we look', 'Your story comes first: what hurts, what you are worried about, what you can spend. The examination only makes sense after that.'],
    ['users', 'Plain language, always', 'No jargon walls. We will tell you what is happening in words you would use yourself, and show you on the X-ray or scan.'],
    ['shield', 'No treatment without a quote', 'Every option comes with a written price — including the option of waiting. You choose with your eyes open.'],
    ['sparkle', 'Comfort is a clinical skill', 'Numbing gel, slow injections, agreed pause signals and breaks whenever you need them. Being gentle is something we practise.'],
  ];

  const body = `
  ${pageHero({
    eyebrow: 'About Khushi Dental Clinic',
    title: 'Dentistry with a <em>human</em> side.',
    intro: 'We are a neighbourhood dental clinic in Mallapur, Hyderabad — the kind of place where you are greeted by name, told the truth about your teeth, and never rushed out of the chair.',
    crumbs: [['Home', '/'], ['About us', null]],
  })}

  <section class="section about-story">
    <div class="container about-grid">
      <div class="about-media reveal">
        <img class="about-img-main" src="/images/clinic-reception.webp" alt="The welcoming reception area of Khushi Dental Clinic in Mallapur" loading="lazy" width="680" height="760">
        <img class="about-img-small" src="/images/dentist-patient.webp" alt="A dentist treating a patient at Khushi Dental Clinic" loading="lazy" width="380" height="300">
        <div class="about-badge"><strong>${since}</strong><span>caring for Mallapur since</span></div>
      </div>
      <div class="about-copy">
        <p class="eyebrow reveal"><span class="eyebrow-dot"></span>Our story</p>
        <h2 class="display reveal" style="--d:60ms">It started with a complaint we kept hearing: <em>“I don't want to be lectured.”</em></h2>
        <p class="reveal" style="--d:110ms">People were not avoiding the dentist because they did not care about their teeth. They were avoiding the rush, the judgement and the feeling that nobody had time to explain anything. So we built the opposite of that.</p>
        <p class="reveal" style="--d:150ms">Khushi Dental Clinic opened its doors in Mallapur with two treatment rooms, a sterilisation bay we are genuinely proud of, and a rule that still guides every appointment: <strong>no one leaves the room without understanding their own treatment plan.</strong></p>
        <p class="reveal" style="--d:190ms">Today we care for families across Mallapur, Nacharam, Uppal, Habsiguda and ECIL — from a child's first check-up to full-mouth rehabilitation for grandparents. The equipment has got better. The rule has not changed.</p>
        <div class="about-stats reveal" style="--d:230ms">
          <div><strong>${s.yearsCount}+</strong><span>years in Mallapur</span></div>
          <div><strong>${Number(s.patientsCount).toLocaleString('en-IN')}+</strong><span>smiles cared for</span></div>
          <div><strong>${Number(s.rating).toFixed(1)}★</strong><span>${s.reviewCount} Google reviews</span></div>
          <div><strong>${db.doctors.length}</strong><span>specialist dentists</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section values-section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'What we stand for',
        title: 'Four promises we make to <em>every patient.</em>',
        text: 'They are not posters on the wall. They are the things patients tell us they notice most.',
      })}
      <div class="values-grid">
        ${values
          .map(
            ([ic, title, text], i) => `<article class="value-card reveal" style="--d:${i * 70}ms">
              <div class="value-card-top"><span class="value-icon">${icon(ic)}</span><span class="value-num">0${i + 1}</span></div>
              <h3>${title}</h3>
              <p>${text}</p>
            </article>`,
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section safety-section">
    <div class="container safety-grid">
      <div class="safety-media reveal">
        <img src="/images/clinic-operatory.webp" alt="A sterile dental operatory at Khushi Dental Clinic" loading="lazy" width="760" height="620">
        <div class="safety-chip"><span>${icon('shield')}</span><div><strong>Autoclave sterilisation</strong><small>Every instrument, every patient</small></div></div>
      </div>
      <div class="safety-copy">
        <p class="eyebrow reveal"><span class="eyebrow-dot"></span>Safety &amp; hygiene</p>
        <h2 class="display reveal" style="--d:60ms">Sterile isn't a slogan here. It's a <em>checklist we sign.</em></h2>
        <p class="lead reveal" style="--d:110ms">You should never have to wonder whether the instruments are clean. At Khushi, you can see the process — and ask us about any part of it.</p>
        <ul class="check-list check-list-dark">
          <li class="reveal"><span>${icon('check')}</span>Instruments cleaned, pouch-sealed and autoclaved before every appointment</li>
          <li class="reveal"><span>${icon('check')}</span>Pouches opened in front of you at the chair</li>
          <li class="reveal"><span>${icon('check')}</span>Disposable needles, suction tips, gloves and masks — used once, never reused</li>
          <li class="reveal"><span>${icon('check')}</span>Chair, spittoon and light handles wiped with hospital-grade disinfectant between patients</li>
          <li class="reveal"><span>${icon('check')}</span>Digital X-rays and CBCT scans, so radiation is kept as low as reasonably possible</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section team-section">
    <div class="container">
      ${sectionHead({
        eyebrow: 'The team',
        title: 'The people you will meet in the <em>chair.</em>',
        text: 'A small, stable team — so the face that examines you is the face that treats you and sees you at your review.',
      })}
      <div class="team-grid">
        ${db.doctors.map((d, i) => doctorCard(d, i)).join('')}
      </div>
    </div>
  </section>

  ${ctaBand(db, { title: 'Come say hello. Your first visit can be just a conversation.', text: 'A check-up, a listen and a clear plan — no pressure to start treatment on the same day.' })}`;

  return layout({
    db,
    title: 'About Us — A Gentler Dental Clinic in Mallapur, Hyderabad',
    description: 'Meet Khushi Dental Clinic in Mallapur: experienced dentists, transparent pricing and a comfort-first approach. Serving Nacharam, Uppal, Habsiguda and ECIL since 2014.',
    active: 'about',
    origin,
    path: '/about',
    body,
    preloadImage: '/images/clinic-reception.webp',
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
    { q: 'How is the price of my treatment decided?', a: 'Every price on this page is a starting point. After examining you (and taking an X-ray if needed), we give you a written, itemised estimate that is valid for 30 days. Complex cases — molars, retreatments, implants — cost more than the starting price; we explain why before you decide.' },
    { q: 'Do you offer EMI or instalments?', a: 'Yes, for braces, aligners, implants and larger treatment plans. Most patients pay a booking amount and then monthly instalments over the course of treatment. Ask at the front desk or on WhatsApp for the options that apply to your plan.' },
    { q: 'Is the consultation fee adjusted against treatment?', a: 'The ₹500 consultation fee covers a full examination and a written plan. If you start treatment with us within 30 days, we adjust the consultation fee against your first procedure.' },
    { q: 'What if I need a second opinion?', a: 'You are welcome to bring an existing treatment plan or X-rays from another clinic. We will look at them, tell you what we agree with and what we would do differently — and never pressure you to switch.' },
  ];

  const body = `
  ${pageHero({
    eyebrow: 'Treatments & pricing',
    title: 'Every treatment, with the price <em>up front.</em>',
    intro: 'Thirteen focused treatments, one standard of care. The prices below are honest starting points — after your check-up you will get a written, itemised quote that matches your actual teeth, not a best-case guess.',
    crumbs: [['Home', '/'], ['Services', null]],
    accent: '',
  })}

  <section class="section services-page">
    <div class="container">
      <div class="filter-row reveal" role="tablist" aria-label="Filter treatments by category">
        ${categories.map((c, i) => `<button type="button" class="chip${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
      </div>
      <div class="service-grid" id="servicesGrid">
        ${active.map((sv, i) => serviceCard(sv, i)).join('')}
      </div>
      <p class="filter-empty" id="filterEmpty" hidden>No treatments in this category yet. Try “All”.</p>
      <p class="price-note reveal"><span>${icon('check')}</span> All prices are in INR and include consultation, local anaesthesia and routine follow-up unless stated otherwise. Final quote after examination. ${icon('arrow-right')} <a class="text-link" href="/book?treatment=svc-preventive">Book a ₹500 check-up</a></p>
    </div>
  </section>

  <section class="section help-band">
    <div class="container help-grid">
      <div class="help-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Not sure what you need?</p>
        <h2 class="display">You don't have to diagnose yourself <em>before booking.</em></h2>
        <p class="lead">Most patients arrive saying “I think I need a root canal” when a filling, a cleaning or nothing at all is the right answer. Book a check-up and let us tell you honestly.</p>
        <div class="help-actions">
          <a class="btn btn-primary btn-lg" href="/book?treatment=svc-preventive">Book a check-up ${icon('arrow-right')}</a>
          <a class="btn btn-whatsapp btn-lg" data-wa href="${waLink(s, 'Hi Khushi Dental Clinic, I am not sure which treatment I need. Can I share my symptoms?')}" data-wa-msg="Hi Khushi Dental Clinic, I am not sure which treatment I need. Can I share my symptoms?" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
        </div>
      </div>
      <ul class="help-points">
        <li><span>01</span><div><strong>Tell us what you feel</strong><p>Pain, sensitivity, bleeding, bad breath, a crooked tooth — describe it in your own words.</p></div></li>
        <li><span>02</span><div><strong>We ask a few questions</strong><p>On WhatsApp or at the clinic, to understand how urgent it is.</p></div></li>
        <li><span>03</span><div><strong>You get a slot and an honest plan</strong><p>Same-day for emergencies, a convenient time for everything else.</p></div></li>
      </ul>
    </div>
  </section>

  <section class="section faq-section faq-section-tight">
    <div class="container faq-grid">
      <div class="faq-intro">
        <p class="eyebrow reveal"><span class="eyebrow-dot"></span>Good to know</p>
        <h2 class="display reveal" style="--d:60ms">Questions about <em>cost, EMI and second opinions.</em></h2>
        <p class="lead reveal" style="--d:120ms">Transparent pricing only works if you know what is included. Here is how our quotes work.</p>
        <a class="text-link reveal" href="/contact">Still have a question? Contact us ${icon('arrow-right')}</a>
      </div>
      <div class="faq-wrap reveal" style="--d:100ms">
        ${faqList(generalFaq, 'svc-faq')}
      </div>
    </div>
  </section>

  ${ctaBand(db, { title: 'Not sure which treatment fits? Start with a check-up.', text: '₹500 for a full examination and a written plan — adjusted against treatment if you start within 30 days.' })}`;

  return layout({
    db,
    title: 'Dental Services & Prices — Mallapur, Hyderabad',
    description: 'Dental treatments in Mallapur, Hyderabad with transparent starting prices: root canal ₹3,500, implants ₹25,000, braces & aligners ₹25,000, whitening ₹6,000 and more.',
    active: 'services',
    origin,
    path: '/services',
    body,
    scripts: ['/js/services.js'],
  });
}

// ---------------------------------------------------------------------------
// Gallery
// ---------------------------------------------------------------------------
export function renderGallery({ db, origin = '' }) {
  const items = [...db.gallery].sort((a, b) => (a.sort || 0) - (b.sort || 0));
  const categories = ['All', ...Array.from(new Set(items.map((g) => g.category)))];
  const ratios = ['ratio-a', 'ratio-b', 'ratio-c', 'ratio-d'];

  const body = `
  ${pageHero({
    eyebrow: 'Gallery',
    title: 'A look inside <em>Khushi.</em>',
    intro: 'The lounge, the treatment rooms, the technology — and a few smiles we get to see every week. No stock-photo gloss, no operating-theatre drama. This is what the place actually feels like.',
    crumbs: [['Home', '/'], ['Gallery', null]],
  })}

  <section class="section gallery-page">
    <div class="container">
      <div class="filter-row reveal" role="tablist" aria-label="Filter gallery">
        ${categories.map((c, i) => `<button type="button" class="chip${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-gallery-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
      </div>
      <div class="gallery-masonry" id="galleryMasonry">
        ${items
          .map(
            (g, i) => `<button type="button" class="gallery-tile reveal ${ratios[i % ratios.length]}" style="--d:${(i % 3) * 70}ms" data-category="${escapeHtml(g.category)}" data-lightbox data-image="${escapeHtml(g.image)}" data-title="${escapeHtml(g.title)}" data-label="${escapeHtml(g.category)}" aria-label="Open photo: ${escapeHtml(g.title)}">
              <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.title)} — Khushi Dental Clinic, Mallapur" loading="lazy" width="700" height="700">
              <span class="gallery-tile-caption"><small>${escapeHtml(g.category)}</small><strong>${escapeHtml(g.title)}</strong></span>
              <span class="gallery-zoom" aria-hidden="true">${icon('plus')}</span>
            </button>`,
          )
          .join('')}
      </div>
      <p class="gallery-note reveal">${icon('heart')} Clinic photos are our own. Smile photos are illustrative stock images for this demo build — real patient photos are published only with written consent. <a class="text-link" href="/book">Want to see it in person? ${icon('arrow-right')}</a></p>
    </div>
  </section>

  <div class="lightbox" id="lightbox" hidden role="dialog" aria-modal="true" aria-label="Gallery photo viewer">
    <button type="button" class="lb-close" data-lb-close aria-label="Close photo viewer">${icon('close')}</button>
    <button type="button" class="lb-nav lb-prev" data-lb-prev aria-label="Previous photo">${icon('arrow-left')}</button>
    <figure class="lb-figure">
      <img id="lbImage" src="" alt="">
      <figcaption><small id="lbLabel"></small><strong id="lbTitle"></strong><span id="lbCount"></span></figcaption>
    </figure>
    <button type="button" class="lb-nav lb-next" data-lb-next aria-label="Next photo">${icon('arrow-right')}</button>
  </div>

  ${ctaBand(db, { title: 'Photos are nice. Seeing it in person is better.', text: 'Book a visit — or just drop in for a look around and a chat before you decide.' })}`;

  return layout({
    db,
    title: 'Gallery — Inside Our Dental Clinic in Mallapur, Hyderabad',
    description: 'See inside Khushi Dental Clinic in Mallapur: reception, treatment rooms, sterilisation, digital X-ray and smiling patients. Book a visit on WhatsApp or online.',
    active: 'gallery',
    origin,
    path: '/gallery',
    body,
    scripts: ['/js/gallery.js'],
    preloadImage: '/images/clinic-interior.webp',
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
      <p class="eyebrow"><span class="eyebrow-dot"></span>${notFound ? 'Page not found' : 'A small hiccup'}</p>
      <h1 class="display">${notFound ? 'This page seems to have <em>slipped away.</em>' : 'Something went wrong on our side.'}</h1>
      <p class="lead">${escapeHtml(message || 'The link may be old, or the page may have moved. Let us get you back to something useful — or just talk to a human.')}</p>
      <div class="notfound-actions">
        <a class="btn btn-primary btn-lg" href="/">Back to home ${icon('arrow-right')}</a>
        <a class="btn btn-whatsapp btn-lg" data-wa href="${waLink(s)}" data-wa-msg="Hi Khushi Dental Clinic, I need some help." target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp us</a>
        <a class="btn btn-outline btn-lg" href="${telLink(s.phonePrimary)}">${icon('phone')} ${formatPhoneDisplay(s.phonePrimary)}</a>
      </div>
      <div class="notfound-links">
        <span>Popular pages:</span>
        <a href="/services">Treatments &amp; prices</a><a href="/book">Book an appointment</a><a href="/gallery">Gallery</a><a href="/contact">Contact</a><a href="/blog">Blog</a>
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
