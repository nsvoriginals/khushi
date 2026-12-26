// End-to-end smoke test for the Khushi Dental Clinic site.
// Usage: npm test   (expects the server to be running on PORT or http://localhost:3000)
// Tip: BASE_URL=http://localhost:3000 npm test
//
// The test is intentionally non-destructive: it only creates records that it
// deletes again (contact message, testimonial), and it validates appointment
// requests without storing one (the API has no way to delete the auto-created
// patient record, so a successful booking would leave test data behind).

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const ADMIN_EMAIL = process.env.SMOKE_ADMIN_EMAIL || 'admin@khushidental.com';
const ADMIN_PASSWORD = process.env.SMOKE_ADMIN_PASSWORD || 'Khushi@2026';

let passed = 0;
let failed = 0;
const failures = [];

function check(name, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log(`  ok   ${name}`);
  } else {
    failed += 1;
    failures.push(name);
    console.log(`  FAIL ${name}${detail ? ` -> ${detail}` : ''}`);
  }
}

async function req(path, options = {}) {
  const res = await fetch(BASE + path, { redirect: 'manual', ...options });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {}
  return { status: res.status, headers: res.headers, text, json };
}

const jsonHeaders = { 'Content-Type': 'application/json', Accept: 'application/json' };

function waTags(html) {
  return [...html.matchAll(/<a\b[^>]*\bdata-wa\b[^>]*>/g)].map((m) => m[0]);
}

async function main() {
  console.log(`\nSmoke testing ${BASE}\n`);

  /* ---------------- Public pages ---------------- */
  console.log('Public pages');
  const pages = [
    ['/', 'gentle dental care'],
    ['/about', 'About Khushi Dental Clinic'],
    ['/services', 'Dental treatments at Khushi Dental Clinic'],
    ['/gallery', 'Illustrative placeholder'],
    ['/contact', 'Contact Khushi Dental Clinic'],
    ['/book', 'Request an appointment'],
    ['/blog', 'Khushi Dental Clinic blog'],
  ];

  const pageHtml = {};
  for (const [path, needle] of pages) {
    const r = await req(path);
    pageHtml[path] = r.text;
    check(`GET ${path} -> 200`, r.status === 200, `got ${r.status}`);
    check(`GET ${path} contains expected copy`, r.text.includes(needle));
    check(
      `GET ${path} has no unresolved template markers`,
      !r.text.includes('undefined') && !r.text.includes('[object Object]'),
    );
    check(
      `GET ${path} uses the gold shell + fonts`,
      r.text.includes('class="site-header"') &&
        r.text.includes('class="site-footer"') &&
        r.text.includes('/css/tokens.css') &&
        r.text.includes('fraunces-latin.woff2') &&
        r.text.includes('manrope-latin.woff2') &&
        r.text.includes('name="theme-color" content="#0D0B09"'),
    );
    const tags = waTags(r.text);
    check(
      `GET ${path} WhatsApp links carry data-wa-msg`,
      tags.length > 0 && tags.every((tag) => tag.includes('data-wa-msg="')),
      `tags=${tags.length}`,
    );
  }

  const home = pageHtml['/'];
  const contactPage = pageHtml['/contact'];
  check(
    'confirmed primary phone appears with tel link',
    home.includes('99850 43999') &&
      home.includes('tel:+919985043999') &&
      home.includes('99859 43999') &&
      home.includes('81421 27555'),
  );
  check(
    'confirmed address + email appear on the contact page',
    contactPage.includes('#3-4-98/231/A') &&
      contactPage.includes('Above Achireddy Sweet House') &&
      contactPage.includes('Indian Oil') &&
      contactPage.includes('Mallapur, Hyderabad') &&
      contactPage.includes('500076') &&
      contactPage.includes('info@khushidentalclinic.com'),
  );
  check(
    'unconfirmed facts stay clearly marked [to be confirmed]',
    home.includes('[to be confirmed]') && contactPage.includes('[to be confirmed]'),
  );

  const contentRes = await req('/api/content');
  const content = contentRes.json || { services: [], blog: [] };
  const activeServices = content.services || [];
  const firstService = activeServices[0];

  check('/api/content returns at least 13 active services', activeServices.length >= 13, `got ${activeServices.length}`);
  if (firstService) {
    for (const svc of activeServices) {
      const sr = await req(`/services/${svc.slug}`);
      check(`GET /services/${svc.slug} -> 200 with treatment name`, sr.status === 200 && sr.text.includes(svc.name), `status ${sr.status}`);
    }
    const firstDetail = await req(`/services/${firstService.slug}`);
    check(
      'service detail keeps request actions + placeholder disclosure',
      firstDetail.text.includes('Request this treatment') &&
        firstDetail.text.includes('/book?treatment=') &&
        firstDetail.text.includes('[to be confirmed]'),
    );
  }

  /* ---------------- Blog visibility rule ---------------- */
  console.log('\nBlog visibility');
  const publishedPosts = content.blog || [];
  const hasPosts = publishedPosts.length > 0;
  const blog = pageHtml['/blog'];
  const sitemap = await req('/sitemap.xml');
  const notFound = await req('/definitely-not-a-page');

  check('sitemap.xml -> 200 XML with active treatments', sitemap.status === 200 && sitemap.text.includes('<urlset') && activeServices.every((s) => sitemap.text.includes(`/services/${s.slug}`)));
  check('robots.txt disallows admin + api', (await req('/robots.txt')).text.includes('Disallow: /admin'));
  check(
    '404 -> 404 with friendly copy + noindex',
    notFound.status === 404 &&
      notFound.text.includes('This page could not be found') &&
      notFound.text.includes('name="robots" content="noindex'),
  );

  if (!hasPosts) {
    check('/blog is noindex while empty', /<meta name="robots" content="noindex/.test(blog));
    check('/blog shows the styled empty state', blog.includes('No articles have been published yet'));
    check('empty blog is absent from header/footer nav', !home.includes('href="/blog"'));
    check('empty blog is absent from the 404 links', !notFound.text.includes('href="/blog"'));
    check('empty blog is absent from sitemap.xml', !sitemap.text.includes('/blog'));
  } else {
    check('/blog is indexable once posts are published', !/<meta name="robots" content="noindex/.test(blog));
    check('published blog appears in header/footer nav', home.includes('href="/blog"'));
    check('published blog appears in sitemap.xml', sitemap.text.includes('/blog'));
    const post = publishedPosts[0];
    const pr = await req(`/blog/${post.slug}`);
    check(`GET /blog/${post.slug} -> 200`, pr.status === 200, `status ${pr.status}`);
    const safeTitle = String(post.title).replaceAll('&', '&amp;').replaceAll('<', '&lt;').slice(0, 18);
    check('blog post shows title + body content', pr.text.includes(safeTitle) && pr.text.includes('<p>'));
    check('blog post is in sitemap.xml', sitemap.text.includes(`/blog/${post.slug}`));
  }

  /* ---------------- Static assets ---------------- */
  console.log('\nStatic assets');
  const assets = [
    '/css/tokens.css',
    '/css/site.css',
    '/css/sections.css',
    '/css/pages.css',
    '/css/responsive.css',
    '/js/site.js',
    '/js/booking.js',
    '/js/contact.js',
    '/js/services.js',
    '/js/gallery.js',
    '/js/admin.js',
    '/admin/admin.css',
    '/favicon.svg',
    '/images/hero-smile.webp',
    '/images/clinic-interior.webp',
    '/fonts/fraunces-latin.woff2',
    '/fonts/manrope-latin.woff2',
  ];
  for (const asset of assets) {
    const r = await fetch(BASE + asset, { method: 'GET' });
    check(`asset ${asset} -> 200`, r.status === 200, `got ${r.status}`);
  }
  // Express static redirects /admin -> /admin/, so fetch the slash URL for the shell.
  const adminPage = await req('/admin/');
  check(
    'admin shell uses gold tokens + Fraunces/Manrope preloads',
    adminPage.status === 200 &&
      adminPage.text.includes('/css/tokens.css') &&
      adminPage.text.includes('/admin/admin.css') &&
      adminPage.text.includes('fraunces-latin.woff2') &&
      adminPage.text.includes('manrope-latin.woff2') &&
      adminPage.text.includes('name="robots" content="noindex, nofollow"'),
  );

  /* ---------------- Public API ---------------- */
  console.log('\nPublic API');
  const c = await req('/api/content');
  check('/api/content returns settings', c.status === 200 && Boolean(c.json?.settings?.clinicName));
  check('/api/content does not leak admin password hash', !JSON.stringify(c.json).includes('passwordHash'));
  check('/api/content returns today in IST format', /^\d{4}-\d{2}-\d{2}$/.test(String(c.json?.today || '')));
  const removedAvail = await req(`/api/availability?date=${content.today}&doctorId=any`);
  check('legacy /api/availability endpoint is gone', removedAvail.status === 404);

  /* ---------------- Contact form ---------------- */
  console.log('\nContact form');
  const badContact = await req('/api/contact', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ name: 'A', phone: '123', message: 'hi' }),
  });
  check(
    'contact rejects invalid input with field errors',
    badContact.status === 422 && Boolean(badContact.json?.fields?.name) && Boolean(badContact.json?.fields?.phone) && Boolean(badContact.json?.fields?.message),
  );

  const goodContact = await req('/api/contact', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({
      name: 'Smoke Test Patient',
      phone: '9876500011',
      email: 'smoke@example.com',
      subject: 'General enquiry',
      message: 'This is an automated smoke-test enquiry. Please ignore.',
    }),
  });
  const testMessageId = goodContact.json?.id;
  check('contact accepts a valid message', goodContact.status === 201 && goodContact.json?.ok === true && Boolean(testMessageId), `status ${goodContact.status}`);

  /* ---------------- Appointment request validation ---------------- */
  console.log('\nAppointment request validation');
  const badAppointment = await req('/api/appointments', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({
      name: '',
      phone: '0',
      treatmentId: 'nope',
      date: '2020-01-01',
      preferredTime: 'midnight',
    }),
  });
  const bf = badAppointment.json?.fields || {};
  check(
    'appointment request rejects invalid payload with field errors',
    badAppointment.status === 422 &&
      Boolean(bf.name) &&
      Boolean(bf.phone) &&
      Boolean(bf.treatmentId) &&
      Boolean(bf.date) &&
      Boolean(bf.preferredTime),
    `status ${badAppointment.status}`,
  );

  /* ---------------- Admin auth + API ---------------- */
  console.log('\nAdmin auth + API');
  const unauthOverview = await req('/api/admin/overview');
  check('admin endpoints reject unauthenticated access', unauthOverview.status === 401, `got ${unauthOverview.status}`);
  const unauthDelete = await req('/api/admin/appointments/nope', { method: 'DELETE' });
  check('admin mutations reject unauthenticated access', unauthDelete.status === 401, `got ${unauthDelete.status}`);

  const wrongLogin = await req('/api/auth/login', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ email: ADMIN_EMAIL, password: 'not-the-password' }),
  });
  check('login rejects a wrong password', wrongLogin.status === 401, `got ${wrongLogin.status}`);

  const login = await req('/api/auth/login', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });
  check('admin login works', login.status === 200 && Boolean(login.json?.user), `got ${login.status}`);
  const setCookie = login.headers.get('set-cookie') || '';
  const cookie = setCookie.split(';')[0];
  check('login sets an httpOnly session cookie', /HttpOnly/i.test(setCookie) && cookie.startsWith('kd_session='), setCookie.slice(0, 80));

  for (const path of ['overview', 'appointments', 'patients', 'services', 'testimonials', 'gallery', 'blog', 'messages', 'settings']) {
    const r = await req(`/api/admin/${path}`, { headers: { Cookie: cookie } });
    check(`GET /api/admin/${path} -> 200`, r.status === 200, `got ${r.status}`);
  }

  // Clean up the contact message created above.
  if (testMessageId) {
    const dm = await req(`/api/admin/messages/${testMessageId}`, { method: 'DELETE', headers: { Cookie: cookie } });
    check('admin can delete the smoke-test message', dm.status === 200 && dm.json?.ok === true, `got ${dm.status}`);
  }

  // CRUD round-trip for a testimonial (deleted again below).
  const createRes = await req('/api/admin/testimonials', {
    method: 'POST',
    headers: { ...jsonHeaders, Cookie: cookie },
    body: JSON.stringify({
      name: 'Smoke Tester',
      area: 'Mallapur',
      rating: 5,
      treatment: 'Check-up',
      text: 'Automated smoke test review - please ignore.',
    }),
  });
  const testimonialId = createRes.json?.item?.id;
  check('admin can create a testimonial', createRes.status === 201 && Boolean(testimonialId), `got ${createRes.status}`);
  if (testimonialId) {
    const upd = await req(`/api/admin/testimonials/${testimonialId}`, {
      method: 'PUT',
      headers: { ...jsonHeaders, Cookie: cookie },
      body: JSON.stringify({ text: 'Updated smoke test review - please ignore.' }),
    });
    check('admin can update a testimonial', upd.status === 200 && upd.json?.item?.text?.startsWith('Updated'));
    const del = await req(`/api/admin/testimonials/${testimonialId}`, {
      method: 'DELETE',
      headers: { Cookie: cookie },
    });
    check('admin can delete a testimonial', del.status === 200 && del.json?.ok === true);
  }

  const badUp = await req('/api/admin/upload', {
    method: 'POST',
    headers: { ...jsonHeaders, Cookie: cookie },
    body: JSON.stringify({ dataUrl: 'data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==', filename: 'evil.html' }),
  });
  check('upload rejects non-image types', badUp.status === 422 || badUp.status === 400, `got ${badUp.status}`);

  const logout = await req('/api/auth/logout', { method: 'POST', headers: { Cookie: cookie } });
  check('logout clears the session cookie', logout.status === 200 && (logout.headers.get('set-cookie') || '').includes('kd_session='));

  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed) {
    console.log('Failed checks:');
    failures.forEach((f) => console.log(`  - ${f}`));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('\nSmoke test crashed:', err.message);
  console.error('Is the server running? Start it with `npm start` in another terminal.');
  process.exitCode = 1;
});
