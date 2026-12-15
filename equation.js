/* ============================================================
 * equation.js — the goal equation on the home board.
 *
 *   y = your goal  ·  x = each tile  ·  w = how much that tile moves the goal
 *
 * - One MAIN goal (gold) plus any number of other goals.
 * - Each goal gives every tile a weight (they add up to 100 %), and how far
 *   along you are (0–100 %).
 * - Picking a goal tints the whole page in its colour and puts its weight on
 *   every tile, so you see at a glance what matters for it.
 *
 * Saved in localStorage 'dash_equation_v1' (rides along with cloud sync).
 * The hub (index.html) calls DashEq.html() in its render and DashEq.badge(key)
 * on each tile.
 * ============================================================ */
(function () {
  var KEY = 'dash_equation_v1';
  var GOLD = '#E8C878';
  var ACCENTS = ['#6EE7B7', '#8AB4FF', '#F472B6', '#A78BFA', '#FBBF24', '#22D3EE', '#FB923C'];
  // the board's tiles, by the key the hub passes to badge()
  var TILES = [
    ['vitals', 'Recovery'], ['fitband.html', 'Health'], ['gym.html', 'Training'], ['peak.html', 'Peak'],
    ['mentor.html', 'Nova'], ['finance.html', 'Finance'], ['creator.html', 'Creator'], ['goals.html', 'Goals']
  ];
  function tileName(k) { for (var i = 0; i < TILES.length; i++) if (TILES[i][0] === k) return TILES[i][1]; return k; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function gid() { return 'g_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function evenWeights() { var w = {}, n = TILES.length, each = Math.floor(100 / n), left = 100 - each * n; TILES.forEach(function (t, i) { w[t[0]] = each + (i < left ? 1 : 0); }); return w; }

  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!d || typeof d !== 'object') d = {};
    if (!d.main || typeof d.main !== 'object') d.main = { id: 'main', title: '', weights: evenWeights(), progress: 0 };
    d.main.id = 'main'; d.main.accent = GOLD;
    if (!Array.isArray(d.goals)) d.goals = [];
    if (!d.active) d.active = 'main';
    return d;
  }
  var st = load();
  var lastRaw = null; try { lastRaw = localStorage.getItem(KEY); } catch (e) {}
  function save() { try { var j = JSON.stringify(st); localStorage.setItem(KEY, j); lastRaw = j; } catch (e) {} }
  function all() { return [st.main].concat(st.goals); }
  function active() { var a = all(); for (var i = 0; i < a.length; i++) if (a[i].id === st.active) return a[i]; return st.main; }
  function rerender() { tint(); if (typeof window.render === 'function') window.render(); }

  // the room takes the active goal's colour (the main goal turns it gold)
  function tint() {
    var g = active(), el = document.getElementById('eqTint');
    if (!g.title) { if (el) el.style.opacity = '0'; return; }
    if (!el) {
      el = document.createElement('div'); el.id = 'eqTint'; el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;transition:background 1.2s ease,opacity 1.2s ease';
      (document.body || document.documentElement).appendChild(el);
    }
    el.style.opacity = '1';
    el.style.background = 'radial-gradient(60% 42% at 50% 0%,' + g.accent + '26,transparent 70%)';
  }

  /* ---------- the panel on the board ---------- */
  function html() {
    var g = active();
    if (!st.main.title) {
      return '<section class="eq eqEmpty"><div class="eqEyebrow">Your equation</div>'
        + '<div class="eqEmptyRow"><div><div class="eqEmptyTitle">What is all of this for?</div>'
        + '<p class="eqEmptyBody">Set your main goal and weigh how much each tile moves it. Your board then shows what matters most for it.</p></div>'
        + '<button type="button" class="btn btn-primary" data-eq="edit" data-id="main">Set your main goal</button></div></section>';
    }
    var chips = all().filter(function (x) { return x.title; }).map(function (x) {
      return '<button type="button" class="eqChip' + (x.id === g.id ? ' on' : '') + '" data-eq="pick" data-id="' + x.id + '" style="--ga:' + x.accent + '">'
        + (x.id === 'main' ? '★ ' : '') + esc(x.title) + '</button>';
    }).join('') + '<button type="button" class="eqChip eqAdd" data-eq="add" title="Add a goal">+ goal</button>';
    var ws = TILES.map(function (t) { return [t[0], Number(g.weights && g.weights[t[0]]) || 0]; })
      .filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; });
    var bars = ws.map(function (x) {
      return '<div class="eqW"><span class="eqWName">' + esc(tileName(x[0])) + '</span><span class="eqWBar"><i style="width:' + Math.min(100, x[1]) + '%"></i></span><span class="eqWPct">' + x[1] + '%</span></div>';
    }).join('');
    var p = Math.max(0, Math.min(100, Number(g.progress) || 0));
    return '<section class="eq" style="--ga:' + g.accent + '">'
      + '<div class="eqTop"><div class="eqEyebrow">' + (g.id === 'main' ? 'Main goal' : 'Goal') + ' · y</div><div class="eqChips">' + chips + '</div></div>'
      + '<div class="eqBody"><div class="eqLeft"><h2 class="eqTitle">' + esc(g.title) + '</h2>'
      + '<div class="eqProg"><span class="eqProgBar"><i style="width:' + p + '%"></i></span><span class="eqProgPct">' + p + '%</span></div>'
      + '<p class="eqHint">y = Σ w·x — every tile below is an input; its badge is how much it moves this goal.</p>'
      + '<button type="button" class="eqEdit" data-eq="edit" data-id="' + g.id + '">Edit goal & weights</button></div>'
      + '<div class="eqWeights">' + (bars || '<span class="eqHint">No weights yet.</span>') + '</div></div></section>';
  }
  // a tile's weight for the active goal, as a small badge
  function badge(key) {
    var g = active(); if (!g.title) return '';
    var w = Number(g.weights && g.weights[key]) || 0;
    return w > 0 ? '<span class="eqBadge" style="--ga:' + g.accent + '" title="Moves “' + esc(g.title) + '” by ' + w + '%">' + w + '%</span>' : '';
  }

  /* ---------- the editor ---------- */
  var draft = null;
  function openEdit(id) {
    var g = id === 'new' ? { id: gid(), title: '', weights: evenWeights(), progress: 0, accent: ACCENTS[st.goals.length % ACCENTS.length], isNew: true }
      : all().filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    draft = JSON.parse(JSON.stringify(g)); draft.weights = draft.weights || {};
    drawEdit();
  }
  function sum() { return TILES.reduce(function (s, t) { return s + (Number(draft.weights[t[0]]) || 0); }, 0); }
  function drawEdit() {
    var el = document.getElementById('eqModal');
    if (!draft) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'eqModal'; el.className = 'eqVeil'; document.body.appendChild(el); }
    var isMain = draft.id === 'main', s = sum();
    el.innerHTML = '<div class="eqSheet" role="dialog" aria-modal="true" aria-label="Edit goal">'
      + '<div class="eqSheetHead"><span class="eqEyebrow">' + (isMain ? '★ Main goal' : 'Goal') + '</span><button type="button" class="eqX" data-eq="close" aria-label="Close">×</button></div>'
      + '<label class="eqLbl">In one sharp sentence</label>'
      + '<input class="eqIn" data-eqf="title" maxlength="80" placeholder="' + (isMain ? 'e.g. Lean, strong and financially free by 30' : 'e.g. Bench 100 kg') + '" value="' + esc(draft.title) + '" />'
      + '<label class="eqLbl">How far along · <b id="eqPv">' + (Number(draft.progress) || 0) + '%</b></label>'
      + '<input class="eqRange" type="range" min="0" max="100" step="1" data-eqf="progress" value="' + (Number(draft.progress) || 0) + '" />'
      + (isMain ? '' : '<label class="eqLbl">Colour</label><div class="eqSw">' + ACCENTS.map(function (c) { return '<button type="button" class="eqSwB' + (c === draft.accent ? ' on' : '') + '" data-eq="accent" data-c="' + c + '" style="background:' + c + '" aria-label="Colour ' + c + '"></button>'; }).join('') + '</div>')
      + '<label class="eqLbl">How much each tile moves it · <b id="eqSum" class="' + (s === 100 ? '' : 'off') + '">' + s + '%</b> of 100</label>'
      + '<div class="eqGrid">' + TILES.map(function (t) {
        return '<label class="eqTile"><span>' + esc(t[1]) + '</span><input class="eqIn eqNum" type="number" min="0" max="100" step="1" inputmode="numeric" data-eqw="' + t[0] + '" value="' + (Number(draft.weights[t[0]]) || 0) + '" /></label>';
      }).join('') + '</div>'
      + '<div class="eqBtns"><button type="button" class="eqLink" data-eq="even">Spread evenly</button><button type="button" class="eqLink" data-eq="norm">Scale to 100%</button>'
      + (isMain || draft.isNew ? '' : '<button type="button" class="eqLink eqDel" data-eq="del">Delete goal</button>')
      + '<button type="button" class="btn btn-primary eqSave" data-eq="save">Save</button></div></div>';
  }
  function commit() {
    if (!draft) return;
    var t = String(draft.title || '').trim();
    if (!t) { var i = document.querySelector('[data-eqf="title"]'); if (i) i.focus(); return; }
    var g = { id: draft.id, title: t, weights: {}, progress: Math.max(0, Math.min(100, Number(draft.progress) || 0)), accent: draft.id === 'main' ? GOLD : draft.accent };
    TILES.forEach(function (x) { var v = Math.max(0, Math.round(Number(draft.weights[x[0]]) || 0)); if (v) g.weights[x[0]] = v; });
    if (g.id === 'main') st.main = g;
    else { var k = st.goals.findIndex(function (x) { return x.id === g.id; }); if (k >= 0) st.goals[k] = g; else st.goals.push(g); }
    st.active = g.id; draft = null; save(); drawEdit(); rerender();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-eq]');
    if (!b) { if (draft && e.target.id === 'eqModal') { draft = null; drawEdit(); } return; }
    var a = b.getAttribute('data-eq');
    if (a === 'pick') { st.active = b.getAttribute('data-id'); save(); rerender(); }
    else if (a === 'add') openEdit('new');
    else if (a === 'edit') openEdit(b.getAttribute('data-id'));
    else if (a === 'close') { draft = null; drawEdit(); }
    else if (a === 'accent') { draft.accent = b.getAttribute('data-c'); drawEdit(); }
    else if (a === 'even') { draft.weights = evenWeights(); drawEdit(); }
    else if (a === 'norm') {
      var s = sum(); if (s > 0) { var acc = 0, keys = TILES.map(function (t) { return t[0]; }), last = null;
        keys.forEach(function (k) { var v = Math.round((Number(draft.weights[k]) || 0) * 100 / s); draft.weights[k] = v; acc += v; if (v) last = k; });
        if (last && acc !== 100) draft.weights[last] += 100 - acc; }
      drawEdit();
    }
    else if (a === 'del') { if (confirm('Delete the goal “' + draft.title + '”?')) { st.goals = st.goals.filter(function (x) { return x.id !== draft.id; }); if (st.active === draft.id) st.active = 'main'; draft = null; save(); drawEdit(); rerender(); } }
    else if (a === 'save') commit();
  });
  document.addEventListener('input', function (e) {
    var t = e.target; if (!draft) return;
    if (t.dataset.eqf === 'title') draft.title = t.value;
    if (t.dataset.eqf === 'progress') { draft.progress = Number(t.value); var pv = document.getElementById('eqPv'); if (pv) pv.textContent = t.value + '%'; }
    if (t.dataset.eqw) { draft.weights[t.dataset.eqw] = Number(t.value) || 0; var s = sum(), el = document.getElementById('eqSum'); if (el) { el.textContent = s + '%'; el.className = s === 100 ? '' : 'off'; } }
  });
  document.addEventListener('keydown', function (e) {
    if (!draft) return;
    if (e.key === 'Escape') { draft = null; drawEdit(); }
    else if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('eqIn')) { e.preventDefault(); commit(); }
  });
  // picked up when the cloud sync or another tab changes it
  setInterval(function () { try { var r = localStorage.getItem(KEY); if (r && r !== lastRaw && !draft) { lastRaw = r; st = load(); rerender(); } } catch (e) {} }, 3000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tint); else tint();

  window.DashEq = { html: html, badge: badge };
})();
