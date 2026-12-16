// Shared helper (the leading _ keeps Vercel from serving it as an endpoint).
//
// The AI key (Gemini or Anthropic) typed into the Nova page is stored ENCRYPTED in the
// Supabase app_state row 'nova-key', so every device (PC, phone) uses the
// same key. app_state is readable with the public anon key, so the key is
// never stored in plain text: AES-256-GCM with NOVA_KEY_SECRET, a Vercel env
// var that only this server knows.
const crypto = require('crypto');

const SUPA_URL = 'https://bkgboyaqkylmxeileceu.supabase.co';
// Server-only: the Supabase SECRET key (Vercel env SUPABASE_SERVICE_ROLE_KEY) so these
// rows work while the database is locked to the signed-in owner; the public key
// is only a fallback for deploys that never set it.
const SUPA_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim() || 'sb_publishable_H003gYfz8lKkZnsSNQqteg_unKBlEY7';
const REST = SUPA_URL + '/rest/v1/app_state';
const HEADERS = { apikey: SUPA_KEY, Authorization: 'Bearer ' + SUPA_KEY, 'Content-Type': 'application/json' };
const ROW = 'nova-key';

function secret() {
  const s = (process.env.NOVA_KEY_SECRET || '').trim();
  if (!s) throw new Error('NOVA_KEY_SECRET is not set');
  return crypto.createHash('sha256').update(s).digest();
}

async function readRow() {
  const r = await fetch(REST + '?select=data&key=eq.' + ROW, { headers: HEADERS, cache: 'no-store' });
  if (!r.ok) throw new Error('Supabase read ' + r.status);
  const rows = await r.json();
  return (rows[0] && rows[0].data) || null;
}

// The saved key in plain text, or '' if none / unreadable.
async function getSavedKey() {
  try {
    const d = await readRow();
    if (!d || !d.ct) return '';
    const dec = crypto.createDecipheriv('aes-256-gcm', secret(), Buffer.from(d.iv, 'base64'));
    dec.setAuthTag(Buffer.from(d.tag, 'base64'));
    return Buffer.concat([dec.update(Buffer.from(d.ct, 'base64')), dec.final()]).toString('utf8');
  } catch (e) { return ''; }
}

// { saved, last4 } — safe to show in the browser.
async function getStatus() {
  const d = await readRow();
  return d && d.ct ? { saved: true, last4: d.last4 || '' } : { saved: false, last4: '' };
}

async function saveKey(key) {
  const iv = crypto.randomBytes(12);
  const enc = crypto.createCipheriv('aes-256-gcm', secret(), iv);
  const ct = Buffer.concat([enc.update(key, 'utf8'), enc.final()]);
  const data = { ct: ct.toString('base64'), iv: iv.toString('base64'), tag: enc.getAuthTag().toString('base64'), last4: key.slice(-4) };
  const r = await fetch(REST + '?on_conflict=key', {
    method: 'POST',
    headers: Object.assign({ Prefer: 'resolution=merge-duplicates' }, HEADERS),
    body: JSON.stringify({ key: ROW, data, updated_at: new Date().toISOString() }),
  });
  if (!r.ok) throw new Error('Supabase write ' + r.status);
}

// The database does not allow deletes, so "clear" blanks the row instead.
async function clearKey() {
  const r = await fetch(REST + '?on_conflict=key', {
    method: 'POST',
    headers: Object.assign({ Prefer: 'resolution=merge-duplicates' }, HEADERS),
    body: JSON.stringify({ key: ROW, data: {}, updated_at: new Date().toISOString() }),
  });
  if (!r.ok) throw new Error('Supabase write ' + r.status);
}

module.exports = { getSavedKey, getStatus, saveKey, clearKey };
