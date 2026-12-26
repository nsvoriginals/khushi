import { getDb, saveDb } from './db.js';
import {
  addDays,
  bookingRef,
  clean,
  formatDateLong,
  isValidDateStr,
  normalizePhone,
  PREFERRED_TIMES,
  todayIST,
  uid,
  whatsappLink,
} from './util.js';

export const MAX_ADVANCE_DAYS = 60;
export const ACTIVE_STATUSES = ['new', 'confirmed'];

export class ApiError extends Error {
  constructor(status, message, fields) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

/** True for the preferred time-of-day labels, or a legacy 24h HH:MM value. */
function isAcceptedTime(value) {
  const v = String(value || '').trim();
  return PREFERRED_TIMES.includes(v) || /^\d{2}:\d{2}$/.test(v);
}

/**
 * Validates + stores an appointment request. Clinic timings/availability are
 * not confirmed, so requests store a preferred date and time-of-day with
 * status "new" for the clinic team to confirm.
 */
export async function createAppointment(payload = {}) {
  const db = getDb();
  const fields = {};

  const name = clean(payload.name, 80);
  if (name.length < 2) fields.name = 'Please enter your full name.';
  if (name.length > 80) fields.name = 'Name is too long.';

  const phone = normalizePhone(payload.phone);
  if (!/^[6-9]\d{9}$/.test(phone)) fields.phone = 'Enter a valid 10-digit mobile number.';

  const email = clean(payload.email, 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fields.email = 'Enter a valid email address, or leave it blank.';

  const treatment = db.services.find((s) => s.id === payload.treatmentId && s.active) || null;
  if (!treatment) fields.treatmentId = 'Please choose a treatment.';

  const date = clean(payload.date, 10);
  const today = todayIST();
  if (!isValidDateStr(date)) {
    fields.date = 'Please pick a preferred date.';
  } else if (date < today) {
    fields.date = 'That date has already passed. Please pick today or a later date.';
  } else if (date > addDays(today, MAX_ADVANCE_DAYS - 1)) {
    fields.date = `Please pick a date within the next ${MAX_ADVANCE_DAYS} days.`;
  }

  const rawTime = clean(payload.preferredTime ?? payload.time, 20);
  const time = rawTime || 'Any time';
  if (!isAcceptedTime(time)) {
    fields.preferredTime = 'Please choose a preferred time of day.';
  }

  const notes = clean(payload.notes, 500);
  const allowedSources = ['website', 'whatsapp', 'phone', 'walk-in'];
  const source = allowedSources.includes(payload.source) ? payload.source : 'website';

  if (Object.keys(fields).length) {
    throw new ApiError(422, 'Please check the highlighted fields.', fields);
  }

  // Patient upsert by mobile number
  let patient = db.patients.find((p) => normalizePhone(p.phone) === phone);
  if (!patient) {
    patient = {
      id: uid('pat'),
      name,
      phone,
      email,
      area: clean(payload.area, 60),
      notes: '',
      createdAt: new Date().toISOString(),
    };
    db.patients.push(patient);
  } else {
    if (email && !patient.email) patient.email = email;
    if (patient.name !== name && name.length >= 2) patient.name = name;
  }

  // Dentist names are not confirmed yet, so no dentist is assigned publicly.
  const appointment = {
    id: uid('apt'),
    ref: bookingRef(),
    patientId: patient.id,
    name,
    phone,
    email,
    treatmentId: treatment.id,
    treatmentName: treatment.name,
    doctorId: 'any',
    doctorName: 'Dentist [to be confirmed]',
    date,
    time,
    notes,
    source,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  db.appointments.push(appointment);
  await saveDb();

  const s = db.settings;
  const message = [
    `Hi ${s.clinicName}, I have submitted an appointment request.`,
    `Ref: ${appointment.ref}`,
    `Name: ${name}`,
    `Treatment: ${treatment.name}`,
    `Preferred date: ${formatDateLong(date)}`,
    `Preferred time: ${time}`,
    'Please contact me to confirm.',
  ].join('\n');

  return {
    appointment,
    whatsappUrl: whatsappLink(s.whatsapp || s.phonePrimary, message),
  };
}

export async function createMessage(payload = {}) {
  const db = getDb();
  const fields = {};
  const name = clean(payload.name, 80);
  if (name.length < 2) fields.name = 'Please enter your name.';
  if (name.length > 80) fields.name = 'Name is too long.';
  const phone = normalizePhone(payload.phone);
  if (!/^[6-9]\d{9}$/.test(phone)) fields.phone = 'Enter a valid 10-digit mobile number.';
  const email = clean(payload.email, 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fields.email = 'Enter a valid email address, or leave it blank.';
  const subject = clean(payload.subject, 120) || 'General enquiry';
  const message = clean(payload.message, 1500);
  if (message.length < 5) fields.message = 'Tell us a little more so we can help.';

  if (Object.keys(fields).length) throw new ApiError(422, 'Please check the highlighted fields.', fields);

  const record = {
    id: uid('msg'),
    name,
    phone,
    email,
    subject,
    message,
    status: 'unread',
    createdAt: new Date().toISOString(),
  };
  db.messages.unshift(record);
  await saveDb();
  return record;
}
