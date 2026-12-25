// Reset the database to the demo seed content.
// Usage: npm run seed   (resets Neon when DATABASE_URL is set, otherwise data/db.json)
import '../lib/env.js';
import { resetDb, dbMode } from '../lib/db.js';

const db = await resetDb();
console.log(`Database reset (${dbMode() === 'neon' ? 'Neon Postgres — kd_state' : 'data/db.json'})`);
console.log(
  `  ${db.services.length} services · ${db.doctors.length} doctors · ${db.testimonials.length} testimonials · ${db.gallery.length} photos · ${db.blog.length} posts · ${db.patients.length} patients · ${db.appointments.length} appointments · ${db.messages.length} messages`,
);
console.log(`  Admin login: ${db.admin.email}`);
