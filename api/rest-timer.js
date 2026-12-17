// /api/rest-timer — the "rest is over" push for the Logger's rest clock.
//
// A web page can't run while the iPhone is locked or another app is open, so the
// phone hands the end time to this server, which waits and then sends a Web Push
// to the phone (lock-screen banner, sound and vibration). Every change (+15 / -15,
// a new set, dismiss) replaces the schedule; a waiting run that finds its token
// replaced simply stops, so only the latest end time ever notifies.
//
//   GET                         -> { publicKey }            (VAPID key to subscribe with)
//   POST { action:'schedule', id, endsAt, sub, title, body, url }
//   POST { action:'cancel', id }
//   POST { action:'test', sub, title, body }   -> sends one push now (to confirm it works)
//   POST { action:'continue', id, token }      -> internal: a long rest carries on in a new run
//
// State: the Supabase app_state row 'rest-timer:<device id>' (written with the
// server's secret key). Callers must be the signed-in owner (their Supabase token).
const crypto = require('crypto');
const { sendPush, publicKey, validSub } = require('./_webpush');

const SUPA_URL = 'https://bkgboyaqkylmxeileceu.supabase.co';
const PUBLIC_KEY = 'sb_publishable_H003gYfz8lKkZnsSNQqteg_unKBlEY7';
const SUPA_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim() || PUBLIC_KEY;
const REST = SUPA_URL + '/rest/v1/app_state';
const HEADERS = { apikey: SUPA_KEY, Authorization: 'Bearer ' + SUPA_KEY, 'Content-Type': 'application/json' };

// One run waits at most this long, then hands over to a fresh run (functions have
// a time limit; vercel.json gives this one 300 s).
const SLICE_MS = 240 * 1000;
const MAX_REST_MS = 60 * 60 * 1000;

const sleep = (ms) => new Promise((r) => setTimeout(r, Math.max(0, ms)));
const rowKey = (id) => 'rest-timer:' + id;

async function readRow(id) {
  const r = await fetch(REST + '?select=data&key=eq.' + encodeURIComponent(rowKey(id)), { headers: HEADERS, cache: 'no-store' });
  if (!r.ok) throw new Error('Supabase read ' + r.status);
  const rows = await r.json();
  return (rows[0] && rows[0].data) || null;
}
async function writeRow(id, data) {
  const r = await fetch(REST + '?on_conflict=key', {
    method: 'POST',
    headers: Object.assign({ Prefer: 'resolution=merge-duplicates' }, HEADERS),
    body: JSON.stringify({ key: rowKey(id), data, updated_at: new Date().toISOString() }),
  });
  if (!r.ok) throw new Error('Supabase write ' + r.status);
}

// the caller's Supabase session must be valid (the dashboard's signed-in owner)
async function signedIn(req) {
  const auth = String(req.headers.authorization || '');
  const tok = auth.replace(/^Bearer\s+/i, '').trim();
  if (!tok || tok === PUBLIC_KEY || tok.split('.').length !== 3) return false;
  try {
    const r = await fetch(SUPA_URL + '/auth/v1/user', { headers: { apikey: PUBLIC_KEY, Authorization: 'Bearer ' + tok } });
    return r.ok;
  } catch (e) { return false; }
}

// a run handing over to the next one proves itself with this
function internalSecret() {
  return crypto.createHmac('sha256', (process.env.VAPID_PRIVATE_KEY || '') + '|' + SUPA_KEY).update('rest-timer-continue').digest('hex');
}

// keep working after the response is sent (Vercel's waitUntil, no package needed)
function waitUntil(p) {
  try {
    const ctx = globalThis[Symbol.for('@vercel/request-context')];
    const c = ctx && ctx.get && ctx.get();
    if (c && typeof c.waitUntil === 'function') { c.waitUntil(p); return true; }
  } catch (e) {}
  return false;
}

// wait for this token's end time, then push; hand over to a new run if it's far off
async function run(id, token, origin) {
  const started = Date.now();
  for (;;) {
    const row = await readRow(id);
    if (!row || row.token !== token) return;                 // replaced or cancelled
    const wait = row.endsAt - Date.now();
    if (wait <= 250) {
      const res = await sendPush(row.sub, { title: row.title, body: row.body, url: row.url, tag: 'rest-timer' }, { ttl: 600, topic: 'rest-timer' });
      // the row is done: drop the subscription, keep what happened
      await writeRow(id, { token: null, sentAt: Date.now(), status: res.status, gone: !!res.gone });
      return;
    }
    const left = SLICE_MS - (Date.now() - started);
    if (wait <= left) { await sleep(wait); continue; }        // loops back: re-check, then push
    await sleep(Math.max(0, left - 1500));
    // too long for this run: a fresh run takes over (it answers at once)
    const again = await readRow(id);
    if (!again || again.token !== token) return;
    await fetch(origin + '/api/rest-timer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-rest-internal': internalSecret() },
      body: JSON.stringify({ action: 'continue', id, token }),
    }).catch(() => {});
    return;
  }
}

function bodyOf(req) {
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  return b && typeof b === 'object' ? b : {};
}
const clean = (s, n) => String(s == null ? '' : s).slice(0, n || 120);

module.exports = async (req, res) => {
  const send = (code, obj) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(obj)); };
  try {
    if (req.method === 'GET') {
      const k = publicKey();
      return k ? send(200, { publicKey: k }) : send(503, { error: 'Push is not set up on this server (VAPID keys missing).' });
    }
    if (req.method !== 'POST') return send(405, { error: 'POST only' });
    if (!publicKey()) return send(503, { error: 'Push is not set up on this server (VAPID keys missing).' });

    const b = bodyOf(req);
    const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0];
    const origin = proto + '://' + String(req.headers['x-forwarded-host'] || req.headers.host);
    const id = String(b.id || '');
    if (b.action !== 'test' && !/^[a-z0-9-]{8,64}$/i.test(id)) return send(400, { error: 'bad id' });

    if (b.action === 'continue') {
      if (req.headers['x-rest-internal'] !== internalSecret()) return send(403, { error: 'forbidden' });
      const job = run(id, String(b.token || ''), origin);
      if (!waitUntil(job)) await job;
      return send(202, { ok: true });
    }

    if (!(await signedIn(req))) return send(401, { error: 'Sign in to the dashboard first.' });

    if (b.action === 'test') {
      if (!validSub(b.sub)) return send(400, { error: 'bad subscription' });
      const r = await sendPush(b.sub, { title: clean(b.title), body: clean(b.body, 200), url: clean(b.url, 200), tag: 'rest-timer-test' });
      return send(r.ok ? 200 : 502, r);
    }

    if (b.action === 'cancel') {
      await writeRow(id, { token: null, cancelledAt: Date.now() });
      return send(200, { ok: true });
    }

    if (b.action === 'schedule') {
      const endsAt = Number(b.endsAt);
      if (!isFinite(endsAt) || endsAt < Date.now() - 5000 || endsAt > Date.now() + MAX_REST_MS) return send(400, { error: 'bad endsAt' });
      if (!validSub(b.sub)) return send(400, { error: 'bad subscription' });
      const token = crypto.randomBytes(12).toString('hex');
      await writeRow(id, {
        token, endsAt, sub: { endpoint: b.sub.endpoint, keys: { p256dh: b.sub.keys.p256dh, auth: b.sub.keys.auth } },
        title: clean(b.title), body: clean(b.body, 200), url: clean(b.url, 200) || '/group.html?g=training#logger',
      });
      const job = run(id, token, origin);
      if (!waitUntil(job)) await job;      // local / no waitUntil: hold the request open instead
      return send(202, { ok: true, endsAt });
    }

    return send(400, { error: 'unknown action' });
  } catch (e) {
    return send(500, { error: String(e && e.message || e) });
  }
};
