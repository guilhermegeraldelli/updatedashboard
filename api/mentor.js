// POST /api/mentor — server-side proxy to OpenRouter (https://openrouter.ai).
//
// The browser (mentor.html, peak.html) posts an Anthropic-Messages-style body
// here ({ model, max_tokens, system, messages }). This function converts it to
// OpenRouter's OpenAI-compatible chat format, adds the secret key from a Vercel
// environment variable, and returns the reply in the same shape the pages
// already read ({ content: [{ type: 'text', text }] }). The key is NEVER sent
// to the browser or committed to GitHub.
//
// Set in Vercel → Project → Settings → Environment Variables (and in a local
// .env file for `vercel dev`):
//   OPENROUTER_API_KEY = sk-or-v1-...
//   OPENROUTER_MODEL   = anthropic/claude-opus-4.8   (optional override)
//   NOVA_KEY_SECRET    = random string (encrypts the key saved from the Nova page)
// A key saved with the Nova page's 🔑 button (see _novakey.js) takes priority.

const store = require('./_novakey');

// 'claude-opus-4-8' -> 'anthropic/claude-opus-4.8'
function toOpenRouterModel(m) {
  if (process.env.OPENROUTER_MODEL) return process.env.OPENROUTER_MODEL.trim();
  if (!m) return 'anthropic/claude-opus-4.8';
  if (m.includes('/')) return m;
  return 'anthropic/' + m.replace(/-(\d+)-(\d+)$/, '-$1.$2');
}

// Anthropic content (string or blocks) -> plain text
function asText(c) {
  if (typeof c === 'string') return c;
  if (Array.isArray(c)) return c.map(b => (b && b.text) || '').join('');
  return '';
}

module.exports = async (req, res) => {
  res.setHeader('content-type', 'application/json');
  if (req.method !== 'POST') { res.statusCode = 405; res.end(JSON.stringify({ error: 'POST only' })); return; }

  // The key saved from the Nova page (synced across devices) wins; else the env key.
  const key = (await store.getSavedKey()) || (process.env.OPENROUTER_API_KEY || '').trim();
  if (!key) { res.statusCode = 500; res.end(JSON.stringify({ error: 'No OpenRouter key: tap 🔑 API KEY on the Nova page' })); return; }

  // Vercel auto-parses JSON bodies; fall back to manual parse just in case.
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  if (!body || typeof body !== 'object') body = {};

  const messages = [];
  const sys = asText(body.system);
  if (sys) messages.push({ role: 'system', content: sys });
  (Array.isArray(body.messages) ? body.messages : []).forEach(m => {
    if (m && m.role) messages.push({ role: m.role, content: asText(m.content) });
  });

  try {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'authorization': 'Bearer ' + key,
        'content-type': 'application/json',
        'x-title': 'Dashboard Mentor',
      },
      body: JSON.stringify({
        model: toOpenRouterModel(body.model),
        max_tokens: body.max_tokens || 1024,
        messages,
      }),
    });
    const data = await r.json();
    if (!r.ok || data.error) {
      res.statusCode = r.ok ? 502 : r.status;
      res.end(JSON.stringify({ error: (data.error && data.error.message) || data.error || 'OpenRouter error' }));
      return;
    }
    const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    res.statusCode = 200;
    res.end(JSON.stringify({ content: [{ type: 'text', text }], model: data.model }));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ error: 'Failed to reach OpenRouter: ' + e.message }));
  }
};
