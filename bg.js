/* Shared animated backdrop: a night sky — a soft green glow in the middle of
   the screen, a darker horizon, two layers of mountain ridges along the bottom
   and the drifting mint particle field from the old dashboard (vitality.js).
   - Opened on its own, a page gets the backdrop behind its content.
   - Opened inside group.html (a frame), the page turns see-through and the
     group page draws the one backdrop for the whole screen, so the design
     carries on from the header to the bottom with no seam.
   Usage: <script src="bg.js?v=1"></script> in <head>, as early as possible. */
(function () {
  if (window.__dashBg) return; window.__dashBg = true;
  var framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }

  // each page's own older backdrop layers, replaced by this one
  var OWN = '.vk-atmosphere,.vk-mountains,.vk-particles,body>.atmos,body>canvas#snow';
  // and the page-level fills/washes that would cover it
  var CLEAR = 'html:root body::before{display:none!important}html:root .vk-page,html:root main.page,html:root .page.grain-overlay{background:transparent!important}html:root .grain-overlay::after,html:root body.vk-grain::after,html:root main.page::before,html:root .vk-page::before{display:none!important}';
  // Theme picker (Nocturne / Aurora / Daylight): the Daylight button carries
  // data-theme="daylight", so it picked up the light theme's dark text and
  // was hard to read on the dark pages. Keep every label light there.
  var N = 'html:not([data-theme="daylight"]) ';
  var THEME_CSS = N + '.themeBtn{color:rgba(255,255,255,.62)!important}'
    + N + '.themeBtn:hover{color:rgba(255,255,255,.88)!important}'
    + N + '.themeBtn.themeBtnActive{color:#fff!important}';
  // Inside a frame, anything that paints a full-screen layer stops at the frame's
  // top edge and draws a line under the group header — so those go see-through:
  // Peak's film grain, and Logger's first-run sheet (the page behind it is hidden
  // while it's open, so it doesn't show through).
  var FRAME_SEAMLESS = 'html:root .grain{display:none!important}'
    + 'html:root .su-veil{background:transparent!important}'
    + 'html:root body:has(>.su-veil:not(.off))>*:not(.su-veil){visibility:hidden!important}';
  var FRAME_CSS = 'html:root{color-scheme:dark!important}html:root,html:root body{background:transparent!important;background-color:transparent!important}'
    + OWN + '{display:none!important}' + CLEAR + FRAME_SEAMLESS;
  var TOP_CSS = 'html:root{background:#000!important}html:root body{background:transparent!important}'
    + OWN + '{display:none!important}' + CLEAR
    + '.bg-atmos{position:fixed;inset:0;z-index:-2;pointer-events:none;overflow:hidden;background:'
    + 'radial-gradient(ellipse 34% 36% at 50% 41%,rgba(52,96,72,.5),rgba(30,62,48,.22) 55%,transparent 100%),'
    + 'linear-gradient(180deg,#040605 0%,#050807 30%,#0b1713 58%,#0d1c17 66%,#060b0a 76%,#050908 100%)}'
    + '.bg-atmos svg{position:absolute;left:0;bottom:0;width:100%;height:max(150px,24vh);display:block}'
    + '.bg-snow{position:fixed;inset:0;z-index:-1;pointer-events:none}';
  var RIDGES = '<svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">'
    + '<path fill="#0d1d19" d="M0 62L98 30L178 58L272 8L402 44L520 12L648 30L760 50L884 14L990 34L1108 6L1238 42L1342 22L1440 40V220H0Z"/>'
    + '<path fill="#09130f" d="M0 150L84 122L192 140L296 96L420 112L524 128L646 104L772 118L900 142L1024 120L1146 94L1282 122L1362 104L1440 116V220H0Z"/>'
    + '</svg>';
  window.DASH_BG_FRAME_CSS = FRAME_CSS;

  var st = document.createElement('style');
  st.id = 'dash-bg';
  st.textContent = (framed ? FRAME_CSS : TOP_CSS) + THEME_CSS;
  (document.head || document.documentElement).appendChild(st);
  if (framed) return;

  // Your background from the Home page's Customise panel ('dash_chrome_v1',
  // written by home-edit.js): the night-sky world in a colour of your choice,
  // with or without mountains / particles, a gradient, or a solid colour.
  // Nothing saved = the default look above, unchanged.
  var RGB = '167,243,208';
  var recolor = null;
  function hex(v, d) { return /^#[0-9a-f]{6}$/i.test(String(v || '')) ? String(v) : d; }
  function bgCss(b) {
    if (!b || typeof b !== 'object') return '';
    var off = '.bg-atmos svg,.bg-snow{display:none!important}';
    if (b.mode === 'gradient') return '.bg-atmos{background:linear-gradient(' + (Number(b.angle) || 160) + 'deg,' + hex(b.c1, '#0b1f17') + ',' + hex(b.c2, '#040608') + ')!important}' + off;
    if (b.mode === 'solid') return '.bg-atmos{background:' + hex(b.color, '#000000') + '!important}' + off;
    var css = '', a = hex(b.accent, '#6EE7B7');
    if (a.toLowerCase() !== '#6ee7b7') {
      var n = parseInt(a.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, bl = n & 255;
      var c = r + ',' + g + ',' + bl;
      css += '.bg-atmos{background:radial-gradient(ellipse 34% 36% at 50% 41%,rgba(' + c + ',.26),rgba(' + c + ',.10) 55%,transparent 100%),'
        + 'linear-gradient(180deg,#040506 0%,#050607 30%,color-mix(in srgb,' + a + ' 9%,#06090a) 58%,color-mix(in srgb,' + a + ' 11%,#07090a) 66%,#06080a 76%,#050708 100%)!important}'
        + '.bg-atmos svg path:first-child{fill:color-mix(in srgb,' + a + ' 12%,#090d0f)}'
        + '.bg-atmos svg path:last-child{fill:color-mix(in srgb,' + a + ' 7%,#06090a)}';
    }
    if (b.mountains === false) css += '.bg-atmos svg{display:none!important}';
    if (b.particles === false) css += '.bg-snow{display:none!important}';
    return css;
  }
  function particleRgb(b) {
    var a = b && b.mode === 'world' ? hex(b.accent, '') : '';
    if (!a || a.toLowerCase() === '#6ee7b7') return '167,243,208';
    var n = parseInt(a.slice(1), 16);
    // the accent, lifted 40% toward white, like mint's own particles
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (v) { return Math.round(v + (255 - v) * 0.4); }).join(',');
  }
  var chromeSt = document.createElement('style'); chromeSt.id = 'dash-chrome-bg';
  (document.head || document.documentElement).appendChild(chromeSt);
  function applyBg(b) {
    chromeSt.textContent = bgCss(b);
    var rgb = particleRgb(b);
    if (rgb !== RGB) { RGB = rgb; if (recolor) recolor(); }
  }
  try { var saved = JSON.parse(localStorage.getItem('dash_chrome_v1') || 'null'); applyBg(saved && saved.background); } catch (e) {}
  window.DashBg = { apply: applyBg };
  // another tab or a sync from your other device changed it
  addEventListener('storage', function (e) {
    if (e.key !== 'dash_chrome_v1') return;
    try { var c = JSON.parse(e.newValue || 'null'); applyBg(c && c.background); } catch (er) { applyBg(null); }
  });

  // iPhone home-screen app: the status bar is see-through, so content scrolled
  // up shows under the clock and battery. A blurred strip covers that area
  // (its height is the safe-area inset, so it is 0 and invisible elsewhere).
  function shield() {
    if (!document.body || document.querySelector('.sbShield')) return;
    var s = document.createElement('style');
    s.textContent = '.sbShield{position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top,0px);z-index:900;pointer-events:none;background:rgba(5,8,7,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}';
    document.head.appendChild(s);
    var d = document.createElement('div'); d.className = 'sbShield'; d.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(d, document.body.firstChild);
  }
  if (document.body) shield(); else document.addEventListener('DOMContentLoaded', shield);

  // Keep content clear of the notch / Dynamic Island when the app runs from the
  // home screen (content can draw under the status bar there). Pages whose body
  // already pads for it are left alone; a page that handles it itself sets
  // <html data-safe-own>.
  function safeTop() {
    var root = document.documentElement;
    if (root.hasAttribute('data-safe-own') || !document.body) return;
    var pr = document.createElement('div');
    pr.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:env(safe-area-inset-top,0px);visibility:hidden;pointer-events:none';
    document.body.appendChild(pr);
    var inset = pr.getBoundingClientRect().height; pr.remove();
    root.style.paddingTop = '';
    var have = parseFloat(getComputedStyle(document.body).paddingTop) || 0;
    // a body already padded at least that far handles it; otherwise add the full
    // inset so the page keeps its usual spacing below the island
    if (inset > 0.5 && have < inset - 0.5) root.style.paddingTop = inset + 'px';
  }
  function safeInit() { safeTop(); addEventListener('resize', safeTop); addEventListener('orientationchange', function () { setTimeout(safeTop, 300); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', safeInit); else safeInit();

  function mount() {
    if (document.querySelector('.bg-atmos')) return;
    var atmos = document.createElement('div'); atmos.className = 'bg-atmos'; atmos.setAttribute('aria-hidden', 'true'); atmos.innerHTML = RIDGES;
    var cv = document.createElement('canvas'); cv.className = 'bg-snow'; cv.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(cv, document.body.firstChild);
    document.body.insertBefore(atmos, cv);
    var ctx = cv.getContext('2d'), W, H, parts, oldH, dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Each particle is drawn ONCE into a tiny sprite; frames just copy sprites
    // (far cheaper than building an arc + fill style per particle per frame).
    function sprite(r, o) {
      var c = document.createElement('canvas'), d = Math.ceil((r + 1) * 2 * dpr);
      c.width = c.height = d;
      var g = c.getContext('2d');
      g.fillStyle = 'rgba(' + RGB + ',' + o + ')';
      g.beginPath(); g.arc(d / 2, d / 2, r * dpr, 0, 6.283); g.fill();
      return c;
    }
    function mk() {
      var r = Math.random() * 1.4 + 0.4, o = Math.random() * 0.4 + 0.1;
      return { x: Math.random() * W, y: Math.random() * H, r: r, o: o, s: Math.random() * 0.3 + 0.06, d: Math.random() * 0.3 - 0.15, img: sprite(r, o), half: r + 1 };
    }
    recolor = function () { if (parts) { parts.forEach(function (p) { p.img = sprite(p.r, p.o); }); draw(); } };
    function size() {
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      // Phones fire resize whenever the address bar slides in or out while you
      // scroll: keep the particles (just stretch them to the new height) so they
      // keep drifting instead of being re-scattered every time.
      var n = W < 600 ? 40 : 60;
      if (!parts || parts.length !== n) parts = Array.from({ length: n }, mk);
      else if (oldH && oldH !== H) parts.forEach(function (p) { p.y = p.y * H / oldH; });
      oldH = H;
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        ctx.drawImage(p.img, (p.x - p.half) * dpr, (p.y - p.half) * dpr);
      }
    }
    // ~30 fps is plenty for a slow drift; movement follows real time, so the
    // speed is unchanged.
    var last = 0, STEP = 1000 / 30;
    function frame(t) {
      requestAnimationFrame(frame);
      if (document.hidden || t - last < STEP - 1) return;
      var k = last ? Math.min((t - last) / 16.667, 4) : 1;
      last = t;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y -= p.s * k; p.x += p.d * k;
        if (p.y < -2) { p.y = H + 2; p.x = Math.random() * W; }
        if (p.x < -2) p.x = W; if (p.x > W + 2) p.x = 0;
      }
      draw();
    }
    size(); addEventListener('resize', size);
    // Show the particles right away, but only start moving them once the page
    // has loaded, so the animation never competes with the page getting ready.
    function go() { setTimeout(function () { requestAnimationFrame(frame); }, 250); }
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
