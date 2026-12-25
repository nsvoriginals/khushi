import { getDb, saveDb } from './db.js';
import {
  addDays,
  bookingRef,
  clean,
  dayOfWeek,
  formatDateLong,
  formatDateShort,
  formatTime12,
  isValidDateStr,
  minutesFromTime,
  normalizePhone,
  nowTimeIST,
  todayIST,
  uid,
  whatsappLink,
} from './util.js';

export const MAX_ADVANCE_DAYS = 60;
export const LEAD_MINUTES = 60;
export const ACTIVE_STATUSES = ['new', 'confirmed'];
const BLOCKING_STATUSES = ['new', 'confirmed', 'completed'];

export class ApiError extends Error {
  constructor(status, message, fields) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

/** Time slots the clinic offers on a given date (regardless of bookings). */
export function slotsForDate(dateStr) {
  const dow = dayOfWeek(dateStr);
  const times = [];
  if (dow === 0) {
    // Sunday: morning only, by appointment
    for (let m = 600; m <= 750; m += 30) times.push(m);
  } else {
    // Mon–Sat: 10:00 AM – 8:00 PM, closed for lunch 2:00–3:00 PM
    for (let m = 600; m <= 1200; m += 30) {
      if (m >= 840 && m < 900) continue;
      times.push(m);
    }
  }
  return times.map((m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
}

/** Availability for a date, optionally for a specific doctor. */
export function getAvailability(dateStr, doctorId = 'any') {
  const db = getDb();
  if (!isValidDateStr(dateStr)) {
    throw new ApiError(400, 'Please choose a valid date.');
  }
  const today = todayIST();
  if (dateStr < today) {
    throw new ApiError(400, 'That date has already passed. Please pick an upcoming date.');
  }
  if (dateStr > addDays(today, MAX_ADVANCE_DAYS - 1)) {
    throw new ApiError(400, `You can book up to ${MAX_ADVANCE_DAYS} days ahead.`);
  }
  const knownDoctor = doctorId && doctorId !== 'any' ? db.doctors.find((d) => d.id === doctorId) : null;
  if (doctorId && doctorId !== 'any' && !knownDoctor) {
    throw new ApiError(400, 'Please choose a valid dentist.');
  }

  const capacity = Math.max(1, db.doctors.length || 1);
  const sameDay = dateStr === today;
  const nowMinutes = minutesFromTime(nowTimeIST());
  const dayAppointments = db.appointments.filter(
    (a) => a.date === dateStr && BLOCKING_STATUSES.includes(a.status),
  );

  const slots = slotsForDate(dateStr).map((time) => {
    const minutes = minutesFromTime(time);
    const bookedForDay = dayAppointments.filter((a) => a.time === time);
    let available;
    if (doctorId && doctorId !== 'any') {
      available = !bookedForDay.some((a) => a.doctorId === doctorId);
    } else {
      available = bookedForDay.length < capacity;
    }
    const tooLate = sameDay && minutes < nowMinutes + LEAD_MINUTES;
    if (tooLate) available = false;
    return {
      time,
      label: formatTime12(time),
      available,
      reason: available ? null : tooLate ? 'too-soon' : 'booked',
    };
  });

  return {
    date: dateStr,
    dateLabel: formatDateLong(dateStr),
    dateShort: formatDateShort(dateStr),
    doctorId: doctorId || 'any',
    slots,
  };
}

/** Finds the earliest open slot in the next `days` days. */
export function getNextAvailableSlot(days = 10) {
  const today = todayIST();
  for (let i = 0; i < days; i += 1) {
    const date = addDays(today, i);
    try {
      const { slots, dateLabel } = getAvailability(date, 'any');
      const open = slots.find((s) => s.available);
      if (open) {
        return {
          date,
          time: open.time,
          label: `${i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : formatDateShort(date)}, ${open.label}`,
          dayLabel: dateLabel,
        };
      }
    } catch {
      // skip dates outside booking window
    }
  }
  return null;
}

export function isClinicOpenNow() {
  const dow = dayOfWeek(todayIST());
  const minutes = minutesFromTime(nowTimeIST());
  if (dow === 0) return minutes >= 600 && minutes < 780;
  return minutes >= 570 && minutes < 1230;
}

/** Validates + stores an appointment. Also upserts the patient record. */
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

  let doctor = null;
  if (payload.doctorId && payload.doctorId !== 'any') {
    doctor = db.doctors.find((d) => d.id === payload.doctorId);
    if (!doctor) fields.doctorId = 'Please choose a valid dentist.';
  }

  const date = clean(payload.date, 10);
  const time = clean(payload.time, 5);
  if (!isValidDateStr(date)) fields.date = 'Please pick a date.';
  if (!time) fields.time = 'Please pick a time slot.';

  const notes = clean(payload.notes, 500);
  const allowedSources = ['website', 'whatsapp', 'phone', 'walk-in'];
  const source = allowedSources.includes(payload.source) ? payload.source : 'website';

  if (Object.keys(fields).length) {
    throw new ApiError(422, 'Please check the highlighted fields.', fields);
  }

  let availability;
  try {
    availability = getAvailability(date, doctor ? doctor.id : 'any');
  } catch (error) {
    throw new ApiError(422, error.message, { date: error.message });
  }
  const slot = availability.slots.find((s) => s.time === time);
  if (!slot || !slot.available) {
    throw new ApiError(409, 'Sorry, that slot was just taken. Please pick another time.', { time: 'Slot not available' });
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

  const doctorName = doctor ? doctor.name : 'First available dentist';
  const appointment = {
    id: uid('apt'),
    ref: bookingRef(),
    patientId: patient.id,
    name,
    phone,
    email,
    treatmentId: treatment.id,
    treatmentName: treatment.name,
    doctorId: doctor ? doctor.id : 'any',
    doctorName,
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
    `Hi ${s.clinicName}, I have just booked an appointment.`,
    `Ref: ${appointment.ref}`,
    `Name: ${name}`,
    `Treatment: ${treatment.name}`,
    `Dentist: ${doctorName}`,
    `Date: ${formatDateLong(date)}`,
    `Time: ${formatTime12(time)}`,
    'Please confirm my slot.',
  ].join('\n');

  return {
    appointment,
    whatsappUrl: whatsappLink(s.whatsapp, message),
  };
}

export async function createMessage(payload = {}) {
  const db = getDb();
  const fields = {};
  const name = clean(payload.name, 80);
  if (name.length < 2) fields.name = 'Please enter your name.';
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
