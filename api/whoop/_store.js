// Server-side home for the WHOOP connection (the leading _ keeps Vercel from
// serving this file).
//
// Why: WHOOP rotates the refresh token on every refresh, and the old one dies.
// Kept only in a browser cookie, the connection broke whenever two requests
// refreshed at once (hub + Whoop page), a response was lost (page closed
// mid-request) or a refresh hiccuped (the cookie was then wiped). It was also
// per-browser, so the iPhone home-screen app and Safari didn't share it.
//
// Now one connection per deploy lives in the Supabase app_state row
// 'whoop-conn', ENCRYPTED (AES-256-GCM, key from NOVA_KEY_SECRET, which only
// the server knows): { refresh, access, exp, last }. The access token is
// reused until it expires, refreshes are compare-and-swap on updated_at, and
// `last` (the last good payload) is served if WHOOP has a temporary problem.
const crypto = require('crypto');

const SUPA_URL = 'https://bkgboyaqkylmxeileceu.supabase.co';
// Server-only: the Supabase SECRET key (Vercel env SUPABASE_SERVICE_ROLE_KEY) so these
// rows work while the database is locked to the signed-in owner; the public key
// is only a fallback for deploys that never set it.
const SUPA_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim() || 'sb_publishable_H003gYfz8lKkZnsSNQqteg_unKBlEY7';
const REST = SUPA_URL + '/rest/v1/app_state';
const HEADERS = { apikey: SUPA_KEY, Authorization: 'Bearer ' + SUPA_KEY, 'Content-Type': 'application/json' };
const ROW = 'whoop-conn';

function secret() {
  const s = (process.env.NOVA_KEY_SECRET || '').trim();
  if (!s) throw new Error('NOVA_KEY_SECRET is not set');
  return crypto.createHash('sha256').update('whoop:' + s).digest();
}
function seal(obj) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', secret(), iv);
  const ct = Buffer.concat([c.update(JSON.stringify(obj), 'utf8'), c.final()]);
  return { ct: ct.toString('base64'), iv: iv.toString('base64'), tag: c.getAuthTag().toString('base64') };
}
function open(d) {
  const c = crypto.createDecipheriv('aes-256-gcm', secret(), Buffer.from(d.iv, 'base64'));
  c.setAuthTag(Buffer.from(d.tag, 'base64'));
  return JSON.parse(Buffer.concat([c.update(Buffer.from(d.ct, 'base64')), c.final()]).toString('utf8'));
}

// -> { conn: {refresh, access, exp, last} | null, updated_at: string | null }
async function read() {
  const r = await fetch(REST + '?select=data,updated_at&key=eq.' + ROW, { headers: HEADERS, cache: 'no-store' });
  if (!r.ok) throw new Error('Supabase read ' + r.status);
  const rows = await r.json();
  const row = rows[0];
  if (!row) return { conn: null, updated_at: null };
  let conn = null;
  try { conn = row.data && row.data.ct ? open(row.data) : null; } catch (e) { conn = null; }
  return { conn, updated_at: row.updated_at };
}

// Write conn (null = disconnected). With prevUpdatedAt: only if nobody wrote
// since we read; returns false if someone else did.
async function write(conn, prevUpdatedAt) {
  const data = conn ? seal(conn) : {};
  const body = { data, updated_at: new Date().toISOString() };
  if (prevUpdatedAt) {
    const p = new URLSearchParams({ key: 'eq.' + ROW, updated_at: 'eq.' + prevUpdatedAt, select: 'key' });
    const r = await fetch(REST + '?' + p, { method: 'PATCH', headers: Object.assign({ Prefer: 'return=representation' }, HEADERS), body: JSON.stringify(body) });
    if (!r.ok) throw new Error('Supabase write ' + r.status);
    const rows = await r.json();
    return rows.length > 0;
  }
  const r = await fetch(REST + '?on_conflict=key', {
    method: 'POST', headers: Object.assign({ Prefer: 'resolution=merge-duplicates' }, HEADERS),
    body: JSON.stringify(Object.assign({ key: ROW }, body)),
  });
  if (!r.ok) throw new Error('Supabase write ' + r.status);
  return true;
}

module.exports = { read, write };
