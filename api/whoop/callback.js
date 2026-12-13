// GET /api/whoop/callback — WHOOP redirects here with ?code & ?state.
// Verifies state, exchanges the code for tokens (server-side, with the secret),
// stores the tokens server-side (encrypted, see _store.js), and returns to the dashboard.
const L = require('./_lib');
const S = require('./_store');

module.exports = async (req, res) => {
  const origin = L.getOrigin(req);
  const url = new URL(req.url, origin);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const oauthErr = url.searchParams.get('error');
  const cookies = L.parseCookies(req);
  const secure = L.isHttps(req);
  const back = (status) => { res.statusCode = 302; res.setHeader('Location', '/?whoop=' + status); res.end(); };

  if (oauthErr) return back('denied');
  if (!code || !state || state !== cookies.whoop_state) return back('error');

  let id, secret;
  try { ({ id, secret } = L.creds()); }
  catch (e) { res.statusCode = 500; res.end('WHOOP not configured'); return; }

  try {
    const tok = await L.tokenRequest({
      grant_type: 'authorization_code',
      code,
      client_id: id,
      client_secret: secret,
      redirect_uri: L.redirectUri(req),
    });
    if (!tok.refresh_token) return back('error');
    // keep the connection on the server (shared by every device), not in a cookie
    await S.write({ refresh: tok.refresh_token, access: tok.access_token, exp: Date.now() + (tok.expires_in || 3600) * 1000, last: null });
    res.setHeader('Set-Cookie', [L.clearCookie('whoop_state', secure), L.clearCookie('whoop_refresh', secure)]);
    return back('connected');
  } catch (e) {
    return back('error');
  }
};
