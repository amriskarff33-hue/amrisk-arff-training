/* =========================================================================
   AM RISK AND TRAINING — Aviation & ARFF Training Platform
   PROGRESS STORE
   -------------------------------------------------------------------------
   Offline-first. Everything lives in localStorage under one key so a learner's
   record can be exported as a single JSON file, carried on a USB stick to the
   instructor, imported into the roster, and exported again.

   There is no server dependency here on purpose. The platform must be fully
   usable with the network unplugged — that is the whole product. When a
   training server IS configured, js/sync.js pushes this record to it whenever
   the device has a connection.

   Storage shape (schema v2):
     { v: 2, learnerId, learner, learnerUpdatedAt,
       progress: { [moduleId]: {done, at, seconds} },
       quizzes: { [courseId]: {attempts, best, lastAt} },
       attempts: [ { id, courseId, at, score, correct, total, pass } ],
       settings: {...}, updatedAt }

   Schema v1 records are migrated on load — progress is never lost.
   ========================================================================= */

const KEY = 'amrisk.arff.v1';
const SCHEMA = 2;

function newId(prefix) {
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return `${prefix}-${crypto.randomUUID()}`;
    }
  } catch {}
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Guard against a corrupt or partial record taking the app down on load. */
function blank() {
  return {
    v: SCHEMA,
    learnerId: newId('lrn'),
    learner: null,
    learnerUpdatedAt: null,
    progress: {},
    quizzes: {},
    attempts: [],
    settings: {},
    updatedAt: Date.now()
  };
}

/** Convert a v1 or v2 record into a clean v2 shape. Returns null if invalid. */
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
  const seenAttempts = new Set();
  for (const a of Array.isArray(raw.attempts) ? raw.attempts : []) {
    if (!a || typeof a !== 'object' || !a.courseId) continue;
    const id = String(a.id || `${a.courseId}:${a.at || 0}:${a.score || 0}`);
    if (seenAttempts.has(id)) continue;
    seenAttempts.add(id);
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
  // Keep aggregate attempts at least as high as the attempt history we hold.
  for (const a of attempts) {
    const q = quizzes[a.courseId] || { attempts: 0, best: 0, lastAt: null };
    q.attempts = Math.max(q.attempts, attempts.filter((x) => x.courseId === a.courseId).length);
    q.best = Math.max(q.best, a.score);
    q.lastAt = Math.max(q.lastAt || 0, a.at || 0) || q.lastAt;
    quizzes[a.courseId] = q;
  }

  return {
    v: SCHEMA,
    learnerId: typeof raw.learnerId === 'string' && raw.learnerId ? raw.learnerId : newId('lrn'),
    learner: typeof raw.learner === 'string' && raw.learner.trim() ? raw.learner.trim().slice(0, 80) : null,
    learnerUpdatedAt: Number.isFinite(raw.learnerUpdatedAt) ? raw.learnerUpdatedAt
      : (raw.learner ? 0 : null),
    progress,
    quizzes,
    attempts,
    settings: raw.settings && typeof raw.settings === 'object' ? raw.settings : {},
    updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : Date.now()
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    const parsed = JSON.parse(raw);
    const migrated = normalizeRecord(parsed);
    if (!migrated) return blank();
    return migrated;
  } catch {
    // Unparseable record: keep a copy for diagnosis, then start clean rather
    // than trapping the user in a broken app with no way back in.
    try { localStorage.setItem(KEY + '.corrupt.' + Date.now(), localStorage.getItem(KEY)); } catch {}
    return blank();
  }
}

let state = load();

const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Out of quota or private-mode restriction. The in-memory state still
    // works for this session; the learner is told via the store error banner.
    window.dispatchEvent(new CustomEvent('amrisk:persist-failed'));
  }
}

function changed() {
  for (const fn of listeners) {
    try { fn(state); } catch (e) { console.error('store listener failed', e); }
  }
}

function commit() {
  state.updatedAt = Date.now();
  persist();
  changed();
}

/* ── Learner identity ────────────────────────────────────────────────── */

function getLearner() { return state.learner; }

function getLearnerId() { return state.learnerId; }

function setLearner(name) {
  const clean = String(name || '').trim().slice(0, 80);
  const next = clean || null;
  if (state.learner === next) return state.learner;
  state.learner = next;
  state.learnerUpdatedAt = Date.now();
  commit();
  return state.learner;
}

function isPristine() {
  return !state.learner &&
    Object.keys(state.progress).length === 0 &&
    Object.keys(state.quizzes).length === 0 &&
    state.attempts.length === 0;
}

/* ── Module progress ─────────────────────────────────────────────────── */

function isModuleDone(moduleId) {
  return Boolean(state.progress[moduleId]?.done);
}

/** Mark complete. Idempotent — re-completing keeps the ORIGINAL timestamp,
    because "when you first got this" is what a competency record means. */
function completeModule(moduleId, seconds = 0) {
  const existing = state.progress[moduleId];
  if (existing?.done) return;
  state.progress[moduleId] = { done: true, at: Date.now(), seconds: Math.round(seconds) };
  commit();
}

function uncompleteModule(moduleId) {
  delete state.progress[moduleId];
  commit();
}

function moduleMeta(moduleId) {
  return state.progress[moduleId] || null;
}

/** Reset one course's module completion, keeping quiz history. */
function resetCourse(courseId, moduleIds) {
  for (const id of moduleIds) delete state.progress[id];
  commit();
}

/* ── Quiz attempts ───────────────────────────────────────────────────── */

function recordQuizAttempt(courseId, scorePct, details = {}) {
  const score = Math.round(Number(scorePct) || 0);
  const at = Date.now();
  const q = state.quizzes[courseId] || { attempts: 0, best: 0, lastAt: null };
  q.attempts += 1;
  // best is a high-water mark: a later worse attempt must not erase a pass,
  // because pass/fail is what gets recorded.
  q.best = Math.max(q.best, score);
  q.lastAt = at;
  state.quizzes[courseId] = q;
  state.attempts.push({
    id: newId('att'),
    courseId,
    at,
    score,
    correct: Number.isFinite(details.correct) ? details.correct : null,
    total: Number.isFinite(details.total) ? details.total : null,
    pass: typeof details.pass === 'boolean' ? details.pass : null
  });
  // Keep the evidence log bounded on long-lived devices.
  if (state.attempts.length > 2000) state.attempts = state.attempts.slice(-2000);
  commit();
  return q;
}

function quizRecord(courseId) {
  return state.quizzes[courseId] || { attempts: 0, best: 0, lastAt: null };
}

function attemptsFor(courseId) {
  return state.attempts.filter((a) => a.courseId === courseId);
}

function hasPassed(courseId, passMark) {
  return quizRecord(courseId).best >= passMark;
}

/* ── Aggregation ─────────────────────────────────────────────────────── */

/**
 * Progress across a whole course.
 * `done` counts modules only — a course is not complete until the assessment
 * is passed, which is the whole point of having an assessment.
 */
function courseProgress(course, passMark = course.assessment?.pass ?? 80) {
  const total = course.modules.length;
  const done = course.modules.filter((m) => isModuleDone(m.id)).length;
  const q = quizRecord(course.id);
  const modulesPct = total ? Math.round((done / total) * 100) : 0;
  const passed = hasPassed(course.id, passMark);
  // Course completion = all modules done AND assessment passed.
  const complete = done === total && passed;
  return {
    done, total, modulesPct, passed, complete,
    best: q.best, attempts: q.attempts, lastAt: q.lastAt,
    minutesDone: course.modules
      .filter((m) => isModuleDone(m.id))
      .reduce((n, m) => n + (m.minutes || 0), 0)
  };
}

/** Whole-catalogue summary for the home and progress views. */
function overallProgress(courses) {
  let doneModules = 0, totalModules = 0, minutesDone = 0, minutesTotal = 0;
  let passedCourses = 0, coursesTouched = 0;

  for (const c of courses) {
    const p = courseProgress(c);
    totalModules += p.total;
    doneModules += p.done;
    minutesTotal += c.minutes || 0;
    minutesDone += p.minutesDone;
    if (p.passed) passedCourses++;
    if (p.done > 0 || p.attempts > 0) coursesTouched++;
  }

  const modulePct = totalModules ? Math.round((doneModules / totalModules) * 100) : 0;
  const coursePct = courses.length ? Math.round((passedCourses / courses.length) * 100) : 0;

  return {
    doneModules, totalModules, modulePct,
    passedCourses, coursesTouched, courseTotal: courses.length, coursePct,
    minutesDone, minutesTotal,
    // The headline number blends module work and assessment, because a
    // learner with 25% of modules done has not "completed" a quarter of the
    // curriculum — they have started a quarter of it.
    headline: Math.round((modulePct + coursePct) / 2)
  };
}

/* ── Canonical record + merge ────────────────────────────────────────── */

/** The part of the record that is portable and syncs to the server. */
function recordForSync() {
  return {
    v: SCHEMA,
    learnerId: state.learnerId,
    learner: state.learner,
    learnerUpdatedAt: state.learnerUpdatedAt,
    progress: state.progress,
    quizzes: state.quizzes,
    attempts: state.attempts,
    updatedAt: state.updatedAt
  };
}

/** Stable fingerprint of record content, used to decide whether sync is due. */
function recordFingerprint(record) {
  const r = normalizeRecord(record || recordForSync());
  if (!r) return '';
  const sortObj = (o) => Object.fromEntries(
    Object.keys(o).sort().map((k) => [k, o[k]])
  );
  return JSON.stringify({
    learnerId: r.learnerId,
    learner: r.learner,
    learnerUpdatedAt: r.learnerUpdatedAt,
    progress: sortObj(r.progress),
    quizzes: sortObj(r.quizzes),
    attempts: r.attempts,
  });
}

/**
 * Merge an incoming record into the local one.
 *  - Modules are a union; the earliest completion time is kept.
 *  - Attempts are a union by attempt id; nothing is overwritten.
 *  - Quiz best is the maximum, attempts count the maximum of the two totals
 *    (or the merged attempt log), so repeated syncs are idempotent.
 *  - The learner name follows the most recently edited record.
 * Returns { changed, record }.
 */
function mergeRecord(raw, opts = {}) {
  const incoming = normalizeRecord(raw);
  if (!incoming) return { changed: false, record: null };

  const before = recordFingerprint();

  // A fresh device importing a record adopts the imported learner identity.
  if (opts.adoptLearnerIdIfPristine && isPristine()) {
    state.learnerId = incoming.learnerId;
  }

  for (const [id, p] of Object.entries(incoming.progress)) {
    const cur = state.progress[id];
    if (!cur?.done) state.progress[id] = p;
    else if (p.at && (!cur.at || p.at < cur.at)) state.progress[id] = { ...cur, at: p.at };
  }

  const byId = new Map(state.attempts.map((a) => [a.id, a]));
  for (const a of incoming.attempts) {
    if (!byId.has(a.id)) byId.set(a.id, a);
  }
  state.attempts = Array.from(byId.values()).sort((x, y) => (x.at || 0) - (y.at || 0));
  if (state.attempts.length > 2000) state.attempts = state.attempts.slice(-2000);

  for (const [id, q] of Object.entries(incoming.quizzes)) {
    const cur = state.quizzes[id] || { attempts: 0, best: 0, lastAt: null };
    state.quizzes[id] = {
      attempts: Math.max(cur.attempts || 0, q.attempts || 0),
      best: Math.max(cur.best || 0, q.best || 0),
      lastAt: Math.max(cur.lastAt || 0, q.lastAt || 0) || null
    };
  }
  // Reconcile the aggregate with the attempt log.
  for (const a of state.attempts) {
    const q = state.quizzes[a.courseId] || { attempts: 0, best: 0, lastAt: null };
    q.attempts = Math.max(q.attempts, state.attempts.filter((x) => x.courseId === a.courseId).length);
    q.best = Math.max(q.best, a.score);
    q.lastAt = Math.max(q.lastAt || 0, a.at || 0) || q.lastAt;
    state.quizzes[a.courseId] = q;
  }

  if (opts.adoptLearnerIdIfPristine) {
    // importRecord keeps an existing local name unless there is none.
    if (incoming.learner && !state.learner) {
      state.learner = incoming.learner;
      state.learnerUpdatedAt = incoming.learnerUpdatedAt;
    }
  } else {
    const localAt = state.learnerUpdatedAt || 0;
    const incomingAt = incoming.learnerUpdatedAt || 0;
    if (incoming.learner && (incomingAt > localAt || (!state.learner && incomingAt >= localAt))) {
      state.learner = incoming.learner;
      state.learnerUpdatedAt = incoming.learnerUpdatedAt;
    }
  }

  state.updatedAt = Math.max(state.updatedAt || 0, incoming.updatedAt || 0);
  const changed = recordFingerprint() !== before;
  return { changed, record: state };
}

/**
 * Apply the server's canonical (already merged) record to this device.
 * Used by sync.js; commits only if something actually changed, so a routine
 * sync does not cause an endless notify loop.
 */
function applyRemoteRecord(raw) {
  const res = mergeRecord(raw, { adoptLearnerIdIfPristine: false });
  if (res.changed) {
    state.updatedAt = Date.now();
    persist();
    changed();
  }
  return res.changed;
}

/* ── Portability ─────────────────────────────────────────────────────── */

/** A dated, human-readable export. This file is the portable record. */
function exportRecord() {
  const payload = { ...recordForSync(), exportedAt: new Date().toISOString() };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `arff-training-record-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Revoke on the next tick; revoking synchronously can cancel the download in Safari.
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/**
 * Merge an exported record into the current one.
 * Accepts schema v1 and v2 files. Completed modules are a union, quiz bests
 * take the maximum, attempt logs are merged by id, and a pristine device
 * adopts the imported learner identity.
 */
function importRecord(json) {
  let incoming;
  try {
    incoming = typeof json === 'string' ? JSON.parse(json) : json;
  } catch {
    throw new Error('That file is not valid JSON.');
  }
  if (!incoming || (incoming.v !== 1 && incoming.v !== SCHEMA)) {
    throw new Error('That file is not an AM RISK training record.');
  }
  const res = mergeRecord(incoming, { adoptLearnerIdIfPristine: true });
  if (!res.record) throw new Error('That file is not an AM RISK training record.');
  commit();
}

/** Wipe this learner's record. Irreversible — the UI confirms before calling. */
function clearAll() {
  state = blank();
  commit();
}

/* ── Subscription ────────────────────────────────────────────────────── */

/** Returns an unsubscribe function. */
function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Read-only accessor for the views that want to render raw state. */
function snapshot() { return state; }
