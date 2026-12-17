/* ============================================================
 * vitality-grid.js — the Home tiles in the Vitality base design:
 * glass poster tiles on one 4-column grid (2 on phones), packed densely,
 * the V centrepiece in the middle. Each tile: index top-left, glyph
 * top-right, a line drawing with a living orb, an italic serif label
 * bottom-left and an arrow bottom-right.
 *
 * The art, glyphs and CSS are ported from the Vitality base
 * (lib/tiles/coreTiles.tsx + components/veeTiles.css). The orbs and the
 * V's wire feeds are animated by vee-tiles.js (started from equation.js).
 *
 * index.html builds every tile with DashGrid.tile(spec); home-edit.js
 * orders, sizes and hides them.
 * ============================================================ */
(function () {
  'use strict';
  if (window.DashGrid) return;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var ORB = function (r) { return '<g class="orb"><circle class="glow" r="' + (r || 10) + '"/><circle class="node" r="3.4"/></g>'; };
  var G = function (inner, sw) { return '<svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.4) + '" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; };

  // slot → { orb attrs, art, glyph, cls }
  var SLOTS = {
    train: {
      orb: { mode: 'wander' }, cls: 'live',
      glyph: G('<rect x="-10" y="-3" width="2.8" height="6" rx="0.6"/><rect x="7.2" y="-3" width="2.8" height="6" rx="0.6"/><line x1="-7.2" y1="0" x2="7.2" y2="0"/>', 1.3),
      art: '<svg class="art" viewBox="0 0 658 118"><path class="mot" d="M44 66 L180 54 L300 60 L440 37 L530 45 L616 27"/>' + ORB(10) + '</svg>'
    },
    fuel: {
      orb: { mode: 'wander' },
      glyph: G('<path d="M0 -10 C0 -10 -7 -2 -7 3 a7 7 0 0 0 14 0 C7 -2 0 -10 0 -10 Z"/>'),
      art: '<svg class="art" viewBox="0 0 210 250"><path class="mot" d="M46 110 Q82 94 106 110 T168 110"/><path class="motd" d="M46 132 Q82 116 106 132 T168 132"/>' + ORB(10) + '</svg>'
    },
    vitals: {
      orb: { mode: 'wander' }, cls: 'live',
      glyph: G('<path d="M-10 0 L-5 0 L-2 -7 L2 7 L5 0 L10 0"/>', 1.5),
      art: '<svg class="art" viewBox="0 0 210 118"><path class="mot" d="M38 47 L74 47 L89 27 L104 70 L119 47 L172 47"/><g class="orb"><circle class="glow" r="8"/><circle class="node" r="3.2"/></g></svg>'
    },
    peak: {
      orb: { mode: 'still', roam: 'ring', pt: '105,125' },
      glyph: G('<path d="M2 -10 L-5 1 L0 1 L-2 10 L5 -1 L0 -1 L2 -10 Z"/>'),
      art: '<svg class="art" viewBox="0 0 210 250"><circle class="mot" cx="105" cy="125" r="40"/><g class="orb"><circle class="glow" r="12"/><circle class="node" r="3.4"/></g></svg>'
    },
    brand: {
      orb: { mode: 'still', roam: 'spoke', pt: '105,112' },
      glyph: G('<path d="M-8 -5 L0 9 L8 -5"/>', 1.6),
      art: '<svg class="art" viewBox="0 0 210 250"><g style="opacity:.65"><line class="motd" x1="105" y1="112" x2="105" y2="68"/><line class="motd" x1="105" y1="112" x2="145" y2="90"/><line class="motd" x1="105" y1="112" x2="145" y2="134"/><line class="motd" x1="105" y1="112" x2="65" y2="134"/><line class="motd" x1="105" y1="112" x2="65" y2="90"/></g>' + ORB(10) + '</svg>'
    },
    finance: {
      orb: { mode: 'hop' }, cls: 'fin',
      glyph: G('<path d="M-9 6 L-3 0 L2 5 L9 -4"/><path d="M4 -4 L9 -4 L9 1"/>'),
      art: '<svg class="art" viewBox="0 0 434 118"><g style="opacity:.8"><line class="mot" x1="190" y1="50" x2="190" y2="88"/><rect class="candle" x="184" y="58" width="12" height="20" rx="2"/><line class="mot" x1="252" y1="44" x2="252" y2="84"/><rect class="candle" x="246" y="51" width="12" height="23" rx="2"/><line class="mot" x1="314" y1="36" x2="314" y2="78"/><rect class="candle" x="308" y="43" width="12" height="25" rx="2"/><line class="mot" x1="376" y1="26" x2="376" y2="70"/><rect class="candle" x="370" y="33" width="12" height="27" rx="2"/></g><g class="orb"><circle class="glow" r="9"/><circle class="node" r="3.4"/></g></svg>'
    },
    // not in the base: your Goals page. A rising line toward a flag.
    goals: {
      orb: { mode: 'wander' },
      glyph: G('<path d="M-6 10 L-6 -10"/><path d="M-6 -9 L7 -9 L4 -5 L7 -1 L-6 -1"/>'),
      art: '<svg class="art" viewBox="0 0 880 118"><path class="mot" d="M60 84 L210 76 L330 80 L470 58 L590 62 L720 40 L812 34"/><path class="motd" d="M812 34 V14 H836 L830 20 L836 26 H812"/>' + ORB(10) + '</svg>'
    }
  };

  // the V centrepiece: six wires feed light into the chip, the ring pulses
  var VEE_ART = '<div class="disc"></div><svg class="art" viewBox="0 0 434 250">'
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
    + '</svg><div class="scrim"></div>';

  /* spec: { slot, index, label, href | action, stat: { value, unit } | null,
   *         kicker (vee), badge (html), title (tooltip) } */
  function tile(spec) {
    var vee = spec.slot === 'vee';
    var S = SLOTS[spec.slot] || SLOTS.goals;
    var o = vee ? {} : S.orb || {};
    var attrs = (o.mode ? ' data-orb="' + o.mode + '"' : '') + (o.roam ? ' data-roam="' + o.roam + '"' : '') + (o.pt ? ' data-pt="' + o.pt + '"' : '');
    var cls = 'vt' + (vee ? ' vee' : '') + (S.cls && !vee ? ' ' + S.cls : '');
    var stat = spec.stat ? '<span class="stat">' + esc(spec.stat.value) + (spec.stat.unit ? '<i>' + esc(spec.stat.unit) + '</i>' : '') + '</span>' : '';
    var links = spec.links && spec.links.length ? '<span class="vLinks">' + spec.links.map(function (l) {
      return '<a class="vLink" href="' + esc(l.href) + '">' + esc(l.name) + '</a>';
    }).join('') + '</span>' : '';
    var hit = spec.action
      ? '<button type="button" class="hit" data-action="' + esc(spec.action) + '" aria-label="' + esc(spec.label) + '"></button>'
      : '<a class="hit" href="' + esc(spec.href) + '" aria-label="' + esc(spec.label) + '"></a>';
    return '<div class="' + cls + '"' + attrs + '>'
      + '<div class="aurora"></div>'
      + (vee ? VEE_ART : S.art)
      + '<span class="index">' + esc(spec.index) + '</span>'
      + (vee ? '' : '<span class="glyph">' + S.glyph + '</span>')
      + (spec.badge || '')
      + (vee
        ? '<div class="veeCap"><span class="label">' + esc(spec.label) + '</span><span class="kicker">' + esc(spec.kicker || '') + '</span>' + links + '</div>'
        : '<div class="cap"><div class="capRow">' + stat + '<span class="label">' + esc(spec.label) + '</span></div>' + links + '</div>')
      + '<span class="arrow">→</span>'
      + hit
      + '</div>';
  }

  var css = ''
    // the header: gem, "Good afternoon, Name", the date
    + '.vHead{display:flex;align-items:center;gap:22px;min-width:0}'
    + '.vHead .hdrGem{width:150px;height:150px;margin:-24px -12px -24px -24px}'
    + '.header .vGreet{margin:0;font-family:"Instrument Serif",Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.01em;line-height:1.05;color:#fff;'
    + 'font-size:calc(clamp(2.25rem,4.5vw,3.25rem) * var(--greet-scale,1))}'
    + '.header .vGreet .vName{color:var(--wall-accent,#6EE7B7)}'
    + '.vDate{margin:8px 0 0;font:500 11px/1.3 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5)}'
    + '@media (max-width:560px){.vHead{gap:14px}.vHead .hdrGem{width:96px;height:96px;margin:-14px -6px -14px -14px}.header .vGreet{font-size:calc(clamp(1.85rem,7vw,2.3rem) * var(--greet-scale,1))}}'
    // the grid: 4 columns (2 on phones), dense packing, base sizes
    + '.vgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:clamp(118px,13.5vw,160px);gap:18px;grid-auto-flow:dense;margin-bottom:28px}'
    + '.vgrid > .sz-m{grid-column:span 2}'
    + '.vgrid > .sz-tall{grid-row:span 2}'
    + '.vgrid > .sz-big{grid-column:span 2;grid-row:span 2}'
    + '.vgrid > .sz-hero{grid-column:span 3}'
    + '.vgrid > .sz-band{grid-column:span 4}'
    + '@media (max-width:760px){.vgrid{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:max(124px,30vw);gap:12px}.vgrid > .sz-hero,.vgrid > .sz-band{grid-column:span 2}}'
    // the tile: translucent glass in the world
    + '.vgrid .vt{--mint:#6EE7B7;--mint-hi:#A7F3D0;--gold:#e8c878;position:relative;overflow:hidden;border-radius:20px;border:1px solid rgba(167,243,208,.10);'
    + 'background:linear-gradient(165deg,rgba(16,26,22,.55) 0%,rgba(7,12,10,.40) 100%);'
    + 'box-shadow:inset 0 1px 0 rgba(255,255,255,.05),0 22px 50px -30px rgba(0,0,0,.75);isolation:isolate;'
    + 'backdrop-filter:blur(14px) saturate(1.1);-webkit-backdrop-filter:blur(14px) saturate(1.1);'
    + 'transition:border-color .4s cubic-bezier(.16,1,.3,1),background .4s cubic-bezier(.16,1,.3,1),box-shadow .4s cubic-bezier(.16,1,.3,1);'
    + 'opacity:0;animation:vtIn .8s cubic-bezier(.16,1,.3,1) forwards}'
    + '@keyframes vtIn{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:none}}'
    + 'html.intro-done .vgrid .vt{animation-duration:0s!important;animation-delay:0s!important}'
    + '.vgrid .vt:nth-child(1){animation-delay:.08s}.vgrid .vt:nth-child(2){animation-delay:.14s}.vgrid .vt:nth-child(3){animation-delay:.2s}.vgrid .vt:nth-child(4){animation-delay:.26s}.vgrid .vt:nth-child(5){animation-delay:.32s}.vgrid .vt:nth-child(6){animation-delay:.38s}.vgrid .vt:nth-child(7){animation-delay:.44s}.vgrid .vt:nth-child(n+8){animation-delay:.5s}'
    + '@media (prefers-reduced-motion:reduce){.vgrid .vt{animation:none;opacity:1}}'
    + '.vgrid .vt:hover{border-color:rgba(110,231,183,.30);background:linear-gradient(165deg,rgba(22,34,29,.62) 0%,rgba(9,15,13,.46) 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 26px 56px -28px rgba(0,0,0,.8)}'
    + '.vgrid .vt:hover .arrow{opacity:.8;transform:translateX(3px)}'
    + '.vgrid .aurora{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse 85% 75% at 58% 38%,rgba(110,231,183,.06),transparent 64%)}'
    + '.vgrid .art{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;overflow:visible}'
    + '.vgrid .vt:not(.vee)::after{content:"";position:absolute;inset:0;z-index:4;pointer-events:none;background:linear-gradient(to top,rgba(4,7,6,.6) 0%,rgba(4,7,6,.16) 22%,transparent 44%)}'
    + '.vgrid .index{position:absolute;top:15px;left:20px;z-index:6;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:10px;letter-spacing:.12em;color:rgba(255,255,255,.38);pointer-events:none}'
    + '.vgrid .glyph{position:absolute;top:13px;right:16px;z-index:6;width:20px;height:20px;color:var(--mint);opacity:.4;pointer-events:none}'
    + '.vgrid .glyph svg{width:100%;height:100%;display:block}'
    + '.vgrid .label{font-family:"Instrument Serif",Georgia,serif;font-style:italic;font-size:22px;line-height:1.1;text-transform:uppercase;letter-spacing:.01em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}'
    + '.vgrid .arrow{position:absolute;right:18px;bottom:17px;z-index:6;color:#fff;opacity:.4;font-size:14px;pointer-events:none;transition:opacity .2s,transform .2s}'
    + '.vgrid .cap{position:absolute;left:20px;right:44px;bottom:16px;z-index:8;display:flex;flex-direction:column;gap:3px;align-items:flex-start;pointer-events:none}'
    + '.vgrid .capRow{display:flex;flex-direction:column;gap:3px;align-items:flex-start;max-width:100%}'
    + '.vgrid .vt.live .capRow{flex-direction:row-reverse;justify-content:flex-end;align-items:baseline;gap:12px}'
    + '.vgrid .stat{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:15px;font-weight:500;letter-spacing:.01em;color:var(--mint);white-space:nowrap}'
    + '.vgrid .stat i{font-style:normal;font-size:10px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.5);margin-left:4px}'
    + '.vgrid .fin .stat{color:var(--gold)}'
    // the panel's own pages (Gym · Logger · Progress …), clickable over the tile
    + '.vgrid .vLinks{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;pointer-events:auto}'
    + '.vgrid .vLink{font:500 10.5px/1 "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.06em;color:rgba(255,255,255,.86);text-decoration:none;white-space:nowrap;'
    + 'padding:6px 10px;border-radius:999px;border:1px solid rgba(110,231,183,.28);background:rgba(110,231,183,.07);transition:background .2s,border-color .2s,color .2s}'
    + '.vgrid .vLink:hover{background:rgba(110,231,183,.2);border-color:#6EE7B7;color:#fff}'
    + '.vgrid .fin .vLink{border-color:rgba(232,150,74,.35);background:rgba(232,150,74,.08)}'
    + 'html.dh-editing .vgrid .vLinks{pointer-events:none}'
    + '@media (max-width:760px){.vgrid .vLink{font-size:10px;padding:5px 8px}.vgrid .vLinks{gap:5px}'
    // phones: the number goes above the title (no room beside it), and a tall tile
    // with page buttons keeps its drawing in the top half, clear of the text
    + '.vgrid .vt.live .capRow{flex-direction:column;align-items:flex-start;gap:3px}'
    + '.vgrid .vt.sz-tall:has(.vLinks) .art{height:52%}}'
    // a tile with page buttons keeps its drawing above the title and buttons, never through them
    + '.vgrid .vt:not(.vee):has(.vLinks) .art{height:calc(100% - 96px);min-height:40px}'
    // wide tiles (computer): the drawing sits to the right of the title instead, full size
    + '@media (min-width:761px){.vgrid .vt.sz-hero:has(.vLinks) .art,.vgrid .vt.sz-band:has(.vLinks) .art,.vgrid .vt.sz-m:has(.vLinks) .art{left:auto;right:0;width:62%;height:100%}}'
    + '.vgrid .capRow .label{flex-shrink:0;min-width:0}'
    + '.vgrid .hit{position:absolute;inset:0;z-index:7;display:block;border:0;padding:0;margin:0;background:transparent;cursor:pointer;border-radius:inherit}'
    + '.vgrid .hit:focus-visible{outline:2px solid var(--mint);outline-offset:2px}'
    // line art + orbs
    + '.vgrid .mot{fill:none;stroke:rgba(110,231,183,.92);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 3px rgba(110,231,183,.55)) drop-shadow(0 0 9px rgba(110,231,183,.32))}'
    + '.vgrid .motd{fill:none;stroke:rgba(110,231,183,.52);stroke-width:1.4;stroke-linecap:round}'
    + '.vgrid .node{fill:#eafff5;filter:drop-shadow(0 0 3px rgba(167,243,208,.95)) drop-shadow(0 0 7px rgba(110,231,183,.5))}'
    + '.vgrid .glow{fill:url(#vEndpt);opacity:.9;animation:vtBreathe 5s cubic-bezier(.16,1,.3,1) infinite;transform-origin:center;transform-box:fill-box}'
    + '@keyframes vtBreathe{0%,100%{opacity:.45;transform:scale(.92)}50%{opacity:.95;transform:scale(1.08)}}'
    + '.vgrid .fin .mot{stroke:rgba(232,150,74,.92);filter:drop-shadow(0 0 3px rgba(232,150,74,.5)) drop-shadow(0 0 9px rgba(232,150,74,.3))}'
    + '.vgrid .candle{fill:rgba(232,150,74,.16);stroke:rgba(232,150,74,.85);stroke-width:1.35;filter:drop-shadow(0 0 4px rgba(232,150,74,.28))}'
    + '.vgrid .fin .node{fill:#ffeede;filter:drop-shadow(0 0 3px rgba(232,150,74,.95)) drop-shadow(0 0 7px rgba(232,150,74,.5))}'
    + '.vgrid .fin .glow{fill:url(#vEndptA)}'
    + '.vgrid .burst{pointer-events:none}.vgrid .burst *{vector-effect:non-scaling-stroke}'
    // the V centre
    + '.vgrid .vee .disc{position:absolute;left:50%;top:45%;width:320px;height:320px;transform:translate(-50%,-50%);z-index:1;pointer-events:none;background:radial-gradient(circle,rgba(110,231,183,.11) 0%,rgba(110,231,183,.05) 42%,transparent 66%);animation:vtDisc 9s cubic-bezier(.16,1,.3,1) infinite}'
    + '@keyframes vtDisc{0%,100%{opacity:.75;transform:translate(-50%,-50%) scale(.97)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.03)}}'
    + '.vgrid .vee .scrim{position:absolute;inset:0;z-index:4;pointer-events:none;background:linear-gradient(105deg,rgba(4,6,10,.78) 0%,rgba(4,6,10,.18) 36%,transparent 54%)}'
    + '.vgrid .veeCap{position:absolute;left:22px;right:48px;bottom:22px;z-index:8;display:flex;flex-direction:column;align-items:flex-start;gap:6px;pointer-events:none}'
    + '.vgrid .vee .label{font-size:32px}'
    + '.vgrid .vee .kicker{z-index:6;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:11px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--mint);opacity:.9;pointer-events:none}'
    + '.vgrid .chip{fill:rgba(110,231,183,.035);stroke:rgba(167,243,208,.4);stroke-width:1.6}'
    + '.vgrid .wire{fill:none;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}'
    + '.vgrid .feed{fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:5 195;opacity:0}'
    + '.vgrid .ringgrp{opacity:0}'
    + '.vgrid .ring-soft,.vgrid .ring-line{fill:none;stroke-linejoin:round;stroke:var(--mint-hi)}'
    + '.vgrid .ring-soft{stroke-width:6;opacity:.38}.vgrid .ring-line{stroke-width:2.2;opacity:1}'
    + '.vgrid .v-base{fill:none;stroke:var(--mint);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:.5;filter:drop-shadow(0 0 6px rgba(167,243,208,.4))}'
    + '.vgrid .vm{fill:none;stroke:var(--mint);stroke-width:2.7;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 2px rgba(240,255,245,.9))}'
    // the goal-weight badge (equation.js) sits beside the glyph
    + '.vgrid .vt > .eqBig{top:10px;right:46px;font-size:24px;z-index:6}'
    + '@media (max-width:760px){.vgrid .label{font-size:19px}.vgrid .vee .label{font-size:26px}.vgrid .vt > .eqBig{font-size:19px;right:42px}}';
  var st = document.createElement('style'); st.id = 'dash-vgrid'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  window.DashGrid = { tile: tile };
})();
