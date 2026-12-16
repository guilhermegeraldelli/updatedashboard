// /api/nova-key — the Nova page's 🔑 API KEY button.
//   GET              -> { saved, last4 }   (never the key itself)
//   POST { key }     -> saves it (encrypted) for every device
//   DELETE           -> removes it (the mentor falls back to OPENROUTER_API_KEY)
const store = require('./_novakey');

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
      const key = String((body && body.key) || '').trim();
      // a free Google Gemini key (AIza…) or a paid Anthropic key (sk-ant-…)
      if (!/^(AIza[A-Za-z0-9_-]{20,}|sk-ant-[A-Za-z0-9_-]{20,})$/.test(key)) return send(400, { error: 'That does not look like a Gemini key (AIza…) or an Anthropic key (sk-ant-…)' });
      await store.saveKey(key);
      return send(200, await store.getStatus());
    }
    send(405, { error: 'GET, POST or DELETE' });
  } catch (e) {
    send(500, { error: e.message });
  }
};
