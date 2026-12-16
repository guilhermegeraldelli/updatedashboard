/* ============================================================
 * auth.js — sign-in for the whole dashboard.
 *
 * Load it in <head>, right after bg.js, on every page:
 *   <script src="auth.js?v=1"></script>
 *
 * - The gate: a page opened without a saved session goes to login.html
 *   (and comes back afterwards). It only reads localStorage, so it runs
 *   before anything paints.
 * - The session is kept in localStorage ('patron-auth') and renewed on its
 *   own, so a device you signed in on stays signed in until you sign out.
 *   The iPhone home-screen app has its own storage: sign in there once too.
 * - One shared Supabase client per page (PatronAuth.client) so every sync
 *   (db.js, sync.js, Gym) sends the signed-in user's token, which is what
 *   the database rules check. Raw fetch() calls use PatronAuth.headers().
 * - The session is per device: db.js never syncs it.
 * ============================================================ */
(function () {
  if (window.PatronAuth) return;
  var SKEY = 'patron-auth';            // where supabase-js keeps the session
  var OFF = 'patron_auth_off';         // set by login.html when this deploy has no cloud
  var LOCAL = location.protocol === 'file:';

  function stored() {
    try { var s = JSON.parse(localStorage.getItem(SKEY) || 'null'); return s && s.refresh_token ? s : null; }
    catch (e) { return null; }
  }
  function page() { return (location.pathname.split('/').pop() || 'index.html').toLowerCase(); }
  function isLoginPage() { return /^login(\.html)?$/.test(page()); }
  function off() { try { return localStorage.getItem(OFF) === '1'; } catch (e) { return false; } }

  function toLogin() {
    var w = window;
    try { if (window.top && window.top.location.origin === location.origin) w = window.top; } catch (e) {}
    var here = w.location.pathname + w.location.search + w.location.hash;
    var url = 'login.html?next=' + encodeURIComponent(here);
    document.documentElement.style.visibility = 'hidden';
    try { w.location.replace(url); } catch (e) { location.replace(url); }
  }

  // ---- the gate ----
  if (!LOCAL && !isLoginPage() && !off() && !stored()) toLogin();

  // ---- one shared client ----
  var cfg = null, client = null;
  function getClient(url, key) {
    if (url && key) cfg = { url: url, key: key };
    if (client) return client;
    if (!cfg || !window.supabase) return null;
    client = window.supabase.createClient(cfg.url, cfg.key, {
      auth: { storageKey: SKEY, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
    });
    client.auth.onAuthStateChange(function (ev) {
      if (ev === 'SIGNED_OUT' && !isLoginPage() && !LOCAL && !off()) toLogin();
    });
    return client;
  }

  // ---- a token that is still valid (renewed when it is about to run out) ----
  function fresh(s) { return s && s.access_token && (Number(s.expires_at) || 0) * 1000 > Date.now() + 60000; }
  async function manualRefresh() {
    // used only on pages with no supabase-js client; same lock name supabase-js uses
    var run = async function () {
      var s = stored(); if (!s) return null;
      if (fresh(s)) return s.access_token;          // another tab already renewed it
      if (!cfg) return s.access_token;
      try {
        var r = await fetch(cfg.url + '/auth/v1/token?grant_type=refresh_token', {
          method: 'POST', headers: { apikey: cfg.key, 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: s.refresh_token })
        });
        if (r.status === 400 || r.status === 401) { localStorage.removeItem(SKEY); if (!off()) toLogin(); return null; }
        if (!r.ok) return s.access_token;            // offline / hiccup: keep the session
        var n = await r.json();
        if (!n.expires_at) n.expires_at = Math.floor(Date.now() / 1000) + (n.expires_in || 3600);
        localStorage.setItem(SKEY, JSON.stringify(n));
        return n.access_token;
      } catch (e) { return s.access_token; }
    };
    if (navigator.locks && navigator.locks.request) return navigator.locks.request('lock:' + SKEY, run);
    return run();
  }
  async function token() {
    var s = stored(); if (!s) return null;
    if (fresh(s)) return s.access_token;
    var c = getClient();
    if (c) { try { var r = await c.auth.getSession(); return r && r.data && r.data.session ? r.data.session.access_token : null; } catch (e) { return s.access_token; } }
    return manualRefresh();
  }
  function tokenNow() { var s = stored(); return s ? s.access_token : null; }

  // headers for raw REST calls: the user's token when signed in, else the public key
  async function headers(key, extra) {
    var t = await token();
    return Object.assign({ apikey: key, Authorization: 'Bearer ' + (t || key), 'Content-Type': 'application/json' }, extra || {});
  }
  function headersNow(key, extra) {
    var t = tokenNow();
    return Object.assign({ apikey: key, Authorization: 'Bearer ' + (t || key), 'Content-Type': 'application/json' }, extra || {});
  }

  async function signOut() {
    try { var c = getClient(); if (c) await c.auth.signOut(); } catch (e) {}
    try { localStorage.removeItem(SKEY); } catch (e) {}
    location.href = 'login.html';
  }
  function user() { var s = stored(); return s && s.user ? s.user : null; }

  window.PatronAuth = {
    STORAGE_KEY: SKEY, OFF_KEY: OFF,
    client: getClient, token: token, tokenNow: tokenNow,
    headers: headers, headersNow: headersNow,
    signedIn: function () { return !!stored(); }, user: user, signOut: signOut
  };
})();
