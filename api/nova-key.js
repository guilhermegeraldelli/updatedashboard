// /api/nova-key — the Nova page's 🔑 API KEY button.
//   GET              -> { saved, last4 }   (never the key itself)
//   POST { key }     -> checks the key with its provider, then saves it (encrypted) for every device
//   DELETE           -> removes it (the mentor falls back to GEMINI_API_KEY / ANTHROPIC_API_KEY in Vercel)
const store = require('./_novakey');

// Ask the provider whether the key works. true = works, false = rejected, null = couldn't tell (network).
async function check(key) {
  try {
    const anth = key.startsWith('sk-ant-');
    const r = anth
      ? await fetch('https://api.anthropic.com/v1/models?limit=1', { headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' }, signal: AbortSignal.timeout(8000) })
      : await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1', { headers: { 'x-goog-api-key': key }, signal: AbortSignal.timeout(8000) });
    if (r.ok) return true;
    if (r.status === 400 || r.status === 401 || r.status === 403) return false;
    return null;
  } catch (e) { return null; }
}

module.exports = async (req, res) => {
  res.setHeader('content-type', 'application/json');
  res.setHeader('cache-control', 'no-store');
  const send = (code, obj) => { res.statusCode = code; res.end(JSON.stringify(obj)); };
  try {
    if (req.method === 'GET') return send(200, await store.getStatus());
    if (req.method === 'DELETE') { await store.clearKey(); return send(200, { saved: false, last4: '' }); }
    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
      // tolerate stray spaces, line breaks or quotes from copy-paste
      const key = String((body && body.key) || '').replace(/[\s"'`]/g, '');
      if (/^sk-or-/.test(key)) return send(400, { error: 'That is an OpenRouter key — Nova now uses a free Google Gemini key (aistudio.google.com/apikey)' });
      if (!/^[A-Za-z0-9._\-]{20,300}$/.test(key)) return send(400, { error: 'That does not look like an API key' });
      const ok = await check(key);
      if (ok === false) return send(400, { error: key.startsWith('sk-ant-') ? 'Anthropic rejected this key' : 'Google rejected this key — copy it again from aistudio.google.com/apikey' });
      await store.saveKey(key);
      return send(200, await store.getStatus());
    }
    send(405, { error: 'GET, POST or DELETE' });
  } catch (e) {
    send(500, { error: e.message });
  }
};
