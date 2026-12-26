// Local / traditional Node entry point.
// On Vercel the same Express app is served by api/index.js instead.
import './lib/env.js';

const { app } = await import('./lib/app.js');
const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Khushi Dental Clinic is running at http://localhost:${PORT}`);
  console.log(`Admin dashboard: http://localhost:${PORT}/admin`);
  console.log(`Database: ${String(process.env.DATABASE_URL || '').trim() ? 'Neon Postgres (DATABASE_URL)' : 'local JSON file (data/db.json)'}`);
});
