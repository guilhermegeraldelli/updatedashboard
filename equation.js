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

  /* ---------- the panel on the board: y, the mentor tile ---------- */
  // the template's centre art: six wires feed light into the V chip, the ring pulses
  var VEE_ART = '<div class="vtDisc"></div><svg class="vtArt vtVee" viewBox="0 0 434 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'
    + '<path class="wire" style="stroke:rgba(167,243,208,.2)" d="M216 66 V2"/>'
    + '<path class="wire" style="stroke:rgba(185,163,255,.2)" d="M262 96 H300 V40 H760"/>'
    + '<path class="wire" style="stroke:rgba(232,200,120,.2)" d="M262 140 H320 V192 H760"/>'
    + '<path class="wire" style="stroke:rgba(167,243,208,.2)" d="M190 158 V248"/>'
    + '<path class="wire" style="stroke:rgba(185,163,255,.2)" d="M170 140 H114 V192 H-326"/>'
    + '<path class="wire" style="stroke:rgba(232,200,120,.2)" d="M170 96 H134 V56 H-326"/>'
    + '<g class="feedgrp"><path class="feed" pathLength="100" d="M216 2 V66"/><path class="feed" pathLength="100" d="M760 40 H300 V96 H262"/>'
    + '<path class="feed" pathLength="100" d="M760 192 H320 V140 H262"/><path class="feed" pathLength="100" d="M190 248 V158"/>'
    + '<path class="feed" pathLength="100" d="M-326 192 H114 V140 H170"/><path class="feed" pathLength="100" d="M-326 56 H134 V96 H170"/></g>'
    + '<rect class="chip" x="170" y="66" width="92" height="92" rx="24"/>'
    + '<g class="ringgrp"><rect class="ring-soft" x="170" y="66" width="92" height="92" rx="24"/><rect class="ring-line" x="170" y="66" width="92" height="92" rx="24"/></g>'
    + '<g class="vgrp"><path class="v-base" d="M201 96 L216 129 L231 96"/><path class="vm" d="M201 96 L216 129 L231 96"/></g>'
    + '</svg><div class="vtScrim"></div>';

  function html() {
    var g = active();
    if (!st.main.title) {
      return '<section class="eq vtTile eqEmpty">' + VEE_ART
        + '<div class="eqIn2"><div class="eqEyebrow">Your equation · y</div>'
        + '<h2 class="eqTitle">What is all of this for?</h2>'
        + '<p class="eqEmptyBody">Set your main goal and weigh how much each tile moves it. Every tile below becomes an input.</p>'
        + '<button type="button" class="btn btn-primary eqCta" data-eq="edit" data-id="main">Set your main goal</button></div></section>';
    }
    var chips = all().filter(function (x) { return x.title; }).map(function (x) {
      return '<button type="button" class="eqChip' + (x.id === g.id ? ' on' : '') + '" data-eq="pick" data-id="' + x.id + '" style="--ga:' + x.accent + '">'
        + (x.id === 'main' ? '★ ' : '') + esc(x.title) + '</button>';
    }).join('') + '<button type="button" class="eqChip eqAdd" data-eq="add" title="Add a goal">+ goal</button>';
    var p = Math.max(0, Math.min(100, Number(g.progress) || 0));
    return '<div class="eqChips">' + chips + '</div>'
      + '<section class="eq vtTile" style="--ga:' + g.accent + '">' + VEE_ART
      + '<div class="eqIn2"><div class="eqEyebrow">' + (g.id === 'main' ? '★ Main goal' : 'Goal') + ' · y</div>'
      + '<h2 class="eqTitle">' + esc(g.title) + '</h2>'
      + '<div class="eqProg"><span class="eqProgBar"><i style="width:' + p + '%"></i></span><span class="eqProgPct">' + p + '%</span></div>'
      + '<button type="button" class="eqEdit" data-eq="edit" data-id="' + g.id + '">Edit goal & weights</button></div>'
      + '<span class="eqKicker">Every tile is an input · y = Σ w·x</span></section>';
  }
  // a tile's share of the active goal: a big number that rolls to its value
  function badge(key) {
    var g = active(); if (!g.title) return '';
    var w = Number(g.weights && g.weights[key]) || 0;
    return '<span class="eqBig" data-wt="' + esc(key) + '" data-v="' + w + '" style="--ga:' + g.accent + '" title="Moves “' + esc(g.title) + '” by ' + w + '%">' + (key in shown ? shown[key] : w) + '%</span>';
  }
  var shown = {};

  // the template's tile art: a line drawing per tile with a living orb on it
  var ORB = '<g class="orb"><circle class="glow" r="10"/><circle class="node" r="3.4"/></g>';
  var ART = {
    'gym.html': { orb: 'wander', svg: '<svg class="vtArt art" viewBox="0 0 658 118"><path class="mot" d="M44 66 L180 54 L300 60 L440 37 L530 45 L616 27"/>' + ORB + '</svg>' },
    'fitband.html': { orb: 'wander', svg: '<svg class="vtArt art" viewBox="0 0 434 118"><path class="mot" d="M40 58 Q120 34 200 58 T380 58"/><path class="motd" d="M40 80 Q120 56 200 80 T380 80"/>' + ORB + '</svg>' },
    'peak.html': { orb: 'still', roam: 'ring', pt: '105,125', svg: '<svg class="vtArt art" viewBox="45 65 120 120"><circle class="mot" cx="105" cy="125" r="40"/><g class="orb"><circle class="glow" r="12"/><circle class="node" r="3.4"/></g></svg>' },
    'mentor.html': { orb: 'wander', svg: '<svg class="vtArt art" viewBox="0 0 434 118"><path class="motd" d="M96 46 H338"/><path class="motd" d="M96 72 H338"/>' + ORB + '</svg>' },
    'finance.html': { orb: 'hop', fin: true, svg: '<svg class="vtArt art" viewBox="0 0 434 118"><g style="opacity:.8"><line class="mot" x1="190" y1="50" x2="190" y2="88"/><rect class="candle" x="184" y="58" width="12" height="20" rx="2"/><line class="mot" x1="252" y1="44" x2="252" y2="84"/><rect class="candle" x="246" y="51" width="12" height="23" rx="2"/><line class="mot" x1="314" y1="36" x2="314" y2="78"/><rect class="candle" x="308" y="43" width="12" height="25" rx="2"/><line class="mot" x1="376" y1="26" x2="376" y2="70"/><rect class="candle" x="370" y="33" width="12" height="27" rx="2"/></g><g class="orb"><circle class="glow" r="9"/><circle class="node" r="3.4"/></g></svg>' },
    'creator.html': { orb: 'still', roam: 'spoke', pt: '105,112', svg: '<svg class="vtArt art" viewBox="45 41 120 120"><g style="opacity:.65"><line class="motd" x1="105" y1="112" x2="105" y2="68"/><line class="motd" x1="105" y1="112" x2="145" y2="90"/><line class="motd" x1="105" y1="112" x2="145" y2="134"/><line class="motd" x1="105" y1="112" x2="65" y2="134"/><line class="motd" x1="105" y1="112" x2="65" y2="90"/></g>' + ORB + '</svg>' },
    'goals.html': { orb: 'wander', svg: '<svg class="vtArt art" viewBox="0 0 210 118"><path class="mot" d="M38 47 L74 47 L89 27 L104 70 L119 47 L172 47"/><g class="orb"><circle class="glow" r="8"/><circle class="node" r="3.2"/></g></svg>' }
  };
  // attributes + layers for a hub card
  function art(key) {
    var a = ART[key]; if (!a) return { attrs: '', html: '' };
    return {
      attrs: ' data-orb="' + a.orb + '"' + (a.roam ? ' data-roam="' + a.roam + '"' : '') + (a.pt ? ' data-pt="' + a.pt + '"' : ''),
      cls: a.fin ? ' fin' : '',
      html: '<span class="vtAurora" aria-hidden="true"></span>' + a.svg + '<span class="vtShade" aria-hidden="true"></span>'
    };
  }

  // after the hub renders: bring the art to life and roll the weights
  var stopAnim = null;
  function after(changed) {
    var root = document.getElementById('app'); if (!root) return;
    if (!document.getElementById('vtDefs')) {
      var d = document.createElement('div'); d.id = 'vtDefs'; d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
      d.innerHTML = '<svg width="0" height="0" aria-hidden="true"><defs>'
        + '<radialGradient id="vEndpt"><stop offset="0" stop-color="#A7F3D0" stop-opacity=".9"/><stop offset=".45" stop-color="#6EE7B7" stop-opacity=".35"/><stop offset="1" stop-color="#6EE7B7" stop-opacity="0"/></radialGradient>'
        + '<radialGradient id="vEndptA"><stop offset="0" stop-color="#FFD9B0" stop-opacity=".9"/><stop offset=".45" stop-color="#E8964A" stop-opacity=".35"/><stop offset="1" stop-color="#E8964A" stop-opacity="0"/></radialGradient>'
        + '</defs></svg>';
      document.body.appendChild(d);
    }
    if (changed && window.VeeTiles) {
      if (stopAnim) { try { stopAnim(); } catch (e) {} }
      try { stopAnim = window.VeeTiles.initVeeTiles(root, { score: null, showNumber: false }); } catch (e) { stopAnim = null; }
    }
    root.querySelectorAll('[data-wt]').forEach(function (el) {
      var key = el.getAttribute('data-wt'), to = Number(el.getAttribute('data-v')) || 0;
      var from = key in shown ? shown[key] : to; shown[key] = to;
      if (from === to) { el.textContent = to + '%'; return; }
      var t0 = performance.now();
      (function tick(t) { var p = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (to - from) * e) + '%'; if (p < 1) requestAnimationFrame(tick); })(t0);
    });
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

  window.DashEq = { html: html, badge: badge, art: art, after: after };
})();
