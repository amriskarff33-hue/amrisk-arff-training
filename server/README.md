# AM RISK sync server (reference implementation)

The PWA is offline-first. When a training server is configured in the app
(Progress → Server sync), changes upload automatically whenever the device has
a connection; everything keeps working with no server at all.

This folder contains a zero-dependency Node 18+ server that implements the
sync contract.

## Run locally

```bash
# Local test server with no auth (do not expose to a network)
AMRISK_ALLOW_OPEN=1 PORT=8787 node server/server.mjs

# Production-style with a shared secret
AMRISK_SYNC_TOKEN="choose-a-long-random-secret" PORT=8787 node server/server.mjs
```

Then in the app: **Progress → Server sync → Server address** enter
`http://127.0.0.1:8787` (or your HTTPS origin), enter the token, save, and
press **Sync now**. From then on the app pushes changes when online, and on
`online` / next open if it was offline.

## API contract

### `GET /api/v1/health`

Returns `{ ok: true, service: "amrisk-sync", protocol: 1, content: { version }, time }`.

### `POST /api/v1/sync`

Requires `Authorization: Bearer <AMRISK_SYNC_TOKEN>` when a token is configured.

Request:

```json
{
  "protocol": 1,
  "learnerId": "lrn-…",
  "deviceId": "dev-…",
  "app": "amrisk-arff",
  "appVersion": "v57",
  "clientTime": "2026-12-17T09:00:00.000Z",
  "record": {
    "v": 2,
    "learnerId": "lrn-…",
    "learner": "Learner Name",
    "learnerUpdatedAt": 1790000000000,
    "progress": { "art01-m1": { "done": true, "at": 1790000000000, "seconds": 0 } },
    "quizzes": { "arff-foundations": { "attempts": 1, "best": 80, "lastAt": 1790000000000 } },
    "attempts": [
      { "id": "att-…", "courseId": "arff-foundations", "at": 1790000000000,
        "score": 80, "correct": 4, "total": 5, "pass": true }
    ],
    "updatedAt": 1790000000000
  }
}
```

Response `200`:

```json
{
  "ok": true,
  "protocol": 1,
  "rev": 3,
  "learnerId": "lrn-…",
  "record": { "v": 2, "...": "server-merged canonical record" },
  "content": { "version": "1" },
  "serverTime": "2026-12-17T09:00:01.000Z"
}
```

Merge rules (same on client and server):

- module completions are a union, keeping the earliest completion timestamp;
- assessment best is a maximum; attempt count never decreases;
- attempt evidence is a union by attempt `id`;
- learner name follows the record with the latest `learnerUpdatedAt`;
- repeat requests are idempotent.

## Storage

Each learner record is stored at `server/data/<learnerId>.json` (gitignored),
written atomically via a temporary file and a per-learner in-process lock.
Back up that directory.

## Before real learners use it

- Put the server behind **HTTPS**; the PWA runs over HTTPS on GitHub Pages.
- A shared bearer token is a pilot mechanism. For production, issue
  per-learner / per-device credentials (or put the API behind the ATO's SSO)
  and add rate limiting.
- Do not store identity numbers or other sensitive personal data in the record;
  the app only collects a display name and learning evidence.
- Keep `AMRISK_CONTENT_VERSION` in step with courseware releases so a client can
  tell which content version its evidence was recorded against.
- Backups and retention: SA-CATS 141.01.21 requires the ATO to control training
  records. This server is the technical copy; the controlled TPM record and ATO
  approval remain authoritative.
