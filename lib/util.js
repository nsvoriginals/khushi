// Small shared helpers used across the server, views and API.

export const TIMEZONE = 'Asia/Kolkata';

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function todayIST() {
  // en-CA gives YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE }).format(new Date());
}

export function nowTimeIST() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const h = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const m = parts.find((p) => p.type === 'minute')?.value ?? '00';
  return `${h === '24' ? '00' : h}:${m}`;
}

export function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function dayOfWeek(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = Sunday
}

export function isValidDateStr(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function formatDateLong(dateStr) {
  if (!isValidDateStr(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dow = dayOfWeek(dateStr);
  return `${DAYS[dow]}, ${d} ${MONTHS[m - 1]} ${y}`;
}

export function formatDateShort(dateStr) {
  if (!isValidDateStr(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dow = dayOfWeek(dateStr);
  return `${DAYS_SHORT[dow]}, ${d} ${MONTHS[m - 1].slice(0, 3)}`;
}

export function formatDateNumeric(dateStr) {
  if (!isValidDateStr(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1].slice(0, 3)} ${y}`;
}

export function relativeDayLabel(dateStr) {
  const today = todayIST();
  if (dateStr === today) return 'Today';
  if (dateStr === addDays(today, 1)) return 'Tomorrow';
  if (dateStr === addDays(today, -1)) return 'Yesterday';
  return formatDateShort(dateStr);
}

export function minutesFromTime(time) {
  const [h, m] = String(time).split(':').map(Number);
  return h * 60 + m;
}

export function formatTime12(time) {
  if (!/^\d{2}:\d{2}$/.test(String(time || ''))) return time;
  let [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function normalizePhone(value = '') {
  const digits = String(value).replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

export function formatINR(value) {
  const n = Number(value) || 0;
  return '₹' + n.toLocaleString('en-IN');
}

// Prices are not confirmed yet: anything at or below 0 is shown as a clear
// placeholder rather than a made-up rupee figure.
export const PRICE_PLACEHOLDER = '[to be confirmed]';

export function formatPrice(value) {
  const n = Number(value) || 0;
  return n > 0 ? formatINR(n) : PRICE_PLACEHOLDER;
}

// Preferred time-of-day options for appointment requests (no fixed slots are
// promised because clinic timings are not confirmed yet).
export const PREFERRED_TIMES = ['Any time', 'Morning', 'Afternoon', 'Evening'];

export function formatPhoneDisplay(value = '') {
  const d = normalizePhone(value);
  return d.length === 10 ? `${d.slice(0, 5)} ${d.slice(5)}` : String(value);
}

export function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

export function bookingRef() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `KD-${out}`;
}

export function clean(value, max = 500) {
  return String(value ?? '').replace(/[<>]/g, '').trim().slice(0, max);
}

// Tiny markdown-ish renderer for blog bodies and admin-written copy.
// Supports ## headings, ### headings, - bullet lists, > quotes and paragraphs.
export function renderRichText(text = '') {
  const blocks = String(text).replace(/\r\n/g, '\n').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return blocks
    .map((block) => {
      if (block.startsWith('### ')) return `<h3>${escapeHtml(block.slice(4))}</h3>`;
      if (block.startsWith('## ')) return `<h2>${escapeHtml(block.slice(3))}</h2>`;
      if (block.startsWith('> ')) return `<blockquote>${escapeHtml(block.slice(2))}</blockquote>`;
      if (block.split('\n').every((line) => line.trim().startsWith('- '))) {
        const items = block.split('\n').map((line) => `<li>${escapeHtml(line.trim().slice(2))}</li>`).join('');
        return `<ul>${items}</ul>`;
      }
      return `<p>${escapeHtml(block).replaceAll('\n', '<br>')}</p>`;
    })
    .join('\n');
}

export function whatsappLink(number, message = '') {
  const digits = String(number || '').replace(/\D/g, '');
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
