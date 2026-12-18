/* =========================================================================
   AM RISK AND TRAINING — Aviation & ARFF Training Platform
   RECORD SYNC ENGINE
   -------------------------------------------------------------------------
   The record lives on the device first. This file is the bridge to a training
   server for centres that run one:

     - While offline, every lesson completion, assessment attempt and learner
       change is kept locally. The sync status says "pending" honestly.
     - When a connection returns (or on the next app open) the full record is
       pushed to  POST {endpoint}/api/v1/sync  and the server's merged canonical
       record is pulled back. Other devices signed to the same learner record
       arrive the same way.
     - Sync is idempotent: the server merges monotonically (module completion
       is a union, assessment best is a maximum, attempt history is union by
       attempt id). A failed request never loses local data.
     - No endpoint configured = no network traffic at all. The app stays the
       offline-first platform it has always been.

   The reference server implementation is in server/server.mjs. The contract is
   documented in server/README.md.
   ========================================================================= */

'use strict';

const SYNC_CONFIG_KEY = 'amrisk.arff.sync.config.v1';
const SYNC_META_KEY = 'amrisk.arff.sync.meta.v1';
const SYNC_PROTOCOL = 1;

const SYNC_APP_VERSION = (() => {
  try {
    const src = document.currentScript && document.currentScript.src;
    const m = src && src.match(/[?&]v=(\d+)/);
    return m ? `v${m[1]}` : 'dev';
  } catch { return 'dev'; }
})();

function syncLoadJson(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch { return {}; }
}

function syncSaveJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

let syncConfig = (() => {
  const stored = syncLoadJson(SYNC_CONFIG_KEY);
  const host = (typeof window !== 'undefined' && window.AMRISK_SYNC_CONFIG) || {};
  return {
    endpoint: String(stored.endpoint || host.endpoint || '').trim(),
    token: String(stored.token || host.token || '').trim(),
    auto: stored.auto !== false && host.auto !== false
  };
})();

let syncMeta = (() => {
  const m = syncLoadJson(SYNC_META_KEY);
  if (!m.deviceId) {
    m.deviceId = newId('dev');
    syncSaveJson(SYNC_META_KEY, m);
  }
  return m;
})();

const syncRuntime = {
  phase: 'idle',          // idle | syncing | synced | error | offline
  lastError: null,
  retryAt: null
};

let syncInFlight = null;
let syncDebounce = null;
let syncRetryTimer = null;
let syncFailCount = 0;

/* ── Config ──────────────────────────────────────────────────────────── */

function syncSyncUrl() {
  const base = String(syncConfig.endpoint || '').replace(/\/+$/, '');
  if (!base) return '';
  return /\/api\/v1\/sync$/i.test(base) ? base : `${base}/api/v1/sync`;
}

function saveSyncConfig(endpoint, token) {
  const clean = String(endpoint || '').trim().replace(/\/+$/, '');
  if (clean && !/^https?:\/\/[^\s]+$/i.test(clean)) {
    return { ok: false, error: 'Enter a full server address beginning with https:// (or http:// for a local test server).' };
  }
  syncConfig = { endpoint: clean, token: String(token || '').trim(), auto: true };
  syncSaveJson(SYNC_CONFIG_KEY, syncConfig);
  syncRuntime.phase = 'idle';
  syncRuntime.lastError = null;
  syncFailCount = 0;
  syncNotify();
  scheduleSync(150);
  return { ok: true };
}

function clearSyncConfig() {
  syncConfig = { endpoint: '', token: '', auto: true };
  syncSaveJson(SYNC_CONFIG_KEY, syncConfig);
  syncRuntime.phase = 'idle';
  syncRuntime.lastError = null;
  clearTimeout(syncDebounce);
  clearTimeout(syncRetryTimer);
  syncNotify();
}

/* ── Status ──────────────────────────────────────────────────────────── */

function syncIsDirty() {
  return recordFingerprint() !== (syncMeta.lastSignature || '');
}

function syncStatus() {
  const configured = Boolean(syncConfig.endpoint);
  const online = typeof navigator === 'undefined' ? true : navigator.onLine;
  const dirty = syncIsDirty();
  const lastSyncAt = syncMeta.lastSyncAt || null;
  const lastError = syncRuntime.phase === 'error'
    ? syncRuntime.lastError
    : (syncMeta.lastError || null);

  let key, label, detail;
  if (!configured) {
    key = 'off';
    label = 'Offline record';
    detail = 'No training server configured. Your record lives on this device — export it to move it, or add the server address below.';
  } else if (syncRuntime.phase === 'syncing') {
    key = 'syncing';
    label = 'Syncing…';
    detail = 'Sending your record to the training server.';
  } else if (!online) {
    key = 'offline';
    label = 'Offline';
    detail = dirty
      ? 'Changes saved on this device. They upload automatically when the connection returns.'
      : 'No connection. Your record is saved on this device.';
  } else if (syncRuntime.phase === 'error') {
    key = 'error';
    label = 'Server unreachable';
    detail = `${syncRuntime.lastError || 'Could not reach the server.'} Your record is safe on this device and will retry automatically.`;
  } else if (dirty) {
    key = 'pending';
    label = lastSyncAt ? 'Changes pending' : 'Not yet synced';
    detail = 'Your latest changes are saved on this device and will upload automatically.';
  } else if (lastSyncAt) {
    key = 'synced';
    label = 'Synced';
    detail = `Last synced ${new Date(lastSyncAt).toLocaleString()}.`;
  } else {
    key = 'ready';
    label = 'Ready to sync';
    detail = 'Server configured. Your record will sync when you are online.';
  }

  return {
    key, label, detail, configured, online, dirty,
    phase: syncRuntime.phase,
    lastSyncAt, lastError,
    retryAt: syncRuntime.retryAt,
    endpoint: syncConfig.endpoint,
    token: syncConfig.token
  };
}

function syncNotify() {
  try {
    window.dispatchEvent(new CustomEvent('amrisk:sync', { detail: syncStatus() }));
  } catch {}
}

/* ── Scheduling ──────────────────────────────────────────────────────── */

function scheduleSync(delay = 700) {
  if (!syncConfig.endpoint || !syncConfig.auto) return;
  clearTimeout(syncDebounce);
  syncDebounce = setTimeout(() => {
    if (!navigator.onLine) { syncNotify(); return; }
    if (syncIsDirty() || syncRuntime.phase !== 'synced') performSync({ auto: true });
  }, delay);
}

function scheduleSyncRetry() {
  const delay = Math.min(300000, 5000 * Math.pow(3, Math.max(0, syncFailCount - 1)));
  syncRuntime.retryAt = Date.now() + delay;
  clearTimeout(syncRetryTimer);
  syncRetryTimer = setTimeout(() => {
    if (navigator.onLine && syncConfig.endpoint) performSync({ auto: true });
  }, delay);
}

/* ── Perform sync ────────────────────────────────────────────────────── */

async function performSync(opts = {}) {
  if (!syncConfig.endpoint) return { ok: false, reason: 'unconfigured' };
  if (!navigator.onLine) {
    syncRuntime.phase = 'offline';
    syncNotify();
    return { ok: false, reason: 'offline' };
  }
  if (syncInFlight) return syncInFlight;

  clearTimeout(syncDebounce);
  clearTimeout(syncRetryTimer);

  syncRuntime.phase = 'syncing';
  syncRuntime.lastError = null;
  syncRuntime.retryAt = null;
  syncNotify();

  syncInFlight = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const payload = {
      protocol: SYNC_PROTOCOL,
      learnerId: getLearnerId(),
      deviceId: syncMeta.deviceId,
      app: 'amrisk-arff',
      appVersion: SYNC_APP_VERSION,
      clientTime: new Date().toISOString(),
      record: recordForSync()
    };

    try {
      const headers = { 'Content-Type': 'application/json' };
      if (syncConfig.token) headers.Authorization = `Bearer ${syncConfig.token}`;
      const res = await fetch(syncSyncUrl(), {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal,
        cache: 'no-store'
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.ok !== true || !data.record) {
        const msg = (data && (data.error || data.message)) || `Server responded ${res.status}`;
        throw new Error(msg);
      }

      const changed = applyRemoteRecord(data.record);
      syncMeta.lastSyncAt = Date.now();
      syncMeta.lastError = null;
      syncMeta.serverRev = data.rev ?? syncMeta.serverRev ?? null;
      syncMeta.lastSignature = recordFingerprint();
      if (data.content && data.content.version) {
        syncMeta.lastContentVersion = String(data.content.version);
      }
      syncSaveJson(SYNC_META_KEY, syncMeta);

      syncRuntime.phase = 'synced';
      syncRuntime.lastError = null;
      syncRuntime.retryAt = null;
      syncFailCount = 0;
      syncNotify();
      return { ok: true, changed, status: syncStatus(), data };
    } catch (err) {
      const msg = err && err.name === 'AbortError'
        ? 'The server did not answer in time.'
        : (err && err.message) || 'Could not reach the server.';
      syncRuntime.phase = 'error';
      syncRuntime.lastError = msg;
      syncFailCount = Math.min(syncFailCount + 1, 6);
      syncMeta.lastError = msg;
      syncMeta.lastErrorAt = Date.now();
      syncSaveJson(SYNC_META_KEY, syncMeta);
      syncNotify();
      if (opts.auto) {
        scheduleSyncRetry();
        syncNotify();
      }
      return { ok: false, reason: 'error', error: msg };
    } finally {
      clearTimeout(timeout);
      syncInFlight = null;
    }
  })();

  return syncInFlight;
}

/* ── Automatic triggers ─────────────────────────────────────────────── */

window.addEventListener('online', () => {
  syncNotify();
  scheduleSync(250);
});

window.addEventListener('offline', () => {
  syncRuntime.phase = 'offline';
  syncNotify();
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && navigator.onLine && syncConfig.endpoint && syncIsDirty()) {
    scheduleSync(200);
  }
});

/* Any local record change schedules a debounced push when a server is set. */
subscribe(() => {
  if (syncConfig.endpoint && syncIsDirty()) scheduleSync(800);
  syncNotify();
});

/* On boot, catch up if the device came back online while the app was closed. */
window.addEventListener('load', () => {
  syncNotify();
  if (navigator.onLine && syncConfig.endpoint && syncIsDirty()) scheduleSync(1500);
});
