import { icon } from './icons.js';
import { ctaBand, layout, pageHero, telLink, waLink } from './layout.js';
import { sectionHead } from './components.js';
import { escapeHtml, formatDateNumeric, renderRichText, todayIST } from '../lib/util.js';

function postCard(post, i = 0) {
  return `<article class="post-card reveal" style="--d:${(i % 3) * 80}ms">
    <a class="post-card-media" href="/blog/${escapeHtml(post.slug)}" aria-label="Read: ${escapeHtml(post.title)}">
      <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" loading="lazy" width="640" height="420">
      <span class="post-cat">${escapeHtml(post.category)}</span>
    </a>
    <div class="post-card-body">
      <p class="post-meta">${escapeHtml(formatDateNumeric(post.date))} <span aria-hidden="true">·</span> ${Number(post.readMins) || 4} min read</p>
      <h3><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a></h3>
      <p>${escapeHtml(post.excerpt || '')}</p>
      <a class="text-link" href="/blog/${escapeHtml(post.slug)}">Read article ${icon('arrow-right')}</a>
    </div>
  </article>`;
}

export function renderBlog({ db, origin = '', path = '/blog' }) {
  const s = db.settings;
  const posts = [...db.blog].filter((p) => p.published).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const [featured, ...rest] = posts;

  const body = `
  ${pageHero({
    eyebrow: 'The Khushi blog',
    title: 'Dental answers, minus the <em>jargon.</em>',
    intro: 'Straight-talking guides from our dentists — what treatments really involve, what they cost, and when you can safely wait. Written for people who would rather not be lectured.',
    crumbs: [['Home', '/'], ['Blog', null]],
  })}

  <section class="section blog-page">
    <div class="container">
      ${
        featured
          ? `<article class="featured-post reveal">
              <a class="featured-post-media" href="/blog/${escapeHtml(featured.slug)}" aria-label="Read: ${escapeHtml(featured.title)}">
                <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.title)}" width="820" height="640" fetchpriority="high">
                <span class="post-cat">${escapeHtml(featured.category)}</span>
              </a>
              <div class="featured-post-copy">
                <p class="post-meta"><span class="featured-flag">Editor’s pick</span> ${escapeHtml(formatDateNumeric(featured.date))} <span aria-hidden="true">·</span> ${Number(featured.readMins) || 4} min read</p>
                <h2 class="display"><a href="/blog/${escapeHtml(featured.slug)}">${escapeHtml(featured.title)}</a></h2>
                <p class="lead">${escapeHtml(featured.excerpt || '')}</p>
                <a class="btn btn-primary" href="/blog/${escapeHtml(featured.slug)}">Read the article ${icon('arrow-right')}</a>
              </div>
            </article>`
          : `<p class="empty-state">We are writing our first articles. In the meantime, WhatsApp us your dental question — we are happy to answer.</p>`
      }

      ${
        rest.length
          ? `<div class="blog-grid">
              ${rest.map((p, i) => postCard(p, i)).join('')}
            </div>`
          : ''
      }

      <div class="blog-note reveal">
        <div>
          <p class="eyebrow"><span class="eyebrow-dot"></span>Got a question?</p>
          <h3>If you have a dental worry, we can write about it — or just answer it.</h3>
        </div>
        <a class="btn btn-whatsapp" data-wa href="${waLink(s, 'Hi Khushi Dental Clinic, I have a dental question I would like you to write about: ')}" data-wa-msg="Hi Khushi Dental Clinic, I have a dental question I would like you to write about: " target="_blank" rel="noopener">${icon('whatsapp')} Send it on WhatsApp</a>
      </div>
    </div>
  </section>

  ${ctaBand(db, { title: 'Reading is good. Getting it checked is better.', text: 'If something you read here sounds like your teeth, book a check-up. We will look, explain and quote before anything begins.' })}`;

  return layout({
    db,
    title: 'Dental Blog — Honest Advice from Dentists in Mallapur, Hyderabad',
    description: 'Practical dental health articles from the dentists at Khushi Dental Clinic, Mallapur: root canals, braces for adults, teeth whitening, kids dentistry and more.',
    active: 'blog',
    origin,
    path,
    body,
    preloadImage: featured?.image || '/images/clinic-interior.webp',
  });
}

export function renderBlogPost({ db, post, related = [], origin = '', path = '' }) {
  const s = db.settings;
  const author = db.doctors[0] || { name: 'The Khushi dental team', role: 'Khushi Dental Clinic', image: '/images/doctor-ananya.webp' };
  const waMsg = `Hi Khushi Dental Clinic, I read your article "${post.title}" and have a question:`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `${origin}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    author: { '@type': 'Person', name: author.name, jobTitle: author.role },
    publisher: { '@type': 'Organization', name: s.clinicName, logo: { '@type': 'ImageObject', url: `${origin}/favicon.svg` } },
    mainEntityOfPage: `${origin}/blog/${post.slug}`,
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${origin}/blog/${post.slug}` },
    ],
  };

  const body = `
  <article class="post-page">
    <header class="post-header">
      <div class="container post-header-inner">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>${icon('chevron-right')}<a href="/blog">Blog</a>${icon('chevron-right')}<span aria-current="page">${escapeHtml(post.category)}</span>
        </nav>
        <div class="post-meta-row">
          <span class="post-cat">${escapeHtml(post.category)}</span>
          <span>${icon('calendar')} ${escapeHtml(formatDateNumeric(post.date))}</span>
          <span>${icon('clock')} ${Number(post.readMins) || 4} min read</span>
        </div>
        <h1 class="display">${escapeHtml(post.title)}</h1>
        <p class="lead">${escapeHtml(post.excerpt || '')}</p>
        <div class="post-byline">
          <img src="${escapeHtml(author.image)}" alt="${escapeHtml(author.name)}" width="48" height="48" loading="lazy">
          <div><strong>${escapeHtml(author.name)}</strong><small>${escapeHtml(author.qualifications || author.role)} ${author.experience ? `· ${escapeHtml(author.experience)} experience` : ''}</small></div>
        </div>
      </div>
    </header>

    <div class="container post-cover">
      <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" width="1200" height="640" fetchpriority="high">
    </div>

    <div class="container post-layout">
      <div class="post-body reveal">
        ${renderRichText(post.content || '')}
        <div class="post-disclaimer">
          ${icon('shield')}
          <p><strong>A note on medical advice.</strong> This article is general dental health information for patients in India and is not a substitute for an examination. Tooth pain, swelling or bleeding needs a dentist who can look at your mouth — book a consultation if something here sounds like you.</p>
        </div>
      </div>

      <aside class="post-aside" aria-label="Book a consultation">
        <div class="booking-widget reveal">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Have a question about your own teeth?</p>
          <h3>Reading is a good start. A check-up gives you answers.</h3>
          <p class="widget-copy">A ₹500 consultation includes a full examination and a written plan — adjusted against treatment if you start within 30 days.</p>
          <a class="btn btn-primary btn-block btn-lg" href="/book?treatment=svc-preventive">${icon('calendar')} Book a check-up</a>
          <a class="btn btn-whatsapp btn-block" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
          <a class="widget-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Or call ${escapeHtml(s.phonePrimary)}</a>
        </div>
      </aside>
    </div>
  </article>

  ${
    related.length
      ? `<section class="section related-posts">
          <div class="container">
            ${sectionHead({
              eyebrow: 'Keep reading',
              title: 'More from the <em>Khushi blog.</em>',
              linkHref: '/blog',
              linkLabel: 'All articles',
            })}
            <div class="blog-grid blog-grid-related">
              ${related.map((p, i) => postCard(p, i)).join('')}
            </div>
          </div>
        </section>`
      : ''
  }

  ${ctaBand(db, { title: 'A tiny ache today is a small appointment tomorrow.', text: 'Do not wait for a toothache to become a night-time emergency. Book a check-up or message us on WhatsApp.' })}`;

  return layout({
    db,
    title: `${post.title} | Khushi Dental Clinic Blog`,
    description: post.excerpt || `Dental advice from Khushi Dental Clinic, Mallapur, Hyderabad.`,
    active: 'blog',
    origin,
    path,
    body,
    jsonLd: [articleSchema, breadcrumbSchema],
    preloadImage: post.image,
  });
}
