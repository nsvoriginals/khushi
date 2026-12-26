import { hashPassword } from './crypto.js';
import { PREFERRED_TIMES } from './util.js';

// ---------------------------------------------------------------------------
// Seed content for the Khushi Dental Clinic website.
//
// Only confirmed facts are stored here. Anything the clinic has not confirmed
// yet (timings, dentist names/qualifications, treatment details, prices) is
// stored as an explicit "[to be confirmed]" placeholder. Gallery images are
// illustrative stock placeholders, never presented as clinic or patient photos.
// ---------------------------------------------------------------------------

const SERVICE_PLACEHOLDER_NOTE = (name) =>
  `Details about ${name} are [to be confirmed]. Please contact the clinic to ask about this treatment.`;

const serviceSeed = [
  ['svc-fillings', 'dental-fillings', 'Dental Fillings', 'General', 'tooth', true, '/images/treatment-tools.webp'],
  ['svc-root-canal', 'root-canal-treatment', 'Root Canal Treatment', 'General', 'rct', true, '/images/treatment-xray.webp'],
  ['svc-wisdom', 'wisdom-teeth-removal', 'Wisdom Teeth Removal', 'Surgical', 'extraction', false, '/images/treatment-surgery.webp'],
  ['svc-braces-aligners', 'braces-aligners', 'Braces & Aligners', 'Orthodontics', 'braces', true, '/images/smile-young.webp'],
  ['svc-implants', 'dental-implants', 'Dental Implants', 'Surgical', 'implant', true, '/images/treatment-scan.webp'],
  ['svc-dentures', 'dentures', 'Dentures', 'General', 'denture', false, '/images/smile-woman-2.webp'],
  ['svc-bridges-crowns', 'bridges-crowns', 'Bridges & Crowns', 'Restorative', 'crown', true, '/images/smile-woman.webp'],
  ['svc-whitening', 'teeth-whitening', 'Teeth Whitening', 'Cosmetic', 'sparkle', true, '/images/smile-laugh.webp'],
  ['svc-smile-makeover', 'smile-makeover', 'Smile Makeover', 'Cosmetic', 'smile', true, '/images/smile-woman-3.webp'],
  ['svc-digital-smile-designing', 'digital-smile-designing', 'Digital Smile Designing', 'Cosmetic', 'scan', false, '/images/treatment-scan.webp'],
  ['svc-gum-treatment', 'advanced-gum-treatment', 'Advanced Gum Treatment', 'General', 'gum', false, '/images/dentist-consult.webp'],
  ['svc-preventive', 'preventive-dentistry', 'Preventive Dentistry', 'Preventive', 'shield', true, '/images/dentist-patient.webp'],
  ['svc-kids', 'kids-dentistry', 'Kids Dentistry', 'Kids', 'kids', true, '/images/kid-aligner.webp'],
];

const services = serviceSeed.map(([id, slug, name, category, icon, featured, image]) => ({
  id,
  slug,
  name,
  category,
  icon,
  tagline: '',
  summary: SERVICE_PLACEHOLDER_NOTE(name),
  priceFrom: 0,
  priceNote: '[to be confirmed]',
  duration: '',
  sessions: '',
  featured,
  active: true,
  image,
  overview: [],
  benefits: [],
  steps: [],
  aftercare: [],
  faqs: [],
}));

const doctors = [
  {
    id: 'doc-ananya',
    name: 'Dentist 1 [to be confirmed]',
    role: '[to be confirmed]',
    qualifications: '[to be confirmed]',
    experience: '',
    focus: [],
    languages: '',
    bio: '',
    image: '',
  },
  {
    id: 'doc-karthik',
    name: 'Dentist 2 [to be confirmed]',
    role: '[to be confirmed]',
    qualifications: '[to be confirmed]',
    experience: '',
    focus: [],
    languages: '',
    bio: '',
    image: '',
  },
];

const testimonials = [];

const galleryImages = [
  ['gal-1', '/images/clinic-reception.webp'],
  ['gal-2', '/images/clinic-operatory.webp'],
  ['gal-3', '/images/clinic-interior.webp'],
  ['gal-4', '/images/clinic-room.webp'],
  ['gal-5', '/images/treatment-xray.webp'],
  ['gal-6', '/images/treatment-scan.webp'],
  ['gal-7', '/images/treatment-tools.webp'],
  ['gal-8', '/images/dentist-consult.webp'],
  ['gal-9', '/images/smile-laugh.webp'],
  ['gal-10', '/images/smile-man.webp'],
  ['gal-11', '/images/smile-young.webp'],
  ['gal-12', '/images/kid-aligner.webp'],
  ['gal-13', '/images/smile-woman.webp'],
  ['gal-14', '/images/dentist-patient.webp'],
];

const gallery = galleryImages.map(([id, image], i) => ({
  id,
  title: `Illustrative placeholder ${String(i + 1).padStart(2, '0')}`,
  category: 'Illustrative placeholder',
  image,
  sort: i + 1,
}));

const blog = [];
const patients = [];
const appointments = [];
const messages = [];

export function seedData() {
  const admin = {
    id: 'usr-admin',
    name: 'Clinic Admin',
    email: process.env.ADMIN_EMAIL || 'admin@khushidental.com',
    role: 'admin',
    passwordHash: hashPassword(process.env.ADMIN_PASSWORD || 'Khushi@2026'),
    createdAt: new Date().toISOString(),
  };

  const settings = {
    clinicName: 'Khushi Dental Clinic',
    tagline: 'Dental clinic in Mallapur, Hyderabad.',
    phonePrimary: '9985043999',
    phoneSecondary: '9985943999',
    phoneTertiary: '8142127555',
    whatsapp: '919985043999',
    email: 'info@khushidentalclinic.com',
    addressLine1: '#3-4-98/231/A, Above Achireddy Sweet House',
    addressLine2: 'Beside Indian Oil Petrol Pump, Mallapur',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500076',
    area: 'Mallapur',
    mapQuery: 'Khushi Dental Clinic, Mallapur, Hyderabad, Telangana 500076',
    hoursWeekday: '[to be confirmed]',
    hoursSunday: '[to be confirmed]',
    announcement: 'Clinic timings and availability: [to be confirmed]',
    preferredTimes: PREFERRED_TIMES,
    updatedAt: new Date().toISOString(),
  };

  return {
    meta: { version: 2, seededAt: new Date().toISOString() },
    admin,
    settings,
    services,
    doctors,
    testimonials,
    gallery,
    blog,
    patients,
    appointments,
    messages,
  };
}
