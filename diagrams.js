/* diagrams.js — CIE 9701 AS-Level Organic Chemistry
 * 21 self-contained inline SVG mechanism diagrams.
 * Sets window.OCHEM.svg = { key: '<svg ...>...</svg>', ... }.
 * Plain (non-module) script. No external references, no scripts, no images.
 * Colours: currentColor / CSS custom properties (--ink, --muted, --accent) so
 * the diagrams read correctly on the white and black themes.
 */
(function () {
  'use strict';

  window.OCHEM = window.OCHEM || {};

  window.OCHEM.svg = window.OCHEM.svg || {};

  var INK = 'var(--ink, currentColor)';
  var ACC = 'var(--accent, #b45309)';
  var MUTE = 'var(--muted, #64748b)';
  var ORANGE = 'var(--chem-orange, #d97706)';
  var GREEN = 'var(--chem-green, #16a34a)';
  var PURPLE = 'var(--chem-purple, #9333ea)';
  var YELLOW = 'var(--chem-yellow, #ca8a04)';
  var FONT = "Arial, 'Segoe UI', Helvetica, sans-serif";

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* text helper: T(x, y, string, {a: anchor, s: size, f: fill, w: weight, i: italic}) */
  function T(x, y, s, o) {
    o = o || {};
    var out = '<text x="' + x + '" y="' + y + '"';
    if (o.a) out += ' text-anchor="' + o.a + '"';
    if (o.s) out += ' font-size="' + o.s + '"';
    if (o.f) out += ' fill="' + o.f + '"';
    if (o.w) out += ' font-weight="' + o.w + '"';
    if (o.i) out += ' font-style="' + o.i + '"';
    return out + '>' + esc(s) + '</text>';
  }

  /* line helper: L(x1,y1,x2,y2,{s: stroke, w: width, d: dasharray, o: opacity}) */
  function L(x1, y1, x2, y2, o) {
    o = o || {};
    var out = '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"';
    out += ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.w || 2.2) + '" stroke-linecap="round"';
    if (o.d) out += ' stroke-dasharray="' + o.d + '"';
    if (o.o) out += ' stroke-opacity="' + o.o + '"';
    return out + '/>';
  }

  /* path helper: P(d,{s: stroke, f: fill, w: width, d: dasharray, o: opacity}) */
  function P(d, o) {
    o = o || {};
    var out = '<path d="' + d + '" fill="' + (o.f || 'none') + '"';
    if (o.s !== null) out += ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.w || 2.2) + '" stroke-linecap="round" stroke-linejoin="round"';
    if (o.d) out += ' stroke-dasharray="' + o.d + '"';
    if (o.o) out += ' stroke-opacity="' + o.o + '"';
    if (o.fo) out += ' fill-opacity="' + o.fo + '"';
    return out + '/>';
  }

  function C(cx, cy, r, o) {
    o = o || {};
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (o.f || 'none') + '"' +
      (o.s ? ' stroke="' + o.s + '" stroke-width="' + (o.w || 2) + '"' : '') +
      (o.o ? ' fill-opacity="' + o.o + '"' : '') + '/>';
  }

  function R(x, y, w, h, o) {
    o = o || {};
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx || 4) + '"';
    out += ' fill="' + (o.f || 'none') + '"';
    if (o.s !== null) out += ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.w || 1.5) + '"';
    if (o.so) out += ' stroke-opacity="' + o.so + '"';
    if (o.fo) out += ' fill-opacity="' + o.fo + '"';
    if (o.d) out += ' stroke-dasharray="' + o.d + '"';
    return out + '/>';
  }

  /* marker definitions: pairs = [[id, colour], ...] — full double-barb arrowheads */
  function markers(pairs) {
    var s = '<defs>';
    pairs.forEach(function (p) {
      s += '<marker id="' + p[0] + '" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse">' +
        '<path d="M1 1 L11 6 L1 11 L4 6 Z" fill="' + p[1] + '"/></marker>';
    });
    return s + '</defs>';
  }

  /* single-barb (fishhook) arrowheads for one-electron radical movements */
  function halfMarkers(pairs) {
    var s = '<defs>';
    pairs.forEach(function (p) {
      s += '<marker id="' + p[0] + '" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse">' +
        '<path d="M1 1 L11 6" fill="none" stroke="' + p[1] + '" stroke-width="2.4" stroke-linecap="round"/></marker>';
    });
    return s + '</defs>';
  }

  /* curly mechanism arrow: path + arrowhead marker */
  function A(d, mid, o) {
    o = o || {};
    return '<path d="' + d + '" fill="none" stroke="' + (o.c || ACC) + '" stroke-width="' + (o.w || 2.1) +
      '" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#' + mid + ')"' +
      (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + '/>';
  }

  /* straight reaction arrow (line with marker) */
  function RA(x1, y1, x2, y2, mid, color) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (color || INK) +
      '" stroke-width="2.2" stroke-linecap="round" marker-end="url(#' + mid + ')"/>';
  }

  /* solid wedge from (x1,y1) (near the stereocentre) widening to (x2,y2) */
  function wedge(x1, y1, x2, y2, half) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var px = -dy / len * half, py = dx / len * half;
    return '<path d="M' + x1 + ' ' + y1 + ' L' + (x2 + px) + ' ' + (y2 + py) + ' L' + (x2 - px) + ' ' + (y2 - py) +
      ' Z" fill="' + INK + '"/>';
  }

  /* hashed wedge (bonds going into the page), drawn as growing cross-bars */
  function hashWedge(x1, y1, x2, y2, half) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var px = -dy / len, py = dx / len;
    var s = '';
    for (var i = 1; i <= 5; i++) {
      var t = i / 5.4;
      var mx = x1 + dx * t, my = y1 + dy * t, w = half * t;
      s += L(mx + px * w, my + py * w, mx - px * w, my - py * w, { w: 2.2 });
    }
    return s;
  }

  /* outer <svg> wrapper. All text inherits the ink colour and the font. */
  function wrap(key, w, h, title, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-labelledby="' + key + '-title" ' +
      'preserveAspectRatio="xMidYMid meet" font-family="' + FONT + '" font-size="15" fill="' + INK + '">' +
      '<title id="' + key + '-title">' + esc(title) + '</title>' + body + '</svg>';
  }

  /* ---- label geometry helpers ----------------------------------------
   * Bonds must attach to the atom, not to whichever end of a condensed
   * formula happens to face the bond. lab() draws a label and returns its
   * measured box plus the centre of its attachment atom (the first atom
   * that is not H: CH₃ -> C, H₃C -> C, HO⁻ -> O, Br -> Br). bond() then
   * draws a line between two labels trimmed at their boxes, so the line
   * always touches the right atom. doubleBond / tripleBond / wedgeTo /
   * hashTo do the same for multiple bonds and stereo wedges.
   * ------------------------------------------------------------------ */
  var _mctx = null;
  var _mcache = {};
  var FALLBACK_W = { C: 0.722, H: 0.722, O: 0.778, N: 0.722, B: 0.667, r: 0.333, l: 0.222, '₀': 0.45, '₁': 0.45, '₂': 0.45, '₃': 0.45, '₄': 0.45, '₅': 0.45, '₆': 0.45, '⁺': 0.45, '⁻': 0.45, '(': 0.333, ')': 0.333, '–': 0.556, '—': 1, ' ': 0.278 };

  function tw(s, size, weight) {
    var key = weight + '|' + size + '|' + s;
    if (_mcache[key] !== undefined) return _mcache[key];
    var w;
    if (_mctx === null) {
      try { _mctx = document.createElement('canvas').getContext('2d'); } catch (e) { _mctx = false; }
    }
    if (_mctx) {
      /* the SVG's font-family attribute (FONT) is what the labels render in */
      _mctx.font = weight + ' ' + size + 'px ' + FONT;
      w = _mctx.measureText(s).width;
    } else {
      w = 0;
      for (var i = 0; i < s.length; i++) w += (FALLBACK_W[s.charAt(i)] || 0.58) * size;
    }
    _mcache[key] = w;
    return w;
  }

  function r1(v) { return Math.round(v * 10) / 10; }

  /* lab(x, y, text, opts) -> { svg, x1, x2, yT, yB, cy, ax, ay, ... } */
  function lab(x, y, s, o) {
    o = o || {};
    var size = o.s || 15, weight = String(o.w || '400'), anchor = o.a || 'start';
    var w = tw(s, size, weight);
    var x1 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    var vis = s.replace(/[⁺⁻]+$/, '');            /* charge sign is not part of the atom */
    var g = {
      svg: T(x, y, s, o), text: s, size: size,
      x1: x1, x2: x1 + tw(vis, size, weight),
      yT: y - size * 0.74, yB: y + size * 0.22, cy: y - size * 0.30
    };
    /* attachment atom: first atom token that is not H (Br / Cl stay together);
       o.at picks a specific atom token (e.g. at:1 for CH₃CH₂ attached through CH₂) */
    var re = /([A-Z][a-z]?)/g, m, toks = [];
    while ((m = re.exec(vis))) toks.push(m);
    var pick = toks[0] || { index: 0, 1: '' };
    if (o.at != null && toks[o.at]) pick = toks[o.at];
    else {
      for (var ti = 0; ti < toks.length; ti++) { if (toks[ti][1] !== 'H') { pick = toks[ti]; break; } }
    }
    g.ax = x1 + tw(vis.slice(0, pick.index), size, weight) + tw(pick[1], size, weight) / 2;
    g.ay = y - size * 0.30;
    return g;
  }

  /* point where the segment from the label's atom centre to (tx, ty) leaves the label box */
  function trim(g, tx, ty) {
    var dx = tx - g.ax, dy = ty - g.ay;
    if (!dx && !dy) return { x: g.ax, y: g.ay };
    var pad = 2.5, x1 = g.x1 - pad, x2 = g.x2 + pad, y1 = g.yT - pad, y2 = g.yB + pad;
    var t = 1;
    if (dx > 0) t = Math.min(t, (x2 - g.ax) / dx); else if (dx < 0) t = Math.min(t, (x1 - g.ax) / dx);
    if (dy > 0) t = Math.min(t, (y2 - g.ay) / dy); else if (dy < 0) t = Math.min(t, (y1 - g.ay) / dy);
    if (!(t > 0) || t > 1) t = 1;
    return { x: g.ax + dx * t, y: g.ay + dy * t };
  }

  function bond(a, c, o) {
    var p = trim(a, c.ax, c.ay), q = trim(c, a.ax, a.ay);
    return L(r1(p.x), r1(p.y), r1(q.x), r1(q.y), o);
  }

  function multiBond(a, c, sep, n, o) {
    var dx = c.ax - a.ax, dy = c.ay - a.ay, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len * sep, ny = dx / len * sep;
    var p = trim(a, c.ax, c.ay), q = trim(c, a.ax, a.ay), out = '';
    for (var k = 0; k < n; k++) {
      var off = (k - (n - 1) / 2) * 2;
      out += L(r1(p.x + nx * off), r1(p.y + ny * off), r1(q.x + nx * off), r1(q.y + ny * off), o);
    }
    return out;
  }
  function doubleBond(a, c, sep, o) { return multiBond(a, c, sep == null ? 3.4 : sep, 2, o); }
  function tripleBond(a, c, sep, o) { return multiBond(a, c, sep == null ? 3.6 : sep, 3, o); }

  function wedgeTo(x1, y1, g, half) {
    var p = trim(g, x1, y1);
    return wedge(x1, y1, r1(p.x), r1(p.y), half);
  }
  function hashTo(x1, y1, g, half) {
    var p = trim(g, x1, y1);
    return hashWedge(x1, y1, r1(p.x), r1(p.y), half);
  }

  /* =====================================================================
   * 1. radical-initiation
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['ri-ink', INK]]);
    b += halfMarkers([['ri-half', ACC]]);
    b += T(24, 28, 'Initiation — UV light breaks the Cl–Cl bond homolytically', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Homolytic fission: one electron from the bond goes to each chlorine atom.', { s: 13.5, f: MUTE });
    var clA = lab(112, 145, 'Cl', { a: 'middle', s: 34, w: '600' });
    var clB = lab(234, 145, 'Cl', { a: 'middle', s: 34, w: '600' });
    b += clA.svg + clB.svg;
    b += bond(clA, clB, { w: 3 });
    b += P('M146 84 q 8 -14 16 0 t 16 0 t 16 0 t 16 0', { s: ACC, w: 2.2 });
    b += T(224, 80, 'UV light (hν)', { s: 15, f: ACC, w: '700' });
    b += A('M168 128 Q 132 96 122 116', 'ri-half', { c: ACC });
    b += A('M178 134 Q 206 170 214 158', 'ri-half', { c: ACC });
    b += T(171, 190, 'homolytic fission', { a: 'middle', s: 15, f: ACC, w: '700' });
    b += T(171, 211, 'one electron stays on each atom', { a: 'middle', s: 13.5, f: MUTE });
    b += RA(300, 127, 360, 127, 'ri-ink');
    b += T(474, 148, '2 Cl•', { a: 'middle', s: 36, w: '600' });
    b += T(474, 179, 'two chlorine radicals', { a: 'middle', s: 15, w: '600' });
    b += T(474, 200, 'each has an unpaired electron', { a: 'middle', s: 13.5, f: MUTE });
    b += T(24, 233, 'Initiation starts the chain reaction: UV supplies the energy to break the bond.', { s: 13, f: MUTE });
    window.OCHEM.svg['radical-initiation'] = wrap('radical-initiation', 640, 242,
      'Radical initiation: UV light breaks chlorine, Cl2, homolytically into two chlorine radicals, Cl•.', b);
  })();

  /* =====================================================================
   * 2. radical-propagation
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['rp-ink', INK]]);
    b += halfMarkers([['rp-half', ACC]]);
    b += T(24, 28, 'Propagation — a radical is used and regenerated in each step', { s: 15, f: ACC, w: '700' });
    b += R(18, 40, 604, 122, { so: 0.28 });
    b += T(32, 62, 'Step 1 · Cl• + CH₄ → •CH₃ + HCl', { s: 14.5, w: '700', f: ACC });
    /* CH4 */
    var c0 = lab(120, 122, 'C', { a: 'middle', s: 23, w: '600' });
    var hA = lab(86, 86, 'H', { a: 'middle', s: 19 });
    var hB = lab(154, 86, 'H', { a: 'middle', s: 19 });
    var hC = lab(86, 155, 'H', { a: 'middle', s: 19 });
    var hD = lab(154, 155, 'H', { a: 'middle', s: 19 });
    b += c0.svg + hA.svg + hB.svg + hC.svg + hD.svg;
    b += bond(c0, hA) + bond(c0, hB) + bond(c0, hC) + bond(c0, hD);
    /* Cl radical */
    var clr = lab(241, 102, 'Cl', { a: 'middle', s: 24, w: '600' });
    b += clr.svg;
    b += C(r1(clr.x2 + 3.5), r1(clr.yT + 1), 2.6, { f: INK });
    b += A('M252 86 Q 214 70 166 82', 'rp-half', { c: ACC });
    b += A('M140 106 Q 182 124 224 114', 'rp-half', { c: ACC });
    b += RA(300, 111, 346, 111, 'rp-ink');
    b += T(395, 116, '•CH₃', { a: 'middle', s: 24, w: '600' });
    b += T(445, 116, '+', { a: 'middle', s: 22 });
    b += T(491, 116, 'HCl', { a: 'middle', s: 24, w: '600' });
    b += T(395, 142, 'methyl radical', { a: 'middle', s: 12.5, f: MUTE });
    b += T(491, 142, 'hydrogen chloride', { a: 'middle', s: 12.5, f: MUTE });
    /* Step 2 */
    b += R(18, 172, 604, 124, { so: 0.28 });
    b += T(32, 195, 'Step 2 · •CH₃ + Cl₂ → CH₃Cl + Cl•', { s: 14.5, w: '700', f: ACC });
    b += C(48, 243, 2.6, { f: INK });
    var me = lab(82, 252, 'CH₃', { a: 'middle', s: 24, w: '600' });
    var cl1 = lab(175, 252, 'Cl', { a: 'middle', s: 26, w: '600' });
    var cl2 = lab(251, 252, 'Cl', { a: 'middle', s: 26, w: '600' });
    b += me.svg + cl1.svg + cl2.svg;
    b += bond(cl1, cl2, { w: 2.8 });
    b += A('M50 236 Q 92 202 156 226', 'rp-half', { c: ACC });
    b += A('M214 232 Q 233 212 246 224', 'rp-half', { c: ACC });
    b += RA(286, 243, 331, 243, 'rp-ink');
    b += T(393, 252, 'CH₃Cl', { a: 'middle', s: 24, w: '600' });
    b += T(444, 252, '+', { a: 'middle', s: 22 });
    b += T(489, 252, 'Cl•', { a: 'middle', s: 24, w: '600' });
    b += T(393, 277, 'chloromethane', { a: 'middle', s: 12.5, f: MUTE });
    b += T(490, 277, 'chlorine radical', { a: 'middle', s: 12.5, f: MUTE });
    b += T(24, 317, 'Both propagation steps are fast. A radical is regenerated each time, so the chain continues.', { s: 13.5, f: MUTE });
    window.OCHEM.svg['radical-propagation'] = wrap('radical-propagation', 640, 328,
      'Radical propagation: Cl• reacts with methane to give •CH3 and HCl; •CH3 then reacts with Cl2 to give CH3Cl and a new Cl•.', b);
  })();

  /* =====================================================================
   * 3. radical-termination
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['rt-ink', INK]]);
    b += T(24, 28, 'Termination — two radicals pair up, so the chain stops', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'The two unpaired electrons form a covalent bond. No new radical is produced.', { s: 13.5, f: MUTE });
    /* row 1: Cl• + Cl• */
    b += T(53, 102, 'Cl', { a: 'middle', s: 26, w: '600' });
    b += C(73, 92, 2.8, { f: INK });
    b += T(93, 102, '+', { a: 'middle', s: 22 });
    b += T(132, 102, 'Cl', { a: 'middle', s: 26, w: '600' });
    b += C(152, 92, 2.8, { f: INK });
    b += RA(178, 92, 238, 92, 'rt-ink');
    b += T(304, 102, 'Cl–Cl', { a: 'middle', s: 26, w: '600' });
    b += T(420, 100, 'chlorine, Cl₂', { s: 14.5 });
    /* row 2: CH3• + Cl• */
    b += T(60, 172, 'CH₃', { a: 'middle', s: 24, w: '600' });
    b += C(88, 162, 2.8, { f: INK });
    b += T(109, 172, '+', { a: 'middle', s: 22 });
    b += T(148, 172, 'Cl', { a: 'middle', s: 24, w: '600' });
    b += C(168, 162, 2.8, { f: INK });
    b += RA(191, 162, 247, 162, 'rt-ink');
    b += T(318, 172, 'CH₃Cl', { a: 'middle', s: 24, w: '600' });
    b += T(420, 170, 'chloromethane', { s: 14.5 });
    /* row 3: CH3• + CH3• */
    b += T(54, 242, 'CH₃', { a: 'middle', s: 24, w: '600' });
    b += C(81, 232, 2.8, { f: INK });
    b += T(102, 242, '+', { a: 'middle', s: 22 });
    b += T(142, 242, 'CH₃', { a: 'middle', s: 24, w: '600' });
    b += C(169, 232, 2.8, { f: INK });
    b += RA(190, 232, 246, 232, 'rt-ink');
    b += T(321, 242, 'H₃C–CH₃', { a: 'middle', s: 24, w: '600' });
    b += T(420, 240, 'ethane, C₂H₆', { s: 14.5 });
    b += T(24, 285, 'Termination is much less frequent than propagation, but it ends the chain.', { s: 13.5, f: MUTE });
    window.OCHEM.svg['radical-termination'] = wrap('radical-termination', 640, 298,
      'Radical termination: two radicals combine to form Cl2, CH3Cl or ethane (C2H6), removing the chain carriers.', b);
  })();

  /* =====================================================================
   * 4. electrophilic-addition-hbr
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['hbr-ink', INK], ['hbr-acc', ACC]]);
    b += T(24, 28, 'Electrophilic addition of HBr to propene — Markovnikov addition', { s: 15, f: ACC, w: '700' });
    b += T(24, 54, 'Step 1 — slow, rate-determining: the π bond attacks Hδ⁺', { s: 14, w: '700' });
    /* propene: H₃C on the left so the bond meets carbon, not hydrogen */
    var p3 = lab(56, 152, 'H₃C', { a: 'middle', s: 20, w: '600' });
    var p2 = lab(128, 116, 'CH', { a: 'middle', s: 20, w: '600' });
    var p1 = lab(200, 152, 'CH₂', { a: 'middle', s: 20, w: '600' });
    b += p3.svg + p2.svg + p1.svg;
    b += bond(p3, p2);
    b += doubleBond(p2, p1, 3.4);
    /* HBr */
    var hbrH = lab(292, 106, 'H', { a: 'middle', s: 25, w: '600' });
    var hbrBr = lab(360, 106, 'Br', { a: 'middle', s: 25, w: '600' });
    b += hbrH.svg + hbrBr.svg;
    b += bond(hbrH, hbrBr, { w: 2.6 });
    b += T(292, 76, 'δ⁺', { a: 'middle', s: 14, f: ACC, w: '700' });
    b += T(360, 76, 'δ⁻', { a: 'middle', s: 14, f: ACC, w: '700' });
    b += A('M158 126 Q 200 62 274 110', 'hbr-acc');
    b += A('M318 104 Q 332 126 344 116', 'hbr-acc');
    b += RA(398, 108, 447, 108, 'hbr-ink');
    /* carbocation */
    var cb3 = lab(505, 136, 'H₃C', { a: 'middle', s: 20, w: '600' });
    var cb2 = lab(568, 110, 'CH⁺', { a: 'middle', s: 21, w: '600' });
    var cb1 = lab(632, 136, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += cb3.svg + cb2.svg + cb1.svg;
    b += bond(cb3, cb2) + bond(cb2, cb1);
    b += T(568, 156, 'secondary carbocation', { a: 'middle', s: 13, f: MUTE });
    b += T(568, 174, 'more stable than a primary', { a: 'middle', s: 12.5, f: MUTE });
    b += T(682, 136, 'Br⁻', { a: 'middle', s: 22, w: '600' });
    b += T(682, 158, 'bromide ion', { a: 'middle', s: 12.5, f: MUTE });
    /* Step 2 */
    b += T(24, 207, 'Step 2 — fast: Br⁻ attacks the planar carbocation from either face', { s: 14, w: '700', f: ACC });
    var s23 = lab(60, 284, 'H₃C', { a: 'middle', s: 20, w: '600' });
    var s22 = lab(128, 258, 'CH⁺', { a: 'middle', s: 21, w: '600' });
    var s21 = lab(196, 284, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += s23.svg + s22.svg + s21.svg;
    b += bond(s23, s22) + bond(s22, s21);
    b += T(260, 231, 'Br⁻', { a: 'middle', s: 24, w: '600' });
    b += C(246, 241, 2.2, { f: ACC });
    b += C(252, 247, 2.2, { f: ACC });
    b += A('M244 248 Q 200 226 154 246', 'hbr-acc');
    b += RA(318, 250, 368, 250, 'hbr-ink');
    /* 2-bromopropane */
    var pr2 = lab(500, 254, 'CH', { a: 'middle', s: 20, w: '600' });
    var pr3 = lab(425, 288, 'H₃C', { a: 'middle', s: 20, w: '600' });
    var pr1 = lab(575, 288, 'CH₃', { a: 'middle', s: 20, w: '600' });
    var prBr = lab(500, 309, 'Br', { a: 'middle', s: 20, w: '600' });
    b += pr2.svg + pr3.svg + pr1.svg + prBr.svg;
    b += bond(pr2, pr3) + bond(pr2, pr1) + bond(pr2, prBr);
    b += T(500, 339, '2-bromopropane (major product)', { a: 'middle', s: 14, f: ACC, w: '700' });
    /* notes */
    b += L(24, 351, 696, 351, { w: 1, o: 0.25 });
    b += T(24, 371, 'Markovnikov: H adds to the carbon with more H atoms (CH₂) → the more stable secondary carbocation forms.', { s: 13.5 });
    b += T(24, 391, 'Minor product: 1-bromopropane, formed via the less stable primary carbocation.', { s: 13.5, f: MUTE });
    window.OCHEM.svg['electrophilic-addition-hbr'] = wrap('electrophilic-addition-hbr', 720, 402,
      'Electrophilic addition of HBr to propene: the alkene pi bond attacks H delta plus, forming a secondary carbocation; bromide attacks to give 2-bromopropane, the Markovnikov major product.', b);
  })();

  /* =====================================================================
   * 5. electrophilic-addition-br2
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['br2-ink', INK], ['br2-acc', ACC]]);
    b += T(24, 28, 'Electrophilic addition of Br₂ to ethene — via a bromonium ion (anti addition)', { s: 15, f: ACC, w: '700' });
    b += T(24, 52, 'Step 1 — Br₂ is polarised by the π bond: an induced dipole forms', { s: 14, w: '700' });
    /* ethene */
    var e1 = lab(108, 144, 'H₂C', { a: 'middle', s: 22, w: '600' });
    var e2 = lab(252, 144, 'CH₂', { a: 'middle', s: 22, w: '600' });
    b += e1.svg + e2.svg;
    b += doubleBond(e1, e2, 3.6, { w: 2.6 });
    /* Br2 */
    var brA = lab(350, 130, 'Br', { a: 'middle', s: 24, w: '600' });
    var brB = lab(435, 130, 'Br', { a: 'middle', s: 24, w: '600' });
    b += brA.svg + brB.svg;
    b += bond(brA, brB, { w: 2.6 });
    b += T(350, 94, 'δ⁺', { a: 'middle', s: 14, f: ACC, w: '700' });
    b += T(435, 94, 'δ⁻', { a: 'middle', s: 14, f: ACC, w: '700' });
    b += A('M180 129 Q 250 62 337 108', 'br2-acc');
    b += A('M393 124 Q 407 146 423 136', 'br2-acc');
    b += T(24, 168, 'Electron-rich C=C repels electrons in Br–Br: the nearer Br becomes δ⁺ and the far Br becomes δ⁻.', { s: 13.5, f: MUTE });
    b += T(24, 188, 'The π bond then attacks the δ⁺ Br, and the Br–Br bond breaks.', { s: 13.5, f: MUTE });
    /* Step 2 */
    b += T(24, 216, 'Step 2 — a cyclic bromonium ion forms; Br⁻ then attacks from the opposite face', { s: 14, w: '700', f: ACC });
    /* bromonium ion */
    var boBr = lab(120, 262, 'Br⁺', { a: 'middle', s: 22, w: '600' });
    var boL = lab(62, 320, 'CH₂', { a: 'middle', s: 18, w: '600' });
    var boR = lab(178, 320, 'CH₂', { a: 'middle', s: 18, w: '600' });
    b += boBr.svg + boL.svg + boR.svg;
    b += bond(boBr, boL) + bond(boBr, boR) + bond(boL, boR);
    b += T(120, 345, 'bromonium ion (cyclic)', { a: 'middle', s: 13, f: MUTE });
    /* bromide */
    var brIon = lab(270, 264, 'Br⁻', { a: 'middle', s: 24, w: '600' });
    b += brIon.svg;
    b += C(r1(brIon.x1 - 8), r1(brIon.cy - 2), 2.2, { f: ACC });
    b += C(r1(brIon.x1 - 8), r1(brIon.cy + 5), 2.2, { f: ACC });
    b += A('M' + r1(brIon.x1 - 6) + ' ' + r1(brIon.yB + 4) + ' Q 228 326 196 334', 'br2-acc');
    b += T(226, 362, 'backside attack', { a: 'middle', s: 13, f: ACC, w: '700' });
    b += RA(310, 290, 360, 290, 'br2-ink');
    /* product: anti addition wedge / hash */
    var pe1 = lab(442, 304, 'CH₂', { a: 'middle', s: 18, w: '600' });
    var pe2 = lab(542, 304, 'CH₂', { a: 'middle', s: 18, w: '600' });
    var peBr1 = lab(389, 252, 'Br', { a: 'middle', s: 19, w: '600' });
    var peBr2 = lab(596, 346, 'Br', { a: 'middle', s: 19, w: '600' });
    b += pe1.svg + pe2.svg + peBr1.svg + peBr2.svg;
    b += bond(pe1, pe2);
    b += wedgeTo(r1(pe1.ax), r1(pe1.cy + 2), peBr1, 7.5);
    b += hashTo(r1(pe2.ax), r1(pe2.cy + 2), peBr2, 8);
    b += T(492, 375, '1,2-dibromoethane', { a: 'middle', s: 14, w: '600' });
    b += T(24, 402, 'Anti addition: the two Br atoms add on opposite faces of the C=C bond.', { s: 13.5 });
    b += T(24, 422, 'The bromonium ion is a cyclic intermediate, not a free carbocation.', { s: 13.5, f: MUTE });
    window.OCHEM.svg['electrophilic-addition-br2'] = wrap('electrophilic-addition-br2', 720, 434,
      'Electrophilic addition of bromine to ethene: an induced dipole in Br2 leads to a cyclic bromonium ion; bromide attacks from the opposite face giving anti addition of two bromine atoms.', b);
  })();

  /* =====================================================================
   * 10. oxidation-alcohol-k2cr2o7
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['ox-ink', INK], ['ox-acc', ACC], ['ox-grn', GREEN]]);
    b += T(24, 28, 'Oxidation of alcohols — K₂Cr₂O₇/H₂SO₄ (acidified dichromate), heat', { s: 15, f: ACC, w: '700' });
    b += T(24, 52, 'Primary alcohols: aldehyde under distillation → carboxylic acid under reflux.', { s: 13.5 });
    /* Row 1: primary, distil */
    b += T(24, 92, 'Primary + limited oxidation (distil)', { s: 14, w: '700', f: ACC });
    b += T(80, 138, 'CH₃CH₂OH', { s: 19, w: '600' });
    b += T(80, 160, 'ethanol', { a: 'middle', s: 12.5, f: MUTE });
    /* oxidation arrow with conditions */
    b += L(216, 128, 340, 128, { w: 2.4 });
    b += P('M340 122 l10 6 -10 6', { f: INK, s: null });
    b += T(278, 106, 'K₂Cr₂O₇/H₂SO₄', { a: 'middle', s: 12.5, w: '700' });
    b += T(278, 148, 'limited, distil out aldehyde', { a: 'middle', s: 12, f: MUTE });
    b += T(430, 138, 'CH₃CHO', { s: 19, w: '600' });
    b += T(430, 160, 'ethanal (aldehyde)', { a: 'middle', s: 12.5, f: MUTE });
    b += T(560, 138, '[O]', { a: 'middle', s: 15, f: ACC, w: '700' });
    /* Row 2: further oxidation, reflux */
    b += T(24, 204, 'Primary + strong oxidation (reflux)', { s: 14, w: '700', f: ACC });
    b += T(80, 250, 'CH₃CH₂OH', { s: 19, w: '600' });
    b += L(216, 240, 340, 240, { w: 2.4 });
    b += P('M340 234 l10 6 -10 6', { f: INK, s: null });
    b += T(278, 218, 'excess K₂Cr₂O₇/H₂SO₄', { a: 'middle', s: 12.5, w: '700' });
    b += T(278, 260, 'reflux', { a: 'middle', s: 12, f: MUTE });
    b += T(430, 250, 'CH₃COOH', { s: 19, w: '600' });
    b += T(430, 272, 'ethanoic acid (carboxylic)', { a: 'middle', s: 12.5, f: MUTE });
    b += T(560, 250, '2 × [O]', { a: 'middle', s: 15, f: ACC, w: '700' });
    /* Row 3: secondary */
    b += T(24, 316, 'Secondary alcohol (reflux)', { s: 14, w: '700', f: ACC });
    b += T(80, 362, 'CH₃CHOHCH₃', { s: 19, w: '600' });
    b += T(80, 384, 'propan-2-ol', { a: 'middle', s: 12.5, f: MUTE });
    b += L(216, 352, 340, 352, { w: 2.4 });
    b += P('M340 346 l10 6 -10 6', { f: INK, s: null });
    b += T(278, 330, 'K₂Cr₂O₇/H₂SO₄', { a: 'middle', s: 12.5, w: '700' });
    b += T(278, 372, 'reflux', { a: 'middle', s: 12, f: MUTE });
    b += T(430, 362, 'CH₃COCH₃', { s: 19, w: '600' });
    b += T(430, 384, 'propanone (ketone)', { a: 'middle', s: 12.5, f: MUTE });
    b += T(560, 362, '[O]', { a: 'middle', s: 15, f: ACC, w: '700' });
    /* Row 4: tertiary */
    b += T(24, 430, 'Tertiary alcohol', { s: 14, w: '700', f: ACC });
    b += T(80, 476, '(CH₃)₃COH', { s: 19, w: '600' });
    b += T(80, 498, '2-methylpropan-2-ol', { a: 'middle', s: 12.5, f: MUTE });
    b += L(216, 466, 330, 466, { w: 2.4, d: '7 5' });
    b += T(273, 444, 'no reaction', { a: 'middle', s: 13, f: MUTE, i: 'italic' });
    b += T(278, 486, 'no H on the carbon bearing OH', { a: 'middle', s: 12, f: MUTE });
    b += T(430, 476, 'resistant to oxidation', { s: 14, f: MUTE, i: 'italic' });
    /* colour notes */
    b += L(24, 522, 616, 522, { w: 1, o: 0.25 });
    b += T(24, 542, 'Observation: orange Cr₂O₇²⁻ → green Cr³⁺ when an alcohol is oxidised.', { s: 13.5 });
    b += C(470, 532, 5, { f: ORANGE });
    b += T(480, 537, 'orange', { s: 12.5, f: MUTE });
    b += RA(524, 532, 542, 532, 'ox-ink');
    b += C(550, 532, 5, { f: GREEN });
    b += T(560, 537, 'green', { s: 12.5, f: MUTE });
    b += T(24, 562, 'Aldehydes reduce dichromate (green); ketones do not — the standard distinguishing test.', { s: 13.5, f: MUTE });
    window.OCHEM.svg['oxidation-alcohol-k2cr2o7'] = wrap('oxidation-alcohol-k2cr2o7', 640, 574,
      'Oxidation of alcohols with acidified dichromate: primary alcohols give aldehydes then carboxylic acids, secondary alcohols give ketones, tertiary alcohols resist oxidation; orange dichromate turns green.', b);
  })();

  /* =====================================================================
   * 11. esterification
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['es-ink', INK], ['es-acc', ACC]]);
    b += T(24, 28, 'Esterification — carboxylic acid + alcohol, conc. H₂SO₄ catalyst', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'A condensation: the two molecules join and a molecule of water is eliminated.', { s: 13.5, f: MUTE });
    /* overall */
    b += R(18, 64, 684, 152, { so: 0.28 });
    b += T(34, 88, 'Overall reaction (reversible)', { s: 14, w: '700', f: ACC });
    b += T(86, 146, 'CH₃COOH', { a: 'middle', s: 20, w: '600' });
    b += T(86, 168, 'ethanoic acid', { a: 'middle', s: 12, f: MUTE });
    b += T(168, 146, '+', { a: 'middle', s: 18 });
    b += T(232, 146, 'C₂H₅OH', { a: 'middle', s: 20, w: '600' });
    b += T(232, 168, 'ethanol', { a: 'middle', s: 12, f: MUTE });
    b += L(292, 138, 344, 138, { w: 2.2 });
    b += P('M344 132 l10 6 -10 6', { f: INK, s: null });
    b += T(318, 118, 'conc. H₂SO₄', { a: 'middle', s: 12, w: '700' });
    b += T(318, 160, 'heat, reflux', { a: 'middle', s: 12, f: MUTE });
    b += T(432, 146, 'CH₃COOC₂H₅', { a: 'middle', s: 20, w: '600' });
    b += T(432, 168, 'ethyl ethanoate (ester)', { a: 'middle', s: 12, f: MUTE });
    b += T(530, 146, '+', { a: 'middle', s: 18 });
    b += T(572, 146, 'H₂O', { a: 'middle', s: 20, w: '600' });
    b += T(572, 168, 'water', { a: 'middle', s: 12, f: MUTE });
    b += T(34, 196, 'Reversible: remove the water or use excess alcohol to push the equilibrium towards the ester.', { s: 12.5, f: MUTE });
    /* mechanism outline */
    b += R(18, 226, 684, 150, { so: 0.28 });
    b += T(34, 246, 'Mechanism outline — the alcohol oxygen attacks the carbonyl carbon', { s: 13.5, w: '700', f: ACC });
    /* acid fragment: H₃C–C(=O)–OH */
    var esO = lab(150, 282, 'O', { a: 'middle', s: 19, w: '600' });
    var esC = lab(150, 322, 'C', { a: 'middle', s: 19, w: '600' });
    var esMe = lab(92, 328, 'H₃C', { a: 'middle', s: 18, w: '600' });
    var esOH = lab(224, 328, 'OH', { a: 'middle', s: 18, w: '600' });
    b += esO.svg + esC.svg + esMe.svg + esOH.svg;
    b += doubleBond(esO, esC, 4.2, { w: 2 });
    b += bond(esC, esMe);
    b += bond(esC, esOH);
    /* alcohol fragment */
    var esEt = lab(306, 330, 'C₂H₅', { a: 'middle', s: 18, w: '600' });
    var esO2 = lab(352, 316, 'O', { a: 'middle', s: 18, w: '600' });
    var esH = lab(392, 330, 'H', { a: 'middle', s: 17, w: '600' });
    b += esEt.svg + esO2.svg + esH.svg;
    b += bond(esEt, esO2) + bond(esO2, esH);
    b += C(r1(esO2.x2 - 1), r1(esO2.yT - 9), 2.3, { f: ACC });
    b += C(r1(esO2.x2 + 5), r1(esO2.yT - 4), 2.3, { f: ACC });
    b += A('M' + r1(esO2.x2 + 5) + ' ' + r1(esO2.yT - 6) + ' Q 286 264 ' + r1(esC.x2 + 8) + ' ' + r1(esC.yT + 5), 'es-acc');
    b += T(276, 260, 'lone pair on the alcohol O attacks the C', { a: 'middle', s: 12, f: MUTE });
    b += A('M' + r1(esO.x2 + 2) + ' ' + r1(esO.yB + 10) + ' Q ' + r1(esO.x2 + 20) + ' ' + r1(esO.yB + 7) + ' ' + r1(esO.x2 + 16) + ' ' + r1(esO.yB), 'es-acc');
    b += T(452, 296, 'the alcohol O stays in the ester;', { s: 12.5, f: MUTE });
    b += T(452, 316, 'the acid –OH leaves with H from the', { s: 12.5, f: MUTE });
    b += T(452, 334, 'alcohol, as water.', { s: 12.5, f: MUTE });
    b += T(34, 360, 'After the attack a tetrahedral intermediate forms; proton transfer and loss of water give the ester.', { s: 12.5, f: MUTE });
    /* notes */
    b += L(24, 388, 696, 388, { w: 1, o: 0.25 });
    b += T(24, 408, 'The acid catalyst is regenerated, not used up. Esters are named alkyl alkanoate: ethyl ethanoate.', { s: 13 });
    b += T(24, 428, 'Esterification is slow, so heat with reflux; the reaction stops at equilibrium unless water is removed.', { s: 13, f: MUTE });
    window.OCHEM.svg['esterification'] = wrap('esterification', 720, 440,
      'Esterification of ethanoic acid with ethanol: the alcohol oxygen attacks the carbonyl carbon and water is eliminated, giving ethyl ethanoate; the reaction is reversible and catalysed by concentrated sulfuric acid.', b);
  })();

  /* =====================================================================
   * 12. ester-hydrolysis
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['eh-ink', INK], ['eh-base', GREEN]]);
    b += T(24, 28, 'Hydrolysis of esters — acid gives the acid, alkali gives the salt', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Both reactions are the reverse of esterification: the ester is split by water.', { s: 13.5, f: MUTE });
    /* acid hydrolysis */
    b += R(18, 64, 684, 148, { so: 0.28 });
    b += T(34, 90, 'Acid hydrolysis — dilute H₂SO₄ or dilute HCl, heat', { s: 14, w: '700', f: ACC });
    b += T(50, 136, 'CH₃COOC₂H₅  +  H₂O', { s: 18, w: '600' });
    b += RA(250, 130, 300, 130, 'eh-ink');
    b += T(275, 112, 'dilute H₂SO₄', { a: 'middle', s: 12, f: MUTE });
    b += T(275, 152, 'reflux', { a: 'middle', s: 12, f: MUTE });
    b += T(316, 136, 'CH₃COOH  +  C₂H₅OH', { s: 18, w: '600' });
    b += T(316, 158, 'ethanoic acid + ethanol', { s: 12.5, f: MUTE });
    b += T(34, 190, 'Reversible: an equilibrium is reached, so the ester is not completely hydrolysed.', { s: 12.5, f: MUTE });
    /* alkaline hydrolysis */
    b += R(18, 222, 684, 148, { so: 0.28 });
    b += T(34, 248, 'Alkaline hydrolysis (saponification) — NaOH(aq), heat / reflux', { s: 14, w: '700', f: GREEN });
    b += T(50, 302, 'CH₃COOC₂H₅  +  NaOH', { s: 18, w: '600' });
    b += RA(258, 296, 308, 296, 'eh-base', GREEN);
    b += T(283, 278, 'NaOH(aq)', { a: 'middle', s: 12, f: MUTE });
    b += T(283, 318, 'reflux', { a: 'middle', s: 12, f: MUTE });
    b += T(322, 302, 'CH₃COO⁻Na⁺  +  C₂H₅OH', { s: 18, w: '600' });
    b += T(322, 324, 'sodium ethanoate + ethanol', { s: 12.5, f: MUTE });
    b += T(34, 356, 'Irreversible: the carboxylic acid is deprotonated at once, so hydrolysis goes to completion.', { s: 12.5, f: MUTE });
    b += T(24, 392, 'Why the difference? In alkali the acid is removed as its salt (an acid–base reaction), pulling the equilibrium over.', { s: 13 });
    b += T(24, 412, 'Acidify the alkaline product to regenerate the acid: CH₃COO⁻ + H⁺ → CH₃COOH.', { s: 13, f: MUTE });
    b += T(24, 432, 'Both routes keep the alcohol intact — the O–C(alkyl) bond is not broken.', { s: 13, f: MUTE });
    window.OCHEM.svg['ester-hydrolysis'] = wrap('ester-hydrolysis', 720, 444,
      'Hydrolysis of ethyl ethanoate: acid hydrolysis is reversible and gives ethanoic acid plus ethanol, while alkaline hydrolysis is irreversible and gives sodium ethanoate plus ethanol.', b);
  })();

  /* =====================================================================
   * 13. nitrile-hydrolysis
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['nit-ink', INK], ['nit-acc', ACC]]);
    b += T(24, 28, 'Hydrolysis of nitriles — R–CN to R–COOH, via the amide', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'The nitrile carbon is δ⁺; water adds to the C≡N bond and the amide is hydrolysed further.', { s: 13.5, f: MUTE });
    b += R(18, 64, 684, 132, { so: 0.28 });
    b += T(34, 88, 'Acid conditions — dilute H₂SO₄ or dilute HCl, heat (reflux)', { s: 14, w: '700', f: ACC });
    b += T(78, 144, 'R–C≡N', { a: 'middle', s: 20, w: '600' });
    b += T(78, 166, 'nitrile', { a: 'middle', s: 12, f: MUTE });
    b += RA(148, 136, 200, 136, 'nit-ink');
    b += T(174, 116, 'H₂O, H⁺', { a: 'middle', s: 11.5, f: MUTE });
    b += T(174, 158, 'step 1', { a: 'middle', s: 11, f: ACC, w: '700' });
    b += T(270, 144, 'R–CONH₂', { a: 'middle', s: 20, w: '600' });
    b += T(270, 166, 'amide (intermediate)', { a: 'middle', s: 12, f: MUTE });
    b += RA(340, 136, 392, 136, 'nit-ink');
    b += T(366, 116, 'H₂O, H⁺, heat', { a: 'middle', s: 11.5, f: MUTE });
    b += T(366, 158, 'step 2', { a: 'middle', s: 11, f: ACC, w: '700' });
    b += T(462, 144, 'R–COOH', { a: 'middle', s: 20, w: '600' });
    b += T(462, 166, 'carboxylic acid', { a: 'middle', s: 12, f: MUTE });
    b += T(562, 144, '+  NH₄⁺', { a: 'middle', s: 18, w: '600' });
    b += T(562, 166, 'ammonium ion', { a: 'middle', s: 12, f: MUTE });
    b += R(18, 208, 684, 84, { so: 0.28 });
    b += T(34, 234, 'Alkaline conditions — NaOH(aq), heat', { s: 14, w: '700', f: GREEN });
    b += T(34, 264, 'R–C≡N + NaOH + H₂O → R–COO⁻Na⁺ + NH₃', { s: 16, w: '600' });
    b += T(34, 282, 'gives the carboxylate salt; acidify to isolate R–COOH.', { s: 12.5, f: MUTE });
    b += T(24, 318, 'Exam points: the amide is a genuine intermediate — under mild conditions it can be isolated.', { s: 13 });
    b += T(24, 338, 'Chain extension: halogenoalkane + CN⁻ makes the nitrile, hydrolysis then makes the acid with one extra carbon.', { s: 13 });
    b += T(24, 358, 'Nitriles also add H₂ (Ni, heat) to give amines, and reduce with LiAlH₄.', { s: 13, f: MUTE });
    window.OCHEM.svg['nitrile-hydrolysis'] = wrap('nitrile-hydrolysis', 720, 370,
      'Hydrolysis of a nitrile: hot dilute acid converts R-CN via the amide R-CONH2 into the carboxylic acid R-COOH and ammonium ions; alkali gives the carboxylate salt and ammonia.', b);
  })();

  /* =====================================================================
   * 14. alcohol-oxidation  (canonical key) — full diagram defined below
   * ===================================================================== */
  window.OCHEM.svg['alcohol-oxidation'] = window.OCHEM.svg['oxidation-alcohol-k2cr2o7'];

  /* =====================================================================
   * 15. iodoform
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['iof-ink', INK], ['iof-acc', ACC]]);
    b += T(24, 28, 'Iodoform test — the CH₃CO– and CH₃CH(OH)– groups', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Reagents: iodine in aqueous sodium hydroxide (the mixture generates NaOI). Warm gently.', { s: 13.5, f: MUTE });
    /* highlight panel — dashed boxes hug the CH₃–CO / CH₃–CH(OH) part */
    b += R(18, 64, 684, 120, { so: 0.28 });
    b += T(34, 88, 'The group that must be present', { s: 13.5, w: '700', f: ACC });
    var ioA = lab(66, 140, 'CH₃–CO–R', { s: 20, w: '600' });
    var ioAh = lab(66, 140, 'CH₃–CO', { s: 20, w: '600' });
    b += R(r1(ioAh.x1 - 6), r1(ioAh.yT - 4), r1(ioAh.x2 - ioAh.x1 + 12), r1(ioAh.yB - ioAh.yT + 8), { f: ACC, fo: 0.12, s: ACC, d: '5 4', rx: 6, w: 1.6 });
    b += ioA.svg;
    b += T(r1((ioAh.x1 + ioAh.x2) / 2), 180, 'methyl ketone', { a: 'middle', s: 12, f: MUTE });
    b += T(240, 140, 'or', { a: 'middle', s: 15, f: MUTE, i: 'italic' });
    var ioB = lab(302, 140, 'CH₃–CH(OH)–R', { s: 20, w: '600' });
    var ioBh = lab(302, 140, 'CH₃–CH(OH)', { s: 20, w: '600' });
    b += R(r1(ioBh.x1 - 6), r1(ioBh.yT - 4), r1(ioBh.x2 - ioBh.x1 + 12), r1(ioBh.yB - ioBh.yT + 8), { f: ACC, fo: 0.12, s: ACC, d: '5 4', rx: 6, w: 1.6 });
    b += ioB.svg;
    b += T(r1((ioBh.x1 + ioBh.x2) / 2), 180, 'secondary alcohol with CH₃ next to CH(OH)', { a: 'middle', s: 12, f: MUTE });
    b += T(640, 140, 'CH₃CO–', { a: 'middle', s: 16, w: '600', f: ACC });
    b += T(640, 162, 'highlighted part', { a: 'middle', s: 11.5, f: MUTE });
    /* equations */
    b += R(18, 194, 684, 150, { so: 0.28 });
    b += T(34, 218, 'Equations', { s: 13.5, w: '700', f: ACC });
    b += T(34, 246, 'CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃COONa + 3NaI + 3H₂O', { s: 14, w: '600' });
    b += T(34, 266, 'ethanal / ethanol / methyl ketones all give CHI₃', { s: 12, f: MUTE });
    b += T(34, 300, 'CH₃CH(OH)CH₃ + 4I₂ + 6NaOH →', { s: 14, w: '600' });
    b += T(48, 320, 'CHI₃ + CH₃COONa + 5NaI + 5H₂O', { s: 14, w: '600' });
    b += T(34, 338, 'The alcohol is first oxidised in situ to the methyl ketone, then iodinated.', { s: 12, f: MUTE });
    /* yellow precipitate */
    b += T(552, 216, 'Positive result', { a: 'middle', s: 13, w: '700', f: YELLOW });
    b += C(560, 262, 8, { f: YELLOW, s: YELLOW, w: 1.4 });
    b += C(584, 252, 8, { f: YELLOW, s: YELLOW, w: 1.4 });
    b += C(606, 266, 8, { f: YELLOW, s: YELLOW, w: 1.4 });
    b += C(578, 282, 8, { f: YELLOW, s: YELLOW, w: 1.4 });
    b += C(602, 290, 8, { f: YELLOW, s: YELLOW, w: 1.4 });
    b += C(626, 278, 8, { f: YELLOW, s: YELLOW, w: 1.4 });
    b += C(650, 294, 8, { f: YELLOW, s: YELLOW, w: 1.4 });
    b += T(592, 316, 'yellow precipitate of CHI₃', { a: 'middle', s: 12, f: MUTE });
    b += T(592, 332, 'triiodomethane, antiseptic smell', { a: 'middle', s: 11.5, f: MUTE });
    b += L(24, 366, 696, 366, { w: 1, o: 0.25 });
    b += T(24, 386, 'Negative: methanol, propan-1-ol, and any ketone without CH₃ next to C=O give no precipitate.', { s: 13 });
    b += T(24, 406, 'Ethanal and ethanol both respond (ethanol → ethanal in situ); this is how CH₃CHO is separated from other aldehydes.', { s: 13, f: MUTE });
    window.OCHEM.svg['iodoform'] = wrap('iodoform', 720, 418,
      'Iodoform test: a CH3 group attached to C=O (or to CH(OH)) reacts with iodine and alkali to give a yellow precipitate of triiodomethane, CHI3.', b);
  })();

  /* =====================================================================
   * 16. carbocation-stability
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['cs-ink', INK], ['cs-acc', ACC]]);
    b += T(24, 30, 'Carbocation stability — alkyl groups push electron density towards C⁺', { s: 15, f: ACC, w: '700' });
    b += T(24, 52, 'Positive inductive effect: alkyl groups release electrons along the σ bonds, spreading the positive charge.', { s: 13.5, f: MUTE });
    function box(x, title, carb, sub, ind) {
      var s = R(x, 72, 208, 150, { so: 0.3 });
      s += T(x + 104, 94, title, { a: 'middle', s: 13.5, w: '700', f: ACC });
      s += T(x + 104, 138, carb, { a: 'middle', s: 21, w: '600' });
      s += T(x + 104, 166, sub, { a: 'middle', s: 12.5, f: MUTE });
      s += T(x + 104, 190, ind, { a: 'middle', s: 12, f: MUTE });
      return s;
    }
    b += box(24, 'Primary (1°)', 'CH₃CH₂⁺', 'one alkyl group', 'least stable');
    b += box(256, 'Secondary (2°)', '(CH₃)₂CH⁺', 'two alkyl groups', 'more stable');
    b += box(488, 'Tertiary (3°)', '(CH₃)₃C⁺', 'three alkyl groups', 'most stable');
    /* inductive arrows */
    b += A('M92 116 Q 112 102 138 112', 'cs-acc', { c: ACC });
    b += T(74, 214, 'inductive release', { s: 11.5, f: MUTE });
    b += A('M324 115 Q 344 101 364 111', 'cs-acc', { c: ACC });
    b += A('M400 115 Q 382 101 368 111', 'cs-acc', { c: ACC });
    b += A('M552 115 Q 568 101 584 111', 'cs-acc', { c: ACC });
    b += A('M632 115 Q 616 101 600 111', 'cs-acc', { c: ACC });
    /* energy ladder: lower on the page = lower energy = more stable */
    b += T(24, 254, 'Relative energy of the carbocation (lower = more stable)', { s: 13.5, w: '700' });
    b += L(60, 420, 660, 420, { w: 1.4, o: 0.5 });
    b += T(44, 424, 'E', { a: 'middle', s: 13, f: MUTE });
    b += T(700, 442, 'reaction progress →', { a: 'end', s: 12, f: MUTE });
    b += P('M80 282 C 112 284 128 288 160 292 C 210 300 262 322 310 334 C 362 347 414 372 462 382 C 530 394 590 400 650 403', { s: ACC, w: 2.4 });
    b += C(160, 292, 4, { f: INK });
    b += T(160, 278, '1°', { a: 'middle', s: 12, w: '700' });
    b += C(310, 334, 4, { f: INK });
    b += T(310, 320, '2°', { a: 'middle', s: 12, w: '700' });
    b += C(462, 382, 4, { f: INK });
    b += T(462, 368, '3°', { a: 'middle', s: 12, w: '700' });
    b += T(80, 464, 'A more stable carbocation forms faster, so it is the one that leads to the major product (Markovnikov’s rule).', { s: 13 });
    b += T(80, 484, 'Benzyl and allyl carbocations are also stabilised, by delocalisation of the positive charge over the ring / π system.', { s: 12.5, f: MUTE });
    window.OCHEM.svg['carbocation-stability'] = wrap('carbocation-stability', 720, 496,
      'Carbocation stability: primary, secondary and tertiary carbocations, showing the positive inductive effect of alkyl groups and the energy order 3 > 2 > 1.', b);
  })();

  /* =====================================================================
   * 17. sn2
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['sn2-ink', INK], ['sn2-acc', ACC], ['sn2-mut', MUTE]]);
    b += T(24, 28, 'SN2 — one step, bimolecular, backside attack gives inversion', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'A nucleophile attacks from the side opposite the leaving group; both happen at the same time.', { s: 13.5, f: MUTE });
    /* OH- */
    b += T(56, 196, 'HO⁻', { a: 'middle', s: 21, w: '600' });
    b += C(80, 178, 2.2, { f: ACC });
    b += C(87, 184, 2.2, { f: ACC });
    b += T(56, 166, 'nucleophile', { a: 'middle', s: 11.5, f: MUTE });
    b += A('M84 194 Q 122 208 166 197', 'sn2-acc');
    /* substrate: CH₃CH₂ and CH₃ written with C next to the wedge */
    var sC = lab(180, 196, 'C', { a: 'middle', s: 20, w: '600' });
    var sH = lab(180, 146, 'H', { a: 'middle', s: 18, w: '600' });
    var sEt = lab(124, 250, 'CH₃CH₂', { a: 'middle', s: 18, w: '600', at: 1 });
    var sMe = lab(236, 250, 'CH₃', { a: 'middle', s: 18, w: '600' });
    var sBr = lab(258, 196, 'Br', { a: 'middle', s: 19, w: '600' });
    b += sC.svg + sH.svg + sEt.svg + sMe.svg + sBr.svg;
    b += bond(sC, sH);
    b += hashTo(r1(sC.x1 - 4), r1(sC.yB - 1), sEt, 6.5);
    b += wedgeTo(r1(sC.x2 + 4), r1(sC.yB - 1), sMe, 7.5);
    b += bond(sC, sBr);
    b += T(286, 180, 'δ⁻', { s: 12, f: ACC, w: '700' });
    b += T(180, 286, 'chiral carbon: H, C₂H₅, CH₃, Br', { a: 'middle', s: 12, f: MUTE });
    /* arrow from C-Br */
    b += A('M214 206 Q 240 228 262 214', 'sn2-acc');
    b += T(256, 232, 'Br⁻ leaves', { s: 12, f: MUTE });
    /* transition state */
    b += R(340, 118, 220, 198, { d: '5 4', so: 0.45, rx: 12 });
    b += T(450, 144, 'transition state', { a: 'middle', s: 13, w: '700', f: ACC });
    b += T(450, 162, '(one step, no intermediate)', { a: 'middle', s: 11.5, f: MUTE });
    b += T(372, 214, 'HO', { a: 'middle', s: 17, w: '600' });
    b += L(394, 208, 432, 208, { d: '4 4', w: 2 });
    b += T(450, 214, 'C', { a: 'middle', s: 18, w: '600' });
    b += L(468, 208, 502, 208, { d: '4 4', w: 2 });
    b += T(524, 214, 'Br', { a: 'middle', s: 17, w: '600' });
    b += T(450, 188, 'δ⁻', { a: 'middle', s: 12, f: ACC, w: '700' });
    b += T(450, 248, 'five groups, planar-ish', { a: 'middle', s: 11.5, f: MUTE });
    b += T(450, 266, 'partial bonds shown dashed', { a: 'middle', s: 11.5, f: MUTE });
    b += T(450, 292, 'peak = rate-determining step', { a: 'middle', s: 11.5, f: MUTE });
    /* product — inverted configuration: C₂H₅ now on a solid wedge, CH₃ hashed */
    b += RA(566, 196, 592, 196, 'sn2-ink');
    var pC = lab(680, 196, 'C', { a: 'middle', s: 20, w: '600' });
    var pH = lab(680, 146, 'H', { a: 'middle', s: 17, w: '600' });
    var pEt = lab(624, 250, 'CH₃CH₂', { a: 'middle', s: 18, w: '600', at: 1 });
    var pMe = lab(736, 250, 'CH₃', { a: 'middle', s: 18, w: '600' });
    var pOH = lab(620, 196, 'OH', { a: 'middle', s: 18, w: '600' });
    b += pC.svg + pH.svg + pEt.svg + pMe.svg + pOH.svg;
    b += bond(pC, pH);
    b += bond(pC, pOH);
    b += wedgeTo(r1(pC.x1 - 4), r1(pC.yB - 1), pEt, 7.5);
    b += hashTo(r1(pC.x2 + 4), r1(pC.yB - 1), pMe, 6.5);
    b += T(680, 286, 'configuration inverted', { a: 'middle', s: 12, f: ACC, w: '700' });
    b += T(680, 304, '(Walden inversion)', { a: 'middle', s: 11.5, f: MUTE });
    b += L(24, 352, 776, 352, { w: 1, o: 0.25 });
    b += T(24, 372, 'Rate = k[halogenoalkane][nucleophile]: both species appear in the rate equation → bimolecular, second order.', { s: 13 });
    b += T(24, 392, 'Favoured by primary halogenoalkanes, strong nucleophiles, polar aprotic solvents; 3° hardly reacts.', { s: 12.5, f: MUTE });
    window.OCHEM.svg['sn2'] = wrap('sn2', 800, 412,
      'SN2 mechanism: hydroxide attacks the chiral carbon from the side opposite bromine, through a five-coordinate transition state, with inversion of configuration (Walden inversion).', b);
  })();

  /* =====================================================================
   * 18. sn1
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['sn1-ink', INK], ['sn1-acc', ACC]]);
    b += T(24, 28, 'SN1 — two steps, unimolecular, via a planar carbocation → racemisation', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Step 1 is the slow, rate-determining heterolytic fission of the C–X bond.', { s: 13.5, f: MUTE });
    /* step 1 */
    b += R(18, 64, 330, 210, { so: 0.28 });
    b += T(32, 88, 'Step 1 — slow, rate-determining', { s: 13, w: '700', f: ACC });
    b += T(32, 106, 'heterolytic fission of C–Br', { s: 11.5, f: MUTE });
    /* 2-bromopropane: H₃C on the left so the bond meets carbon */
    var s1C = lab(120, 168, 'C', { a: 'middle', s: 19, w: '600' });
    var s1T = lab(120, 132, 'CH₃', { a: 'middle', s: 15, w: '600' });
    var s1L = lab(74, 202, 'H₃C', { a: 'middle', s: 15, w: '600' });
    var s1R = lab(166, 202, 'CH₃', { a: 'middle', s: 15, w: '600' });
    var s1Br = lab(194, 168, 'Br', { a: 'middle', s: 17, w: '600' });
    b += s1C.svg + s1T.svg + s1L.svg + s1R.svg + s1Br.svg;
    b += bond(s1C, s1T) + bond(s1C, s1L) + bond(s1C, s1R) + bond(s1C, s1Br);
    b += A('M150 155 Q 180 138 220 148', 'sn1-acc');
    b += T(240, 152, 'Br⁻', { a: 'middle', s: 15, w: '600', f: ACC });
    b += RA(238, 236, 282, 236, 'sn1-ink');
    b += T(268, 222, 'slow', { a: 'middle', s: 11, f: MUTE });
    /* carbocation */
    var c2C = lab(410, 168, 'C', { a: 'middle', s: 19, w: '600' });
    var c2T = lab(410, 132, 'CH₃', { a: 'middle', s: 15, w: '600' });
    var c2L = lab(368, 202, 'H₃C', { a: 'middle', s: 15, w: '600' });
    var c2R = lab(454, 202, 'CH₃', { a: 'middle', s: 15, w: '600' });
    b += c2C.svg + c2T.svg + c2L.svg + c2R.svg;
    b += bond(c2C, c2T) + bond(c2C, c2L) + bond(c2C, c2R);
    b += T(r1(c2C.x2 + 8), r1(c2C.yT + 3), '+', { s: 15, f: ACC, w: '700' });
    b += T(442, 232, 'planar, sp² — empty p orbital', { a: 'middle', s: 11.5, f: MUTE });
    b += T(442, 250, 'the groups are 120° apart', { a: 'middle', s: 11.5, f: MUTE });
    /* step 2 */
    b += R(18, 288, 704, 178, { so: 0.28 });
    b += T(32, 312, 'Step 2 — fast: the nucleophile attacks from either face', { s: 13, w: '700', f: ACC });
    /* two faces */
    var f1C = lab(150, 368, 'C', { a: 'middle', s: 17, w: '600' });
    var f1T = lab(150, 340, 'CH₃', { a: 'middle', s: 13, w: '600' });
    var f1L = lab(110, 392, 'H₃C', { a: 'middle', s: 13, w: '600' });
    var f1R = lab(190, 392, 'CH₃', { a: 'middle', s: 13, w: '600' });
    b += f1C.svg + f1T.svg + f1L.svg + f1R.svg;
    b += bond(f1C, f1T) + bond(f1C, f1L) + bond(f1C, f1R);
    b += T(76, 350, 'OH', { a: 'middle', s: 14, w: '600' });
    b += A('M90 356 Q 112 360 130 364', 'sn1-acc');
    b += T(150, 414, 'attack from one face', { a: 'middle', s: 11, f: MUTE });
    var f2C = lab(400, 368, 'C', { a: 'middle', s: 17, w: '600' });
    var f2T = lab(400, 340, 'CH₃', { a: 'middle', s: 13, w: '600' });
    var f2L = lab(360, 392, 'H₃C', { a: 'middle', s: 13, w: '600' });
    var f2R = lab(440, 392, 'CH₃', { a: 'middle', s: 13, w: '600' });
    b += f2C.svg + f2T.svg + f2L.svg + f2R.svg;
    b += bond(f2C, f2T) + bond(f2C, f2L) + bond(f2C, f2R);
    b += T(400, 428, 'OH', { a: 'middle', s: 14, w: '600' });
    b += A('M400 412 Q 400 398 400 380', 'sn1-acc');
    b += T(400, 450, 'attack from the other face', { a: 'middle', s: 11, f: MUTE });
    b += T(606, 360, 'CH₃CH(OH)CH₃', { a: 'middle', s: 15, w: '600' });
    b += T(606, 382, '2 enantiomers, equal in amount', { a: 'middle', s: 11.5, f: MUTE });
    b += T(606, 400, '= racemic mixture → no optical activity', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(24, 486, 'Rate = k[halogenoalkane]: only the halogenoalkane appears → unimolecular, first order. Step 1 controls the rate.', { s: 12.5, f: MUTE });
    b += L(24, 502, 716, 502, { w: 1, o: 0.25 });
    b += T(24, 522, 'Favoured by tertiary halogenoalkanes (stable carbocation), weak nucleophiles and polar protic solvents (water/ethanol).', { s: 13 });
    b += T(24, 542, 'Because the carbocation is planar, OH⁻ can attack both sides equally → a 50 : 50 mixture of the two enantiomers.', { s: 13, f: MUTE });
    window.OCHEM.svg['sn1'] = wrap('sn1', 740, 556,
      'SN1 mechanism: slow heterolytic fission of 2-bromopropane gives a planar carbocation, which is attacked from either face giving a racemic mixture of two enantiomers.', b);
  })();

  /* =====================================================================
   * 19. elimination
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['el-ink', INK], ['el-acc', ACC], ['el-grn', GREEN]]);
    b += T(24, 28, 'Elimination (E2) — bromoethane + NaOH in ethanol, heat → ethene', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'OH⁻ acts as a base, not a nucleophile: it removes an H⁺ from the carbon next to the one carrying Br.', { s: 13.5, f: MUTE });
    b += T(24, 70, 'Aqueous OH⁻ gives substitution; ethanolic, concentrated OH⁻ and heat give elimination.', { s: 13.5, f: MUTE });
    /* OH- */
    b += T(80, 148, 'HO⁻', { a: 'middle', s: 22, w: '600' });
    b += C(98, 138, 2.4, { f: ACC });
    b += C(103, 144, 2.4, { f: ACC });
    b += A('M108 160 Q 60 190 102 214', 'el-acc');
    b += T(60, 200, 'base', { a: 'middle', s: 12, f: MUTE });
    b += T(60, 216, 'attacks H', { a: 'middle', s: 12, f: MUTE });
    /* H attached to the β-carbon (the CH₃), Br on the α-carbon (CH₂) */
    var elH = lab(113, 230, 'H', { a: 'middle', s: 19, w: '600' });
    var elC1 = lab(100, 272, 'H₃C', { a: 'middle', s: 19, w: '600' });
    var elC2 = lab(180, 272, 'CH₂', { a: 'middle', s: 19, w: '600' });
    var elBr = lab(252, 272, 'Br', { a: 'middle', s: 19, w: '600' });
    b += elH.svg + elC1.svg + elC2.svg + elBr.svg;
    b += bond(elH, elC1) + bond(elC1, elC2) + bond(elC2, elBr);
    b += T(100, 296, 'β-carbon', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(180, 296, 'α-carbon', { a: 'middle', s: 11.5, f: MUTE });
    /* H and Br labelled partial charges */
    b += T(136, 240, 'δ⁺', { s: 11.5, f: ACC, w: '700' });
    b += T(268, 246, 'δ⁻', { s: 11.5, f: ACC, w: '700' });
    /* arrows: C-H electrons form the pi bond, C-Br electrons go to Br */
    b += A('M120 246 Q 150 234 146 258', 'el-grn', { c: GREEN });
    b += T(300, 232, 'electrons from the C–H bond', { s: 11.5, f: MUTE });
    b += T(300, 248, 'swing in to form the π bond', { s: 11.5, f: MUTE });
    b += A('M212 258 Q 228 240 244 256', 'el-acc');
    /* product */
    b += RA(60, 322, 110, 322, 'el-ink');
    b += T(182, 330, 'CH₂=CH₂', { a: 'middle', s: 19, w: '600' });
    b += T(242, 330, '+', { a: 'middle', s: 19 });
    b += T(288, 330, 'H₂O', { a: 'middle', s: 19, w: '600' });
    b += T(338, 330, '+', { a: 'middle', s: 19 });
    b += T(384, 330, 'Br⁻', { a: 'middle', s: 19, w: '600' });
    b += T(182, 350, 'ethene', { a: 'middle', s: 13, f: ACC, w: '700' });
    b += L(24, 372, 606, 372, { w: 1, o: 0.25 });
    b += T(24, 392, 'The C–H bond breaks and the C–Br bond breaks at the same time — a concerted, one-step mechanism.', { s: 13 });
    b += T(24, 412, 'Water is a product: H from the β-carbon and the leaving group combine with the base’s proton.', { s: 13, f: MUTE });
    b += T(24, 432, 'If the halogenoalkane is unsymmetrical, the more substituted (more stable) alkene is the major product.', { s: 12.5, f: MUTE });
    window.OCHEM.svg['elimination'] = wrap('elimination', 630, 442,
      'E2 elimination: hydroxide in ethanol removes a beta hydrogen from bromoethane while bromide leaves, forming ethene, water and bromide.', b);
  })();

  /* =====================================================================
   * 20. nucleophilic-addition-hcn
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['hcn-ink', INK], ['hcn-acc', ACC]]);
    b += T(24, 28, 'Nucleophilic addition of HCN to ethanal — the C=O π bond breaks', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'The carbonyl carbon is δ⁺ and planar (sp²); CN⁻ is the nucleophile. NaCN + dilute HCl supplies HCN.', { s: 13.5, f: MUTE });
    /* step 1 */
    b += R(18, 70, 404, 190, { so: 0.28 });
    b += T(34, 94, 'Step 1 — CN⁻ attacks the δ⁺ carbon', { s: 14, w: '700', f: ACC });
    /* ethanal */
    var hyO = lab(170, 124, 'O', { a: 'middle', s: 19, w: '600' });
    var hyC = lab(170, 180, 'C', { a: 'middle', s: 20, w: '600' });
    var hyMe = lab(100, 172, 'H₃C', { a: 'middle', s: 19, w: '600' });
    var hyH = lab(232, 176, 'H', { a: 'middle', s: 18, w: '600' });
    b += hyO.svg + hyC.svg + hyMe.svg + hyH.svg;
    b += doubleBond(hyO, hyC, 4, { w: 2 });
    b += bond(hyC, hyMe, { w: 2 });
    b += bond(hyC, hyH, { w: 2 });
    b += T(170, 206, 'δ⁺', { a: 'middle', s: 12, f: ACC, w: '700' });
    b += T(200, 112, 'δ⁻', { a: 'middle', s: 12, f: ACC, w: '700' });
    /* CN- */
    var cyC = lab(340, 190, 'C', { a: 'middle', s: 19, w: '600' });
    var cyN = lab(392, 190, 'N⁻', { a: 'middle', s: 19, w: '600' });
    b += cyC.svg + cyN.svg;
    b += tripleBond(cyC, cyN, 3.6, { w: 1.8 });
    b += C(r1(cyC.x1 - 4), r1(cyC.yT - 4), 2.3, { f: ACC });
    b += C(r1(cyC.x1 + 1), r1(cyC.yT + 2), 2.3, { f: ACC });
    b += A('M' + r1(cyC.x1 - 2) + ' 194 Q 262 208 190 190', 'hcn-acc');
    b += T(300, 226, 'lone pair on carbon', { a: 'middle', s: 11.5, f: MUTE });
    /* arrow from C=O pi bond to O */
    b += A('M' + r1(hyO.x2 + 4) + ' ' + r1(hyO.yB + 20) + ' Q ' + r1(hyO.x2 + 22) + ' ' + r1(hyO.yB + 10) + ' ' + r1(hyO.x2 + 8) + ' ' + r1(hyO.yB + 3), 'hcn-acc');
    b += T(240, 132, 'π electrons go to O', { s: 11.5, f: MUTE });
    /* intermediate */
    b += R(438, 70, 284, 190, { so: 0.28 });
    b += T(454, 94, 'Step 2 — the alkoxide is protonated', { s: 13.5, w: '700', f: ACC });
    var inO = lab(540, 120, 'O⁻', { a: 'middle', s: 18, w: '600' });
    var inC = lab(540, 170, 'C', { a: 'middle', s: 19, w: '600' });
    var inMe = lab(480, 190, 'H₃C', { a: 'middle', s: 18, w: '600' });
    var inCN = lab(600, 170, 'CN', { a: 'middle', s: 17, w: '600' });
    var inH = lab(540, 206, 'H', { a: 'middle', s: 16, w: '600' });
    b += inO.svg + inC.svg + inMe.svg + inCN.svg + inH.svg;
    b += bond(inO, inC, { w: 1.8 }) + bond(inC, inMe, { w: 2 }) + bond(inC, inCN, { w: 2 }) + bond(inC, inH, { w: 2 });
    b += A('M620 118 Q 592 118 566 118', 'hcn-acc');
    b += T(628, 120, 'H⁺ from HCN', { s: 11.5, f: MUTE });
    b += T(540, 234, 'alkoxide intermediate', { a: 'middle', s: 11, f: MUTE });
    b += T(540, 250, '(a strong base)', { a: 'middle', s: 11, f: MUTE });
    /* product */
    b += T(24, 300, 'Overall:', { s: 13, w: '700', f: ACC });
    b += RA(96, 296, 146, 296, 'hcn-ink');
    b += T(240, 302, 'CH₃CH(OH)CN', { a: 'middle', s: 20, w: '600' });
    b += T(240, 326, '2-hydroxypropanenitrile (a hydroxynitrile)', { a: 'middle', s: 12, f: MUTE });
    b += L(24, 348, 696, 348, { w: 1, o: 0.25 });
    b += T(24, 368, 'The carbon with the new –OH and –CN is attacked from either face → a racemic mixture of two enantiomers.', { s: 13 });
    b += T(24, 388, 'Important: the C=O π bond is broken, not the σ bond. The aldehyde hydrogen stays on the carbon.', { s: 13, f: MUTE });
    b += T(24, 408, 'Synthetic value: hydrolyse the –CN to –COOH to build a bigger carboxylic acid (e.g. lactic acid).', { s: 13, f: MUTE });
    window.OCHEM.svg['nucleophilic-addition-hcn'] = wrap('nucleophilic-addition-hcn', 740, 424,
      'Nucleophilic addition of HCN to ethanal: cyanide attacks the delta-plus carbonyl carbon while the C=O pi electrons move to oxygen, giving an alkoxide that is protonated to 2-hydroxypropanenitrile.', b);
  })();

  /* =====================================================================
   * 21. addition-polymerisation
   * ===================================================================== */
  (function () {
    var b = '';
    b += T(24, 30, 'Addition polymerisation of ethene and chloroethene', { s: 15, f: ACC, w: '700' });
    b += T(24, 52, 'The π bond opens; each carbon forms two new σ bonds to the neighbouring repeat units. No other product.', { s: 13.5, f: MUTE });
    b += markers([['ap-ink', INK], ['ap-acc', ACC]]);
    /* ethene -> poly(ethene) */
    b += T(60, 96, 'n  CH₂=CH₂', { s: 20, w: '600' });
    b += RA(230, 124, 290, 124, 'ap-ink');
    b += T(260, 106, 'initiator, heat', { a: 'middle', s: 11.5, f: MUTE });
    b += T(260, 146, 'pressure', { a: 'middle', s: 11.5, f: MUTE });
    /* polymer chain with brackets */
    b += T(392, 128, 'CH₂—CH₂', { a: 'middle', s: 20, w: '600' });
    b += T(392, 148, 'poly(ethene), PE', { a: 'middle', s: 12, f: MUTE });
    b += L(324, 108, 324, 162, { w: 1.6 });
    b += L(324, 108, 334, 108, { w: 1.6 });
    b += L(324, 162, 334, 162, { w: 1.6 });
    b += L(460, 108, 460, 162, { w: 1.6 });
    b += L(450, 108, 460, 108, { w: 1.6 });
    b += L(450, 162, 460, 162, { w: 1.6 });
    b += T(470, 142, 'n', { s: 17, w: '600' });
    b += T(566, 122, 'repeat unit: —CH₂—CH₂—', { a: 'middle', s: 12, f: MUTE });
    /* chloroethene */
    b += R(18, 190, 684, 128, { so: 0.28 });
    b += T(34, 214, 'Chloroethene (vinyl chloride) → poly(chloroethene), PVC', { s: 13.5, w: '700', f: ACC });
    b += T(56, 274, 'n  CH₂=CHCl', { s: 20, w: '600' });
    b += RA(188, 264, 244, 264, 'ap-ink');
    b += T(216, 246, 'initiator', { a: 'middle', s: 11.5, f: MUTE });
    b += T(216, 284, 'heat', { a: 'middle', s: 11.5, f: MUTE });
    b += T(340, 268, 'CH₂—CHCl', { a: 'middle', s: 20, w: '600' });
    b += T(340, 290, 'poly(chloroethene), PVC', { a: 'middle', s: 12, f: MUTE });
    b += L(270, 246, 270, 306, { w: 1.6 });
    b += L(270, 246, 280, 246, { w: 1.6 });
    b += L(270, 306, 280, 306, { w: 1.6 });
    b += L(412, 246, 412, 306, { w: 1.6 });
    b += L(402, 246, 412, 246, { w: 1.6 });
    b += L(402, 306, 412, 306, { w: 1.6 });
    b += T(422, 286, 'n', { s: 17, w: '600' });
    b += T(540, 274, 'CH₂=CHCl', { a: 'middle', s: 15, w: '600' });
    b += T(540, 296, 'Cl hangs off every other C', { a: 'middle', s: 11.5, f: MUTE });
    /* chain-growth note */
    b += L(24, 336, 716, 336, { w: 1, o: 0.25 });
    b += T(24, 356, 'Why it is addition: the C=C opens and no small molecule is eliminated — compare with condensation polymerisation.', { s: 13 });
    b += T(24, 376, 'n = the number of repeat units (degree of polymerisation); an addition polymer keeps the same empirical formula per unit.', { s: 13, f: MUTE });
    b += T(24, 396, 'In the repeat unit draw single bonds only, with the substituents on the correct carbons, and always put the brackets and n.', { s: 12.5, f: MUTE });
    window.OCHEM.svg['addition-polymerisation'] = wrap('addition-polymerisation', 740, 408,
      'Addition polymerisation: ethene forms poly(ethene) and chloroethene forms PVC, with the repeat unit in brackets and the subscript n marking the number of repeating units.', b);
  })();

  /* =====================================================================
   * 22. optical-isomers
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['oi-ink', INK], ['oi-acc', ACC], ['oi-mut', MUTE]]);
    b += T(24, 30, 'Optical isomerism — a chiral carbon has four different groups', { s: 15, f: ACC, w: '700' });
    b += T(24, 52, 'The two isomers are non-superimposable mirror images and rotate plane-polarised light in opposite directions.', { s: 13.5, f: MUTE });
    /* left: chiral carbon */
    var oC = lab(190, 178, 'C', { a: 'middle', s: 20, w: '600' });
    var oH = lab(190, 122, 'H', { a: 'middle', s: 18, w: '600' });
    var oMeL = lab(96, 200, 'H₃C', { a: 'middle', s: 17, w: '600' });
    var oOH = lab(190, 240, 'OH', { a: 'middle', s: 17, w: '600' });
    var oEtR = lab(288, 200, 'C₂H₅', { a: 'middle', s: 17, w: '600' });
    b += oC.svg + oH.svg + oMeL.svg + oOH.svg + oEtR.svg;
    b += bond(oC, oH);
    b += bond(oC, oMeL);
    b += hashTo(r1(oC.ax - 4), r1(oC.yB + 3), oOH, 6);
    b += wedgeTo(r1(oC.x2 + 3), r1(oC.cy - 1), oEtR, 7);
    b += T(190, 88, 'four different groups', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(190, 288, 'starred carbon = stereocentre', { a: 'middle', s: 12, f: MUTE });
    b += T(190, 306, '(chiral centre)', { a: 'middle', s: 12, f: MUTE });
    /* mirror plane */
    b += L(340, 100, 340, 320, { d: '6 5', w: 1.6, o: 0.6 });
    b += T(340, 336, 'plane mirror', { a: 'middle', s: 11.5, f: MUTE });
    /* right: mirror image — CH₃CH₂ on the left (C next to the bond), CH₃ on the right */
    var mC = lab(490, 178, 'C', { a: 'middle', s: 20, w: '600' });
    var mH = lab(490, 122, 'H', { a: 'middle', s: 18, w: '600' });
    var mEtL = lab(400, 200, 'CH₃CH₂', { a: 'middle', s: 17, w: '600', at: 1 });
    var mOH = lab(490, 240, 'OH', { a: 'middle', s: 17, w: '600' });
    var mMeR = lab(584, 200, 'CH₃', { a: 'middle', s: 17, w: '600' });
    b += mC.svg + mH.svg + mEtL.svg + mOH.svg + mMeR.svg;
    b += bond(mC, mH);
    b += bond(mC, mMeR);
    /* true reflection in the vertical plane: wedge stays wedge, hash stays hash, groups swap sides */
    b += hashTo(r1(mC.ax + 4), r1(mC.yB + 3), mOH, 6.5);
    b += wedgeTo(r1(mC.x1 - 3), r1(mC.cy - 1), mEtL, 8);
    b += T(490, 288, 'mirror image = the other enantiomer', { a: 'middle', s: 12, f: MUTE });
    b += T(490, 306, 'H above; CH₃ and C₂H₅ have swapped sides', { a: 'middle', s: 11.5, f: MUTE });
    /* rotation note */
    b += R(18, 348, 724, 104, { so: 0.28 });
    b += T(34, 372, 'They rotate the plane of plane-polarised light in opposite directions', { s: 13, w: '700', f: ACC });
    b += L(40, 400, 200, 400, { w: 1.4, o: 0.6 });
    b += T(120, 392, 'unpolarised light', { a: 'middle', s: 11, f: MUTE });
    b += L(200, 384, 200, 412, { w: 2.4 });
    b += T(200, 426, 'polarising filter', { a: 'middle', s: 11, f: MUTE });
    b += L(200, 400, 300, 400, { w: 1.8 });
    b += T(250, 392, 'plane-polarised', { a: 'middle', s: 11, f: MUTE });
    b += A('M300 400 q 22 -22 44 0', 'oi-acc', { c: ACC });
    b += A('M340 400 q 22 22 44 0', 'oi-acc', { c: ACC });
    b += T(470, 372, '(+)-isomer rotates it clockwise', { s: 12, f: MUTE });
    b += T(470, 390, '(–)-isomer rotates it anticlockwise', { s: 12, f: MUTE });
    b += T(470, 408, 'equal amounts = racemic mixture: no rotation', { s: 12, f: ACC, w: '700' });
    b += T(24, 476, 'A racemic mixture is optically inactive because the rotations cancel out.', { s: 13 });
    window.OCHEM.svg['optical-isomers'] = wrap('optical-isomers', 760, 492,
      'Optical isomerism: a carbon with four different groups has two non-superimposable mirror images, the enantiomers, which rotate plane-polarised light in opposite directions.', b);
  })();

  /* =====================================================================
   * 23. cis-trans
   * ===================================================================== */
  (function () {
    var b = '';
    b += T(24, 28, 'Stereoisomerism about C=C — restricted rotation gives cis and trans forms', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'The π bond locks the carbons in place: rotating about C=C would break the π bond.', { s: 13.5, f: MUTE });
    /* one but-2-ene skeleton, true sp² geometry: each carbon has two bonds at
       120° to the C=C axis. cx is the midpoint of the C=C bond. */
    function ene(cx, isTrans) {
      var s = '';
      var cl = lab(cx - 32, 160, 'C', { a: 'middle', s: 19, w: '600' });
      var cr = lab(cx + 32, 160, 'C', { a: 'middle', s: 19, w: '600' });
      s += cl.svg + cr.svg;
      s += doubleBond(cl, cr, 3.2, { w: 2 });
      var ul = isTrans ? 'H' : 'H₃C', dl = isTrans ? 'H₃C' : 'H';   /* left groups: C faces the bond */
      var ur = 'CH₃', dr = 'H';   /* right top is always CH₃: cis = both CH₃ above, trans = one above one below */
      var gUL = lab(cx - 72, 116, ul, { a: 'middle', s: 18, w: '600' });
      var gDL = lab(cx - 72, 208, dl, { a: 'middle', s: 18, w: '600' });
      var gUR = lab(cx + 72, 116, ur, { a: 'middle', s: 18, w: '600' });
      var gDR = lab(cx + 72, 208, dr, { a: 'middle', s: 18, w: '600' });
      s += gUL.svg + gDL.svg + gUR.svg + gDR.svg;
      s += bond(cl, gUL) + bond(cl, gDL) + bond(cr, gUR) + bond(cr, gDR);
      return s;
    }
    b += T(190, 78, 'cis-but-2-ene', { a: 'middle', s: 14, w: '700', f: ACC });
    b += ene(190, false);
    b += T(190, 242, 'groups on the SAME side of C=C', { a: 'middle', s: 12, f: MUTE });
    b += T(190, 262, '(cis = identical groups together)', { a: 'middle', s: 11.5, f: MUTE });
    b += T(470, 78, 'trans-but-2-ene', { a: 'middle', s: 14, w: '700', f: ACC });
    b += ene(470, true);
    b += T(470, 242, 'groups on OPPOSITE sides of C=C', { a: 'middle', s: 12, f: MUTE });
    b += T(470, 262, '(trans = identical groups apart)', { a: 'middle', s: 11.5, f: MUTE });
    b += L(24, 286, 696, 286, { w: 1, o: 0.25 });
    b += T(24, 306, 'Conditions for cis–trans: a C=C bond and two different groups on each of the two sp² carbons.', { s: 13 });
    b += T(24, 326, 'But-1-ene has two H on C1, so it cannot show cis–trans isomerism — always check both ends.', { s: 13, f: MUTE });
    b += T(24, 346, 'Cis and trans forms have different physical properties (e.g. boiling point, dipole moment) and behave differently biologically.', { s: 12.5, f: MUTE });
    window.OCHEM.svg['cis-trans'] = wrap('cis-trans', 740, 356,
      'Cis-trans isomerism in but-2-ene: restricted rotation about the C=C bond leaves the identical methyl groups on the same side (cis) or on opposite sides (trans).', b);
  })();

  /* =====================================================================
   * 24. sigma-pi-bond
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['sp-ink', INK], ['sp-acc', ACC]]);
    b += T(24, 28, 'σ and π bonding in ethene — sp² hybridisation, planar 120° geometry', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Each carbon uses three sp² orbitals for the σ framework and keeps one unhybridised p orbital for the π bond.', { s: 13.5, f: MUTE });
    /* skeleton */
    var spC1 = lab(210, 262, 'C', { a: 'middle', s: 20, w: '600' });
    var spC2 = lab(370, 262, 'C', { a: 'middle', s: 20, w: '600' });
    var spHL = lab(100, 262, 'H', { a: 'middle', s: 18, w: '600' });
    var spHR = lab(480, 262, 'H', { a: 'middle', s: 18, w: '600' });
    var spHT1 = lab(210, 190, 'H', { a: 'middle', s: 18, w: '600' });
    var spHT2 = lab(370, 190, 'H', { a: 'middle', s: 18, w: '600' });
    var spHB1 = lab(210, 336, 'H', { a: 'middle', s: 18, w: '600' });
    var spHB2 = lab(370, 336, 'H', { a: 'middle', s: 18, w: '600' });
    b += spC1.svg + spC2.svg + spHL.svg + spHR.svg + spHT1.svg + spHT2.svg + spHB1.svg + spHB2.svg;
    b += bond(spC1, spC2, { w: 2.4 });
    b += bond(spC1, spHL, { w: 2 }) + bond(spC2, spHR, { w: 2 });
    b += bond(spC1, spHT1, { w: 2 }) + bond(spC2, spHT2, { w: 2 });
    b += bond(spC1, spHB1, { w: 2 }) + bond(spC2, spHB2, { w: 2 });
    /* angle arcs */
    b += T(290, 231, '120°', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(290, 292, '120°', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(154, 250, 'σ', { a: 'middle', s: 12, w: '700' });
    b += T(428, 250, 'σ', { a: 'middle', s: 12, w: '700' });
    b += T(196, 220, 'σ', { a: 'end', s: 12, w: '700' });
    b += T(196, 300, 'σ', { a: 'end', s: 12, w: '700' });
    b += T(384, 220, 'σ', { a: 'end', s: 12, w: '700' });
    b += T(384, 300, 'σ', { a: 'end', s: 12, w: '700' });
    b += T(248, 252, 'σ', { a: 'middle', s: 12, w: '700' });
    /* p orbitals above and below */
    b += '<ellipse cx="210" cy="110" rx="4" ry="44" fill="' + ACC + '" fill-opacity="0.18" stroke="' + ACC + '" stroke-width="1.6"/>';
    b += '<ellipse cx="370" cy="110" rx="4" ry="44" fill="' + ACC + '" fill-opacity="0.18" stroke="' + ACC + '" stroke-width="1.6"/>';
    b += '<ellipse cx="210" cy="410" rx="4" ry="44" fill="' + ACC + '" fill-opacity="0.18" stroke="' + ACC + '" stroke-width="1.6"/>';
    b += '<ellipse cx="370" cy="410" rx="4" ry="44" fill="' + ACC + '" fill-opacity="0.18" stroke="' + ACC + '" stroke-width="1.6"/>';
    b += T(24, 92, 'unhybridised p orbitals', { s: 11.5, f: ACC, w: '700' });
    b += T(24, 110, 'one on each carbon', { s: 11, f: MUTE });
    b += T(424, 96, 'sideways overlap → π bond', { s: 12, f: ACC, w: '700' });
    b += T(424, 114, '(electron cloud above and below the σ framework)', { s: 11, f: MUTE });
    /* sigma framework note */
    b += L(24, 486, 716, 486, { w: 1, o: 0.25 });
    b += T(24, 506, 'σ bonds: end-to-end overlap of sp² orbitals (C–C and 6 × C–H). Strong, so alkenes are stable.', { s: 13 });
    b += T(24, 526, 'π bond: sideways overlap of the two p orbitals. It is weaker and electron-rich — this is why alkenes attract electrophiles.', { s: 13, f: MUTE });
    b += T(24, 546, 'Planarity comes from sp² hybridisation: all six atoms of ethene lie in one plane with ~120° bond angles.', { s: 12.5, f: MUTE });
    b += T(672, 262, 'C=C', { a: 'middle', s: 18, w: '600' });
    b += T(672, 284, '134 pm', { a: 'middle', s: 11.5, f: MUTE });
    window.OCHEM.svg['sigma-pi-bond'] = wrap('sigma-pi-bond', 740, 560,
      'Sigma and pi bonding in ethene: each sp2 carbon keeps one unhybridised p orbital, and sideways overlap of these p orbitals forms the pi bond above and below the planar sigma framework; bond angles are about 120 degrees.', b);
  })();

  /* =====================================================================
   * 25. amine-formation  (canonical key)
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['am-ink', INK], ['am-acc', ACC]]);
    b += T(24, 28, 'Making ethylamine from bromoethane — NH₃ in ethanol, heat under pressure', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Ammonia is the nucleophile; the reaction is nucleophilic substitution (SN2) on the primary halogenoalkane.', { s: 13.5, f: MUTE });
    /* overall equation */
    b += R(18, 62, 684, 76, { so: 0.28 });
    b += T(70, 96, 'CH₃CH₂Br', { a: 'middle', s: 19, w: '600' });
    b += T(150, 96, '+', { a: 'middle', s: 18 });
    b += T(216, 96, '2NH₃', { a: 'middle', s: 19, w: '600' });
    b += RA(266, 90, 316, 90, 'am-ink');
    b += T(291, 74, 'ethanol', { a: 'middle', s: 11, f: MUTE });
    b += T(291, 112, 'heat, pressure', { a: 'middle', s: 11, f: MUTE });
    b += T(400, 96, 'CH₃CH₂NH₂', { a: 'middle', s: 19, w: '600' });
    b += T(478, 96, '+', { a: 'middle', s: 18 });
    b += T(548, 96, 'NH₄Br', { a: 'middle', s: 19, w: '600' });
    b += T(400, 118, 'ethylamine', { a: 'middle', s: 11, f: MUTE });
    b += T(548, 118, 'ammonium bromide', { a: 'middle', s: 11, f: MUTE });
    /* mechanism step 1 */
    b += T(24, 172, 'Step 1 — lone pair on N attacks the δ⁺ carbon', { s: 14, w: '700', f: ACC });
    var amN = lab(74, 244, 'NH₃', { a: 'middle', s: 19, w: '600' });
    b += amN.svg;
    b += C(r1(amN.x2 + 2), r1(amN.yT + 2), 2.3, { f: ACC });
    b += C(r1(amN.x2 + 7), r1(amN.yT + 8), 2.3, { f: ACC });
    b += A('M' + r1(amN.x2 + 8) + ' ' + r1(amN.yT + 10) + ' Q 190 218 300 250', 'am-acc');
    /* bromoethane: H₃C on the left so the bond meets carbon */
    var amC1 = lab(258, 268, 'H₃C', { a: 'middle', s: 18, w: '600' });
    var amC2 = lab(330, 268, 'CH₂', { a: 'middle', s: 18, w: '600' });
    var amBr = lab(400, 268, 'Br', { a: 'middle', s: 18, w: '600' });
    b += amC1.svg + amC2.svg + amBr.svg;
    b += bond(amC1, amC2) + bond(amC2, amBr);
    b += T(330, 242, 'δ⁺', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(400, 290, 'δ⁻', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += A('M372 254 Q 400 220 432 236', 'am-acc');
    b += T(452, 244, 'Br⁻', { a: 'middle', s: 18, w: '600' });
    b += T(300, 312, 'SN2: the C–Br bond breaks as the new C–N bond forms', { s: 12, f: MUTE });
    /* step 2 */
    b += T(24, 348, 'Step 2 — a second NH₃ removes H⁺ from nitrogen', { s: 14, w: '700', f: ACC });
    b += T(96, 396, 'CH₃CH₂NH₃⁺', { a: 'middle', s: 18, w: '600' });
    b += T(96, 416, 'ethylammonium ion', { a: 'middle', s: 11, f: MUTE });
    b += T(212, 396, '+', { a: 'middle', s: 17 });
    var amN2 = lab(266, 396, 'NH₃', { a: 'middle', s: 18, w: '600' });
    b += amN2.svg;
    b += C(r1(amN2.x1 - 6), r1(amN2.yT + 2), 2.3, { f: ACC });
    b += C(r1(amN2.x1 - 1), r1(amN2.yT + 8), 2.3, { f: ACC });
    b += A('M' + r1(amN2.x1 - 6) + ' ' + r1(amN2.yT + 10) + ' Q 208 430 160 404', 'am-acc');
    b += RA(364, 400, 404, 400, 'am-ink');
    b += T(486, 396, 'CH₃CH₂NH₂', { a: 'middle', s: 18, w: '600' });
    b += T(486, 416, 'ethylamine (primary amine)', { a: 'middle', s: 11, f: MUTE });
    b += T(600, 396, '+ NH₄⁺', { a: 'middle', s: 17, w: '600' });
    /* further substitution note */
    b += R(18, 440, 684, 92, { so: 0.28, d: '5 4' });
    b += T(34, 464, 'Watch out — the amine is also a nucleophile', { s: 13.5, w: '700', f: ACC });
    b += T(34, 486, 'If NH₃ is not in excess, CH₃CH₂NH₂ competes for the halogenoalkane, giving further substitution:', { s: 12.5 });
    b += T(34, 506, 'CH₃CH₂NH₂ + CH₃CH₂Br → (CH₃CH₂)₂NH  →  (CH₃CH₂)₃N  →  (CH₃CH₂)₄N⁺Br⁻', { s: 12.5, w: '600' });
    b += T(34, 524, 'secondary amine, then tertiary amine, then a quaternary ammonium salt. Use excess NH₃ to favour the primary amine.', { s: 12, f: MUTE });
    b += T(24, 556, 'Why ethanol as the solvent? It dissolves both the halogenoalkane and NH₃; water would compete as a nucleophile.', { s: 13 });
    b += T(24, 576, 'Why pressure? NH₃ is a gas; a sealed tube keeps it dissolved at the temperature needed.', { s: 13, f: MUTE });
    window.OCHEM.svg['amine-formation'] = wrap('amine-formation', 720, 588,
      'Formation of ethylamine: ammonia attacks bromoethane in ethanol under heat and pressure, ammonium bromide is formed, and further substitution can give secondary and tertiary amines.', b);
  })();

  /* =====================================================================
   * 26. ms-bromine-pattern
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['ms-ink', INK], ['ms-acc', ACC]]);
    b += T(24, 28, 'Mass spectrum of a bromine-containing compound — M and M+2 in a 1 : 1 ratio', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Bromine has two isotopes: ⁷⁹Br (50.7 %) and ⁸¹Br (49.3 %) — almost equal amounts.', { s: 13.5, f: MUTE });
    /* axes */
    b += L(88, 300, 700, 300, { w: 1.8 });
    b += L(88, 300, 88, 96, { w: 1.8 });
    b += T(70, 92, 'relative', { a: 'end', s: 12, f: MUTE });
    b += T(70, 110, 'abundance', { a: 'end', s: 12, f: MUTE });
    b += T(700, 322, 'm/z →', { a: 'end', s: 12, f: MUTE });
    /* peaks: M at 122, M+2 at 124 */
    b += R(196, 138, 26, 162, { f: INK, s: null });
    b += R(268, 138, 26, 162, { f: INK, s: null });
    b += T(209, 128, '100', { a: 'middle', s: 11.5, f: MUTE });
    b += T(281, 128, '100', { a: 'middle', s: 11.5, f: MUTE });
    b += T(209, 322, 'M', { a: 'middle', s: 14, w: '700' });
    b += T(209, 340, '122', { a: 'middle', s: 11.5, f: MUTE });
    b += T(281, 322, 'M+2', { a: 'middle', s: 14, w: '700' });
    b += T(281, 340, '124', { a: 'middle', s: 11.5, f: MUTE });
    /* smaller peaks for a mixed sample illustration */
    b += R(448, 262, 20, 38, { f: INK, s: null, fo: 0.35 });
    b += R(510, 214, 20, 86, { f: INK, s: null, fo: 0.45 });
    b += R(572, 268, 20, 32, { f: INK, s: null, fo: 0.35 });
    b += T(520, 322, 'fragments', { a: 'middle', s: 11.5, f: MUTE });
    b += T(209, 138 + 0, '', {});
    /* annotation */
    b += P('M209 112 L209 104 L281 104 L281 112', { s: ACC, w: 1.4 });
    b += A('M281 104 l 14 0', 'ms-acc', { c: ACC });
    b += T(392, 112, 'equal heights → one Br atom', { s: 12.5, f: ACC, w: '700' });
    /* 1:1 explanation */
    b += R(24, 356, 332, 118, { so: 0.28 });
    b += T(40, 380, 'One Br atom', { s: 13, w: '700', f: ACC });
    b += T(40, 404, '⁷⁹Br  →  M      (≈ 50 %)', { s: 13, w: '600' });
    b += T(40, 424, '⁸¹Br  →  M+2   (≈ 50 %)', { s: 13, w: '600' });
    b += T(40, 446, 'Ratio M : M+2 ≈ 1 : 1', { s: 13, f: ACC, w: '700' });
    b += T(40, 464, 'The gap of 2 units is the isotope mass difference.', { s: 11.5, f: MUTE });
    /* chlorine */
    b += R(376, 356, 326, 118, { so: 0.28 });
    b += T(392, 380, 'Two Cl atoms', { s: 13, w: '700', f: ACC });
    b += T(392, 402, '³⁵Cl : ³⁷Cl  →  M : M+2 : M+4 ≈ 9 : 6 : 1', { s: 12.5, w: '600' });
    b += T(392, 424, 'One Cl atom instead gives M : M+2 ≈ 3 : 1', { s: 12.5, w: '600' });
    b += T(392, 446, '(³⁵Cl 75 %, ³⁷Cl 25 %)', { s: 12, f: MUTE });
    b += T(392, 464, 'Br in a molecule gives two equal peaks.', { s: 11.5, f: MUTE });
    b += L(24, 490, 716, 490, { w: 1, o: 0.25 });
    b += T(24, 510, 'Use the pattern to count halogens: 1 Br → 1 : 1; 1 Cl → 3 : 1; 2 Cl → 9 : 6 : 1 (an apparent 3 : 1 doublet).', { s: 13 });
    b += T(24, 530, 'The M+2 peak of a bromo compound is not “a small isotope peak” — it is as tall as M, which is a favourite exam observation.', { s: 13, f: MUTE });
    b += T(24, 550, 'Worked check: C₂H₅Br gives M = 108 (C₂H₅⁷⁹Br⁺) and M+2 = 110 (C₂H₅⁸¹Br⁺) — two peaks of equal height.', { s: 12.5, f: MUTE });
    window.OCHEM.svg['ms-bromine-pattern'] = wrap('ms-bromine-pattern', 740, 562,
      'Mass spectrum isotope pattern: a bromine-containing compound shows M and M plus 2 peaks of equal height because bromine is about 50:50 79Br and 81Br, while chlorine gives a 3:1 M to M plus 2 pattern.', b);
  })();

  /* =====================================================================
   * 27. alcohol-classification
   * ===================================================================== */
  (function () {
    var b = '';
    b += T(24, 28, 'Classifying alcohols — primary, secondary and tertiary', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Look at the carbon that carries the –OH group and count the R groups bonded directly to it.', { s: 13.5, f: MUTE });

    var CW = 224, CY = 66, CH = 320;
    var cards = [
      { x: 18,  title: 'PRIMARY (1°)',   count: '1 R group attached',  formula: 'RCH₂OH' },
      { x: 258, title: 'SECONDARY (2°)', count: '2 R groups attached', formula: 'R₂CHOH' },
      { x: 498, title: 'TERTIARY (3°)',  count: '3 R groups attached', formula: 'R₃COH' }
    ];

    cards.forEach(function (c) {
      b += R(c.x, CY, CW, CH, { so: 0.28, rx: 9 });
      b += R(c.x + 10, CY + 10, CW - 20, 30, { f: ACC, fo: 0.10, s: null, rx: 6 });
      b += T(c.x + CW / 2, CY + 30, c.title, { a: 'middle', s: 13.5, w: '700', f: ACC });
      b += L(c.x + 16, 272, c.x + CW - 16, 272, { w: 1, o: 0.25 });
      b += T(c.x + CW / 2, 296, c.count, { a: 'middle', s: 13.5, w: '700', f: ACC });
      b += T(c.x + CW / 2, 314, 'to the carbinol carbon', { a: 'middle', s: 11.5, f: MUTE });
      b += T(c.x + CW / 2, 344, c.formula, { a: 'middle', s: 18, w: '600' });
      b += T(c.x + CW / 2, 367, 'R = alkyl group', { a: 'middle', s: 11.5, f: MUTE });
    });

    /* Primary — R–C(H)₂–OH: one R group on the carbinol carbon */
    var pC  = lab(131, 190, 'C', { a: 'middle', s: 20, w: '700' });
    var pR  = lab(64, 190, 'R', { a: 'middle', s: 20, w: '700' });
    var pO  = lab(190, 190, 'OH', { a: 'middle', s: 19, w: '600' });
    var pHt = lab(131, 144, 'H', { a: 'middle', s: 17, w: '600' });
    var pHb = lab(131, 240, 'H', { a: 'middle', s: 17, w: '600' });
    b += pC.svg + pR.svg + pO.svg + pHt.svg + pHb.svg;
    b += bond(pC, pR) + bond(pC, pO) + bond(pC, pHt) + bond(pC, pHb);

    /* Secondary — R₂C(H)–OH: two R groups on the carbinol carbon */
    var sC  = lab(370, 190, 'C', { a: 'middle', s: 20, w: '700' });
    var sR1 = lab(304, 190, 'R', { a: 'middle', s: 20, w: '700' });
    var sR2 = lab(436, 190, 'R', { a: 'middle', s: 20, w: '700' });
    var sO0 = lab(370, 138, 'OH', { a: 'middle', s: 19, w: '600' });
    var sO  = lab(370 + (370 - sO0.ax), 138, 'OH', { a: 'middle', s: 19, w: '600' }); /* O sits directly above C */
    var sH  = lab(370, 244, 'H', { a: 'middle', s: 17, w: '600' });
    b += sC.svg + sR1.svg + sR2.svg + sO.svg + sH.svg;
    b += bond(sC, sR1) + bond(sC, sR2) + bond(sC, sO) + bond(sC, sH);

    /* Tertiary — R₃C–OH: three R groups on the carbinol carbon */
    var tC  = lab(610, 190, 'C', { a: 'middle', s: 20, w: '700' });
    var tR1 = lab(544, 190, 'R', { a: 'middle', s: 20, w: '700' });
    var tR2 = lab(676, 190, 'R', { a: 'middle', s: 20, w: '700' });
    var tR3 = lab(610, 242, 'R', { a: 'middle', s: 20, w: '700' });
    var tO0 = lab(610, 138, 'OH', { a: 'middle', s: 19, w: '600' });
    var tO  = lab(610 + (610 - tO0.ax), 138, 'OH', { a: 'middle', s: 19, w: '600' }); /* O sits directly above C */
    b += tC.svg + tR1.svg + tR2.svg + tR3.svg + tO.svg;
    b += bond(tC, tR1) + bond(tC, tR2) + bond(tC, tR3) + bond(tC, tO);

    b += L(24, 402, 716, 402, { w: 1, o: 0.25 });
    b += T(24, 424, 'R = an alkyl group (H in methanol). Count only R groups bonded directly to the carbinol carbon.', { s: 13 });
    b += T(24, 444, 'If a molecule has several –OH groups, classify each OH-bearing carbon separately.', { s: 12.5, f: MUTE });

    window.OCHEM.svg['alcohol-classification'] = wrap('alcohol-classification', 740, 460,
      'Classification of alcohols using R groups: a primary alcohol has one R group bonded to the carbinol carbon (RCH2OH), a secondary alcohol has two (R2CHOH), and a tertiary alcohol has three (R3COH); the carbinol carbon carries the OH group.', b);
  })();

  /* =====================================================================
   * 28. amine-classification
   * ===================================================================== */
  (function () {
    var b = '';
    b += T(24, 28, 'Classifying amines — primary, secondary, tertiary and quaternary', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Count the R groups bonded directly to the nitrogen atom; hydrogens and lone pairs are not counted.', { s: 13.5, f: MUTE });

    var CW = 167, CY = 66, CH = 320;
    var cards = [
      { x: 18,  title: 'PRIMARY (1°)',   count: '1 R group attached',  formula: 'RNH₂',  note: 'R = alkyl group' },
      { x: 197, title: 'SECONDARY (2°)', count: '2 R groups attached', formula: 'R₂NH',  note: 'R = alkyl group' },
      { x: 376, title: 'TERTIARY (3°)',  count: '3 R groups attached', formula: 'R₃N',   note: 'R = alkyl group' },
      { x: 555, title: 'QUATERNARY (4°)', count: '4 R groups attached', formula: 'R₄N⁺', note: 'quaternary ammonium ion' }
    ];

    cards.forEach(function (c) {
      b += R(c.x, CY, CW, CH, { so: 0.28, rx: 9 });
      b += R(c.x + 8, CY + 10, CW - 16, 30, { f: ACC, fo: 0.10, s: null, rx: 6 });
      b += T(c.x + CW / 2, CY + 30, c.title, { a: 'middle', s: 12.5, w: '700', f: ACC });
      b += L(c.x + 14, 272, c.x + CW - 14, 272, { w: 1, o: 0.25 });
      b += T(c.x + CW / 2, 296, c.count, { a: 'middle', s: 12.5, w: '700', f: ACC });
      b += T(c.x + CW / 2, 314, 'to the nitrogen atom', { a: 'middle', s: 11.5, f: MUTE });
      b += T(c.x + CW / 2, 344, c.formula, { a: 'middle', s: 18, w: '600' });
      b += T(c.x + CW / 2, 367, c.note, { a: 'middle', s: 11.5, f: MUTE });
    });

    /* Primary — R–NH₂: one R group on N, with a lone pair (blue dots) */
    var n1  = lab(101.5, 188, 'N', { a: 'middle', s: 21, w: '700' });
    var r1a = lab(57, 188, 'R', { a: 'middle', s: 20, w: '700' });
    var h1a = lab(101.5, 142, 'H', { a: 'middle', s: 17, w: '600' });
    var h1b = lab(101.5, 238, 'H', { a: 'middle', s: 17, w: '600' });
    b += n1.svg + r1a.svg + h1a.svg + h1b.svg;
    b += bond(n1, r1a) + bond(n1, h1a) + bond(n1, h1b);
    b += C(127, 181, 2.3, { f: ACC }) + C(134, 181, 2.3, { f: ACC });

    /* Secondary — R₂NH: two R groups on N, one H, lone pair below */
    var n2  = lab(280.5, 188, 'N', { a: 'middle', s: 21, w: '700' });
    var r2a = lab(236, 188, 'R', { a: 'middle', s: 20, w: '700' });
    var r2b = lab(325, 188, 'R', { a: 'middle', s: 20, w: '700' });
    var h2  = lab(280.5, 142, 'H', { a: 'middle', s: 17, w: '600' });
    b += n2.svg + r2a.svg + r2b.svg + h2.svg;
    b += bond(n2, r2a) + bond(n2, r2b) + bond(n2, h2);
    b += C(277.3, 210, 2.3, { f: ACC }) + C(283.7, 210, 2.3, { f: ACC });

    /* Tertiary — R₃N: three R groups on N, lone pair above */
    var n3  = lab(459.5, 188, 'N', { a: 'middle', s: 21, w: '700' });
    var r3a = lab(415, 188, 'R', { a: 'middle', s: 20, w: '700' });
    var r3b = lab(504, 188, 'R', { a: 'middle', s: 20, w: '700' });
    var r3c = lab(459.5, 238, 'R', { a: 'middle', s: 20, w: '700' });
    b += n3.svg + r3a.svg + r3b.svg + r3c.svg;
    b += bond(n3, r3a) + bond(n3, r3b) + bond(n3, r3c);
    b += C(456.3, 156, 2.3, { f: ACC }) + C(462.7, 156, 2.3, { f: ACC });

    /* Quaternary ammonium ion — R₄N⁺: four R groups on N, no lone pair */
    var n4  = lab(638.5, 188, 'N', { a: 'middle', s: 21, w: '700' });
    var r4a = lab(594, 188, 'R', { a: 'middle', s: 20, w: '700' });
    var r4b = lab(683, 188, 'R', { a: 'middle', s: 20, w: '700' });
    var r4c = lab(638.5, 142, 'R', { a: 'middle', s: 20, w: '700' });
    var r4d = lab(638.5, 238, 'R', { a: 'middle', s: 20, w: '700' });
    b += n4.svg + r4a.svg + r4b.svg + r4c.svg + r4d.svg;
    b += bond(n4, r4a) + bond(n4, r4b) + bond(n4, r4c) + bond(n4, r4d);
    b += T(654.5, 166, '+', { a: 'middle', s: 16, w: '700', f: ACC });

    b += L(24, 402, 716, 402, { w: 1, o: 0.25 });
    b += T(24, 424, 'R = an alkyl group. Count only the R groups attached directly to N — not the hydrogens or the lone pair (blue).', { s: 13 });
    b += T(24, 444, 'The first three classes have a lone pair on N; the quaternary ion has four R groups and no lone pair.', { s: 12.5, f: MUTE });

    window.OCHEM.svg['amine-classification'] = wrap('amine-classification', 740, 460,
      'Classification of amines by the number of R groups bonded to nitrogen: primary amine RNH2 (one R), secondary amine R2NH (two R), tertiary amine R3N (three R), and the quaternary ammonium ion R4N+ (four R). Lone pairs are shown in blue.', b);
  })();

  /* aliases kept for chapter authors who use the shorter names */
  window.OCHEM.svg['nucleophilic-substitution'] = window.OCHEM.svg['sn2'];
  window.OCHEM.svg['elimination-e2'] = window.OCHEM.svg['elimination'];
  window.OCHEM.svg['addition-polymerisation-pvc'] = window.OCHEM.svg['addition-polymerisation'];
  window.OCHEM.svg['ms-isotope-pattern'] = window.OCHEM.svg['ms-bromine-pattern'];
  window.OCHEM.svg['esterification-condensation'] = window.OCHEM.svg['esterification'];
  window.OCHEM.svg['alcohol-oxidation-dichromate'] = window.OCHEM.svg['alcohol-oxidation'];
})();
