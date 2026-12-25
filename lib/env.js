// Loads local environment files (.env.local first, then .env) without
// overriding variables that are already set in the real environment.
// On Vercel the variables come from the project settings, so no file is needed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { enableDnsFallback } from './dns-fallback.js';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadFile(file) {
  if (!fs.existsSync(file)) return;
  try {
    if (typeof process.loadEnvFile === 'function') {
      process.loadEnvFile(file);
      return;
    }
    // Fallback for older Node: minimal KEY=value parser (quotes optional).
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
      if (!m) continue;
      let value = m[2];
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (process.env[m[1]] === undefined) process.env[m[1]] = value;
    }
  } catch (error) {
    console.warn(`[env] Could not read ${path.basename(file)}: ${error.message}`);
  }
}

let loaded = false;
export function loadEnv() {
  if (loaded) return;
  loaded = true;
  loadFile(path.join(ROOT, '.env.local'));
  loadFile(path.join(ROOT, '.env'));
}

loadEnv();

// Optional local DNS fallback (see lib/dns-fallback.js). No effect when unset.
enableDnsFallback(
  String(process.env.NEON_DNS_SERVERS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
);
