// Shared helper (the leading _ keeps Vercel from serving it as an endpoint).
//
// Sends one Web Push message with no npm dependency: the VAPID signature
// (RFC 8292, ES256 JWT) and the payload encryption (RFC 8291, aes128gcm) are
// done with Node's own crypto. Works with Apple (iPhone home-screen apps,
// iOS 16.4+), Google and Mozilla push services.
//
// Vercel env vars:
//   VAPID_PUBLIC_KEY   the 65-byte uncompressed P-256 public key, base64url
//   VAPID_PRIVATE_KEY  its 32-byte private scalar, base64url
//   VAPID_SUBJECT      https://your-site (who to contact about these pushes)
const crypto = require('crypto');

const b64u = (b) => Buffer.from(b).toString('base64url');
const unb64u = (s) => Buffer.from(String(s || ''), 'base64url');

function keys() {
  const pub = (process.env.VAPID_PUBLIC_KEY || '').trim();
  const priv = (process.env.VAPID_PRIVATE_KEY || '').trim();
  if (!pub || !priv) return null;
  return { pub, priv };
}
function publicKey() { const k = keys(); return k ? k.pub : ''; }

function privateKeyObject(k) {
  const p = unb64u(k.pub);
  return crypto.createPrivateKey({
    format: 'jwk',
    key: { kty: 'EC', crv: 'P-256', d: k.priv, x: b64u(p.subarray(1, 33)), y: b64u(p.subarray(33, 65)) },
  });
}

// "vapid t=<jwt>, k=<public key>" for this push service
function vapidHeader(endpoint, k) {
  const aud = new URL(endpoint).origin;
  const sub = (process.env.VAPID_SUBJECT || '').trim() || 'https://vercel.com';
  const head = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const body = b64u(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub }));
  const sig = crypto.sign('sha256', Buffer.from(head + '.' + body), { key: privateKeyObject(k), dsaEncoding: 'ieee-p1363' });
  return 'vapid t=' + head + '.' + body + '.' + b64u(sig) + ', k=' + k.pub;
}

const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest();

// RFC 8291: encrypt `payload` for this subscription's keys (one aes128gcm record)
function encrypt(sub, payload) {
  const uaPublic = unb64u(sub.keys.p256dh);
  const authSecret = unb64u(sub.keys.auth);
  const ecdh = crypto.createECDH('prime256v1');
  ecdh.generateKeys();
  const asPublic = ecdh.getPublicKey();             // 65 bytes, uncompressed
  const shared = ecdh.computeSecret(uaPublic);
  const salt = crypto.randomBytes(16);

  const prkKey = hmac(authSecret, shared);
  const ikm = hmac(prkKey, Buffer.concat([Buffer.from('WebPush: info\0'), uaPublic, asPublic, Buffer.from([1])]));
  const prk = hmac(salt, ikm);
  const cek = hmac(prk, Buffer.concat([Buffer.from('Content-Encoding: aes128gcm\0'), Buffer.from([1])])).subarray(0, 16);
  const nonce = hmac(prk, Buffer.concat([Buffer.from('Content-Encoding: nonce\0'), Buffer.from([1])])).subarray(0, 12);

  const plain = Buffer.concat([Buffer.from(payload, 'utf8'), Buffer.from([2])]);   // 0x02 = last record
  const c = crypto.createCipheriv('aes-128-gcm', cek, nonce);
  const ct = Buffer.concat([c.update(plain), c.final(), c.getAuthTag()]);

  const rs = Buffer.alloc(4); rs.writeUInt32BE(4096);
  return Buffer.concat([salt, rs, Buffer.from([asPublic.length]), asPublic, ct]);
}

function validSub(sub) {
  return !!(sub && typeof sub.endpoint === 'string' && /^https:\/\//.test(sub.endpoint)
    && sub.keys && typeof sub.keys.p256dh === 'string' && typeof sub.keys.auth === 'string');
}

// -> { ok, status, gone } ; gone = the subscription no longer exists (404/410)
async function sendPush(sub, data, opts) {
  const k = keys();
  if (!k) return { ok: false, status: 0, error: 'VAPID keys are not set' };
  if (!validSub(sub)) return { ok: false, status: 0, error: 'bad subscription' };
  const o = opts || {};
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      Authorization: vapidHeader(sub.endpoint, k),
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      TTL: String(o.ttl || 300),
      Urgency: 'high',
      ...(o.topic ? { Topic: o.topic } : {}),
    },
    body: encrypt(sub, JSON.stringify(data)),
  });
  let detail = '';
  if (!r.ok) { try { detail = (await r.text()).slice(0, 200); } catch (e) {} }
  return { ok: r.ok, status: r.status, gone: r.status === 404 || r.status === 410, error: detail };
}

module.exports = { sendPush, publicKey, validSub, encrypt, vapidHeader, _keys: keys };
