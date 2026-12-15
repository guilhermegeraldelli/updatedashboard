// GET /api/whoop/data — gets an access token from the server-side connection
// (_store.js; refreshed only when expired), fetches recent recovery / sleep /
// cycle, and returns a vitals payload:
//   • latest scalars (recovery, hrv, rhr, sleepPerf, sleepHours, strain) — used by the hub
//   • short history arrays (recoveryTrend, sleepDebt7d, strainWeeklyAvg) — used by whoop.html
// Same-origin, so the browser hits it with no CORS.
const L = require('./_lib');
const S = require('./_store');

function pick(obj, paths) {
  for (const p of paths) {
    let cur = obj, ok = true;
    for (const k of p.split('.')) { if (cur && typeof cur === 'object' && k in cur) cur = cur[k]; else { ok = false; break; } }
    if (ok && cur != null) return cur;
  }
  return null;
}
async function list(path, token) {
  try {
    const r = await fetch(L.API_BASE + path, { headers: { Authorization: 'Bearer ' + token } });
    if (!r.ok) return [];
    const j = await r.json().catch(() => null);
    if (!j) return [];
    return Array.isArray(j.records) ? j.records : (Array.isArray(j) ? j : []);
  } catch (e) { return []; }
}
function asleepHours(slp) {
  if (!slp) return null;
  const light = pick(slp, ['score.stage_summary.total_light_sleep_time_milli']);
  const sws = pick(slp, ['score.stage_summary.total_slow_wave_sleep_time_milli']);
  const rem = pick(slp, ['score.stage_summary.total_rem_sleep_time_milli']);
  const inBed = pick(slp, ['score.stage_summary.total_in_bed_time_milli', 'total_in_bed_time_milli']);
  const awake = pick(slp, ['score.stage_summary.total_awake_time_milli']) || 0;
  let ms = null;
  if (light != null || sws != null || rem != null) ms = (light || 0) + (sws || 0) + (rem || 0);
  else if (inBed != null) ms = inBed - awake;
  return ms != null ? Math.round((ms / 3600000) * 100) / 100 : null;
}

// Get a working access token, refreshing only when it has expired. Only ONE
// request refreshes at a time (a short lock in the row); the others wait and
// then use the new token, since WHOOP kills the old refresh token on use.
// -> { access, conn } | { gone: true } (no connection / WHOOP refused it)
//    | { temp: true, last } (temporary trouble: keep the connection)
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function accessToken(id, secret) {
  let last = null;
  for (let attempt = 0; attempt < 25; attempt++) {
    const { conn, updated_at } = await S.read();
    if (!conn || !conn.refresh) return { gone: true };
    last = conn.last;
    if (conn.access && conn.exp > Date.now() + 60000) return { access: conn.access, conn };
    if (conn.lock && Date.now() - conn.lock < 15000) { await sleep(300); continue; }   // someone else is refreshing
    const mine = Object.assign({}, conn, { lock: Date.now() });
    if (!(await S.write(mine, updated_at))) { await sleep(100); continue; }          // lost the claim: look again
    let tok;
    try {
      tok = await L.tokenRequest({ grant_type: 'refresh_token', refresh_token: conn.refresh, client_id: id, client_secret: secret, scope: 'offline' });
    } catch (e) {
      if (e.status === 400 || e.status === 401) { await S.write(null); return { gone: true }; }
      await S.write(Object.assign({}, conn, { lock: 0 }));                          // release, keep the connection
      return { temp: true, last };
    }
    const next = { refresh: tok.refresh_token || conn.refresh, access: tok.access_token, exp: Date.now() + (tok.expires_in || 3600) * 1000, last: conn.last, lock: 0 };
    await S.write(next);                                                              // we hold the lock
    return { access: next.access, conn: next };
  }
  return { temp: true, last };
}

module.exports = async (req, res) => {
  res.setHeader('content-type', 'application/json');
  res.setHeader('cache-control', 'no-store');
  const cookies = L.parseCookies(req);
  const secure = L.isHttps(req);

  let id, secret;
  try { ({ id, secret } = L.creds()); }
  catch (e) { res.statusCode = 200; res.end(JSON.stringify({ connected: false, error: 'not_configured' })); return; }

  // One-time move: a browser still holding the old cookie hands its token to the server.
  if (cookies.whoop_refresh) {
    try {
      const { conn } = await S.read();
      if (!conn) await S.write({ refresh: cookies.whoop_refresh, access: null, exp: 0, last: null });
      res.setHeader('Set-Cookie', L.clearCookie('whoop_refresh', secure));
    } catch (e) {}
  }

  let t;
  try { t = await accessToken(id, secret); }
  catch (e) { t = { temp: true }; }
  if (t.gone) {
    res.statusCode = 200; res.end(JSON.stringify({ connected: false, error: 'expired' })); return;
  }
  if (t.temp) {
    // WHOOP or the network hiccuped: stay connected and show the last good numbers.
    res.statusCode = 200;
    res.end(JSON.stringify(t.last ? Object.assign({}, t.last, { stale: true }) : { connected: true, source: 'whoop', stale: true, ts: Date.now() }));
    return;
  }
  const at = t.access;

  const [recsRaw, slpsRaw, cycsRaw] = await Promise.all([
    list('/v2/recovery?limit=25', at),
    list('/v2/activity/sleep?limit=25', at),
    list('/v2/cycle?limit=7', at),
  ]);
  // Never trust WHOOP's list order, and never take the first record blindly:
  //  • cycles newest-first by start; cyc = the current (today's) cycle
  //  • recovery = the SCORED one belonging to today's cycle; if today's isn't
  //    scored yet (still asleep / processing), the newest scored one, flagged
  //    `recoveryPending` so the UI can say so instead of showing a wrong day
  //  • sleep = the night that recovery was computed from (never a nap)
  const tsOf = (x, k) => { const v = Date.parse(pick(x, [k]) || ''); return isFinite(v) ? v : 0; };
  const newest = (k) => (a, b) => tsOf(b, k) - tsOf(a, k);
  const scored = (x) => { const s = pick(x, ['score_state']); return s == null || s === 'SCORED'; };
  const cycs = cycsRaw.slice().sort(newest('start'));
  const recs = recsRaw.filter(r => scored(r) && pick(r, ['score.recovery_score', 'recovery_score']) != null)
    .sort((a, b) => (tsOf(b, 'created_at') - tsOf(a, 'created_at')) || (tsOf(b, 'updated_at') - tsOf(a, 'updated_at')));
  const slps = slpsRaw.filter(s => !pick(s, ['nap']) && scored(s)).sort(newest('start'));
  const cyc = cycs[0] || null;
  const recToday = cyc ? recs.find(r => String(pick(r, ['cycle_id'])) === String(pick(cyc, ['id']))) : null;
  const rec = recToday || recs[0] || null;
  const recovsCycle = rec ? cycs.find(c => String(pick(c, ['id'])) === String(pick(rec, ['cycle_id']))) : null;
  const slp = (rec && slps.find(s => String(pick(s, ['id'])) === String(pick(rec, ['sleep_id'])))) || slps[0] || null;
  const recoveryPending = !!(cyc && !recToday);
  const recoveryDate = recovsCycle ? pick(recovsCycle, ['start']) : (rec ? pick(rec, ['created_at']) : null);

  const recovery = pick(rec, ['score.recovery_score', 'recovery_score']);
  const hrv = pick(rec, ['score.hrv_rmssd_milli', 'hrv_rmssd_milli']);
  const rhr = pick(rec, ['score.resting_heart_rate', 'resting_heart_rate']);
  const sleepPerf = pick(slp, ['score.sleep_performance_percentage', 'sleep_performance_percentage']);
  const sleepHours = asleepHours(slp);
  const strain = pick(cyc, ['score.strain', 'strain']);
  // Steps (WHOOP added step_count to cycles in Sept 2026): today = the current
  // cycle so far; null when the strap wasn't worn.
  const stepsOf = (c) => { const v = pick(c, ['step_count', 'score.step_count']); return v != null ? Math.round(v) : null; };
  const steps = stepsOf(cyc);
  const stepsWeek = cycs.map(c => {
    const start = pick(c, ['start']);
    return { day: start ? new Date(start).toLocaleDateString('en-US', { weekday: 'short' }) : '', steps: stepsOf(c) };
  }).filter(x => x.steps != null).reverse();
  const stepsAvg7 = stepsWeek.length ? Math.round(stepsWeek.reduce((a, x) => a + x.steps, 0) / stepsWeek.length) : null;

  // History (oldest → newest) for the standalone's trend + sleep-debt views.
  const recoveryTrend = recs.map(r => pick(r, ['score.recovery_score', 'recovery_score'])).filter(v => v != null).reverse();
  const sleepDebt7d = slps.slice(0, 7).map(s => {
    const start = pick(s, ['start']);
    const day = start ? new Date(start).toLocaleDateString('en-US', { weekday: 'short' }) : '';
    const hours = asleepHours(s);
    return hours != null ? { day, hours } : null;
  }).filter(Boolean).reverse();
  const strains = cycs.map(c => pick(c, ['score.strain', 'strain'])).filter(v => v != null);
  const strainWeeklyAvg = strains.length ? Math.round((strains.reduce((a, b) => a + b, 0) / strains.length) * 10) / 10 : null;

  const payload = {
    connected: true, source: 'whoop', ts: Date.now(),
    recovery: recovery != null ? Math.round(recovery) : null,
    recoveryPending, recoveryDate,
    hrv: hrv != null ? Math.round(hrv) : null,
    rhr: rhr != null ? Math.round(rhr) : null,
    sleepPerf: sleepPerf != null ? Math.round(sleepPerf) : null,
    sleepHours,
    sleepTargetHours: 8,
    strain: strain != null ? Math.round(strain * 10) / 10 : null,
    recoveryTrend,
    sleepDebt7d,
    strainWeeklyAvg,
    steps, stepsAvg7, stepsWeek,
  };
  // If WHOOP returned nothing at all (e.g. a brief outage), serve the last good numbers.
  const empty = !recsRaw.length && !slpsRaw.length && !cycsRaw.length;
  if (empty && t.conn && t.conn.last) {
    res.statusCode = 200; res.end(JSON.stringify(Object.assign({}, t.conn.last, { stale: true }))); return;
  }
  if (!empty) {
    try { const cur = await S.read(); if (cur.conn) await S.write(Object.assign({}, cur.conn, { last: payload }), cur.updated_at); } catch (e) {}
  }
  res.statusCode = 200;
  res.end(JSON.stringify(payload));
};
