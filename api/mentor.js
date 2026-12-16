// POST /api/mentor — server-side proxy to the Anthropic Messages API (as in the
// original template).
//
// The browser (mentor.html, peak.html) posts { system, messages, max_tokens };
// this function adds the secret API key from a Vercel environment variable and
// forwards it to Anthropic. The key is NEVER sent to the browser or committed.
//
// Set this in Vercel → Project → Settings → Environment Variables (and in a
// local .env file for `vercel dev`):
//   ANTHROPIC_API_KEY = sk-ant-...
//
// The reply goes back in the shape the pages read: { content: [{ type: 'text', text }] }
// (only the text: the model's thinking blocks are left out), or { error: '...' }.
const MODEL = 'claude-opus-5-5';

module.exports = async (req, res) => {
  res.setHeader('content-type', 'application/json');
  if (req.method !== 'POST') { res.statusCode = 405; res.end(JSON.stringify({ error: 'POST only' })); return; }

  const key = (process.env.ANTHROPIC_API_KEY || '').trim();
  if (!key) { res.statusCode = 500; res.end(JSON.stringify({ error: 'ANTHROPIC_API_KEY is not set in Vercel' })); return; }

  // Vercel auto-parses JSON bodies; fall back to manual parse just in case.
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  if (!body || typeof body !== 'object') body = {};

  // Only the fields the pages use. Opus 5.5 always thinks, so leave room for that
  // on top of the short reply; a quick chat does well at low effort.
  const request = {
    model: MODEL,
    max_tokens: Math.max(Number(body.max_tokens) || 0, 4096),
    output_config: { effort: 'low' },
    messages: Array.isArray(body.messages) ? body.messages : [],
    // if a safety check declines, Anthropic retries on a suitable model
    fallbacks: 'default',
  };
  if (body.system) request.system = body.system;

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': key,
        'anthropic-version': '2026-10-21',
        'anthropic-beta': 'server-side-fallback-2026-07-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify(request),
    });
    const data = await r.json();
    if (!r.ok || data.type === 'error') {
      res.statusCode = r.ok ? 502 : r.status;
      res.end(JSON.stringify({ error: (data.error && data.error.message) || 'Anthropic error ' + r.status }));
      return;
    }
    if (data.stop_reason === 'refusal') {
      res.statusCode = 200;
      res.end(JSON.stringify({ content: [{ type: 'text', text: "I can't help with that one — try asking another way." }], model: data.model }));
      return;
    }
    const text = (data.content || []).filter(b => b && b.type === 'text').map(b => b.text).join('').trim();
    res.statusCode = 200;
    res.end(JSON.stringify({ content: [{ type: 'text', text }], model: data.model }));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ error: 'Failed to reach Anthropic: ' + e.message }));
  }
};
