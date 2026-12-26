import { icon } from './icons.js';
import { ctaBand, layout, pageHero, telLink, waLink } from './layout.js';
import { sectionHead } from './components.js';
import { escapeHtml, formatDateNumeric, formatPhoneDisplay, renderRichText } from '../lib/util.js';

function postCard(post, i = 0) {
  return `<article class="post-card">
    <a class="post-card-media" href="/blog/${escapeHtml(post.slug)}" aria-label="Read: ${escapeHtml(post.title)}">
      <img src="${escapeHtml(post.image)}" alt="Illustrative placeholder image — not an actual clinic or patient photo" loading="lazy" width="640" height="400">
    </a>
    <div class="post-card-body">
      <span class="post-cat">${escapeHtml(post.category)}</span>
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
  const waMsg = 'Hi Khushi Dental Clinic, I have a dental question: ';

  const body = `
  ${pageHero({
    eyebrow: 'Blog',
    title: 'Khushi Dental Clinic blog',
    intro: 'Articles from the clinic will appear here once published. Dental article content and author details are [to be confirmed].',
    crumbs: [['Home', '/'], ['Blog', null]],
  })}

  <section class="section blog-page">
    <div class="container">
      ${
        posts.length
          ? `<div class="blog-grid">
              ${posts.map((p, i) => postCard(p, i)).join('')}
            </div>`
          : `<p class="empty-state">No articles have been published yet. [to be confirmed]</p>`
      }

      <div class="blog-note">
        <div>
          <p class="eyebrow"><span class="eyebrow-dot"></span>Got a question?</p>
          <h3>Contact the clinic directly</h3>
          <p>If you have a dental question, call or WhatsApp the clinic. We will share what is confirmed.</p>
        </div>
        <a class="btn" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
      </div>
    </div>
  </section>

  ${ctaBand(db)}`;

  return layout({
    db,
    title: 'Blog — Khushi Dental Clinic, Mallapur, Hyderabad',
    description: 'Blog of Khushi Dental Clinic, Mallapur, Hyderabad. Articles: [to be confirmed]. Call or WhatsApp the clinic with questions.',
    active: 'blog',
    origin,
    path,
    body,
    noindex: posts.length === 0,
  });
}

export function renderBlogPost({ db, post, related = [], origin = '', path = '' }) {
  const s = db.settings;
  const waMsg = `Hi Khushi Dental Clinic, I read "${post.title}" and have a question:`;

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
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>${icon('chevron-right')}<a href="/blog">Blog</a>${icon('chevron-right')}<span aria-current="page">${escapeHtml(post.category)}</span>
        </nav>
        <span class="post-cat">${escapeHtml(post.category)}</span>
        <h1>${escapeHtml(post.title)}</h1>
        <p class="lead">${escapeHtml(post.excerpt || '')}</p>
        <p class="post-meta">${icon('calendar')} ${escapeHtml(formatDateNumeric(post.date))} <span aria-hidden="true">·</span> ${icon('clock')} ${Number(post.readMins) || 4} min read</p>
      </div>
    </header>

    <div class="container post-layout">
      <div class="post-body">
        <figure class="post-cover">
          <img src="${escapeHtml(post.image)}" alt="Illustrative placeholder image — not an actual clinic or patient photo" width="1200" height="640" loading="lazy">
          <span class="media-tag">Illustrative placeholder</span>
        </figure>
        ${renderRichText(post.content || '')}
        <div class="post-disclaimer">
          ${icon('shield')}
          <p><strong>General information only.</strong> This article is not a substitute for an examination by a dentist. For advice about your own teeth, contact the clinic.</p>
        </div>
      </div>

      <aside class="post-aside" aria-label="Contact the clinic">
        <div class="booking-card-dark">
          <p class="eyebrow"><span class="eyebrow-dot"></span>Questions?</p>
          <h2>Talk to the clinic</h2>
          <p>Call or WhatsApp the clinic to ask about treatment details, timings and prices. These are [to be confirmed].</p>
          <div class="help-actions booking-card-actions">
            <a class="btn btn-gold" href="/book">${icon('calendar')} Request an appointment</a>
            <a class="btn btn-ghost" data-wa href="${waLink(s, waMsg)}" data-wa-msg="${escapeHtml(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a>
          </div>
          <a class="aside-call" href="${telLink(s.phonePrimary)}">${icon('phone')} Call ${formatPhoneDisplay(s.phonePrimary)}</a>
        </div>
      </aside>
    </div>
  </article>

  ${
    related.length
      ? `<section class="section">
          <div class="container">
            ${sectionHead({
              eyebrow: 'Keep reading',
              title: 'More articles',
              linkHref: '/blog',
              linkLabel: 'All articles',
            })}
            <div class="blog-grid">
              ${related.map((p, i) => postCard(p, i)).join('')}
            </div>
          </div>
        </section>`
      : ''
  }

  ${ctaBand(db)}`;

  return layout({
    db,
    title: `${post.title} | Khushi Dental Clinic Blog`,
    description: post.excerpt || 'Article from Khushi Dental Clinic, Mallapur, Hyderabad.',
    active: 'blog',
    origin,
    path,
    body,
    jsonLd: [breadcrumbSchema],
  });
}
