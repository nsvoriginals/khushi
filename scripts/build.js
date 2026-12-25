// Build / pre-deploy check: syntax-checks every JS file, makes sure the database
// schema exists (creating tables and seeding the first copy on Neon if needed),
// and renders the home page once to catch template errors before deploy.
// Usage: npm run build
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../lib/env.js';
import { initDb, readStateMeta, runWithDb, getDb } from '../lib/db.js';
import { renderHome } from '../views/home.js';

const SKIP_DIRS = new Set(['node_modules', 'tmp', '.git', '.vercel', '.neon', 'data', 'public']);

function collect(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      collect(path.join(dir, entry.name), out);
    } else if (entry.name.endsWith('.js') || entry.name.endsWith('.mjs')) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

// 1. Syntax check server-side + public browser JS
const files = [...collect(ROOT), ...collect(path.join(ROOT, 'public', 'js'))];
for (const file of files) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
}
console.log(`✓ syntax check passed for ${files.length} JavaScript files`);

// 2. Database schema + seed
const summary = await initDb();
const meta = await readStateMeta();
if (summary.mode === 'neon') {
  console.log(`✓ Neon schema ready (${summary.seeded ? 'seeded initial content' : 'existing content kept'}) — rev ${meta.rev}, state ${Math.round((meta.bytes || 0) / 1024)} KB`);
} else {
  console.log(`✓ local JSON database ready (${path.relative(ROOT, 'data/db.json')})`);
}

// 3. Render the home page once against the live data
const html = await runWithDb(async () => renderHome({ db: getDb(), origin: 'http://localhost:3000' }));
if (!html.includes('<!doctype html>') || html.length < 5000) {
  throw new Error('Home page rendered unexpectedly short HTML.');
}
console.log(`✓ home page renders (${Math.round(html.length / 1024)} KB)`);
console.log('Build OK');
