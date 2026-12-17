/* ============================================================
 * db.js — whole-device SNAPSHOT sync for the Patron / Liam suite.
 *
 * Design (deliberately simple so it can't half-work):
 *   The ENTIRE device's localStorage is stored in ONE Supabase row
 *   as a single JSON blob with a timestamp. Newest timestamp wins.
 *   - On load / focus / realtime event: if the cloud snapshot is newer
 *     than this device's last sync point, adopt it (write every key back
 *     into localStorage) and reload once so pages re-render. Otherwise,
 *     if this device has unpushed edits, push the whole snapshot up.
 *   - On any change: debounced push of the whole snapshot.
 *
 * There is NO per-key reconciliation, NO seed flags, NO merge — the old
 * approach that kept breaking. It syncs the whole device or nothing.
 *
 * Include once per page, AFTER the Supabase library:
 *   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
 *   <script src="db.js"></script>
 *
 * With no working cloud connection everything falls back to localStorage
 * (this device only) so the app never breaks.
 * ============================================================ */
window.PatronDB = (function () {
  // Key resolution (first non-empty wins) — NO keys hardcoded here, so each fork
  // connects to its OWN database, never the original author's:
  //   1. localStorage override (user pasted keys via the ☁ panel)
  //   2. /api/config  (THIS deploy's Vercel env vars: SUPABASE_URL / SUPABASE_ANON_KEY)
  // A fresh fork with no env vars set stays local-only until its owner adds them.
  const _ovUrl = (localStorage.getItem('po_supabase_url') || '').trim();
  const _ovKey = (localStorage.getItem('po_supabase_key') || '').trim();

  let URL = _ovUrl;
  let KEY = _ovKey;
  let ready = false;
  let sb = null;

  const SNAP_KEY = 'patron-device-snapshot'; // the single row holding the device blob
  const TS_KEY = 'po_snapshot_ts';           // ts of the snapshot we're in sync with
  const PH_KEY = 'po_snapshot_hash';         // hash of the data we last synced
  const BASE_KEY = 'po_snapshot_base';       // the blob as of the last sync (merge base)

  function _connect(u, k) {
    ready = !!(u && k && window.supabase && u.indexOf('PASTE-') !== 0);
    // the shared signed-in client (auth.js), so the database sees who you are
    sb = ready ? ((window.PatronAuth && window.PatronAuth.client(u, k)) || window.supabase.createClient(u, k)) : null;
  }
  _connect(URL, KEY);

  function isCloud() { return ready; }
  function cfgUrl() { return URL || ''; }
  function cfgKey() { return KEY || ''; }

  /* ---- which localStorage keys ride in the snapshot ----
   * Everything EXCEPT this device's connection/bookkeeping settings and
   * per-device preferences. All actual app data rides along. */
  // Storage method names: an old "localStorage.setItem = fn" (which Chrome stores
  // as an ITEM called "setItem") leaked these into the data; never sync them.
  const JUNK = { setItem: 1, removeItem: 1, getItem: 1, key: 1, clear: 1, length: 1 };
  function _skip(k) {
    return !k || JUNK[k] === 1
      || k.indexOf('po_supabase') === 0
      || k === TS_KEY || k === PH_KEY || k === BASE_KEY
      || k === 'patron_theme'                   // theme is a per-device preference
      || k === 'patron-auth' || k === 'patron_auth_off' || k.indexOf('sb-') === 0   // sign-in session: per device, never synced
      || k === 'dash_fx_v1'                     // exchange-rate cache, per device
      || k === 'finance_fx_v1' || k === 'finance_cdi_v1'  // finance rate + CDI caches, per device
      || k === 'peak_schedule_v1'               // schedule is regenerated from the file (seed) — never sync stale tasks
      || k === 'po_sched_purged'                // per-device flag for the one-time cloud schedule purge
      || k.indexOf('restpush_') === 0           // rest-timer push subscription + clock: per device
      || k.indexOf('patron_hydrated_') === 0
      || k.indexOf('patron_initreload_') === 0
      || k.indexOf('patron_snapadopt_') === 0;
  }

  /* ---- local read/write API (used by the Progress page etc.) ---- */
  function _local(key) { try { return JSON.parse(localStorage.getItem('patron_db_' + key) || 'null'); } catch (_) { return null; } }
  function _saveLocal(key, v) { try { localStorage.setItem('patron_db_' + key, JSON.stringify(v)); } catch (_) {} }
  async function get(key) { return _local(key); }
  async function set(key, value) { _saveLocal(key, value); _schedulePush(); }
  function subscribe(_key, _cb) { return function () {}; } // adopt-path reloads; shim is enough

  /* ---- progress photos: file -> Supabase Storage, only the URL is kept locally
   * (and therefore rides in the snapshot). ---- */
  async function uploadImage(bucket, path, dataUrl, contentType) {
    if (!sb) return null;
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const { error } = await sb.storage.from(bucket).upload(path, blob, { contentType: contentType || 'image/jpeg', upsert: true });
      if (error) return null;
      const { data } = sb.storage.from(bucket).getPublicUrl(path);
      return (data && data.publicUrl) ? data.publicUrl : null;
    } catch (_) { return null; }
  }
  async function deleteImage(bucket, path) {
    if (!sb || !path) return;
    try { await sb.storage.from(bucket).remove([path]); } catch (_) {}
  }

  /* ============================================================
   * SNAPSHOT ENGINE
   * ============================================================ */
  function _gather() {
    const blob = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (_skip(k)) continue;
      const v = localStorage.getItem(k);
      if (v != null) blob[k] = v;
    }
    return blob;
  }
  // A short fingerprint of the data (it used to be the whole data as one string:
  // a second full copy in localStorage, which helped fill the ~5 MB browser limit
  // and made saves fail silently).
  function _hash(blob) {
    const keys = Object.keys(blob).sort();
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57, n = 0;
    function feed(str) {
      for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
      n += str.length;
    }
    for (const k of keys) { feed(k); feed('\u0001'); feed(blob[k]); feed('\u0002'); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'h2:' + (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + ':' + n + ':' + keys.length;
  }
  function _setSynced(ts, blob) {
    const hash = _hash(blob);
    try {
      localStorage.setItem(TS_KEY, String(ts));
      localStorage.setItem(PH_KEY, hash);
      localStorage.setItem(BASE_KEY, JSON.stringify(blob));
    } catch (_) {}
    _lastSyncedHash = hash;
  }
  function _base() {
    try { const b = JSON.parse(localStorage.getItem(BASE_KEY) || 'null'); return b && typeof b === 'object' ? _clean(b) : null; } catch (_) { return null; }
  }

  let _lastSyncedHash = localStorage.getItem(PH_KEY);
  let _pushTimer = null;

  /* ---- three-way merge ---- */
  function _parse(v) { try { return JSON.parse(v); } catch (_) { return v; } }
  function _eq(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function _isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
  function _idOf(x) { return _isObj(x) ? (x.id != null ? 'id:' + x.id : x.t != null ? 't:' + x.t : x.ts != null ? 'ts:' + x.ts : null) : null; }
  const MISSING = undefined;
  function _merge3(base, local, cloud) {
    if (_eq(local, base)) return cloud;          // only the cloud changed (or nothing)
    if (_eq(cloud, base)) return local;          // only this device changed
    if (_eq(local, cloud)) return local;
    if (_isObj(local) && _isObj(cloud)) {
      const b = _isObj(base) ? base : {}, out = {};
      const keys = Object.keys(cloud).concat(Object.keys(local).filter(k => !(k in cloud)));
      for (const k of keys) { const v = _merge3(b[k], local[k], cloud[k]); if (v !== MISSING) out[k] = v; }
      return out;
    }
    if (Array.isArray(local) && Array.isArray(cloud) && local.concat(cloud).every(x => _idOf(x))) {
      const bm = {}, lm = {}, cm = {};
      (Array.isArray(base) ? base : []).forEach(x => { if (_idOf(x)) bm[_idOf(x)] = x; });
      local.forEach(x => { lm[_idOf(x)] = x; });
      cloud.forEach(x => { cm[_idOf(x)] = x; });
      const order = cloud.map(_idOf).concat(local.map(_idOf).filter(id => !(id in cm)));
      const out = [];
      for (const id of order) { const v = _merge3(bm[id], lm[id], cm[id]); if (v !== MISSING) out.push(v); }
      return out;
    }
    return cloud;                                 // a true clash: the device that saved first wins
  }
  // blob values are raw localStorage strings; undefined = key absent
  function _mergeBlobs(base, local, cloud) {
    const out = {};
    const keys = new Set(Object.keys(base).concat(Object.keys(local), Object.keys(cloud)));
    keys.forEach(function (k) {
      const b = base[k], l = local[k], c = cloud[k];
      let v;
      if (l === b) v = c;
      else if (c === b || c === l) v = l;
      else if (l === MISSING || c === MISSING) v = (l === MISSING ? c : l);  // deleted on one side, edited on the other: keep the edit
      else {
        const m = _merge3(_parse(b), _parse(l), _parse(c));
        v = (typeof m === 'string' && _parse(c) === c) ? m : JSON.stringify(m);
      }
      if (v !== MISSING && v !== null) out[k] = v;
    });
    return out;
  }

  function _clean(blob) { const o = {}; for (const k in blob) if (!_skip(k)) o[k] = blob[k]; return o; }
  function _hasJunk(blob) { for (const k in blob) if (_skip(k)) return true; return false; }
  async function _fetchSnapshot() {
    if (!sb) return null;
    try {
      const { data, error } = await sb.from('app_state').select('data,updated_at').eq('key', SNAP_KEY).maybeSingle();
      if (error) return { error: true };
      if (data && data.data && data.data.blob) return { blob: _clean(data.data.blob), ts: data.data.ts || 0, updated_at: data.updated_at, dirty: _hasJunk(data.data.blob) };
      return null;
    } catch (_) { return { error: true }; }
  }
  // Write only if nobody else wrote since we read (compare-and-swap on updated_at).
  async function _write(blob, prev) {
    const ts = Date.now();
    const row = { data: { blob: blob, ts: ts }, updated_at: new Date(ts).toISOString() };
    try {
      if (prev && prev.updated_at) {
        const { data, error } = await sb.from('app_state').update(row).eq('key', SNAP_KEY).eq('updated_at', prev.updated_at).select('key');
        if (error) return 0;
        return data && data.length ? ts : -1;     // -1 = someone else wrote first
      }
      const { error } = await sb.from('app_state').insert(Object.assign({ key: SNAP_KEY }, row));
      return error ? -1 : ts;
    } catch (_) { return 0; }
  }

  // Once we decide to reload onto fresh data, ignore the page's own late
  // writes (it would otherwise save its stale in-memory copy back over it).
  let _reloading = false;
  // (patched on Storage.prototype: assigning localStorage.setItem would only store
  // an item called "setItem")
  const _protoSet = Storage.prototype.setItem;
  const _origSet = function (k, v) { return _protoSet.call(localStorage, k, v); };
  try {
    Storage.prototype.setItem = function (k, v) {
      if (this === window.localStorage && _reloading && !_skip(k)) return;
      return _protoSet.call(this, k, v);
    };
  } catch (_) {}
  try { for (const j in JUNK) if (localStorage.getItem(j) != null) localStorage.removeItem(j); } catch (_) {}
  function _reloadOnce() {
    // allow up to 3 sync reloads in 20 s, so a bad loop can never trap the page
    let n = [];
    try { n = JSON.parse(sessionStorage.getItem('patron_snapadopt_log') || '[]').filter(t => Date.now() - t < 20000); } catch (_) {}
    if (n.length >= 3) return false;
    n.push(Date.now());
    try { sessionStorage.setItem('patron_snapadopt_log', JSON.stringify(n)); } catch (_) {}
    _reloading = true;
    location.reload();
    return true;
  }

  // Merge this device with the cloud, push what this device changed, pull the rest.
  let _running = false, _again = false;
  async function _reconcile(allowReload) {
    if (!ready || _reloading) return;
    if (_running) { _again = true; return; }
    _running = true;
    try {
      for (let attempt = 0; attempt < 4; attempt++) {
        const snap = await _fetchSnapshot();
        if (snap && snap.error) return;                       // offline: try again later
        const local = _gather();
        let base = _base();
        if (!base) {
          // first run of this version: if we had nothing unsynced, trust the cloud;
          // if we did, those edits count as ours
          // (keys this device never had are not "deleted here": they stay out of base)
          // A device that has NEVER synced (new phone, cleared browser) only holds the
          // defaults its pages just saved: the cloud wins, like a first sync should.
          const dirty = _lastSyncedHash != null && _hash(local) !== _lastSyncedHash;
          base = {};
          if (!snap) base = {};                               // no cloud copy yet: this device seeds it
          else if (!dirty) {                                  // nothing unsynced: the cloud wins on what it has,
            for (const k in snap.blob) if (k in local) base[k] = local[k];   // keys only this device has are kept
          }
          else if (snap) { for (const k in snap.blob) if (local[k] === snap.blob[k]) base[k] = snap.blob[k]; }
        }
        const cloud = snap ? snap.blob : {};
        const merged = _mergeBlobs(base, local, cloud);

        let ts = snap ? snap.ts : Date.now();
        if (!snap || snap.dirty || _hash(merged) !== _hash(cloud)) {
          ts = await _write(merged, snap);
          if (ts === -1) continue;                            // lost the race: re-read and merge again
          if (!ts) return;                                    // network error: keep local, retry later
        }
        _setSynced(ts, merged);
        if (_hash(merged) !== _hash(local)) {
          for (const k in merged) if (localStorage.getItem(k) !== merged[k]) { try { _origSet(k, merged[k]); } catch (_) {} }
          for (const k in local) if (!(k in merged)) { try { localStorage.removeItem(k); } catch (_) {} }
          if (allowReload && _reloadOnce()) return;
        }
        return;
      }
    } finally {
      _running = false;
      if (_again && !_reloading) { _again = false; setTimeout(function () { _reconcile(true); }, 50); }
    }
  }
  async function _pushNow() { await _reconcile(true); return Number(localStorage.getItem(TS_KEY)) || 0; }
  function _schedulePush() {
    if (!ready) return;
    if (_pushTimer) clearTimeout(_pushTimer);
    _pushTimer = setTimeout(function () { _pushTimer = null; _pushIfChanged(); }, 1200);
  }
  function _pushIfChanged() {
    if (!ready) return;
    if (_hash(_gather()) !== _lastSyncedHash) _reconcile(true);
  }

  function _startSync() {
    if (!ready) return;
    (async function () {
      await _reconcile(true);
      // one-time purge: the legacy peak_schedule_v1 key used to ride in the cloud
      // blob and kept syncing a stale 6am schedule back onto every device. _gather()
      // now skips it, so a single forced push replaces the cloud snapshot with a
      // clean one. Runs once per device; the flag itself is excluded from sync.
      try {
        if (localStorage.getItem('po_sched_purged') !== 'v1') {
          localStorage.removeItem('peak_schedule_v1');
          localStorage.removeItem('patron_db_peaksched');
          await _pushNow();
          localStorage.setItem('po_sched_purged', 'v1');
        }
      } catch (_) {}
      setInterval(_pushIfChanged, 2500);
      window.addEventListener('storage', _schedulePush);
      function refresh() { if (!document.hidden) _reconcile(true); }
      document.addEventListener('visibilitychange', refresh);
      window.addEventListener('focus', refresh);
      try {
        sb.channel('snap').on('postgres_changes',
          { event: '*', schema: 'public', table: 'app_state', filter: 'key=eq.' + SNAP_KEY },
          function () { _reconcile(true); }).subscribe();
      } catch (_) {}
    })();
  }

  if (ready) { _startSync(); }
  (async function _loadConfig() {
    if (_ovUrl && _ovKey) return;
    try {
      const r = await fetch('/api/config', { cache: 'no-store' });
      if (!r.ok) return;
      const cfg = await r.json();
      const u = (cfg && cfg.url || '').trim(), k = (cfg && cfg.key || '').trim();
      if (u && k && !ready) { URL = u; KEY = k; _connect(u, k); _startSync(); }
    } catch (_) {}
  })();

  /* ---- explicit helpers (kept for the ☁ panel / any caller) ---- */
  async function pushAll() { await _reconcile(false); return { ok: true, n: Object.keys(_gather()).length }; }
  async function pullAll() { await _reconcile(false); return { ok: true, n: Object.keys(_gather()).length }; }

  return { isCloud, cfgUrl, cfgKey, get, set, subscribe, uploadImage, deleteImage, pushAll, pullAll };
})();
