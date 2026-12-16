/* ============================================================
   sync.js — cloud sync for Home (goals) and Health (supplements +
   water) through Supabase, loaded on every page so the top bar's
   water +1 syncs from anywhere. Finance and Gym keep their own sync.

   Each group is one row in public.app_state (key = row name).
   Load it in <head> WITHOUT defer, before the page's own script:
     <script src="sync.js" data-own="dashboard"></script>
   data-own = the group this page displays; when that group changes
   on another device the page reloads to repaint. Other groups are
   updated quietly (the top bar re-reads them).
   ============================================================ */
(function () {
  'use strict';
  const SUPABASE_URL = 'https://bkgboyaqkylmxeileceu.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_H003gYfz8lKkZnsSNQqteg_unKBlEY7';
  window.DASH_SUPA = { url: SUPABASE_URL, key: SUPABASE_KEY };   // for pages that update another app's row (Logger rename -> Gym)
  const REST = SUPABASE_URL + '/rest/v1/app_state';
  // the signed-in user's token (auth.js) so the database rules let us in
  if (window.PatronAuth) window.PatronAuth.client(SUPABASE_URL, SUPABASE_KEY);
  const hdr = (extra) => window.PatronAuth ? window.PatronAuth.headers(SUPABASE_KEY, extra) : Promise.resolve(Object.assign({ apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' }, extra || {}));
  const hdrNow = (extra) => window.PatronAuth ? window.PatronAuth.headersNow(SUPABASE_KEY, extra) : Object.assign({ apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' }, extra || {});

  // Which localStorage keys belong to which row. Device-only settings
  // (language, open tab) are deliberately left out.
  const GROUPS = {
    dashboard: { exact: ['goal_streak_v1'], prefix: ['goals:'] },
    template:  { exact: [], prefix: ['tpl:'] },
    health:    { exact: ['po_water_v1', 'stack:items', 'stack:version', 'stack:low'], prefix: ['stack:taken:'] },
    logger:    { exact: ['vitality.logger.v4'], prefix: [] },   // logger.html (unit stays per-device)
    fuel:      { exact: ['vitality.stack.v1'], prefix: [] },    // stack.html
    radar:     { exact: ['radar.v1'], prefix: [] },             // radar.html
    caffeine:  { exact: ['caf:logs', 'caf:custom', 'caf:settings', 'caf:feel'], prefix: [] }, // caffeine.html
  };
  const OWN = ((document.currentScript && document.currentScript.dataset.own) || '').split(/[\s,]+/).filter(Boolean);
  // This deploy only loads sync.js on pages that own a group: sync just those groups,
  // so it never writes other apps' rows into keys the newer pages use differently.
  for (const g in GROUPS) if (!OWN.includes(g)) delete GROUPS[g];

  const groupOf = (k) => {
    for (const g in GROUPS) {
      const d = GROUPS[g];
      if (d.exact.includes(k) || d.prefix.some(p => k.startsWith(p))) return g;
    }
    return null;
  };
  const keysOf = (g) => {
    const out = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && groupOf(k) === g) out.push(k);
    }
    return out;
  };

  // Supabase (jsonb) reorders object keys, so compare with sorted keys.
  function canon(v) {
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
    return JSON.stringify(v);
  }
  const parse = (raw) => { try { return JSON.parse(raw); } catch (e) { return raw; } };

  const state = {};   // per group: { ready, last, timer, pending }
  for (const g in GROUPS) state[g] = { ready: false, last: null, timer: null, pending: null, inflight: 0 };
  let suppress = false;

  // Patched on Storage.prototype: "localStorage.setItem = fn" does not replace the
  // method in browsers, it only stores an item called "setItem".
  const protoSet = Storage.prototype.setItem, protoRemove = Storage.prototype.removeItem;
  const origSet = (k, v) => protoSet.call(localStorage, k, v);
  const origRemove = (k) => protoRemove.call(localStorage, k);
  try { ['setItem', 'removeItem'].forEach(j => { if (localStorage.getItem(j) != null) origRemove(j); }); } catch (e) {}
  Storage.prototype.setItem = function (k, v) {
    if (this !== window.localStorage) return protoSet.call(this, k, v);
    origSet(k, v);
    try { const g = !suppress && groupOf(k); if (g && state[g].ready) schedulePush(g); } catch (e) {}   // before the first cloud read, the cloud wins (a page saving its defaults at boot must never overwrite it)
  };
  Storage.prototype.removeItem = function (k) {
    if (this !== window.localStorage) return protoRemove.call(this, k);
    origRemove(k);
    try { const g = !suppress && groupOf(k); if (g && state[g].ready) schedulePush(g); } catch (e) {}   // before the first cloud read, the cloud wins (a page saving its defaults at boot must never overwrite it)
  };

  function collect(g) {
    const out = {};
    for (const k of keysOf(g)) out[k] = parse(localStorage.getItem(k));
    return out;
  }

  // Hold an update back only while you're actually typing text.
  function editing() {
    const ae = document.activeElement;
    if (!ae) return false;
    if (ae.isContentEditable || ae.tagName === 'TEXTAREA') return true;
    if (ae.tagName === 'INPUT' && /^(text|number|search|)$/.test(ae.type || '') && ae.value.trim() !== '') return true;
    return false;
  }

  function apply(g, remote) {
    const s = state[g];
    if (!remote || typeof remote !== 'object') return;
    const own = OWN.includes(g);
    if (own && editing()) { s.pending = remote; return; }
    s.pending = null;
    let changed = false;
    suppress = true;
    try {
      for (const k in remote) {
        if (groupOf(k) !== g) continue;
        const raw = localStorage.getItem(k);
        if (raw == null || canon(parse(raw)) !== canon(remote[k])) { origSet(k, JSON.stringify(remote[k])); changed = true; }
      }
      for (const k of keysOf(g)) if (!(k in remote)) { origRemove(k); changed = true; }
    } finally { suppress = false; }
    if (!changed) return;
    if (own) { location.reload(); return; }
    try { window.dispatchEvent(new StorageEvent('storage', { key: null })); } catch (e) {}   // top bar re-reads
  }

  async function pull(g) {
    const r = await fetch(REST + '?select=data&key=eq.' + g, { headers: await hdr(), cache: 'no-store' });
    if (!r.ok) throw new Error('pull ' + r.status);
    const rows = await r.json();
    return rows[0] && rows[0].data;
  }

  function push(g, keepalive) {
    const s = state[g];
    s.timer = null;
    if (!s.ready) return;
    const data = collect(g);
    const json = canon(data);
    if (json === s.last) return;
    s.last = json;
    const send = (headers) => fetch(REST + '?on_conflict=key', {
      method: 'POST', keepalive: !!keepalive, headers,
      body: JSON.stringify({ key: g, data: data, updated_at: new Date().toISOString() }),
    });
    // leaving the page: no time to renew the token, send the current one
    (keepalive ? send(hdrNow({ Prefer: 'resolution=merge-duplicates' })) : hdr({ Prefer: 'resolution=merge-duplicates' }).then(send))
      .then(r => { if (!r.ok) s.last = null; }).catch(() => { s.last = null; })
      .finally(() => { s.inflight--; });
    s.inflight++;
  }
  function schedulePush(g) {
    const s = state[g];
    clearTimeout(s.timer);
    s.timer = setTimeout(() => push(g), 250);
  }

  async function sync(g) {
    const s = state[g];
    if (s.timer || s.inflight) return;      // a local change is being sent
    try {
      const remote = await pull(g);
      s.ready = true;
      if (s.timer || s.inflight) return;
      if (remote && Object.keys(remote).length) {
        const json = canon(remote);
        if (json === s.last) return;
        s.last = json;
        apply(g, remote);
      } else if (keysOf(g).length) {
        push(g);              // cloud empty: this device seeds it
      }
    } catch (e) { /* offline: stay local, retry later */ }
  }
  const syncAll = () => { for (const g in GROUPS) sync(g); };
  const flushAll = () => { for (const g in GROUPS) if (state[g].ready) push(g, true); };

  syncAll();

  // Live updates from other devices (loads the Supabase client if the
  // page doesn't already have it).
  function subscribe() {
    const client = (window.PatronAuth && window.PatronAuth.client(SUPABASE_URL, SUPABASE_KEY)) || window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    for (const g in GROUPS) {
      client.channel('dash_sync_' + g)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'app_state', filter: 'key=eq.' + g }, (p) => {
          if (!p.new || !p.new.data) return;
          const s = state[g];
          const json = canon(p.new.data);
          if (json === s.last || s.timer) return;   // our own push / local change pending
          s.last = json;
          apply(g, p.new.data);
        })
        .subscribe();
    }
  }
  function startRealtime() {
    if (window.supabase) return subscribe();
    const sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    sc.onload = () => { try { subscribe(); } catch (e) {} };
    document.head.appendChild(sc);
  }
  if (document.readyState === 'complete') startRealtime(); else window.addEventListener('load', startRealtime);

  const tryPending = () => {
    for (const g in GROUPS) { const p = state[g].pending; if (p && !editing()) apply(g, p); }
  };
  document.addEventListener('focusout', () => setTimeout(tryPending, 0), true);
  document.addEventListener('input', () => setTimeout(tryPending, 0), true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flushAll(); else syncAll(); });
  window.addEventListener('pagehide', flushAll);
  // Backup if the live connection dropped: re-check every 15 s on screen.
  setInterval(() => { tryPending(); if (!document.hidden) syncAll(); }, 15000);
})();
