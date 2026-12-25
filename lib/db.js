// Data layer for Khushi Dental Clinic.
//
// Two modes, chosen by the environment:
//   • DATABASE_URL set (Neon / Vercel) → whole site state lives as one JSONB
//     document in `kd_state`; uploaded images live in `kd_media`. Every request
//     loads the latest document, so serverless instances always see fresh data.
//   • No DATABASE_URL (local development) → the original JSON file `data/db.json`
//     is used, exactly as before.
//
// Inside a request, `getDb()` / `saveDb()` work on the request's own loaded copy
// (AsyncLocalStorage). Scripts use the async helpers (`initDb`, `resetDb`, …).
import fs from 'node:fs';
import path from 'node:path';
import { AsyncLocalStorage } from 'node:async_hooks';
import { fileURLToPath } from 'node:url';
import { neon } from '@neondatabase/serverless';
import '../lib/env.js';
import { seedData } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const UPLOADS_DIR = path.join(__dirname, '..', 'public', 'uploads');
const STATE_ID = 1;

const requestStore = new AsyncLocalStorage();

let fileCache = null;
let appClient = null;
let appClientUrl = '';
let migrationClient = null;
let migrationClientUrl = '';
let schemaPromise = null;

// ---------------------------------------------------------------------------
// Mode + clients
// ---------------------------------------------------------------------------
export function isNeon() {
  return Boolean(String(process.env.DATABASE_URL || '').trim());
}

export function dbMode() {
  return isNeon() ? 'neon' : 'file';
}

function appSql() {
  const url = process.env.DATABASE_URL;
  if (!appClient || appClientUrl !== url) {
    appClient = neon(url);
    appClientUrl = url;
  }
  return appClient;
}

// Schema changes use the direct (non-pooled) connection string when present.
function migrationSql() {
  const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!migrationClient || migrationClientUrl !== url) {
    migrationClient = neon(url);
    migrationClientUrl = url;
  }
  return migrationClient;
}

/** Creates the two tables if they do not exist. Safe to call on every cold start. */
export async function ensureSchema() {
  if (!isNeon()) return false;
  if (!schemaPromise) {
    schemaPromise = (async () => {
      const sql = migrationSql();
      await sql`
        CREATE TABLE IF NOT EXISTS kd_state (
          id smallint PRIMARY KEY,
          doc jsonb NOT NULL,
          rev integer NOT NULL DEFAULT 1,
          updated_at timestamptz NOT NULL DEFAULT now()
        )`;
      await sql`
        CREATE TABLE IF NOT EXISTS kd_media (
          name text PRIMARY KEY,
          mime text NOT NULL,
          size integer NOT NULL,
          data text NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )`;
      return true;
    })().catch((error) => {
      schemaPromise = null;
      throw error;
    });
  }
  return schemaPromise;
}

// ---------------------------------------------------------------------------
// JSON-file mode (local development fallback)
// ---------------------------------------------------------------------------
function loadFileDb() {
  if (fileCache) return fileCache;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      if (raw.trim()) {
        fileCache = JSON.parse(raw);
        return fileCache;
      }
    }
  } catch (error) {
    console.error('[db] Could not read database, reseeding:', error.message);
  }
  fileCache = seedData();
  writeFileDb(fileCache);
  return fileCache;
}

function writeFileDb(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${DB_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}

// ---------------------------------------------------------------------------
// Neon mode
// ---------------------------------------------------------------------------
async function fetchState() {
  await ensureSchema();
  const sql = appSql();
  let rows = await sql`SELECT doc, rev FROM kd_state WHERE id = ${STATE_ID}`;
  if (!rows.length) {
    const seeded = seedData();
    rows = await sql`
      INSERT INTO kd_state (id, doc, rev, updated_at)
      VALUES (${STATE_ID}, ${JSON.stringify(seeded)}::jsonb, 1, now())
      ON CONFLICT (id) DO NOTHING
      RETURNING doc, rev`;
    if (!rows.length) rows = await sql`SELECT doc, rev FROM kd_state WHERE id = ${STATE_ID}`;
  }
  const row = rows[0];
  const doc = typeof row.doc === 'string' ? JSON.parse(row.doc) : row.doc;
  return { doc, rev: Number(row.rev) || 1 };
}

async function persistNeon(store) {
  await ensureSchema();
  const sql = appSql();
  const json = JSON.stringify(store.db);
  const updated = await sql`
    UPDATE kd_state
       SET doc = ${json}::jsonb, rev = rev + 1, updated_at = now()
     WHERE id = ${STATE_ID}
     RETURNING rev`;
  if (updated.length) {
    store.rev = Number(updated[0].rev) || store.rev + 1;
    return store.rev;
  }
  const inserted = await sql`
    INSERT INTO kd_state (id, doc, rev, updated_at)
    VALUES (${STATE_ID}, ${json}::jsonb, 1, now())
    ON CONFLICT (id) DO UPDATE
      SET doc = EXCLUDED.doc, rev = kd_state.rev + 1, updated_at = now()
    RETURNING rev`;
  store.rev = Number(inserted[0]?.rev) || store.rev + 1;
  return store.rev;
}

/**
 * Loads the current state from whichever backend is active.
 * Returns `{ db, rev }`. In JSON-file mode `db` is the shared cached object.
 */
export async function loadDb() {
  if (isNeon()) {
    const { doc, rev } = await fetchState();
    return { db: doc, rev };
  }
  return { db: loadFileDb(), rev: 0 };
}

/** Runs `fn` with an already-loaded state bound as the current request's DB. */
export function runWithDbState(state, fn) {
  return requestStore.run({ db: state.db, rev: state.rev || 0, chain: Promise.resolve() }, fn);
}

/** Convenience for scripts/tests: loads the state, then runs `fn` inside it. */
export async function runWithDb(fn) {
  const state = await loadDb();
  return runWithDbState(state, fn);
}

// ---------------------------------------------------------------------------
// Request-scoped accessors (same API the routes already use)
// ---------------------------------------------------------------------------
export function getDb() {
  const store = requestStore.getStore();
  if (store) return store.db;
  if (isNeon()) {
    throw new Error('getDb() was called outside a request. Use loadDb()/runWithDb() in scripts.');
  }
  return loadFileDb();
}

/**
 * Persists the current request's state. Returns a promise; routes `await` it
 * so a failing database write surfaces as an error instead of a silent loss.
 */
export function saveDb() {
  const store = requestStore.getStore();
  if (!store) {
    if (isNeon()) {
      return Promise.reject(new Error('saveDb() was called outside a request. Use runWithDb() in scripts.'));
    }
    writeFileDb(fileCache ?? loadFileDb());
    return Promise.resolve(fileCache);
  }
  if (!isNeon()) {
    writeFileDb(store.db);
    return Promise.resolve(store.db);
  }
  // Serialize writes issued within the same request (each writes the latest doc).
  store.chain = store.chain.then(() => persistNeon(store));
  return store.chain.then(() => store.db);
}

// ---------------------------------------------------------------------------
// Admin/script helpers
// ---------------------------------------------------------------------------
/** Ensures the schema exists and the state row is seeded. Returns a summary. */
export async function initDb() {
  if (!isNeon()) {
    const db = loadFileDb();
    return { mode: 'file', seeded: false, db, rev: 0 };
  }
  await ensureSchema();
  const sql = appSql();
  const existing = await sql`SELECT rev FROM kd_state WHERE id = ${STATE_ID}`;
  if (existing.length) {
    return { mode: 'neon', seeded: false, rev: Number(existing[0].rev) || 1 };
  }
  const seeded = seedData();
  const inserted = await sql`
    INSERT INTO kd_state (id, doc, rev, updated_at)
    VALUES (${STATE_ID}, ${JSON.stringify(seeded)}::jsonb, 1, now())
    ON CONFLICT (id) DO NOTHING
    RETURNING rev`;
  return { mode: 'neon', seeded: inserted.length > 0, rev: Number(inserted[0]?.rev) || 1 };
}

export async function resetDb() {
  const seeded = seedData();
  if (isNeon()) {
    await ensureSchema();
    const sql = appSql();
    await sql`
      INSERT INTO kd_state (id, doc, rev, updated_at)
      VALUES (${STATE_ID}, ${JSON.stringify(seeded)}::jsonb, 1, now())
      ON CONFLICT (id) DO UPDATE
        SET doc = EXCLUDED.doc, rev = kd_state.rev + 1, updated_at = now()`;
    return seeded;
  }
  fileCache = seeded;
  writeFileDb(fileCache);
  return seeded;
}

/** Returns the live state row for diagnostics (no request context needed). */
export async function readStateMeta() {
  if (!isNeon()) return { mode: 'file', rev: 0, updatedAt: null };
  await ensureSchema();
  const rows = await appSql()`SELECT rev, updated_at, pg_column_size(doc) AS bytes FROM kd_state WHERE id = ${STATE_ID}`;
  if (!rows.length) return { mode: 'neon', rev: 0, updatedAt: null, bytes: 0 };
  return { mode: 'neon', rev: Number(rows[0].rev) || 0, updatedAt: rows[0].updated_at, bytes: Number(rows[0].bytes) || 0 };
}

// ---------------------------------------------------------------------------
// Uploaded media (Neon mode stores images in the database; local mode on disk)
// ---------------------------------------------------------------------------
export async function putMedia({ name, mime, size, buffer }) {
  if (isNeon()) {
    await ensureSchema();
    await appSql()`
      INSERT INTO kd_media (name, mime, size, data)
      VALUES (${name}, ${mime}, ${size}, ${buffer.toString('base64')})
      ON CONFLICT (name) DO NOTHING`;
    return;
  }
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  fs.writeFileSync(path.join(UPLOADS_DIR, name), buffer);
}

export async function getMedia(name) {
  if (!isNeon()) return null;
  await ensureSchema();
  const rows = await appSql()`SELECT mime, data, size FROM kd_media WHERE name = ${name}`;
  if (!rows.length) return null;
  const row = rows[0];
  return { mime: row.mime, buffer: Buffer.from(row.data, 'base64'), size: Number(row.size) || 0 };
}

export function dbFile() {
  return DB_FILE;
}

export function uploadsDir() {
  return UPLOADS_DIR;
}
