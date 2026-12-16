// GET /api/health — what this deploy's server is set up with, WITHOUT showing any key:
// only which variables are set, what KIND of Supabase key it is, and whether the
// server can read its own rows. For checking the setup after changing Vercel settings.
const SUPA_URL = 'https://bkgboyaqkylmxeileceu.supabase.co';

function kind(k) {
  if (!k) return 'not set';
  if (k.indexOf('sb_secret_') === 0) return 'secret key (correct)';
  if (k.indexOf('sb_publishable_') === 0) return 'publishable key (wrong: this is the public one)';
  if (k.indexOf('eyJ') === 0) {
    try {
      const role = JSON.parse(Buffer.from(k.split('.')[1], 'base64').toString('utf8')).role;
      return role === 'service_role' ? 'legacy service_role key (correct)' : 'legacy ' + role + ' key (wrong: needs service_role)';
    } catch (e) { return 'unreadable key'; }
  }
  return 'unknown format';
}

module.exports = async (req, res) => {
  res.setHeader('content-type', 'application/json');
  res.setHeader('cache-control', 'no-store');
  const svc = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const out = {
    SUPABASE_SERVICE_ROLE_KEY: kind(svc),
    GEMINI_API_KEY: process.env.GEMINI_API_KEY ? 'set' : 'not set',
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY ? 'set' : 'not set',
    NOVA_KEY_SECRET: process.env.NOVA_KEY_SECRET ? 'set' : 'not set (WHOOP needs it)',
    WHOOP_CLIENT_ID: process.env.WHOOP_CLIENT_ID ? 'set' : 'not set',
  };
  if (svc) {
    try {
      const r = await fetch(SUPA_URL + '/rest/v1/app_state?select=key&key=eq.whoop-conn', { headers: { apikey: svc, Authorization: 'Bearer ' + svc } });
      out.database_read = r.ok ? 'ok' : 'failed (' + r.status + ')';
    } catch (e) { out.database_read = 'failed (network)'; }
  }
  res.end(JSON.stringify(out, null, 2));
};
