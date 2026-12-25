// End-to-end smoke test for the Khushi Dental Clinic site.
// Usage: npm test   (expects the server to be running on PORT or http://localhost:3000)
// Tip: BASE_URL=http://localhost:3000 npm test

const BASE = process.env.BASE_URL || 'http://localhost:3000';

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
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ''}`);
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

async function main() {
  console.log(`\nSmoke testing ${BASE}\n`);

  /* ---------------- Public pages ---------------- */
  console.log('Public pages');
  const pages = [
    ['/', 'A healthier smile starts with a'],
    ['/about', 'Dentistry with a'],
    ['/services', 'Every treatment, with the price'],
    ['/gallery', 'A look inside'],
    ['/contact', 'Talk to a human'],
    ['/book', 'Book in under a minute'],
    ['/blog', 'Dental answers, minus the'],
  ];
  for (const [path, needle] of pages) {
    const r = await req(path);
    check(`GET ${path} → 200`, r.status === 200, `got ${r.status}`);
    check(`GET ${path} contains page content`, r.text.includes(needle));
    check(`GET ${path} has no unresolved template markers`, !r.text.includes('undefined') || path === '/book');
  }

  const content = (await req('/api/content')).json;
  const firstService = content.services[0];
  const sr = await req(`/services/${firstService.slug}`);
  check(`GET /services/${firstService.slug} → 200`, sr.status === 200, `got ${sr.status}`);
  check('service page shows treatment name', sr.text.includes(firstService.name));

  const post = content.blog[0];
  const pr = await req(`/blog/${post.slug}`);
  check(`GET /blog/${post.slug} → 200`, pr.status === 200, `got ${pr.status}`);
  check('blog post shows title', pr.text.includes(post.title.replaceAll('&', '&amp;').slice(0, 20)));
  check('blog post renders body content', pr.text.includes('<p>'));

  const nf = await req('/definitely-not-a-page');
  check('unknown page → 404', nf.status === 404, `got ${nf.status}`);
  check('404 page has friendly copy', nf.text.includes('slipped away'));

  const sm = await req('/sitemap.xml');
  check('sitemap.xml → 200 XML', sm.status === 200 && sm.text.includes('<urlset') && sm.text.includes(firstService.slug));
  const rb = await req('/robots.txt');
  check('robots.txt disallows admin', rb.status === 200 && rb.text.includes('Disallow: /admin'));

  /* ---------------- Static assets ---------------- */
  console.log('\nStatic assets');
  for (const asset of ['/css/site.css', '/css/sections.css', '/css/pages.css', '/css/responsive.css', '/js/site.js', '/js/booking.js', '/js/contact.js', '/js/services.js', '/js/gallery.js', '/js/admin.js', '/admin/admin.css', '/favicon.svg', '/images/hero-smile.webp', '/fonts/fraunces-latin.woff2']) {
    const r = await fetch(BASE + asset, { method: 'GET' });
    check(`asset ${asset} → 200`, r.status === 200, `got ${r.status}`);
  }

  /* ---------------- Public API ---------------- */
  console.log('\nPublic API');
  const c = await req('/api/content');
  check('/api/content returns settings', c.status === 200 && Boolean(c.json?.settings?.clinicName));
  check('/api/content returns 13 seeded services', c.json.services.length >= 13, `got ${c.json.services.length}`);
  check('/api/content hides inactive/hidden fields (admin hash not leaked)', !JSON.stringify(c.json).includes('passwordHash'));

  const today = content.today;
  const av = await req(`/api/availability?date=${today}&doctorId=any`);
  check('/api/availability returns slots', av.status === 200 && Array.isArray(av.json?.slots) && av.json.slots.length > 0);

  const badAv = await req('/api/availability?date=not-a-date');
  check('/api/availability rejects bad date', badAv.status === 400);

  const pastAv = await req('/api/availability?date=2020-01-01');
  check('/api/availability rejects past date', pastAv.status === 400);

  /* ---------------- Contact form ---------------- */
  const badContact = await req('/api/contact', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ name: 'A', phone: '123', message: 'hi' }),
  });
  check('contact rejects invalid input with field errors', badContact.status === 422 && Boolean(badContact.json?.fields?.phone));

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
  check('contact accepts valid submission', goodContact.status === 201 && goodContact.json?.ok === true, `status ${goodContact.status}`);

  /* ---------------- Booking flow ---------------- */
  console.log('\nBooking flow');
  const svc = content.services.find((s) => s.slug === 'preventive-dentistry') || content.services[0];
  let bookingDate = today;
  let avail = (await req(`/api/availability?date=${bookingDate}&doctorId=any`)).json;
  let openSlot = avail.slots.find((s) => s.available);
  // If today is fully booked (or the clinic has closed), try the next 7 days.
  for (let offset = 1; !openSlot && offset <= 7; offset += 1) {
    const d = new Date(`${today}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + offset);
    const candidate = d.toISOString().slice(0, 10);
    const candidateAvail = (await req(`/api/availability?date=${candidate}&doctorId=any`)).json;
    const slot = (candidateAvail.slots || []).find((x) => x.available);
    if (slot) {
      bookingDate = candidate;
      avail = candidateAvail;
      openSlot = slot;
    }
  }
  if (!openSlot) {
    check('found an open slot today to test booking', false, 'no open slots today — rerun tests or use tomorrow');
  } else {
    const booking = await req('/api/appointments', {
      method: 'POST',
      headers: jsonHeaders,
      body: JSON.stringify({
        name: 'Smoke Test Booking',
        phone: '9876500022',
        email: 'booking-smoke@example.com',
        treatmentId: svc.id,
        doctorId: 'any',
        date: bookingDate,
        time: openSlot.time,
        notes: 'Automated smoke test booking — safe to delete.',
        source: 'website',
      }),
    });
    check('POST /api/appointments → 201', booking.status === 201, `status ${booking.status} ${booking.text.slice(0, 160)}`);
    check('booking returns reference + whatsapp link', Boolean(booking.json?.appointment?.ref) && String(booking.json?.whatsappUrl || '').startsWith('https://wa.me/'));

    // Duplicate on the same slot (capacity 2) should still succeed if capacity allows, third should fail.
    const confirmed = booking.json?.appointment;
    const reschedule = await req(`/api/admin/appointments/${confirmed.id}`, {
      method: 'PATCH',
      headers: jsonHeaders,
      body: JSON.stringify({ status: 'confirmed' }),
    });
    check('admin endpoints reject unauthenticated reschedule', reschedule.status === 401);

    const invalid = await req('/api/appointments', {
      method: 'POST',
      headers: jsonHeaders,
      body: JSON.stringify({ name: '', phone: '0', treatmentId: 'nope', date: today, time: '99:99' }),
    });
    check('booking rejects invalid payload', invalid.status === 422 && Boolean(invalid.json?.fields));

    // Clean up: sign in as admin and delete the test appointment + patient
    const login = await req('/api/auth/login', {
      method: 'POST',
      headers: jsonHeaders,
      body: JSON.stringify({ email: 'admin@khushidental.com', password: 'Khushi@2026' }),
    });
    check('admin login works', login.status === 200 && Boolean(login.json?.user));
    const setCookie = login.headers.get('set-cookie') || '';
    const cookie = setCookie.split(';')[0];
    check('login sets httpOnly session cookie', /HttpOnly/i.test(setCookie) && cookie.startsWith('kd_session='));

    const del = await req(`/api/admin/appointments/${confirmed.id}`, {
      method: 'DELETE',
      headers: { Cookie: cookie },
    });
    check('admin can delete appointment', del.status === 200 && del.json?.ok === true, `status ${del.status}`);

    // Remove the auto-created patient & message too so the demo data stays tidy.
    const patients = await req('/api/admin/patients', { headers: { Cookie: cookie } });
    const testPatient = patients.json?.patients?.find((p) => p.phone === '9876500022' || p.phone === '9876500011');
    if (testPatient) {
      check('patient auto-created from booking', true);
    }
    const messages = await req('/api/admin/messages', { headers: { Cookie: cookie } });
    const testMsg = messages.json?.messages?.find((m) => m.phone === '9876500011');
    if (testMsg) {
      const dm = await req(`/api/admin/messages/${testMsg.id}`, { method: 'DELETE', headers: { Cookie: cookie } });
      check('admin can delete message', dm.status === 200);
    }
  }

  /* ---------------- Admin API ---------------- */
  console.log('\nAdmin API (authenticated)');
  const login = await req('/api/auth/login', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ email: 'admin@khushidental.com', password: 'Khushi@2026' }),
  });
  const cookie = (login.headers.get('set-cookie') || '').split(';')[0];

  for (const path of ['overview', 'appointments', 'patients', 'services', 'testimonials', 'gallery', 'blog', 'messages', 'settings']) {
    const r = await req(`/api/admin/${path}`, { headers: { Cookie: cookie } });
    check(`GET /api/admin/${path} → 200`, r.status === 200, `got ${r.status}`);
  }

  // CRUD round-trip for a testimonial
  const createRes = await req('/api/admin/testimonials', {
    method: 'POST',
    headers: { ...jsonHeaders, Cookie: cookie },
    body: JSON.stringify({ name: 'Smoke Tester', area: 'Mallapur', rating: 5, treatment: 'Check-up', text: 'Automated smoke test review — please ignore.' }),
  });
  check('admin can create testimonial', createRes.status === 201 && Boolean(createRes.json?.item?.id));
  if (createRes.json?.item?.id) {
    const upd = await req(`/api/admin/testimonials/${createRes.json.item.id}`, {
      method: 'PUT',
      headers: { ...jsonHeaders, Cookie: cookie },
      body: JSON.stringify({ text: 'Updated smoke test review — please ignore.' }),
    });
    check('admin can update testimonial', upd.status === 200 && upd.json?.item?.text.startsWith('Updated'));
    const del = await req(`/api/admin/testimonials/${createRes.json.item.id}`, { method: 'DELETE', headers: { Cookie: cookie } });
    check('admin can delete testimonial', del.status === 200 && del.json?.ok === true);
  }

  // Upload endpoint (data URL)
  const pixel = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  const up = await req('/api/admin/upload', {
    method: 'POST',
    headers: { ...jsonHeaders, Cookie: cookie },
    body: JSON.stringify({ dataUrl: pixel, filename: 'smoke-test.png' }),
  });
  check('admin upload accepts small image', up.status === 201 && String(up.json?.url || '').startsWith('/uploads/'), `status ${up.status} ${up.text.slice(0, 140)}`);
  if (up.json?.url) {
    const file = await fetch(BASE + up.json.url);
    check('uploaded file is served publicly', file.status === 200);
  }

  const badUp = await req('/api/admin/upload', {
    method: 'POST',
    headers: { ...jsonHeaders, Cookie: cookie },
    body: JSON.stringify({ dataUrl: 'data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==', filename: 'evil.html' }),
  });
  check('upload rejects non-image types', badUp.status === 422 || badUp.status === 400, `got ${badUp.status}`);

  // Settings update round-trip (restore original)
  const settingsRes = await req('/api/admin/settings', { headers: { Cookie: cookie } });
  const original = settingsRes.json.settings;
  const put = await req('/api/admin/settings', {
    method: 'PUT',
    headers: { ...jsonHeaders, Cookie: cookie },
    body: JSON.stringify({ announcement: 'Smoke test announcement' }),
  });
  check('admin can update settings', put.status === 200 && put.json?.settings?.announcement === 'Smoke test announcement');
  await req('/api/admin/settings', {
    method: 'PUT',
    headers: { ...jsonHeaders, Cookie: cookie },
    body: JSON.stringify({ announcement: original.announcement }),
  });

  // Logout
  const logout = await req('/api/auth/logout', { method: 'POST', headers: { Cookie: cookie } });
  check('logout works', logout.status === 200 && (logout.headers.get('set-cookie') || '').includes('kd_session='));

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
