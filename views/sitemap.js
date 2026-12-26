import { todayIST } from '../lib/util.js';

function xmlEscape(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function renderSitemap({ db, origin = '' }) {
  const today = todayIST();
  const publishedPosts = db.blog.filter((p) => p.published);
  const urls = [
    { loc: '/', priority: '1.0', changefreq: 'weekly', lastmod: today },
    { loc: '/services', priority: '0.9', changefreq: 'weekly', lastmod: today },
    { loc: '/book', priority: '0.8', changefreq: 'monthly', lastmod: today },
    { loc: '/about', priority: '0.7', changefreq: 'monthly', lastmod: today },
    { loc: '/contact', priority: '0.7', changefreq: 'monthly', lastmod: today },
    { loc: '/gallery', priority: '0.6', changefreq: 'monthly', lastmod: today },
    ...(publishedPosts.length ? [{ loc: '/blog', priority: '0.6', changefreq: 'weekly', lastmod: today }] : []),
  ];
  db.services
    .filter((s) => s.active)
    .forEach((s) => urls.push({ loc: `/services/${s.slug}`, priority: '0.8', changefreq: 'monthly', lastmod: today }));
  publishedPosts.forEach((p) => urls.push({ loc: `/blog/${p.slug}`, priority: '0.6', changefreq: 'monthly', lastmod: p.date || today }));

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${xmlEscape(origin + u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;
}
