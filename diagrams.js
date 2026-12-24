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
    var out = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx || 10) + '"';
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

  /* =====================================================================
   * 1. radical-initiation
   * ===================================================================== */
  (function () {
    var b = '';
    b += markers([['ri-ink', INK]]);
    b += halfMarkers([['ri-half', ACC]]);
    b += T(24, 28, 'Initiation — UV light breaks the Cl–Cl bond homolytically', { s: 15, f: ACC, w: '700' });
    b += T(24, 50, 'Homolytic fission: one electron from the bond goes to each chlorine atom.', { s: 13.5, f: MUTE });
    b += T(112, 145, 'Cl', { a: 'middle', s: 34, w: '600' });
    b += T(234, 145, 'Cl', { a: 'middle', s: 34, w: '600' });
    b += L(138, 131, 208, 131, { w: 3 });
    b += P('M146 84 q 8 -14 16 0 t 16 0 t 16 0 t 16 0', { s: ACC, w: 2.2 });
    b += T(224, 80, 'UV light (hν)', { s: 15, f: ACC, w: '700' });
    b += A('M168 121 Q 134 93 126 112', 'ri-half', { c: ACC });
    b += A('M174 141 Q 202 172 212 155', 'ri-half', { c: ACC });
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
    b += T(120, 122, 'C', { a: 'middle', s: 23, w: '600' });
    b += T(86, 86, 'H', { a: 'middle', s: 19 });
    b += T(154, 86, 'H', { a: 'middle', s: 19 });
    b += T(86, 155, 'H', { a: 'middle', s: 19 });
    b += T(154, 155, 'H', { a: 'middle', s: 19 });
    b += L(112, 108, 94, 94);
    b += L(128, 108, 146, 94);
    b += L(112, 135, 94, 147);
    b += L(128, 135, 146, 147);
    /* Cl radical */
    b += T(241, 102, 'Cl', { a: 'middle', s: 24, w: '600' });
    b += C(255, 72, 2.6, { f: INK });
    b += A('M250 74 Q 214 70 168 82', 'rp-half', { c: ACC });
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
    b += T(82, 252, 'CH₃', { a: 'middle', s: 24, w: '600' });
    b += T(175, 252, 'Cl', { a: 'middle', s: 26, w: '600' });
    b += T(251, 252, 'Cl', { a: 'middle', s: 26, w: '600' });
    b += L(193, 242, 233, 242, { w: 2.8 });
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
    /* propene */
    b += T(56, 152, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += T(128, 116, 'CH', { a: 'middle', s: 20, w: '600' });
    b += T(200, 152, 'CH₂', { a: 'middle', s: 20, w: '600' });
    b += L(78, 143, 111, 123);
    b += L(144, 120, 181, 138);
    b += L(139, 127, 176, 145);
    /* HBr */
    b += T(292, 106, 'H', { a: 'middle', s: 25, w: '600' });
    b += T(360, 106, 'Br', { a: 'middle', s: 25, w: '600' });
    b += L(310, 96, 344, 96, { w: 2.6 });
    b += T(292, 76, 'δ⁺', { a: 'middle', s: 14, f: ACC, w: '700' });
    b += T(360, 76, 'δ⁻', { a: 'middle', s: 14, f: ACC, w: '700' });
    b += A('M158 126 Q 200 62 274 110', 'hbr-acc');
    b += A('M318 104 Q 332 126 344 116', 'hbr-acc');
    b += RA(398, 108, 447, 108, 'hbr-ink');
    /* carbocation */
    b += T(505, 136, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += T(568, 110, 'CH⁺', { a: 'middle', s: 21, w: '600' });
    b += T(632, 136, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += L(527, 124, 550, 114);
    b += L(587, 114, 611, 124);
    b += T(568, 156, 'secondary carbocation', { a: 'middle', s: 13, f: MUTE });
    b += T(568, 174, 'more stable than a primary', { a: 'middle', s: 12.5, f: MUTE });
    b += T(682, 136, 'Br⁻', { a: 'middle', s: 22, w: '600' });
    b += T(682, 158, 'bromide ion', { a: 'middle', s: 12.5, f: MUTE });
    /* Step 2 */
    b += T(24, 207, 'Step 2 — fast: Br⁻ attacks the planar carbocation from either face', { s: 14, w: '700', f: ACC });
    b += T(60, 284, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += T(128, 258, 'CH⁺', { a: 'middle', s: 21, w: '600' });
    b += T(196, 284, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += L(82, 272, 109, 263);
    b += L(147, 263, 174, 272);
    b += T(260, 231, 'Br⁻', { a: 'middle', s: 24, w: '600' });
    b += C(246, 241, 2.2, { f: ACC });
    b += C(252, 247, 2.2, { f: ACC });
    b += A('M244 248 Q 200 226 154 246', 'hbr-acc');
    b += RA(318, 250, 368, 250, 'hbr-ink');
    /* 2-bromopropane */
    b += T(500, 254, 'CH', { a: 'middle', s: 20, w: '600' });
    b += T(425, 288, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += T(575, 288, 'CH₃', { a: 'middle', s: 20, w: '600' });
    b += L(445, 278, 485, 264);
    b += L(515, 264, 555, 278);
    b += L(500, 264, 500, 287);
    b += T(500, 309, 'Br', { a: 'middle', s: 20, w: '600' });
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
    b += T(108, 144, 'H₂C', { a: 'middle', s: 22, w: '600' });
    b += T(252, 144, 'CH₂', { a: 'middle', s: 22, w: '600' });
    b += L(139, 128, 223, 128, { w: 2.6 });
    b += L(139, 136, 223, 136, { w: 2.6 });
    /* Br2 */
    b += T(350, 130, 'Br', { a: 'middle', s: 24, w: '600' });
    b += T(435, 130, 'Br', { a: 'middle', s: 24, w: '600' });
    b += L(369, 120, 416, 120, { w: 2.6 });
    b += T(350, 94, 'δ⁺', { a: 'middle', s: 14, f: ACC, w: '700' });
    b += T(435, 94, 'δ⁻', { a: 'middle', s: 14, f: ACC, w: '700' });
    b += A('M180 122 Q 250 62 337 108', 'br2-acc');
    b += A('M393 124 Q 407 146 423 136', 'br2-acc');
    b += T(24, 168, 'Electron-rich C=C repels electrons in Br–Br: the nearer Br becomes δ⁺ and the far Br becomes δ⁻.', { s: 13.5, f: MUTE });
    b += T(24, 188, 'The π bond then attacks the δ⁺ Br, and the Br–Br bond breaks.', { s: 13.5, f: MUTE });
    /* Step 2 */
    b += T(24, 216, 'Step 2 — a cyclic bromonium ion forms; Br⁻ then attacks from the opposite face', { s: 14, w: '700', f: ACC });
    /* bromonium ion */
    b += T(120, 262, 'Br⁺', { a: 'middle', s: 22, w: '600' });
    b += T(62, 320, 'CH₂', { a: 'middle', s: 18, w: '600' });
    b += T(178, 320, 'CH₂', { a: 'middle', s: 18, w: '600' });
    b += L(113, 270, 82, 304);
    b += L(127, 270, 158, 304);
    b += L(86, 311, 154, 311);
    b += T(120, 345, 'bromonium ion (cyclic)', { a: 'middle', s: 13, f: MUTE });
    /* bromide */
    b += T(270, 264, 'Br⁻', { a: 'middle', s: 24, w: '600' });
    b += C(240, 232, 2.2, { f: ACC });
    b += C(246, 238, 2.2, { f: ACC });
    b += C(292, 246, 2.2, { f: ACC });
    b += C(298, 252, 2.2, { f: ACC });
    b += A('M251 284 Q 232 322 196 328', 'br2-acc');
    b += T(238, 362, 'backside attack', { a: 'middle', s: 13, f: ACC, w: '700' });
    b += RA(310, 290, 360, 290, 'br2-ink');
    /* product: anti addition wedge / hash */
    b += T(442, 304, 'CH₂', { a: 'middle', s: 18, w: '600' });
    b += T(542, 304, 'CH₂', { a: 'middle', s: 18, w: '600' });
    b += L(465, 295, 517, 295);
    b += wedge(434, 286, 404, 259, 7.5);
    b += T(389, 252, 'Br', { a: 'middle', s: 19, w: '600' });
    b += hashWedge(545, 309, 577, 331, 8);
    b += T(596, 346, 'Br', { a: 'middle', s: 19, w: '600' });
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
    /* acid fragment */
    b += T(150, 282, 'O', { a: 'middle', s: 19, w: '600' });
    b += L(144, 306, 144, 292, { w: 2 });
    b += L(156, 306, 156, 292, { w: 2 });
    b += T(150, 322, 'C', { a: 'middle', s: 19, w: '600' });
    b += T(92, 328, 'CH₃', { a: 'middle', s: 18, w: '600' });
    b += L(132, 322, 112, 326);
    b += T(214, 316, 'OH', { a: 'middle', s: 18, w: '600' });
    b += L(162, 316, 196, 314);
    /* alcohol fragment */
    b += T(306, 330, 'C₂H₅', { a: 'middle', s: 18, w: '600' });
    b += T(352, 316, 'O', { a: 'middle', s: 18, w: '600' });
    b += T(392, 330, 'H', { a: 'middle', s: 17, w: '600' });
    b += L(330, 323, 340, 318);
    b += L(366, 314, 380, 326);
    b += C(358, 300, 2.3, { f: ACC });
    b += C(363, 305, 2.3, { f: ACC });
    b += A('M360 302 Q 280 264 170 306', 'es-acc');
    b += T(268, 268, 'lone pair on the alcohol O attacks the C', { a: 'middle', s: 12, f: MUTE });
    b += A('M158 300 Q 186 300 182 288', 'es-acc');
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
    /* highlight panel */
    b += R(18, 64, 684, 120, { so: 0.28 });
    b += T(34, 88, 'The group that must be present', { s: 13.5, w: '700', f: ACC });
    b += T(66, 140, 'CH₃–CO–R', { s: 20, w: '600' });
    b += '<ellipse cx="118" cy="133" rx="82" ry="28" fill="none" stroke="' + ACC + '" stroke-width="1.8" stroke-dasharray="5 4"/>';
    b += T(118, 180, 'methyl ketone', { a: 'middle', s: 12, f: MUTE });
    b += T(240, 140, 'or', { a: 'middle', s: 15, f: MUTE, i: 'italic' });
    b += T(302, 140, 'CH₃–CH(OH)–R', { s: 20, w: '600' });
    b += '<ellipse cx="375" cy="133" rx="82" ry="28" fill="none" stroke="' + ACC + '" stroke-width="1.8" stroke-dasharray="5 4"/>';
    b += T(375, 180, 'secondary alcohol with CH₃ next to CH(OH)', { a: 'middle', s: 12, f: MUTE });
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
    b += T(24, 386, 'Negative: methanol, propan-1-ol, propan-2-ol, and any ketone without CH₃ next to C=O give no precipitate.', { s: 13 });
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
    b += A('M322 116 Q 344 100 366 112', 'cs-acc', { c: ACC });
    b += A('M398 116 Q 376 100 354 112', 'cs-acc', { c: ACC });
    b += A('M560 116 Q 578 100 598 112', 'cs-acc', { c: ACC });
    b += A('M624 116 Q 606 100 586 112', 'cs-acc', { c: ACC });
    /* energy ladder */
    b += T(24, 262, 'Relative energy of the carbocation (lower = more stable)', { s: 13.5, w: '700' });
    b += L(60, 356, 660, 356, { w: 1.4, o: 0.5 });
    b += T(44, 360, 'E', { a: 'middle', s: 13, f: MUTE });
    b += T(700, 342, 'reaction progress →', { a: 'end', s: 12, f: MUTE });
    b += P('M70 300 C 140 300 170 336 230 340 C 280 344 300 340 340 336 C 380 330 400 300 420 292 C 460 278 470 252 520 238 C 570 224 590 214 650 210', { s: ACC, w: 2.4 });
    b += C(150, 322, 4, { f: INK });
    b += T(150, 308, '1°', { a: 'middle', s: 12, w: '700' });
    b += C(300, 340, 4, { f: INK });
    b += T(300, 326, '2°', { a: 'middle', s: 12, w: '700' });
    b += C(452, 275, 4, { f: INK });
    b += T(452, 261, '3°', { a: 'middle', s: 12, w: '700' });
    b += T(80, 396, 'A more stable carbocation forms faster, so it is the one that leads to the major product (Markovnikov’s rule).', { s: 13 });
    b += T(80, 416, 'Benzyl and allyl carbocations are also stabilised, by delocalisation of the positive charge over the ring / π system.', { s: 12.5, f: MUTE });
    window.OCHEM.svg['carbocation-stability'] = wrap('carbocation-stability', 720, 428,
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
    b += A('M84 194 Q 122 208 162 198', 'sn2-acc');
    /* substrate */
    b += T(180, 196, 'C', { a: 'middle', s: 20, w: '600' });
    b += T(180, 146, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(180, 171, 180, 156);
    b += T(128, 250, 'C₂H₅', { a: 'middle', s: 18, w: '600' });
    b += hashWedge(172, 206, 148, 234, 6.5);
    b += T(232, 250, 'CH₃', { a: 'middle', s: 18, w: '600' });
    b += wedge(188, 206, 212, 234, 7.5);
    b += L(190, 196, 236, 196);
    b += T(258, 196, 'Br', { a: 'middle', s: 19, w: '600' });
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
    /* product */
    b += RA(566, 196, 592, 196, 'sn2-ink');
    b += T(680, 196, 'C', { a: 'middle', s: 20, w: '600' });
    b += T(680, 146, 'H', { a: 'middle', s: 17, w: '600' });
    b += L(680, 171, 680, 156);
    b += T(620, 196, 'OH', { a: 'middle', s: 18, w: '600' });
    b += L(638, 196, 666, 196);
    b += T(632, 250, 'C₂H₅', { a: 'middle', s: 18, w: '600' });
    b += wedge(672, 206, 648, 232, 7.5);
    b += T(730, 250, 'CH₃', { a: 'middle', s: 18, w: '600' });
    b += hashWedge(688, 206, 712, 232, 6.5);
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
    b += T(120, 168, 'C', { a: 'middle', s: 19, w: '600' });
    b += T(120, 130, 'CH₃', { a: 'middle', s: 15, w: '600' });
    b += L(120, 150, 120, 140);
    b += T(76, 200, 'CH₃', { a: 'middle', s: 15, w: '600' });
    b += L(108, 176, 92, 190);
    b += T(166, 200, 'CH₃', { a: 'middle', s: 15, w: '600' });
    b += L(132, 176, 148, 190);
    b += T(186, 168, 'Br', { a: 'middle', s: 17, w: '600' });
    b += L(134, 168, 172, 168);
    b += A('M144 162 Q 166 146 176 156', 'sn1-acc');
    b += T(210, 156, 'Br⁻', { a: 'middle', s: 15, w: '600', f: ACC });
    b += RA(238, 236, 282, 236, 'sn1-ink');
    b += T(268, 222, 'slow', { a: 'middle', s: 11, f: MUTE });
    /* carbocation */
    b += T(410, 168, 'C', { a: 'middle', s: 19, w: '600' });
    b += T(410, 132, 'CH₃', { a: 'middle', s: 15, w: '600' });
    b += L(410, 149, 410, 137);
    b += T(368, 200, 'CH₃', { a: 'middle', s: 15, w: '600' });
    b += L(398, 176, 382, 190);
    b += T(452, 200, 'CH₃', { a: 'middle', s: 15, w: '600' });
    b += L(422, 176, 438, 190);
    b += T(430, 148, '+', { s: 15, f: ACC, w: '700' });
    b += T(442, 232, 'planar, sp² — empty p orbital', { a: 'middle', s: 11.5, f: MUTE });
    b += T(442, 250, 'the groups are 120° apart', { a: 'middle', s: 11.5, f: MUTE });
    /* step 2 */
    b += R(18, 288, 704, 178, { so: 0.28 });
    b += T(32, 312, 'Step 2 — fast: the nucleophile attacks from either face', { s: 13, w: '700', f: ACC });
    /* two faces */
    b += T(150, 366, 'C', { a: 'middle', s: 17, w: '600' });
    b += T(150, 344, 'CH₃', { a: 'middle', s: 13, w: '600' });
    b += T(120, 390, 'CH₃', { a: 'middle', s: 13, w: '600' });
    b += T(180, 390, 'CH₃', { a: 'middle', s: 13, w: '600' });
    b += T(100, 352, 'OH', { a: 'middle', s: 14, w: '600' });
    b += A('M108 356 Q 132 362 142 364', 'sn1-acc');
    b += T(150, 412, 'attack from one face', { a: 'middle', s: 11, f: MUTE });
    b += T(400, 366, 'C', { a: 'middle', s: 17, w: '600' });
    b += T(400, 344, 'CH₃', { a: 'middle', s: 13, w: '600' });
    b += T(370, 390, 'CH₃', { a: 'middle', s: 13, w: '600' });
    b += T(430, 390, 'CH₃', { a: 'middle', s: 13, w: '600' });
    b += T(400, 424, 'OH', { a: 'middle', s: 14, w: '600' });
    b += A('M400 408 Q 400 396 400 384', 'sn1-acc');
    b += T(400, 446, 'attack from the other face', { a: 'middle', s: 11, f: MUTE });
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
    b += A('M108 160 Q 66 196 122 226', 'el-acc');
    b += T(60, 200, 'base', { a: 'middle', s: 12, f: MUTE });
    b += T(60, 216, 'attacks H', { a: 'middle', s: 12, f: MUTE });
    /* H above */
    b += T(136, 232, 'H', { a: 'middle', s: 19, w: '600' });
    b += L(138, 240, 158, 258, { w: 2 });
    /* bromoethane skeleton: C2 (CH2Br) right, C1 (CH3) left */
    b += T(100, 272, 'CH₃', { a: 'middle', s: 19, w: '600' });
    b += T(180, 272, 'CH₂', { a: 'middle', s: 19, w: '600' });
    b += L(122, 264, 158, 264, { w: 2.2 });
    b += T(252, 272, 'Br', { a: 'middle', s: 19, w: '600' });
    b += L(202, 264, 234, 264, { w: 2.2 });
    b += T(160, 296, 'β-carbon', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(252, 296, 'α-carbon', { a: 'middle', s: 11.5, f: MUTE });
    /* H and Br labelled partial charges */
    b += T(112, 246, 'δ⁺', { s: 11.5, f: ACC, w: '700' });
    b += T(268, 246, 'δ⁻', { s: 11.5, f: ACC, w: '700' });
    /* arrows: C-H electrons form pi bond, C-Br to Br */
    b += A('M146 256 Q 176 234 200 250', 'el-grn', { c: GREEN });
    b += T(300, 232, 'electrons from the C–H bond', { s: 11.5, f: MUTE });
    b += T(300, 248, 'swing in to form the π bond', { s: 11.5, f: MUTE });
    b += A('M238 258 Q 272 240 282 256', 'el-acc');
    /* product */
    b += RA(66, 336, 112, 336, 'el-ink');
    b += T(156, 326, 'CH₂', { a: 'middle', s: 18, w: '600' });
    b += T(214, 326, 'CH₂', { a: 'middle', s: 18, w: '600' });
    b += L(176, 318, 194, 318);
    b += L(176, 326, 194, 326, { w: 2 });
    b += T(185, 352, 'ethene', { a: 'middle', s: 13, f: ACC, w: '700' });
    b += T(300, 326, '+', { a: 'middle', s: 19 });
    b += T(356, 326, 'H₂O', { a: 'middle', s: 19, w: '600' });
    b += T(300, 302, '+', { a: 'middle', s: 19 });
    b += T(356, 302, 'Br⁻', { a: 'middle', s: 19, w: '600' });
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
    b += T(170, 180, 'C', { a: 'middle', s: 20, w: '600' });
    b += T(170, 124, 'O', { a: 'middle', s: 19, w: '600' });
    b += L(165, 156, 165, 136, { w: 2 });
    b += L(174, 156, 174, 136, { w: 2 });
    b += T(100, 172, 'CH₃', { a: 'middle', s: 19, w: '600' });
    b += L(156, 178, 124, 172, { w: 2 });
    b += T(232, 176, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(182, 178, 220, 172, { w: 2 });
    b += T(170, 206, 'δ⁺', { a: 'middle', s: 12, f: ACC, w: '700' });
    b += T(200, 112, 'δ⁻', { a: 'middle', s: 12, f: ACC, w: '700' });
    /* CN- */
    b += T(340, 190, 'C', { a: 'middle', s: 19, w: '600' });
    b += T(390, 190, 'N⁻', { a: 'middle', s: 19, w: '600' });
    b += L(348, 184, 374, 184, { w: 1.8 });
    b += L(348, 190, 374, 190, { w: 1.8 });
    b += L(348, 196, 374, 196, { w: 1.8 });
    b += C(330, 170, 2.3, { f: ACC });
    b += C(336, 176, 2.3, { f: ACC });
    b += A('M326 194 Q 262 208 196 192', 'hcn-acc');
    b += T(300, 226, 'lone pair on carbon', { a: 'middle', s: 11.5, f: MUTE });
    /* arrow from C=O pi bond to O */
    b += A('M180 150 Q 198 140 194 128', 'hcn-acc');
    b += T(240, 132, 'π electrons go to O', { s: 11.5, f: MUTE });
    /* intermediate */
    b += R(438, 70, 284, 190, { so: 0.28 });
    b += T(454, 94, 'Step 2 — the alkoxide is protonated', { s: 13.5, w: '700', f: ACC });
    b += T(540, 120, 'O⁻', { a: 'middle', s: 18, w: '600' });
    b += L(540, 144, 540, 132, { w: 1.8 });
    b += T(540, 170, 'C', { a: 'middle', s: 19, w: '600' });
    b += T(480, 190, 'CH₃', { a: 'middle', s: 18, w: '600' });
    b += L(528, 178, 504, 186, { w: 2 });
    b += T(600, 170, 'CN', { a: 'middle', s: 17, w: '600' });
    b += L(550, 170, 584, 170, { w: 2 });
    b += T(540, 206, 'H', { a: 'middle', s: 16, w: '600' });
    b += L(540, 178, 540, 192, { w: 2 });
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
    b += T(190, 178, 'C', { a: 'middle', s: 20, w: '600' });
    b += T(190, 122, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(190, 160, 190, 136);
    b += T(96, 200, 'CH₃', { a: 'middle', s: 17, w: '600' });
    b += L(176, 172, 142, 184);
    b += T(190, 240, 'OH', { a: 'middle', s: 17, w: '600' });
    b += hashWedge(184, 188, 184, 220, 6);
    b += T(284, 200, 'C₂H₅', { a: 'middle', s: 17, w: '600' });
    b += wedge(200, 174, 242, 186, 7);
    b += T(190, 88, 'four different groups', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(190, 288, 'starred carbon = stereocentre', { a: 'middle', s: 12, f: MUTE });
    b += T(190, 306, '(chiral centre)', { a: 'middle', s: 12, f: MUTE });
    /* mirror plane */
    b += L(340, 100, 340, 320, { d: '6 5', w: 1.6, o: 0.6 });
    b += T(340, 336, 'plane mirror', { a: 'middle', s: 11.5, f: MUTE });
    /* right: mirror image */
    b += T(490, 178, 'C', { a: 'middle', s: 20, w: '600' });
    b += T(490, 122, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(490, 160, 490, 136);
    b += T(584, 200, 'CH₃', { a: 'middle', s: 17, w: '600' });
    b += L(504, 172, 538, 184);
    b += T(490, 240, 'OH', { a: 'middle', s: 17, w: '600' });
    b += wedge(496, 188, 496, 220, 6.5);
    b += T(396, 200, 'C₂H₅', { a: 'middle', s: 17, w: '600' });
    b += hashWedge(480, 174, 438, 186, 8);
    b += T(490, 288, 'mirror image = the other enantiomer', { a: 'middle', s: 12, f: MUTE });
    b += T(490, 306, 'H above; CH₃ and C₂H₅ swapped', { a: 'middle', s: 11.5, f: MUTE });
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
    b += T(24, 50, 'The π bond locks the carbons: they cannot rotate without breaking the σ and π bonds.', { s: 13.5, f: MUTE });
    /* one but-2-ene skeleton, true sp² geometry: each carbon has two bonds at
       120° to the C=C axis. cx is the midpoint of the C=C bond. */
    function ene(cx, isTrans) {
      var s = '';
      s += T(cx - 32, 160, 'C', { a: 'middle', s: 19, w: '600' });
      s += T(cx + 32, 160, 'C', { a: 'middle', s: 19, w: '600' });
      s += L(cx - 19, 155, cx + 19, 155, { w: 2 });
      s += L(cx - 19, 165, cx + 19, 165, { w: 2 });
      var ul = isTrans ? 'H' : 'CH₃', dl = isTrans ? 'CH₃' : 'H';
      var ur = isTrans ? 'CH₃' : 'H', dr = isTrans ? 'H' : 'CH₃';
      s += T(cx - 62, 116, ul, { a: 'middle', s: 18, w: '600' });
      s += T(cx - 62, 208, dl, { a: 'middle', s: 18, w: '600' });
      s += T(cx + 62, 116, ur, { a: 'middle', s: 18, w: '600' });
      s += T(cx + 62, 208, dr, { a: 'middle', s: 18, w: '600' });
      s += L(cx - 41.6, 145.9, cx - 53.6, 128.3);
      s += L(cx - 41, 174.4, cx - 53, 192);
      s += L(cx + 41.6, 145.9, cx + 53.6, 128.3);
      s += L(cx + 41, 174.4, cx + 53, 192);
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
    b += T(210, 262, 'C', { a: 'middle', s: 20, w: '600' });
    b += T(370, 262, 'C', { a: 'middle', s: 20, w: '600' });
    b += L(224, 262, 356, 262, { w: 2.4 });
    b += T(100, 262, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(110, 262, 198, 262, { w: 2 });
    b += T(480, 262, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(384, 262, 470, 262, { w: 2 });
    b += T(210, 190, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(210, 244, 210, 205, { w: 2 });
    b += T(370, 190, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(370, 244, 370, 205, { w: 2 });
    b += T(210, 336, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(210, 278, 210, 318, { w: 2 });
    b += T(370, 336, 'H', { a: 'middle', s: 18, w: '600' });
    b += L(370, 278, 370, 318, { w: 2 });
    /* angle arcs */
    b += T(290, 231, '120°', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(290, 292, '120°', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(154, 250, 'σ', { a: 'middle', s: 12, w: '700' });
    b += T(428, 250, 'σ', { a: 'middle', s: 12, w: '700' });
    b += T(196, 220, 'σ', { a: 'end', s: 12, w: '700' });
    b += T(196, 330, 'σ', { a: 'end', s: 12, w: '700' });
    b += T(384, 220, 'σ', { a: 'end', s: 12, w: '700' });
    b += T(384, 330, 'σ', { a: 'end', s: 12, w: '700' });
    b += T(248, 252, 'σ', { a: 'middle', s: 12, w: '700' });
    /* p orbitals above and below */
    b += '<ellipse cx="210" cy="110" rx="28" ry="44" fill="' + ACC + '" fill-opacity="0.18" stroke="' + ACC + '" stroke-width="1.6"/>';
    b += '<ellipse cx="370" cy="110" rx="28" ry="44" fill="' + ACC + '" fill-opacity="0.18" stroke="' + ACC + '" stroke-width="1.6"/>';
    b += '<ellipse cx="210" cy="410" rx="28" ry="44" fill="' + ACC + '" fill-opacity="0.18" stroke="' + ACC + '" stroke-width="1.6"/>';
    b += '<ellipse cx="370" cy="410" rx="28" ry="44" fill="' + ACC + '" fill-opacity="0.18" stroke="' + ACC + '" stroke-width="1.6"/>';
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
    b += T(672, 284, '150 pm', { a: 'middle', s: 11.5, f: MUTE });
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
    b += T(74, 244, 'NH₃', { a: 'middle', s: 19, w: '600' });
    b += C(92, 232, 2.3, { f: ACC });
    b += C(97, 238, 2.3, { f: ACC });
    b += A('M98 242 Q 156 226 214 250', 'am-acc');
    /* bromoethane */
    b += T(258, 268, 'CH₃', { a: 'middle', s: 18, w: '600' });
    b += T(330, 268, 'CH₂', { a: 'middle', s: 18, w: '600' });
    b += L(280, 262, 308, 262);
    b += T(330, 240, 'δ⁺', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += T(400, 268, 'Br', { a: 'middle', s: 18, w: '600' });
    b += L(350, 262, 382, 262);
    b += T(400, 288, 'δ⁻', { a: 'middle', s: 11.5, f: ACC, w: '700' });
    b += A('M372 253 Q 400 222 428 234', 'am-acc');
    b += T(452, 244, 'Br⁻', { a: 'middle', s: 18, w: '600' });
    b += T(300, 312, 'SN2: the C–Br bond breaks as the new C–N bond forms', { s: 12, f: MUTE });
    /* step 2 */
    b += T(24, 348, 'Step 2 — a second NH₃ removes H⁺ from nitrogen', { s: 14, w: '700', f: ACC });
    b += T(96, 396, 'CH₃CH₂NH₃⁺', { a: 'middle', s: 18, w: '600' });
    b += T(96, 416, 'ethylammonium ion', { a: 'middle', s: 11, f: MUTE });
    b += T(212, 396, '+', { a: 'middle', s: 17 });
    b += T(266, 396, 'NH₃', { a: 'middle', s: 18, w: '600' });
    b += A('M266 404 Q 300 430 340 414', 'am-acc');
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

  /* aliases kept for chapter authors who use the shorter names */
  window.OCHEM.svg['nucleophilic-substitution'] = window.OCHEM.svg['sn2'];
  window.OCHEM.svg['elimination-e2'] = window.OCHEM.svg['elimination'];
  window.OCHEM.svg['addition-polymerisation-pvc'] = window.OCHEM.svg['addition-polymerisation'];
  window.OCHEM.svg['ms-isotope-pattern'] = window.OCHEM.svg['ms-bromine-pattern'];
  window.OCHEM.svg['esterification-condensation'] = window.OCHEM.svg['esterification'];
  window.OCHEM.svg['alcohol-oxidation-dichromate'] = window.OCHEM.svg['alcohol-oxidation'];
})();
