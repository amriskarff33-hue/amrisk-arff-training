#!/usr/bin/env node
/* =========================================================================
   AM RISK AND TRAINING — Record sync server (reference implementation)
   -------------------------------------------------------------------------
   Zero dependencies. Node 18+.

   Run:
     AMRISK_SYNC_TOKEN="choose-a-long-secret" node server/server.mjs

   Environment:
     PORT                    default 8787
     HOST                    default 0.0.0.0
     AMRISK_SYNC_TOKEN       required in production; if unset the server
                             refuses to start unless AMRISK_ALLOW_OPEN=1
     AMRISK_ALLOW_OPEN       set to 1 to run an unauthenticated local test
     AMRISK_DATA_DIR         default ./server/data
     AMRISK_CORS_ORIGIN      default *
     AMRISK_CONTENT_VERSION  bump when course content changes (default 1)

   Endpoints:
     GET  /api/v1/health
     POST /api/v1/sync       body: { protocol:1, learnerId, deviceId,
                                    appVersion?, clientTime?, record:{v:2,...} }

   The merge here mirrors the client's merge (js/store.js): module completion
   is a union keeping the earliest timestamp, assessment best is a maximum,
   attempt history is a union by attempt id, and the learner name follows the
   most recently edited record. Requests are idempotent, so a retry after a
   dropped connection cannot double-count or lose data.
   ========================================================================= */

import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '0.0.0.0';
const TOKEN = process.env.AMRISK_SYNC_TOKEN || '';
const ALLOW_OPEN = process.env.AMRISK_ALLOW_OPEN === '1';
const DATA_DIR = path.resolve(process.env.AMRISK_DATA_DIR || path.join(__dirname, 'data'));
const CORS_ORIGIN = process.env.AMRISK_CORS_ORIGIN || '*';
const CONTENT_VERSION = process.env.AMRISK_CONTENT_VERSION || '1';
const MAX_BODY = 1024 * 1024; // 1 MB is far more than a learner record

if (!TOKEN && !ALLOW_OPEN) {
  console.error('Refusing to start without AMRISK_SYNC_TOKEN.');
  console.error('Set AMRISK_SYNC_TOKEN, or AMRISK_ALLOW_OPEN=1 for a local test server.');
  process.exit(1);
}

/* ── Record normalisation + merge (mirrors js/store.js) ──────────────── */

function newId(prefix) {
  return `${prefix}-${crypto.randomUUID()}`;
}

function normalizeRecord(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.v !== 1 && raw.v !== 2) return null;

  const progress = {};
  for (const [id, p] of Object.entries(raw.progress || {})) {
    if (!p || !p.done) continue;
    progress[id] = {
      done: true,
      at: Number.isFinite(p.at) ? p.at : null,
      seconds: Number.isFinite(p.seconds) ? Math.max(0, Math.round(p.seconds)) : 0
    };
  }

  const attempts = [];
  const seen = new Set();
  for (const a of Array.isArray(raw.attempts) ? raw.attempts : []) {
    if (!a || typeof a !== 'object' || !a.courseId) continue;
    const id = String(a.id || `${a.courseId}:${a.at || 0}:${a.score || 0}`);
    if (seen.has(id)) continue;
    seen.add(id);
    attempts.push({
      id,
      courseId: String(a.courseId),
      at: Number.isFinite(a.at) ? a.at : null,
      score: Number.isFinite(a.score) ? Math.round(a.score) : 0,
      correct: Number.isFinite(a.correct) ? a.correct : null,
      total: Number.isFinite(a.total) ? a.total : null,
      pass: typeof a.pass === 'boolean' ? a.pass : null
    });
  }
  attempts.sort((x, y) => (x.at || 0) - (y.at || 0));

  const quizzes = {};
  for (const [id, q] of Object.entries(raw.quizzes || {})) {
    if (!q || typeof q !== 'object') continue;
    quizzes[id] = {
      attempts: Number.isFinite(q.attempts) ? Math.max(0, Math.round(q.attempts)) : 0,
      best: Number.isFinite(q.best) ? Math.max(0, Math.round(q.best)) : 0,
      lastAt: Number.isFinite(q.lastAt) ? q.lastAt : null
    };
  }
  for (const a of attempts) {
    const q = quizzes[a.courseId] || { attempts: 0, best: 0, lastAt: null };
    q.attempts = Math.max(q.attempts, attempts.filter((x) => x.courseId === a.courseId).length);
    q.best = Math.max(q.best, a.score);
    q.lastAt = Math.max(q.lastAt || 0, a.at || 0) || q.lastAt;
    quizzes[a.courseId] = q;
  }

  return {
    v: 2,
    learnerId: typeof raw.learnerId === 'string' && raw.learnerId ? raw.learnerId : newId('lrn'),
    learner: typeof raw.learner === 'string' && raw.learner.trim() ? raw.learner.trim().slice(0, 80) : null,
    learnerUpdatedAt: Number.isFinite(raw.learnerUpdatedAt) ? raw.learnerUpdatedAt
      : (raw.learner ? 0 : null),
    progress,
    quizzes,
    attempts,
    updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : Date.now()
  };
}

function mergeRecords(existing, incoming) {
  if (!existing) return incoming;
  const out = normalizeRecord(existing);
  const inc = normalizeRecord(incoming);
  if (!inc) return out;

  for (const [id, p] of Object.entries(inc.progress)) {
    const cur = out.progress[id];
    if (!cur?.done) out.progress[id] = p;
    else if (p.at && (!cur.at || p.at < cur.at)) out.progress[id] = { ...cur, at: p.at };
  }

  const byId = new Map(out.attempts.map((a) => [a.id, a]));
  for (const a of inc.attempts) if (!byId.has(a.id)) byId.set(a.id, a);
  out.attempts = Array.from(byId.values()).sort((x, y) => (x.at || 0) - (y.at || 0));
  if (out.attempts.length > 2000) out.attempts = out.attempts.slice(-2000);

  for (const [id, q] of Object.entries(inc.quizzes)) {
    const cur = out.quizzes[id] || { attempts: 0, best: 0, lastAt: null };
    out.quizzes[id] = {
      attempts: Math.max(cur.attempts || 0, q.attempts || 0),
      best: Math.max(cur.best || 0, q.best || 0),
      lastAt: Math.max(cur.lastAt || 0, q.lastAt || 0) || null
    };
  }
  for (const a of out.attempts) {
    const q = out.quizzes[a.courseId] || { attempts: 0, best: 0, lastAt: null };
    q.attempts = Math.max(q.attempts, out.attempts.filter((x) => x.courseId === a.courseId).length);
    q.best = Math.max(q.best, a.score);
    q.lastAt = Math.max(q.lastAt || 0, a.at || 0) || q.lastAt;
    out.quizzes[a.courseId] = q;
  }

  const localAt = out.learnerUpdatedAt || 0;
  const incomingAt = inc.learnerUpdatedAt || 0;
  if (inc.learner && (incomingAt > localAt || (!out.learner && incomingAt >= localAt))) {
    out.learner = inc.learner;
    out.learnerUpdatedAt = inc.learnerUpdatedAt;
  }

  out.updatedAt = Math.max(out.updatedAt || 0, inc.updatedAt || 0);
  return out;
}

/* ── Storage ─────────────────────────────────────────────────────────── */

const learnerQueues = new Map();

function sanitizeLearnerId(id) {
  if (typeof id !== 'string' || !/^[A-Za-z0-9._-]{1,80}$/.test(id)) return null;
  return id;
}

function recordPath(learnerId) {
  return path.join(DATA_DIR, `${learnerId}.json`);
}

async function readStored(learnerId) {
  try {
    const raw = await fs.readFile(recordPath(learnerId), 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.record) return null;
    return parsed;
  } catch (err) {
    if (err && err.code === 'ENOENT') return null;
    throw err;
  }
}

async function writeStored(learnerId, obj) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const target = recordPath(learnerId);
  const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(obj, null, 2), 'utf8');
  await fs.rename(tmp, target);
}

/** Serialise writes per learner so two devices syncing at once cannot clobber. */
function withLearnerLock(learnerId, fn) {
  const prev = learnerQueues.get(learnerId) || Promise.resolve();
  const next = prev.then(fn, fn);
  const settled = next.catch(() => {});
  learnerQueues.set(learnerId, settled);
  settled.then(() => { if (learnerQueues.get(learnerId) === settled) learnerQueues.delete(learnerId); });
  return next;
}

/* ── HTTP helpers ────────────────────────────────────────────────────── */

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-AM-Risk-Device',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    ...corsHeaders(),
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store'
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(Object.assign(new Error('Request body too large.'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function tokenOk(req) {
  if (!TOKEN) return true;
  const header = req.headers.authorization || '';
  const m = /^Bearer\s+(.+)$/i.exec(header);
  if (!m) return false;
  const given = Buffer.from(m[1].trim());
  const want = Buffer.from(TOKEN);
  return given.length === want.length && crypto.timingSafeEqual(given, want);
}

/* ── Routes ──────────────────────────────────────────────────────────── */

async function handleHealth(res) {
  sendJson(res, 200, {
    ok: true,
    service: 'amrisk-sync',
    protocol: 1,
    content: { version: CONTENT_VERSION },
    time: new Date().toISOString()
  });
}

async function handleSync(req, res) {
  if (!tokenOk(req)) {
    sendJson(res, 401, { ok: false, error: 'Not authorised. Check the sync token.' });
    return;
  }

  let body;
  try {
    body = JSON.parse(await readBody(req));
  } catch (err) {
    sendJson(res, err.status || 400, { ok: false, error: err.status ? err.message : 'Body must be valid JSON.' });
    return;
  }

  if (!body || typeof body !== 'object' || body.protocol !== 1) {
    sendJson(res, 400, { ok: false, error: 'Unsupported sync protocol.' });
    return;
  }

  const incoming = normalizeRecord(body.record);
  if (!incoming) {
    sendJson(res, 400, { ok: false, error: 'Record is missing or not a training record.' });
    return;
  }

  const learnerId = sanitizeLearnerId(body.learnerId || incoming.learnerId);
  if (!learnerId || learnerId !== incoming.learnerId) {
    sendJson(res, 400, { ok: false, error: 'Invalid learner identifier.' });
    return;
  }

  try {
    const result = await withLearnerLock(learnerId, async () => {
      const stored = await readStored(learnerId);
      const merged = mergeRecords(stored && stored.record, incoming);
      merged.learnerId = learnerId;
      const rev = ((stored && stored.rev) || 0) + 1;
      const devices = { ...((stored && stored.devices) || {}) };
      if (typeof body.deviceId === 'string' && /^[A-Za-z0-9._-]{1,80}$/.test(body.deviceId)) {
        devices[body.deviceId] = Date.now();
      }
      const next = {
        rev,
        learnerId,
        updatedAt: new Date().toISOString(),
        devices,
        record: merged
      };
      await writeStored(learnerId, next);
      return next;
    });

    sendJson(res, 200, {
      ok: true,
      protocol: 1,
      rev: result.rev,
      learnerId: result.learnerId,
      record: result.record,
      content: { version: CONTENT_VERSION },
      serverTime: new Date().toISOString()
    });
  } catch (err) {
    console.error('[sync] failed:', err);
    sendJson(res, 500, { ok: false, error: 'Could not store the record. Try again.' });
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, corsHeaders());
      res.end();
      return;
    }
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (req.method === 'GET' && url.pathname === '/api/v1/health') {
      await handleHealth(res);
      return;
    }
    if (req.method === 'POST' && url.pathname === '/api/v1/sync') {
      await handleSync(req, res);
      return;
    }
    sendJson(res, 404, { ok: false, error: 'Not found.' });
  } catch (err) {
    console.error('[sync] unhandled:', err);
    if (!res.headersSent) sendJson(res, 500, { ok: false, error: 'Server error.' });
    else res.end();
  }
});

server.listen(PORT, HOST, () => {
  console.log(`AM RISK sync server listening on http://${HOST}:${PORT}`);
  console.log(`  data dir: ${DATA_DIR}`);
  console.log(`  auth: ${TOKEN ? 'bearer token required' : 'OPEN (local testing only)'}`);
  console.log(`  content version: ${CONTENT_VERSION}`);
});
