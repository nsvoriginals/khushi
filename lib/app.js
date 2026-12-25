import './env.js';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  getDb,
  getMedia,
  isNeon,
  loadDb,
  putMedia,
  runWithDbState,
  saveDb,
} from './db.js';
import { seedData } from './seed.js';
import { getSessionUser, setSessionCookie, clearSessionCookie, verifyPassword } from './crypto.js';
import {
  ApiError,
  createAppointment,
  createMessage,
  getAvailability,
  getNextAvailableSlot,
  isClinicOpenNow,
} from './booking.js';
import {
  addDays,
  clean,
  formatDateShort,
  isValidDateStr,
  normalizePhone,
  slugify,
  todayIST,
  uid,
} from './util.js';
import {
  renderAbout,
  renderBlog,
  renderBlogPost,
  renderBook,
  renderContact,
  renderGallery,
  renderHome,
  renderNotFound,
  renderServiceDetail,
  renderServices,
  renderSitemap,
} from '../views/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');

const app = express();
app.disable('x-powered-by');
// Behind Vercel's proxy the forwarded protocol/host are what visitors see.
app.set('trust proxy', 1);
// Most JSON bodies are tiny; image uploads (base64 data URLs) get a larger ceiling.
const jsonSmall = express.json({ limit: '300kb' });
const jsonLarge = express.json({ limit: '8mb' });
app.use((req, res, next) => (req.path === '/api/admin/upload' ? jsonLarge(req, res, next) : jsonSmall(req, res, next)));

// Basic security headers for every response
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

app.use(
  express.static(publicDir, {
    extensions: ['html'],
    maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    },
  }),
);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const rateBuckets = new Map();
function rateLimit(key, limit, windowMs) {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.reset) {
    rateBuckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  if (bucket.count >= limit) return false;
  bucket.count += 1;
  return true;
}
setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of rateBuckets) if (now > bucket.reset) rateBuckets.delete(key);
}, 10 * 60 * 1000).unref();

function publicUser(admin) {
  return { id: admin.id, name: admin.name, email: admin.email, role: admin.role };
}

function requireAdmin(req, res, next) {
  const session = getSessionUser(req);
  const db = getDb();
  if (!session || session.sub !== db.admin.id) {
    return res.status(401).json({ error: 'Please sign in to continue.' });
  }
  req.user = session;
  return next();
}

function originOf(req) {
  // SITE_URL (e.g. https://khushidental.com) keeps canonical links, sitemap and
  // Open Graph URLs on the real domain even on preview deployments.
  const site = String(process.env.SITE_URL || '').trim().replace(/\/+$/, '');
  if (site) return site;
  return `${req.protocol}://${req.get('host')}`;
}

// Never let a database hiccup inside the error handler mask the original error.
function safeDb() {
  try {
    return getDb();
  } catch {
    return seedData();
  }
}

function toStringArray(value, max = 1200) {
  if (Array.isArray(value)) return value.map((v) => clean(v, max)).filter(Boolean);
  return String(value ?? '')
    .split(/\r?\n/)
    .map((v) => clean(v, max))
    .filter(Boolean);
}

function toFaqs(value) {
  if (Array.isArray(value)) {
    return value
      .map((f) => ({ q: clean(f?.q, 240), a: clean(f?.a, 1500) }))
      .filter((f) => f.q && f.a);
  }
  return String(value ?? '')
    .split(/\r?\n/)
    .map((line) => line.split('|'))
    .map(([q, ...rest]) => ({ q: clean(q, 240), a: clean(rest.join('|'), 1500) }))
    .filter((f) => f.q && f.a);
}

function toSteps(value) {
  if (Array.isArray(value)) {
    return value
      .map((s) => ({ title: clean(s?.title, 140), text: clean(s?.text, 1200) }))
      .filter((s) => s.title && s.text);
  }
  return String(value ?? '')
    .split(/\r?\n/)
    .map((line) => line.split('|'))
    .map(([title, ...rest]) => ({ title: clean(title, 140), text: clean(rest.join('|'), 1200) }))
    .filter((s) => s.title && s.text);
}

function safeImage(value, fallback = '/images/clinic-interior.webp') {
  const v = clean(value, 400);
  if (!v) return fallback;
  if (v.startsWith('/') || /^https?:\/\//i.test(v)) return v;
  return fallback;
}

function clampNumber(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

// ---------------------------------------------------------------------------
// Per-request database state
// Every request gets the latest copy of the site state (from Neon when
// DATABASE_URL is set, or from data/db.json locally) bound to its async context.
// ---------------------------------------------------------------------------
app.use(async (req, res, next) => {
  try {
    const state = await loadDb();
    runWithDbState(state, next);
  } catch (error) {
    next(error);
  }
});

// Uploaded images: in Neon mode they live in the `kd_media` table and are
// streamed from here (files in public/uploads still take priority via static).
app.get('/uploads/:name', async (req, res, next) => {
  if (!isNeon()) return next();
  const name = String(req.params.name || '');
  if (!/^[a-z0-9-]+\.(png|jpe?g|webp|gif)$/i.test(name)) return next();
  const media = await getMedia(name);
  if (!media) return next();
  res.setHeader('Content-Type', media.mime);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.setHeader('Content-Length', String(media.buffer.length));
  return res.end(media.buffer);
});

// ---------------------------------------------------------------------------
// API
// ---------------------------------------------------------------------------
const api = express.Router();
api.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

// --- Public API -------------------------------------------------------------
api.get('/content', (req, res) => {
  const db = getDb();
  res.json({
    settings: db.settings,
    services: db.services.filter((s) => s.active),
    allServices: db.services,
    doctors: db.doctors,
    testimonials: db.testimonials.filter((t) => t.approved),
    gallery: [...db.gallery].sort((a, b) => (a.sort || 0) - (b.sort || 0)),
    blog: db.blog.filter((p) => p.published).map(({ content, ...rest }) => rest),
    today: todayIST(),
    openNow: isClinicOpenNow(),
    nextSlot: getNextAvailableSlot(10),
  });
});

api.get('/availability', (req, res) => {
  const date = String(req.query.date || todayIST());
  const doctorId = String(req.query.doctorId || 'any');
  res.json(getAvailability(date, doctorId));
});

api.post('/appointments', async (req, res) => {
  if (!rateLimit(`book:${req.ip}`, 20, 10 * 60 * 1000)) {
    throw new ApiError(429, 'Too many booking attempts. Please call us or try again in a few minutes.');
  }
  const result = await createAppointment(req.body || {});
  res.status(201).json(result);
});

api.post('/contact', async (req, res) => {
  if (!rateLimit(`contact:${req.ip}`, 12, 10 * 60 * 1000)) {
    throw new ApiError(429, 'Too many messages sent. Please WhatsApp or call us instead.');
  }
  const message = await createMessage(req.body || {});
  res.status(201).json({ ok: true, id: message.id, message: 'Thanks! We have received your message and will get back to you shortly.' });
});

// --- Auth --------------------------------------------------------------------
api.post('/auth/login', (req, res) => {
  if (!rateLimit(`login:${req.ip}`, 12, 10 * 60 * 1000)) {
    throw new ApiError(429, 'Too many sign-in attempts. Please wait 10 minutes and try again.');
  }
  const email = clean(req.body?.email, 120).toLowerCase();
  const password = String(req.body?.password || '');
  const db = getDb();
  if (!email || db.admin.email.toLowerCase() !== email || !verifyPassword(password, db.admin.passwordHash)) {
    throw new ApiError(401, 'Incorrect email or password.');
  }
  setSessionCookie(res, db.admin);
  res.json({ user: publicUser(db.admin) });
});

api.post('/auth/logout', (req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

api.get('/auth/me', (req, res) => {
  const session = getSessionUser(req);
  const db = getDb();
  if (!session || session.sub !== db.admin.id) return res.json({ user: null });
  res.json({ user: publicUser(db.admin) });
});

// --- Admin API (protected) ---------------------------------------------------
// Image upload lives before the router-level guard so it can use its own parser,
// but it checks the session itself via requireAdmin.
const MIME_BY_EXT = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };
api.post('/admin/upload', requireAdmin, async (req, res) => {
  const dataUrl = String(req.body?.dataUrl || '');
  const match = /^data:image\/(png|jpe?g|webp|gif);base64,([A-Za-z0-9+/=\s]+)$/.exec(dataUrl);
  if (!match) throw new ApiError(422, 'Please choose a PNG, JPG, WEBP or GIF image.');
  const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  const buffer = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');
  if (!buffer.length) throw new ApiError(422, 'The image appears to be empty.');
  if (buffer.length > 4 * 1024 * 1024) throw new ApiError(413, 'That image is too large. Please use one under 4 MB.');
  const name = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  // Neon mode → stored in Postgres (kd_media) and served by GET /uploads/:name.
  // Local mode → written to public/uploads as before.
  await putMedia({ name, mime: MIME_BY_EXT[ext] || 'application/octet-stream', size: buffer.length, buffer });
  res.status(201).json({ url: `/uploads/${name}`, filename: name, size: buffer.length });
});

api.use('/admin', requireAdmin);

function computeOverview(db) {
  const today = todayIST();
  const weekAhead = addDays(today, 7);
  const active = ['new', 'confirmed'];
  const appts = db.appointments;
  const byDateTime = (a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);

  const todayList = appts.filter((a) => a.date === today).sort(byDateTime);
  const upcoming = appts
    .filter((a) => a.date > today && a.date <= weekAhead && active.includes(a.status))
    .sort(byDateTime);

  const trend = [];
  for (let i = 6; i >= 0; i -= 1) {
    const date = addDays(today, -i);
    const dayAppts = appts.filter((a) => a.date === date && a.status !== 'cancelled');
    trend.push({
      date,
      label: formatDateShort(date).split(', ')[1],
      weekday: formatDateShort(date).split(',')[0],
      total: dayAppts.length,
      completed: dayAppts.filter((a) => a.status === 'completed').length,
    });
  }

  const statusBreakdown = {};
  for (const a of appts) statusBreakdown[a.status] = (statusBreakdown[a.status] || 0) + 1;

  const sourceBreakdown = {};
  for (const a of appts) sourceBreakdown[a.source || 'website'] = (sourceBreakdown[a.source || 'website'] || 0) + 1;

  const treatmentCounts = {};
  for (const a of appts) {
    if (a.status === 'cancelled') continue;
    treatmentCounts[a.treatmentName] = (treatmentCounts[a.treatmentName] || 0) + 1;
  }
  const topTreatments = Object.entries(treatmentCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const newPatientsThisMonth = db.patients.filter((p) => (p.createdAt || '').slice(0, 7) === today.slice(0, 7)).length;
  const completed = appts.filter((a) => a.status === 'completed').length;
  const noShow = appts.filter((a) => a.status === 'no-show').length;

  return {
    generatedAt: new Date().toISOString(),
    today,
    stats: {
      todayCount: todayList.filter((a) => a.status !== 'cancelled').length,
      newRequests: appts.filter((a) => a.status === 'new').length,
      upcomingWeek: upcoming.length,
      totalPatients: db.patients.length,
      newPatientsThisMonth,
      unreadMessages: db.messages.filter((m) => m.status === 'unread').length,
      completed,
      noShow,
      totalAppointments: appts.length,
    },
    trend,
    statusBreakdown,
    sourceBreakdown,
    topTreatments,
    todayAppointments: todayList,
    upcomingAppointments: upcoming.slice(0, 8),
    recentMessages: db.messages.slice(0, 5),
  };
}

api.get('/admin/overview', (req, res) => {
  res.json(computeOverview(getDb()));
});

// Appointments
api.get('/admin/appointments', (req, res) => {
  const db = getDb();
  const appointments = [...db.appointments].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
  );
  res.json({ appointments, today: todayIST() });
});

api.post('/admin/appointments', async (req, res) => {
  const payload = { ...(req.body || {}), source: req.body?.source || 'phone' };
  const result = await createAppointment(payload);
  res.status(201).json(result);
});

api.patch('/admin/appointments/:id', async (req, res) => {
  const db = getDb();
  const idx = db.appointments.findIndex((a) => a.id === req.params.id);
  if (idx === -1) throw new ApiError(404, 'Appointment not found.');
  const appt = db.appointments[idx];
  const body = req.body || {};
  const statuses = ['new', 'confirmed', 'completed', 'cancelled', 'no-show'];

  if (body.status !== undefined) {
    if (!statuses.includes(body.status)) throw new ApiError(422, 'Invalid appointment status.');
    appt.status = body.status;
  }
  if (body.notes !== undefined) appt.notes = clean(body.notes, 600);

  const nextDate = body.date !== undefined ? clean(body.date, 10) : appt.date;
  const nextTime = body.time !== undefined ? clean(body.time, 5) : appt.time;
  if (nextDate !== appt.date || nextTime !== appt.time) {
    if (!isValidDateStr(nextDate)) throw new ApiError(422, 'Please pick a valid date.');
    if (!/^\d{2}:\d{2}$/.test(nextTime)) throw new ApiError(422, 'Please pick a valid time slot.');
    // Temporarily remove this appointment so it does not block itself.
    db.appointments.splice(idx, 1);
    try {
      const availability = getAvailability(nextDate, appt.doctorId || 'any');
      const slot = availability.slots.find((s) => s.time === nextTime);
      if (!slot || !slot.available) {
        throw new ApiError(409, 'That new slot is not available. Please choose another time.');
      }
      appt.date = nextDate;
      appt.time = nextTime;
      appt.status = body.status ?? 'confirmed';
    } finally {
      db.appointments.splice(idx, 0, appt);
    }
  }
  await saveDb();
  res.json({ appointment: appt });
});

api.delete('/admin/appointments/:id', async (req, res) => {
  const db = getDb();
  const idx = db.appointments.findIndex((a) => a.id === req.params.id);
  if (idx === -1) throw new ApiError(404, 'Appointment not found.');
  db.appointments.splice(idx, 1);
  await saveDb();
  res.json({ ok: true });
});

// Patients (derived visit stats)
api.get('/admin/patients', (req, res) => {
  const db = getDb();
  const today = todayIST();
  const patients = db.patients.map((p) => {
    const visits = db.appointments.filter((a) => a.patientId === p.id);
    const past = visits.filter((a) => a.date <= today && a.status === 'completed').map((a) => a.date).sort();
    const upcoming = visits
      .filter((a) => a.date >= today && ['new', 'confirmed'].includes(a.status))
      .map((a) => a.date)
      .sort();
    return {
      ...p,
      visits: visits.filter((a) => a.status !== 'cancelled').length,
      completedVisits: visits.filter((a) => a.status === 'completed').length,
      lastVisit: past[past.length - 1] || null,
      nextVisit: upcoming[0] || null,
    };
  });
  patients.sort((a, b) => (a.nextVisit || '9999').localeCompare(b.nextVisit || '9999') || a.name.localeCompare(b.name));
  res.json({ patients, today });
});

api.patch('/admin/patients/:id', async (req, res) => {
  const db = getDb();
  const patient = db.patients.find((p) => p.id === req.params.id);
  if (!patient) throw new ApiError(404, 'Patient not found.');
  const body = req.body || {};
  if (body.name !== undefined) {
    const name = clean(body.name, 80);
    if (name.length < 2) throw new ApiError(422, 'Patient name is too short.');
    patient.name = name;
    db.appointments.forEach((a) => {
      if (a.patientId === patient.id) a.name = name;
    });
  }
  if (body.email !== undefined) {
    const email = clean(body.email, 120);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new ApiError(422, 'Enter a valid email address.');
    patient.email = email;
  }
  if (body.area !== undefined) patient.area = clean(body.area, 60);
  if (body.notes !== undefined) patient.notes = clean(body.notes, 1000);
  await saveDb();
  res.json({ patient });
});

// Services
function prepareService(body, existing, db) {
  const name = clean(body.name, 80);
  if (name.length < 2) throw new ApiError(422, 'Service name is required.');
  let slug = slugify(body.slug || name);
  if (!slug) slug = slugify(name);
  const clash = db.services.find((s) => s.slug === slug && s.id !== existing?.id);
  if (clash) throw new ApiError(422, `The slug "${slug}" is already used by "${clash.name}". Try a different one.`);
  return {
    ...(existing || {}),
    id: existing?.id || uid('svc'),
    slug,
    name,
    category: clean(body.category, 40) || 'General',
    icon: clean(body.icon, 30) || 'tooth',
    tagline: clean(body.tagline, 140),
    summary: clean(body.summary, 400),
    priceFrom: Math.max(0, Number(body.priceFrom) || 0),
    priceNote: clean(body.priceNote, 140),
    duration: clean(body.duration, 80),
    sessions: clean(body.sessions, 80),
    featured: Boolean(body.featured),
    active: body.active !== false,
    image: safeImage(body.image, '/images/treatment-tools.webp'),
    overview: toStringArray(body.overview),
    benefits: toStringArray(body.benefits),
    steps: toSteps(body.steps),
    aftercare: toStringArray(body.aftercare),
    faqs: toFaqs(body.faqs),
  };
}

// Testimonials
function prepareTestimonial(body, existing) {
  const name = clean(body.name, 80);
  const text = clean(body.text, 2000);
  if (name.length < 2) throw new ApiError(422, 'Patient name is required.');
  if (text.length < 10) throw new ApiError(422, 'Review text is too short.');
  return {
    ...(existing || {}),
    id: existing?.id || uid('tst'),
    name,
    area: clean(body.area, 60),
    rating: clampNumber(body.rating, 1, 5, 5),
    treatment: clean(body.treatment, 80),
    date: isValidDateStr(body.date) ? body.date : todayIST(),
    text,
    approved: body.approved !== false,
    featured: Boolean(body.featured),
  };
}

// Gallery
function prepareGallery(body, existing) {
  const title = clean(body.title, 140);
  if (!title) throw new ApiError(422, 'Photo title is required.');
  return {
    ...(existing || {}),
    id: existing?.id || uid('gal'),
    title,
    category: clean(body.category, 40) || 'Clinic',
    image: safeImage(body.image, '/images/clinic-interior.webp'),
    sort: clampNumber(body.sort, 0, 999, 50),
  };
}

// Blog
function prepareBlog(body, existing, db) {
  const title = clean(body.title, 180);
  if (title.length < 4) throw new ApiError(422, 'Post title is required.');
  let slug = slugify(body.slug || title);
  if (!slug) slug = slugify(title);
  const clash = db.blog.find((p) => p.slug === slug && p.id !== existing?.id);
  if (clash) throw new ApiError(422, `The slug "${slug}" is already used by another post.`);
  return {
    ...(existing || {}),
    id: existing?.id || uid('post'),
    slug,
    title,
    category: clean(body.category, 60) || 'Dental health',
    date: isValidDateStr(body.date) ? body.date : todayIST(),
    readMins: clampNumber(body.readMins, 1, 40, 4),
    image: safeImage(body.image, '/images/clinic-interior.webp'),
    excerpt: clean(body.excerpt, 400),
    content: String(body.content ?? '').slice(0, 30000),
    published: body.published !== false,
  };
}

function registerCrud(pathName, key, prepare, { prepend = true } = {}) {
  api.get(`/admin/${pathName}`, (req, res) => {
    const db = getDb();
    const items = key === 'gallery' ? [...db[key]].sort((a, b) => (a.sort || 0) - (b.sort || 0)) : db[key];
    res.json({ items });
  });

  api.post(`/admin/${pathName}`, async (req, res) => {
    const db = getDb();
    const record = prepare(req.body || {}, null, db);
    if (prepend) db[key].unshift(record);
    else db[key].push(record);
    await saveDb();
    res.status(201).json({ item: record });
  });

  api.put(`/admin/${pathName}/:id`, async (req, res) => {
    const db = getDb();
    const idx = db[key].findIndex((item) => item.id === req.params.id);
    if (idx === -1) throw new ApiError(404, 'Item not found.');
    const record = prepare({ ...db[key][idx], ...(req.body || {}) }, db[key][idx], db);
    db[key][idx] = record;
    await saveDb();
    res.json({ item: record });
  });

  api.delete(`/admin/${pathName}/:id`, async (req, res) => {
    const db = getDb();
    const idx = db[key].findIndex((item) => item.id === req.params.id);
    if (idx === -1) throw new ApiError(404, 'Item not found.');
    db[key].splice(idx, 1);
    await saveDb();
    res.json({ ok: true });
  });
}

registerCrud('services', 'services', prepareService, { prepend: false });
registerCrud('testimonials', 'testimonials', prepareTestimonial);
registerCrud('gallery', 'gallery', prepareGallery);
registerCrud('blog', 'blog', prepareBlog);

// Messages
api.get('/admin/messages', (req, res) => {
  res.json({ messages: [...getDb().messages].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))) });
});

api.patch('/admin/messages/:id', async (req, res) => {
  const db = getDb();
  const message = db.messages.find((m) => m.id === req.params.id);
  if (!message) throw new ApiError(404, 'Message not found.');
  if (!['unread', 'read', 'replied'].includes(req.body?.status)) throw new ApiError(422, 'Invalid message status.');
  message.status = req.body.status;
  await saveDb();
  res.json({ message });
});

api.delete('/admin/messages/:id', async (req, res) => {
  const db = getDb();
  const idx = db.messages.findIndex((m) => m.id === req.params.id);
  if (idx === -1) throw new ApiError(404, 'Message not found.');
  db.messages.splice(idx, 1);
  await saveDb();
  res.json({ ok: true });
});

// Settings
api.get('/admin/settings', (req, res) => {
  res.json({ settings: getDb().settings });
});

api.put('/admin/settings', async (req, res) => {
  const db = getDb();
  const body = req.body || {};
  const s = db.settings;
  const textFields = {
    clinicName: 80,
    tagline: 160,
    phonePrimary: 20,
    phoneSecondary: 20,
    phoneTertiary: 20,
    email: 120,
    addressLine1: 200,
    addressLine2: 200,
    city: 60,
    state: 60,
    pincode: 10,
    area: 60,
    mapQuery: 240,
    hoursWeekday: 100,
    hoursSunday: 100,
    announcement: 200,
  };
  for (const [field, max] of Object.entries(textFields)) {
    if (body[field] !== undefined) s[field] = clean(body[field], max);
  }
  if (body.whatsapp !== undefined) {
    const digits = String(body.whatsapp).replace(/\D/g, '');
    if (digits.length < 10) throw new ApiError(422, 'WhatsApp number must include country code, e.g. 919985043999.');
    s.whatsapp = digits;
  }
  if (!s.clinicName) throw new ApiError(422, 'Clinic name cannot be empty.');
  if (!normalizePhone(s.phonePrimary)) throw new ApiError(422, 'Primary phone number is required.');
  for (const field of ['rating', 'reviewCount', 'patientsCount', 'yearsCount']) {
    if (body[field] !== undefined) s[field] = Math.max(0, Number(body[field]) || 0);
  }
  if (body.social && typeof body.social === 'object') {
    s.social = {
      facebook: clean(body.social.facebook, 300) || s.social?.facebook || '',
      instagram: clean(body.social.instagram, 300) || s.social?.instagram || '',
      youtube: clean(body.social.youtube, 300) || s.social?.youtube || '',
    };
  }
  s.updatedAt = new Date().toISOString();
  await saveDb();
  res.json({ settings: s });
});

api.use((req, res) => res.status(404).json({ error: 'Endpoint not found.' }));

app.use('/api', api);

// ---------------------------------------------------------------------------
// Server-rendered pages
// ---------------------------------------------------------------------------
const page = (res, html) => res.type('html').send(html);

app.get('/', (req, res) => page(res, renderHome({ db: getDb(), origin: originOf(req), path: req.path })));

app.get('/about', (req, res) => page(res, renderAbout({ db: getDb(), origin: originOf(req), path: req.path })));

app.get('/services', (req, res) => page(res, renderServices({ db: getDb(), origin: originOf(req), path: req.path })));

app.get('/services/:slug', (req, res, next) => {
  const db = getDb();
  const service = db.services.find((s) => s.slug === req.params.slug && s.active);
  if (!service) return next();
  const related = db.services
    .filter((s) => s.active && s.id !== service.id)
    .sort((a, b) => Number(b.category === service.category) - Number(a.category === service.category))
    .slice(0, 3);
  return page(res, renderServiceDetail({ db, service, related, origin: originOf(req), path: req.path }));
});

app.get('/gallery', (req, res) => page(res, renderGallery({ db: getDb(), origin: originOf(req), path: req.path })));

app.get('/contact', (req, res) => page(res, renderContact({ db: getDb(), origin: originOf(req), path: req.path })));

app.get('/book', (req, res) => {
  const prefill = {
    treatment: clean(req.query.treatment, 80),
    doctor: clean(req.query.doctor, 80),
    date: clean(req.query.date, 10),
    time: clean(req.query.time, 5),
  };
  page(res, renderBook({ db: getDb(), origin: originOf(req), path: req.path, prefill }));
});

app.get('/blog', (req, res) => page(res, renderBlog({ db: getDb(), origin: originOf(req), path: req.path })));

app.get('/blog/:slug', (req, res, next) => {
  const db = getDb();
  const post = db.blog.find((p) => p.slug === req.params.slug && p.published);
  if (!post) return next();
  const related = db.blog.filter((p) => p.published && p.id !== post.id).slice(0, 3);
  return page(res, renderBlogPost({ db, post, related, origin: originOf(req), path: req.path }));
});

app.get('/admin', (req, res) => res.sendFile(path.join(publicDir, 'admin', 'index.html')));

app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml').send(renderSitemap({ db: getDb(), origin: originOf(req) }));
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\nSitemap: ${originOf(req)}/sitemap.xml\n`);
});

app.use((req, res) => {
  res.status(404).type('html').send(renderNotFound({ db: getDb(), origin: originOf(req), path: req.path }));
});

// Central error handler
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || err.statusCode || 500;
  if (req.path.startsWith('/api')) {
    if (status >= 500) console.error('[api]', err);
    return res.status(status).json({
      error: status >= 500 ? 'Something went wrong on our side. Please try again.' : err.message,
      fields: err.fields,
    });
  }
  console.error('[page]', err);
  return res
    .status(status)
    .type('html')
    .send(renderNotFound({ db: safeDb(), origin: originOf(req), path: req.path, status, message: 'Something went wrong while loading this page. Please try again.' }));
});

export { app };
export default app;
