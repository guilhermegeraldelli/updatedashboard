// POST /api/mentor — server-side proxy for Nova's replies.
//
// The browser (mentor.html, peak.html) posts { system, messages, max_tokens };
// this function adds a secret key from a Vercel environment variable and asks
// an AI. The key is NEVER sent to the browser or committed.
//
// Set ONE of these in Vercel → Project → Settings → Environment Variables:
//   GEMINI_API_KEY    = free key from https://aistudio.google.com (Get API key)
//   ANTHROPIC_API_KEY = sk-ant-...  (paid; used when there is no Gemini key)
// Optional: GEMINI_MODEL to pick another Gemini model.
//
// The reply goes back in the shape the pages read: { content: [{ type: 'text', text }] }
// (only the answer: the model's thinking is left out), or { error: '...' }.
const GEMINI_MODEL = (process.env.GEMINI_MODEL || '').trim() || 'gemini-3.8-flash';
// free models to try next when one is busy ("high demand"), out of free quota
// (each model has its own) or retired; the last is Google's "latest flash" alias
const GEMINI_CHAIN = [GEMINI_MODEL, 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest']
  .filter((m, i, a) => a.indexOf(m) === i);
const RETRY = { 404: 1, 429: 1, 500: 1, 503: 1 };
const CLAUDE_MODEL = 'claude-opus-5-5';

// Anthropic-style content (string or blocks) -> plain text
function asText(c) {
  if (typeof c === 'string') return c;
  if (Array.isArray(c)) return c.map(b => (b && b.text) || '').join('');
  return '';
}
const reply = (text, model) => ({ content: [{ type: 'text', text }], model });

async function askGemini(key, body, model) {
  const req = {
    contents: (Array.isArray(body.messages) ? body.messages : []).map(m => ({
      role: m && m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: asText(m && m.content) }],
    })),
    // thinking counts against this cap, so leave room for it on top of the short reply
    generationConfig: { maxOutputTokens: Math.max(Number(body.max_tokens) || 0, 2048), thinkingConfig: { thinkingLevel: 'low' } },
  };
  const sys = asText(body.system);
  if (sys) req.systemInstruction = { parts: [{ text: sys }] };
  let r;
  try {
    r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
      method: 'POST',
      headers: { 'x-goog-api-key': key, 'content-type': 'application/json' },
      body: JSON.stringify(req),
      signal: AbortSignal.timeout(20000),            // a model this slow is overloaded: move on to the next
    });
  } catch (e) {
    return { r: { ok: false, status: 503 }, data: { error: { message: 'timed out' } } };
  }
  const data = await r.json().catch(() => ({}));
  return { r, data };
}

async function gemini(key, body) {
  let r, data, used; const tried = [];
  for (const m of GEMINI_CHAIN) {
    used = m;
    ({ r, data } = await askGemini(key, body, m));
    if (!r.ok) tried.push(m + ' ' + r.status + (data.error && data.error.message === 'timed out' ? ' (slow)' : ''));
    if (r.ok || !RETRY[r.status]) break;          // answered, or a problem another model won't fix
  }
  if (!r.ok) {
    const msg = (data.error && data.error.message) || 'Gemini error ' + r.status;
    return { status: r.status, out: { error: r.status === 429 ? 'Free daily limit reached — try again later' : r.status === 503 ? 'The free AI is busy right now — try again in a minute' : msg, tried: tried.join(', ') } };
  }
  if (data.promptFeedback && data.promptFeedback.blockReason) return { status: 200, out: reply("I can't help with that one — try asking another way.", used) };
  const cand = (data.candidates || [])[0] || {};
  const text = ((cand.content && cand.content.parts) || []).filter(p => p && !p.thought && p.text).map(p => p.text).join('').trim();
  if (!text) return { status: 200, out: reply(cand.finishReason === 'SAFETY' ? "I can't help with that one — try asking another way." : "Hmm, I lost my train of thought — ask me again?", used) };
  return { status: 200, out: reply(text, data.modelVersion || used) };
}

async function claude(key, body) {
  const req = {
    model: CLAUDE_MODEL,
    max_tokens: Math.max(Number(body.max_tokens) || 0, 4096),   // Opus 5.5 always thinks: leave room
    output_config: { effort: 'low' },
    messages: Array.isArray(body.messages) ? body.messages : [],
    fallbacks: 'default',                                        // a declined request retries on a suitable model
  };
  if (body.system) req.system = body.system;
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': key, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01', 'content-type': 'application/json' },
    body: JSON.stringify(req),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || data.type === 'error') return { status: r.ok ? 502 : r.status, out: { error: (data.error && data.error.message) || 'Anthropic error ' + r.status } };
  if (data.stop_reason === 'refusal') return { status: 200, out: reply("I can't help with that one — try asking another way.", data.model) };
  const text = (data.content || []).filter(b => b && b.type === 'text').map(b => b.text).join('').trim();
  return { status: 200, out: reply(text, data.model) };
}

module.exports = async (req, res) => {
  res.setHeader('content-type', 'application/json');
  if (req.method !== 'POST') { res.statusCode = 405; res.end(JSON.stringify({ error: 'POST only' })); return; }

  // Vercel auto-parses JSON bodies; fall back to manual parse just in case.
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  if (!body || typeof body !== 'object') body = {};

  // A key saved with the 🔑 API KEY button on the Nova page wins over the Vercel settings.
  let saved = '';
  try { saved = (await require('./_novakey').getSavedKey() || '').trim(); } catch (e) { saved = ''; }
  const gKey = saved && !saved.startsWith('sk-') ? saved : (process.env.GEMINI_API_KEY || '').trim();
  const aKey = saved.startsWith('sk-ant-') ? saved : (process.env.ANTHROPIC_API_KEY || '').trim();
  if (!gKey && !aKey) { res.statusCode = 500; res.end(JSON.stringify({ error: 'Nova has no AI key yet — tap 🔑 API KEY on the Nova page and paste a free Gemini key' })); return; }

  try {
    const { status, out } = gKey ? await gemini(gKey, body) : await claude(aKey, body);
    res.statusCode = status;
    res.end(JSON.stringify(out));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ error: 'Failed to reach the AI: ' + e.message }));
  }
};
