/* ============================================================
 * home-edit.js — the Home page's edit mode and "Customise" panel,
 * brought over from the Vitality base dashboard.
 *
 * Edit mode (the Edit pill above the tiles):
 *   - tiles wobble like an iPhone home screen; drag one to move it
 *     (mouse or finger; the page scrolls when you drag near the top/bottom)
 *   - ⤢ steps a tile through the base sizes (S 1x1, M 2x1, T 1x2, L 2x2, XL 3x1, Full 4x1)
 *   - ✕ hides a tile; hidden tiles come back from the "+ name" chips
 *   - Reset layout puts every tile back where the code has it
 *   Saved in 'dash_layout_v1' = { order: [id], hidden: [id], size: { id: 's' | 'w' } }
 *
 * Customise (the brush pill): the background (the night-sky world in a
 * colour of your choice, with or without mountains / particles, a gradient,
 * or a solid colour), the greeting line, its size, the date and the crystal.
 *   Saved in 'dash_chrome_v1'. bg.js reads the same key, so every page gets
 *   the same background.
 *
 * Both keys ride in db.js's device snapshot, so they follow you to other devices.
 * index.html calls DashHome.arrange() / barHtml() / greet() from its render().
 * ============================================================ */
(function () {
  'use strict';
  if (window.DashHome) return;

  var LAYOUT_KEY = 'dash_layout_v1';
  // tile sizes, as in the Vitality base: s 1x1, m 2x1, tall 1x2, big 2x2, hero 3x1, band 4x1
  var SIZES = ['s', 'm', 'tall', 'big', 'hero', 'band'];
  var SIZE_NAMES = { s: 'Small', m: 'Wide', tall: 'Tall', big: 'Big', hero: 'Hero', band: 'Full width' };
  var SIZE_SHORT = { s: 'S', m: 'M', tall: 'T', big: 'L', hero: 'XL', band: 'Full' };
  var CHROME_KEY = 'dash_chrome_v1';

  /* ---------------- storage ---------------- */
  function readJson(k) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function writeJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function obj(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function strList(v) { return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }) : []; }

  function readLayout() {
    var o = obj(readJson(LAYOUT_KEY));
    var size = {}; var s = obj(o.size);
    Object.keys(s).forEach(function (k) {
      var v = s[k] === 'w' ? 'm' : s[k];   // 'w' = the first version's "wide"
      if (SIZES.indexOf(v) >= 0) size[k] = v;
    });
    return { order: strList(o.order), hidden: strList(o.hidden), size: size };
  }
  function saveLayout(l) { writeJson(LAYOUT_KEY, l); }

  // The Vitality look: time-of-day greeting with your name, the date, the crystal.
  var DEFAULT_CHROME = {
    background: { mode: 'world', accent: '#6EE7B7', particles: true, mountains: true, c1: '#0b1f17', c2: '#040608', angle: 160, color: '#000000' },
    greeting: { mode: 'time', text: '', showName: true, scale: 1 },
    date: { show: true, format: 'full' },
    gem: { show: true }
  };
  var WORLD_ACCENTS = [
    { name: 'Mint', hex: '#6EE7B7' }, { name: 'Azure', hex: '#6EA8FF' }, { name: 'Ice', hex: '#CFE9FF' },
    { name: 'Amber', hex: '#F5B044' }, { name: 'Violet', hex: '#B794F6' }, { name: 'Rose', hex: '#F49AC2' }
  ];
  var GRADIENTS = [
    { name: 'Forest', c1: '#0b1f17', c2: '#040608', angle: 160 },
    { name: 'Deep sea', c1: '#0a1722', c2: '#040810', angle: 165 },
    { name: 'Dusk', c1: '#1a1124', c2: '#070410', angle: 155 },
    { name: 'Ember', c1: '#241405', c2: '#0c0604', angle: 150 },
    { name: 'Slate', c1: '#10161c', c2: '#060809', angle: 170 }
  ];
  var SOLIDS = [
    { name: 'Black', hex: '#000000' }, { name: 'Ink', hex: '#07090c' }, { name: 'Forest', hex: '#06100c' },
    { name: 'Navy', hex: '#060a14' }, { name: 'Plum', hex: '#0d0712' }, { name: 'Ember', hex: '#100804' }
  ];

  function readChrome() {
    var o = obj(readJson(CHROME_KEY)), d = DEFAULT_CHROME;
    if (o.greeting && o.greeting.mode === 'auto') o.greeting.mode = 'time';   // the first version's default
    return {
      background: Object.assign({}, d.background, obj(o.background)),
      greeting: Object.assign({}, d.greeting, obj(o.greeting)),
      date: Object.assign({}, d.date, obj(o.date)),
      gem: Object.assign({}, d.gem, obj(o.gem))
    };
  }
  function saveChrome(c) {
    writeJson(CHROME_KEY, c);
    if (window.DashBg && window.DashBg.apply) window.DashBg.apply(c.background);
  }

  /* ---------------- state ---------------- */
  var editing = false;
  var panelOpen = false;
  var fadeIn = false;   // the panel fades in when it opens, not on every change inside it
  var lastItems = [];   // the tiles the hub handed us on its last render: [{ id, name, size }]

  function rerender() { if (typeof window.render === 'function') window.render(); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------------- the tiles ----------------
   * items: [{ id, name, html, size }] in the code's order (size = its default).
   * Returns the tiles' HTML in your order, minus hidden ones, with your sizes. */
  function arrange(items) {
    lastItems = items.map(function (t) { return { id: t.id, name: t.name, size: t.size || 's' }; });
    var L = readLayout();
    var byId = {}; items.forEach(function (t) { byId[t.id] = t; });
    var seen = {}, list = [];
    L.order.forEach(function (id) { if (byId[id] && !seen[id]) { seen[id] = 1; list.push(byId[id]); } });
    // tiles that are new in the code (or never moved) slot in after the tile
    // that comes before them in the code's order
    items.forEach(function (t, i) {
      if (seen[t.id]) return;
      seen[t.id] = 1;
      var at = 0;
      for (var j = i - 1; j >= 0; j--) { var k = list.indexOf(byId[items[j].id]); if (k >= 0) { at = k + 1; break; } }
      list.splice(at, 0, t);
    });
    return list.filter(function (t) { return L.hidden.indexOf(t.id) < 0; }).map(function (t) {
      var sz = L.size[t.id] || t.size || 's';
      var cls = ' sz-' + sz;
      var nextSz = SIZES[(SIZES.indexOf(sz) + 1) % SIZES.length];
      var ctl = editing
        ? '<span class="dhCtl">'
          + '<button type="button" class="dhBtn dhX" data-dh="hide" data-id="' + esc(t.id) + '" aria-label="Hide ' + esc(t.name) + '" title="Hide">✕</button>'
          + '<button type="button" class="dhBtn dhSz" data-dh="size" data-id="' + esc(t.id) + '" title="Size: ' + SIZE_NAMES[sz] + ' · tap for ' + SIZE_NAMES[nextSz] + '" aria-label="Size: ' + SIZE_NAMES[sz] + '">⤢ ' + SIZE_SHORT[sz] + '</button>'
          + '</span>'
        : '';
      // tag the tile's opening element: its id, size class, and (when editing) the controls
      var h = t.html, end = h.indexOf('>');
      var open = h.slice(0, end), rest = h.slice(end + 1);
      open = open.replace(/class="([^"]*)"/, function (m, c) { return 'class="' + c + cls + '"'; });
      return open + ' data-tid="' + esc(t.id) + '">' + ctl + rest;
    }).join('');
  }

  /* The row above the tiles: Customise + Edit, and in edit mode the hidden tiles. */
  function barHtml() {
    var L = readLayout();
    var brush = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg>';
    if (!editing) {
      return '<div class="dhBar">'
        + '<button type="button" class="dhPill" data-dh="customise">' + brush + '<span>Customise</span></button>'
        + '<button type="button" class="dhPill" data-dh="edit">Edit</button>'
        + '</div>';
    }
    var names = {}; lastItems.forEach(function (t) { names[t.id] = t.name; });
    var hidden = L.hidden.filter(function (id) { return names[id]; });
    var changed = L.order.length || L.hidden.length || Object.keys(L.size).length;
    return '<div class="dhBar dhBarOn">'
      + '<span class="dhHint">Drag to move · ⤢ size · ✕ hide</span>'
      + (hidden.length ? '<span class="dhHidden">' + hidden.map(function (id) {
          return '<button type="button" class="dhChip" data-dh="show" data-id="' + esc(id) + '">+ <span>' + esc(names[id]) + '</span></button>';
        }).join('') + '</span>' : '')
      + (changed ? '<button type="button" class="dhPill dhGhost" data-dh="reset">Reset layout</button>' : '')
      + '<button type="button" class="dhPill dhDone" data-dh="done">Done</button>'
      + '</div>';
  }

  function setEditing(on) {
    editing = !!on;
    document.documentElement.classList.toggle('dh-editing', editing);
    rerender();
  }

  /* ---------------- header pieces ---------------- */
  // The big greeting: { word, name } — "Good afternoon" + your first name
  // (time of day), "Welcome back" + name, or your own words. name is '' when hidden.
  function greet(name) {
    var g = readChrome().greeting, pt = window.dashLang === 'pt';
    var showName = g.showName !== false && !!name;
    if (g.mode === 'custom' && String(g.text || '').trim()) {
      var t = String(g.text).trim();
      return { word: t, name: showName && t.toLowerCase().indexOf(name.toLowerCase()) < 0 ? name : '' };
    }
    if (g.mode === 'welcome') return { word: pt ? 'Bem-vindo de volta' : 'Welcome back', name: showName ? name : '' };
    var h = new Date().getHours();
    var w = h < 12 ? (pt ? 'Bom dia' : 'Good morning') : h < 18 ? (pt ? 'Boa tarde' : 'Good afternoon') : (pt ? 'Boa noite' : 'Good evening');
    return { word: w, name: showName ? name : '' };
  }
  function dateText() {
    var d = readChrome().date; if (!d.show) return '';
    var pt = window.dashLang === 'pt', now = new Date();
    return d.format === 'short'
      ? now.toLocaleDateString(pt ? 'pt-BR' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      : now.toLocaleDateString(pt ? 'pt-BR' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  }
  function titleScale() { var s = Number(readChrome().greeting.scale); return isFinite(s) && s > 0 ? Math.min(1.4, Math.max(0.7, s)) : 1; }
  function showGem() { return readChrome().gem.show !== false; }

  /* ---------------- the Customise panel ---------------- */
  function seg(group, value, opts) {
    return '<div class="dhSeg">' + opts.map(function (o) {
      return '<button type="button" class="dhSegBtn' + (o[0] === value ? ' on' : '') + '" data-dhc="' + group + '" data-v="' + o[0] + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  }
  function toggle(key, on, label) {
    return '<button type="button" class="dhToggle' + (on ? ' on' : '') + '" data-dhc="' + key + '" role="switch" aria-checked="' + (on ? 'true' : 'false') + '"><span class="dhKnob"></span><span>' + label + '</span></button>';
  }
  function panelHtml() {
    var c = readChrome(), b = c.background, g = c.greeting;
    var bgBody = '';
    if (b.mode === 'world') {
      bgBody = '<div class="dhSwatches">' + WORLD_ACCENTS.map(function (a) {
          return '<button type="button" class="dhSw' + (a.hex.toLowerCase() === String(b.accent).toLowerCase() ? ' on' : '') + '" data-dhc="accent" data-v="' + a.hex + '" title="' + a.name + '" aria-label="' + a.name + '" style="background:' + a.hex + '"></button>';
        }).join('') + '</div>'
        + '<div class="dhRow">' + toggle('mountains', b.mountains !== false, 'Mountains') + toggle('particles', b.particles !== false, 'Particles') + '</div>';
    } else if (b.mode === 'gradient') {
      bgBody = '<div class="dhSwatches">' + GRADIENTS.map(function (p) {
        var on = p.c1 === b.c1 && p.c2 === b.c2;
        return '<button type="button" class="dhSw dhSwWide' + (on ? ' on' : '') + '" data-dhc="gradient" data-v="' + p.name + '" title="' + p.name + '" style="background:linear-gradient(' + p.angle + 'deg,' + p.c1 + ',' + p.c2 + ')"><span>' + p.name + '</span></button>';
      }).join('') + '</div>';
    } else {
      bgBody = '<div class="dhSwatches">' + SOLIDS.map(function (s) {
        return '<button type="button" class="dhSw' + (s.hex === b.color ? ' on' : '') + '" data-dhc="solid" data-v="' + s.hex + '" title="' + s.name + '" aria-label="' + s.name + '" style="background:' + s.hex + '"></button>';
      }).join('') + '</div>';
    }
    return '<div class="dhOverlay' + (fadeIn ? ' dhIn' : '') + '" data-dhc="close-bg" role="dialog" aria-modal="true" aria-label="Customise">'
      + '<div class="dhPanel">'
      + '<div class="dhPanelHead"><span class="dhPanelTitle">Customise</span>'
      + '<button type="button" class="dhClose" data-dhc="close" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg></button></div>'
      + '<div class="dhPanelBody">'
      + '<div class="dhLabel">Background</div>'
      + seg('bgmode', b.mode, [['world', 'World'], ['gradient', 'Gradient'], ['solid', 'Solid']])
      + bgBody
      + '<div class="dhLabel">Greeting</div>'
      + seg('greet', g.mode, [['time', 'Time of day'], ['welcome', 'Welcome back'], ['custom', 'Your own']])
      + (g.mode === 'custom' ? '<input class="dhInput" type="text" maxlength="80" data-dhi="text" placeholder="Write your greeting" value="' + esc(g.text) + '" />' : '')
      + '<div class="dhRow">' + toggle('showName', g.showName !== false, 'Show my name') + '</div>'
      + '<div class="dhLabel">Greeting size</div>'
      + '<input class="dhRange" type="range" min="0.7" max="1.4" step="0.05" data-dhi="scale" value="' + titleScale() + '" aria-label="Greeting size" />'
      + '<div class="dhLabel">Header</div>'
      + '<div class="dhRow">' + toggle('date', c.date.show, 'Show the date') + toggle('gem', c.gem.show !== false, 'Show the crystal') + '</div>'
      + (c.date.show ? seg('datefmt', c.date.format, [['full', 'Wednesday, December 16'], ['short', 'Wed, Dec 16']]) : '')
      + '</div>'
      + '<div class="dhPanelFoot"><button type="button" class="dhPill dhGhost" data-dhc="reset">Reset to default</button>'
      + '<button type="button" class="dhPill dhDone" data-dhc="close">Done</button></div>'
      + '</div></div>';
  }
  function renderPanel() {
    var root = document.getElementById('dhPanelRoot');
    if (!root) { root = document.createElement('div'); root.id = 'dhPanelRoot'; document.body.appendChild(root); }
    root.innerHTML = panelOpen ? panelHtml() : '';
    fadeIn = false;
    document.documentElement.classList.toggle('dh-panel-open', panelOpen);
  }
  function openPanel() { if (editing) { editing = false; document.documentElement.classList.remove('dh-editing'); rerender(); } panelOpen = true; fadeIn = true; renderPanel(); }
  function closePanel() { panelOpen = false; renderPanel(); }

  function updChrome(fn, panelToo) {
    var c = readChrome(); fn(c); saveChrome(c);
    rerender();
    if (panelToo !== false) renderPanel();
  }

  /* ---------------- clicks ---------------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dh]');
    if (b) {
      e.preventDefault(); e.stopPropagation();
      var act = b.getAttribute('data-dh'), id = b.getAttribute('data-id');
      var L = readLayout();
      if (act === 'edit') return setEditing(true);
      if (act === 'done') return setEditing(false);
      if (act === 'customise') return openPanel();
      if (act === 'hide') { if (L.hidden.indexOf(id) < 0) L.hidden.push(id); saveLayout(L); return rerender(); }
      if (act === 'show') { L.hidden = L.hidden.filter(function (x) { return x !== id; }); saveLayout(L); return rerender(); }
      if (act === 'size') {
        var t = lastItems.filter(function (x) { return x.id === id; })[0]; if (!t) return;
        var cur = L.size[id] || t.size;
        var next = SIZES[(SIZES.indexOf(cur) + 1) % SIZES.length];
        if (next === t.size) delete L.size[id]; else L.size[id] = next;
        saveLayout(L); return rerender();
      }
      if (act === 'reset') {
        if (!confirm(window.dashTr ? window.dashTr('Put every tile back in its original place and size, and show the hidden ones?') : 'Put every tile back in its original place and size, and show the hidden ones?')) return;
        try { localStorage.removeItem(LAYOUT_KEY); } catch (er) {}
        return rerender();
      }
      return;
    }
    // while editing, a tap on a tile never opens it
    if (editing && e.target.closest('.vgrid [data-tid]')) { e.preventDefault(); e.stopPropagation(); return; }

    var c = e.target.closest('[data-dhc]');
    if (!c) return;
    var k = c.getAttribute('data-dhc'), v = c.getAttribute('data-v');
    if (k === 'close-bg') { if (e.target === c) closePanel(); return; }
    if (k === 'close') return closePanel();
    if (k === 'reset') {
      try { localStorage.removeItem(CHROME_KEY); } catch (er) {}
      if (window.DashBg && window.DashBg.apply) window.DashBg.apply(DEFAULT_CHROME.background);
      rerender(); return renderPanel();
    }
    if (k === 'bgmode') return updChrome(function (x) { x.background.mode = v; });
    if (k === 'accent') return updChrome(function (x) { x.background.accent = v; });
    if (k === 'mountains') return updChrome(function (x) { x.background.mountains = x.background.mountains === false; });
    if (k === 'particles') return updChrome(function (x) { x.background.particles = x.background.particles === false; });
    if (k === 'gradient') return updChrome(function (x) { var p = GRADIENTS.filter(function (g) { return g.name === v; })[0]; if (p) { x.background.c1 = p.c1; x.background.c2 = p.c2; x.background.angle = p.angle; } });
    if (k === 'solid') return updChrome(function (x) { x.background.color = v; });
    if (k === 'greet') return updChrome(function (x) { x.greeting.mode = v; });
    if (k === 'showName') return updChrome(function (x) { x.greeting.showName = x.greeting.showName === false; });
    if (k === 'date') return updChrome(function (x) { x.date.show = !x.date.show; });
    if (k === 'datefmt') return updChrome(function (x) { x.date.format = v; });
    if (k === 'gem') return updChrome(function (x) { x.gem.show = x.gem.show === false; });
  }, true);

  document.addEventListener('input', function (e) {
    var t = e.target; if (!t || !t.getAttribute) return;
    var k = t.getAttribute('data-dhi'); if (!k) return;
    if (k === 'text') updChrome(function (x) { x.greeting.text = t.value; }, false);
    if (k === 'scale') updChrome(function (x) { x.greeting.scale = Number(t.value); }, false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (panelOpen) closePanel(); else if (editing && !drag) setEditing(false);
  });

  /* ---------------- drag to reorder (mouse + touch, via pointer events) ---------------- */
  var drag = null;
  function setT(el, v) { if (v) el.style.setProperty('transform', v, 'important'); else el.style.removeProperty('transform'); }
  function place(d, x, y) {
    setT(d.el, '');
    var r = d.el.getBoundingClientRect();
    setT(d.el, 'translate(' + (x - d.gx - r.left) + 'px,' + (y - d.gy - r.top) + 'px) scale(1.035)');
  }
  document.addEventListener('pointerdown', function (e) {
    if (!editing || drag || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.target.closest('.dhCtl')) return;
    var el = e.target.closest('.vgrid [data-tid]'); if (!el) return;
    e.preventDefault();
    drag = { el: el, id: el.getAttribute('data-tid'), sx: e.clientX, sy: e.clientY, on: false, pid: e.pointerId };
    try { el.setPointerCapture(e.pointerId); } catch (er) {}
  });
  document.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.pid) return;
    var d = drag;
    if (!d.on) {
      if (Math.abs(e.clientX - d.sx) + Math.abs(e.clientY - d.sy) < 7) return;
      var r = d.el.getBoundingClientRect();
      d.gx = d.sx - r.left; d.gy = d.sy - r.top; d.on = true;
      d.el.classList.add('dhDragging');
      d.el.parentNode.classList.add('dhDragActive');
    }
    e.preventDefault();
    var bento = d.el.parentNode;
    var sibs = Array.prototype.filter.call(bento.children, function (c) { return c !== d.el && c.hasAttribute('data-tid'); });
    for (var i = 0; i < sibs.length; i++) {
      var s = sibs[i], sr = s.getBoundingClientRect();
      if (e.clientX >= sr.left && e.clientX <= sr.right && e.clientY >= sr.top && e.clientY <= sr.bottom) {
        var all = Array.prototype.slice.call(bento.children);
        if (all.indexOf(d.el) < all.indexOf(s)) bento.insertBefore(d.el, s.nextSibling); else bento.insertBefore(d.el, s);
        break;
      }
    }
    place(d, e.clientX, e.clientY);
    // near the top / bottom of the screen: scroll so far-away places are reachable
    var edge = 70;
    if (e.clientY < edge) window.scrollBy(0, -Math.ceil((edge - e.clientY) / 4));
    else if (e.clientY > innerHeight - edge) window.scrollBy(0, Math.ceil((e.clientY - innerHeight + edge) / 4));
  }, { passive: false });
  function endDrag(e, cancel) {
    if (!drag || (e && e.pointerId !== drag.pid)) return;
    var d = drag; drag = null;
    if (!d.on) return;
    var bento = d.el.parentNode;
    d.el.classList.remove('dhDragging');
    if (bento) bento.classList.remove('dhDragActive');
    setT(d.el, '');
    if (!cancel && bento) {
      var L = readLayout();
      var shownOrder = Array.prototype.map.call(bento.querySelectorAll(':scope > [data-tid]'), function (c) { return c.getAttribute('data-tid'); });
      // hidden tiles keep their place in the saved order, after the shown ones
      var rest = (L.order.length ? L.order : lastItems.map(function (t) { return t.id; })).filter(function (id) { return shownOrder.indexOf(id) < 0; });
      L.order = shownOrder.concat(rest);
      saveLayout(L);
    }
    // swallow the click the browser fires after a drag
    var swallow = function (ev) { ev.preventDefault(); ev.stopPropagation(); };
    document.addEventListener('click', swallow, true);
    setTimeout(function () { document.removeEventListener('click', swallow, true); }, 0);
    rerender();
  }
  document.addEventListener('pointerup', function (e) { endDrag(e, false); });
  document.addEventListener('pointercancel', function (e) { endDrag(e, true); });

  /* ---------------- styles ---------------- */
  var css = ''
    // the row above the tiles
    + '.dhBar{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin:6px 0 12px}'
    + '.dhBarOn{justify-content:flex-start}'
    + '.dhBarOn .dhDone{margin-left:auto}'
    + '.dhPill{display:inline-flex;align-items:center;gap:7px;font:600 12px/1 Inter,-apple-system,sans-serif;color:rgba(255,255,255,.62);background:transparent;border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:8px 15px;cursor:pointer;transition:color .2s,border-color .2s,background .2s;-webkit-tap-highlight-color:transparent}'
    + '.dhPill:hover{color:#fff;border-color:rgba(110,231,183,.4)}'
    + '.dhPill.dhDone{background:#6EE7B7;color:#042a1c;border-color:transparent}'
    + '.dhPill.dhDone:hover{background:#86efc5;color:#042a1c}'
    + '.dhHint{font:500 10.5px/1.4 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:rgba(110,231,183,.8)}'
    + '.dhHidden{display:flex;gap:6px;flex-wrap:wrap}'
    + '.dhChip{font:500 11px/1 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.04em;color:#fff;background:rgba(110,231,183,.08);border:1px dashed rgba(110,231,183,.45);border-radius:999px;padding:7px 11px;cursor:pointer}'
    + '.dhChip:hover{background:rgba(110,231,183,.18)}'
    // edit mode: the iPhone home-screen wobble
    + 'html.dh-editing .vgrid > [data-tid]{opacity:1!important;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;transform-origin:50% 10%;animation:dhJiggle .62s cubic-bezier(.4,0,.2,1) infinite!important}'
    + 'html.dh-editing .vgrid > [data-tid]:nth-child(2n){animation-delay:-.18s!important;animation-duration:.66s!important}'
    + 'html.dh-editing .vgrid > [data-tid]:nth-child(3n){animation-delay:-.31s!important;animation-duration:.58s!important}'
    + 'html.dh-editing .vgrid > [data-tid]:nth-child(4n){animation-delay:-.09s!important;animation-duration:.7s!important}'
    + 'html.dh-editing .vgrid > [data-tid]:hover{transform:none!important}'
    + 'html.dh-editing .vgrid .hit{pointer-events:none!important}'
    + '@keyframes dhJiggle{0%,100%{transform:rotate(-.6deg)}50%{transform:rotate(.6deg)}}'
    + '@media (prefers-reduced-motion:reduce){html.dh-editing .vgrid > [data-tid]{animation:none!important}}'
    // while one is lifted: it floats above, the others settle and dim
    + '.vgrid.dhDragActive > [data-tid]{animation:none!important}'
    + '.vgrid.dhDragActive > [data-tid]:not(.dhDragging){opacity:.55!important;filter:saturate(.85) brightness(.9);transition:opacity .2s,filter .2s}'
    + '.vgrid > .dhDragging{z-index:50!important;cursor:grabbing!important;transition:none!important;border-color:#6EE7B7!important;box-shadow:0 0 0 1px #6EE7B7,0 32px 66px -14px rgba(0,0,0,.82)!important}'
    // the ✕ and ⤢ buttons on each tile
    + '.vgrid .dhCtl{position:absolute!important;top:9px;left:9px;z-index:8;display:flex;gap:6px;pointer-events:auto!important}'
    + '.vgrid .dhBtn{pointer-events:auto;width:28px;height:28px;border-radius:999px;display:grid;place-items:center;font-size:13px;line-height:1;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}'
    + '.vgrid .dhX{border:1px solid rgba(255,107,107,.5);background:rgba(20,6,6,.88);color:#ff6b6b}'
    + '.vgrid .dhSz{width:auto;padding:0 9px;border:1px solid rgba(110,231,183,.45);background:rgba(4,20,14,.88);color:#6EE7B7;font:600 11px/1 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.04em}'
    + 'html.dh-editing .vgrid .index{visibility:hidden}'
    // the Customise panel
    + '.dhOverlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}'
    + '.dhOverlay.dhIn{animation:dhFade .2s ease}'
    + '@keyframes dhFade{from{opacity:0}to{opacity:1}}'
    + '.dhPanel{width:min(480px,100%);max-height:calc(100vh - 40px);display:flex;flex-direction:column;background:rgba(10,14,12,.96);border:1px solid rgba(255,255,255,.09);border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.6);color:#fff;font-family:Inter,-apple-system,sans-serif;overflow:hidden}'
    + '.dhPanelHead{display:flex;align-items:center;justify-content:space-between;padding:16px 20px 12px;border-bottom:1px solid rgba(255,255,255,.07)}'
    + '.dhPanelTitle{font-family:"Instrument Serif",Georgia,serif;font-style:italic;font-size:26px;line-height:1}'
    + '.dhClose{background:transparent;border:0;color:rgba(255,255,255,.55);cursor:pointer;padding:4px;display:flex}'
    + '.dhClose:hover{color:#fff}'
    + '.dhPanelBody{padding:6px 20px 18px;overflow-y:auto}'
    + '.dhPanelFoot{display:flex;justify-content:space-between;gap:10px;padding:12px 20px 16px;border-top:1px solid rgba(255,255,255,.07)}'
    + '.dhLabel{font:500 10px/1 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.16em;text-transform:uppercase;color:#6EE7B7;margin:18px 0 9px}'
    + '.dhSeg{display:flex;gap:3px;padding:3px;border:1px solid rgba(255,255,255,.09);border-radius:999px;flex-wrap:wrap}'
    + '.dhSegBtn{flex:1;font:600 12px/1 Inter,-apple-system,sans-serif;color:rgba(255,255,255,.55);background:transparent;border:0;border-radius:999px;padding:8px 10px;cursor:pointer;white-space:nowrap}'
    + '.dhSegBtn.on{background:rgba(110,231,183,.14);color:#fff;box-shadow:inset 0 0 0 1px rgba(110,231,183,.4)}'
    + '.dhSwatches{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px}'
    + '.dhSw{width:34px;height:34px;border-radius:999px;border:1px solid rgba(255,255,255,.18);cursor:pointer;padding:0;position:relative}'
    + '.dhSw.on{box-shadow:0 0 0 2px #0a0e0c,0 0 0 4px #6EE7B7}'
    + '.dhSwWide{width:auto;min-width:78px;height:38px;border-radius:12px;padding:0 10px;color:rgba(255,255,255,.85);font:500 11px/1 Inter,-apple-system,sans-serif}'
    + '.dhRow{display:flex;gap:16px;flex-wrap:wrap;margin-top:12px}'
    + '.dhToggle{display:inline-flex;align-items:center;gap:9px;background:transparent;border:0;color:rgba(255,255,255,.8);font:500 13px/1 Inter,-apple-system,sans-serif;cursor:pointer;padding:2px 0}'
    + '.dhKnob{width:34px;height:20px;border-radius:999px;background:rgba(255,255,255,.12);position:relative;transition:background .2s;flex:none}'
    + '.dhKnob::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s}'
    + '.dhToggle.on .dhKnob{background:#6EE7B7}'
    + '.dhToggle.on .dhKnob::after{transform:translateX(14px);background:#042a1c}'
    + '.dhInput{width:100%;box-sizing:border-box;margin-top:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);border-radius:10px;color:#fff;font:400 14px/1.3 Inter,-apple-system,sans-serif;padding:10px 12px;outline:none}'
    + '.dhInput:focus{border-color:rgba(110,231,183,.5)}'
    + '.dhRange{width:100%;accent-color:#6EE7B7}'
    + '.hdrDateX{margin:4px 0 0;font:500 11px/1.3 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.42)}'
    + 'html.dh-panel-open{overflow:hidden}';
  var st = document.createElement('style'); st.id = 'dash-home-edit'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  window.DashHome = {
    arrange: arrange, barHtml: barHtml, greet: greet, dateText: dateText,
    titleScale: titleScale, showGem: showGem, isEditing: function () { return editing; }
  };
})();
