// ---------- mana symbols ----------
const SYM_BG = { W: '#fbf6d5', U: '#aad8f4', B: '#cbc2bf', R: '#f6a98e', G: '#9fd2ad', N: '#d2cbc7' };
function glyph(g, c) { // draws glyph c in a 100x100 box, fill already set
  g.beginPath();
  switch (c) {
    case 'W': {
      g.arc(50, 50, 19, 0, 7); g.fill();
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4, r1 = 25, r2 = i % 2 ? 40 : 46;
        g.beginPath();
        g.moveTo(50 + Math.cos(a - .2) * r1, 50 + Math.sin(a - .2) * r1);
        g.lineTo(50 + Math.cos(a) * r2, 50 + Math.sin(a) * r2);
        g.lineTo(50 + Math.cos(a + .2) * r1, 50 + Math.sin(a + .2) * r1); g.fill();
      }
      return;
    }
    case 'U':
      g.moveTo(50, 10); g.bezierCurveTo(56, 30, 78, 46, 78, 64); g.arc(50, 64, 28, 0, Math.PI); g.bezierCurveTo(22, 46, 44, 30, 50, 10); g.fill(); return;
    case 'B': { // skull; eyes, nose and teeth are cut out so any background shows through
      // drawn a quarter larger than its outline so it fills the pip like the other colours' glyphs
      g.save(); g.translate(50, 48); g.scale(1.27, 1.27); g.translate(-50, -48);
      g.beginPath(); g.ellipse(50, 42, 29, 27, 0, 0, 7); g.fill();
      g.beginPath(); g.roundRect(35, 56, 30, 24, 5); g.fill();
      g.globalCompositeOperation = 'destination-out';
      g.beginPath(); g.arc(39, 45, 8, 0, 7); g.arc(61, 45, 8, 0, 7); g.fill();
      g.beginPath(); g.moveTo(50, 54); g.lineTo(45, 63); g.lineTo(55, 63); g.fill();
      g.fillRect(43, 70, 3, 10); g.fillRect(54, 70, 3, 10);
      g.restore(); return;
    }
    case 'R':
      g.moveTo(50, 8); g.bezierCurveTo(62, 30, 80, 42, 76, 64); g.bezierCurveTo(73, 82, 62, 90, 50, 90);
      g.bezierCurveTo(36, 90, 24, 80, 24, 63); g.bezierCurveTo(24, 50, 33, 43, 38, 30);
      g.bezierCurveTo(42, 42, 45, 48, 52, 50); g.bezierCurveTo(56, 38, 54, 22, 50, 8); g.fill(); return;
    case 'G':
      for (const [x, y, r] of [[50, 28, 17], [32, 44, 15], [68, 44, 15], [50, 48, 18]]) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
      g.fill(); g.beginPath(); g.moveTo(44, 58); g.lineTo(56, 58); g.lineTo(58, 82); g.lineTo(66, 88); g.lineTo(34, 88); g.lineTo(42, 82); g.fill(); return;
    case 'T': case 'Q': {
      g.save(); if (c === 'Q') { g.translate(100, 0); g.scale(-1, 1); }
      g.lineWidth = 11; g.strokeStyle = g.fillStyle;
      g.arc(50, 58, 24, Math.PI, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(26, 56); g.lineTo(26, 80); g.stroke();
      g.beginPath(); g.moveTo(62, 54); g.lineTo(90, 54); g.lineTo(74, 78); g.fill();
      g.restore(); return;
    }
    case 'C':
      g.lineWidth = 9; g.strokeStyle = g.fillStyle;
      g.moveTo(50, 16); g.quadraticCurveTo(54, 46, 84, 50); g.quadraticCurveTo(54, 54, 50, 84);
      g.quadraticCurveTo(46, 54, 16, 50); g.quadraticCurveTo(46, 46, 50, 16); g.stroke(); return;
    // The codes below are all real Scryfall symbols (see list_card_symbols) that have no drawing of their
    // own. Without a case they fell through to the serif text at the bottom of this switch, which drew them
    // as letters — an {E} looked like a stray "E" rather than the energy symbol.
    case 'E': { // energy: a four-point spark
      g.beginPath();
      g.moveTo(50, 8); g.quadraticCurveTo(58, 42, 92, 50); g.quadraticCurveTo(58, 58, 50, 92);
      g.quadraticCurveTo(42, 58, 8, 50); g.quadraticCurveTo(42, 42, 50, 8);
      g.fill(); return;
    }
    case 'A': { // acorn, the Un-set's basic land
      g.beginPath(); g.ellipse(50, 60, 27, 30, 0, 0, 7); g.fill();
      g.beginPath(); g.moveTo(18, 34); g.quadraticCurveTo(50, 12, 82, 34); g.quadraticCurveTo(50, 46, 18, 34); g.fill();
      g.beginPath(); g.roundRect(46, 4, 8, 18, 4); g.fill(); return;
    }
    case 'TK': { // ticket, from Unfinity
      g.beginPath(); g.roundRect(12, 28, 76, 44, 6); g.fill();
      g.save(); g.globalCompositeOperation = 'destination-out';
      for (const [x, y] of [[16, 50], [84, 50]]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
      g.beginPath(); g.arc(46, 24, 8, 0, 7); g.arc(46, 76, 8, 0, 7); g.fill();
      g.restore(); return;
    }
    case 'Y': case 'Z': { // the two halves of a half-and-half card's cost
      g.beginPath(); g.moveTo(50, 12); g.lineTo(88, 50); g.lineTo(50, 88); g.lineTo(50, 12); g.fill();
      if (c === 'Z') { g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(50, 12); g.lineTo(12, 50); g.lineTo(50, 88); g.lineTo(50, 12); g.fill(); g.restore(); }
      g.lineWidth = 8; g.strokeStyle = g.fillStyle; g.beginPath(); g.moveTo(50, 10); g.lineTo(50, 90); g.stroke(); return;
    }
    case 'CHAOS': { // the planar-die arrow
      g.beginPath(); g.moveTo(50, 10); g.lineTo(74, 44); g.lineTo(60, 44); g.lineTo(60, 84); g.lineTo(40, 84); g.lineTo(40, 44); g.lineTo(26, 44); g.closePath(); g.fill();
      g.lineWidth = 7; g.strokeStyle = g.fillStyle;
      g.beginPath(); g.moveTo(16, 30); g.lineTo(30, 16); g.moveTo(84, 30); g.lineTo(70, 16); g.stroke(); return;
    }
    case 'PW': { // planeswalker: a spark over a shield
      g.beginPath(); g.moveTo(50, 12); g.lineTo(80, 42); g.lineTo(50, 84); g.lineTo(20, 42); g.closePath(); g.fill();
      g.save(); g.globalCompositeOperation = 'destination-out';
      g.beginPath(); g.moveTo(50, 30); g.quadraticCurveTo(56, 44, 70, 48); g.quadraticCurveTo(56, 52, 50, 66); g.quadraticCurveTo(44, 52, 30, 48); g.quadraticCurveTo(44, 44, 50, 30); g.fill();
      g.restore(); return;
    }
    case 'HW': case 'HR': { // half a white / red symbol, the other half supplied by the card
      const pts = [[50, 10], [86, 30], [86, 70], [50, 90]];
      g.beginPath(); g.moveTo(...pts[0]);
      for (const p of pts.slice(1)) g.lineTo(...p);
      g.closePath(); g.fill();
      g.lineWidth = 7; g.strokeStyle = g.fillStyle;
      g.beginPath(); g.moveTo(50, 8); g.lineTo(50, 92); g.stroke(); return;
    }
    case 'S': { // snow
      g.lineWidth = 8; g.strokeStyle = g.fillStyle; g.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const a = i * Math.PI / 3;
        g.beginPath(); g.moveTo(50 - Math.cos(a) * 38, 50 - Math.sin(a) * 38); g.lineTo(50 + Math.cos(a) * 38, 50 + Math.sin(a) * 38); g.stroke();
      }
      for (let i = 0; i < 6; i++) { // the little barbs on each arm
        const a = i * Math.PI / 3, bx = 50 + Math.cos(a) * 26, by = 50 + Math.sin(a) * 26;
        for (const d2 of [-1, 1]) {
          const b = a + d2 * Math.PI * .75;
          g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(b) * 12, by + Math.sin(b) * 12); g.stroke();
        }
      }
      g.lineCap = 'butt'; return;
    }
    case '∞': { // infinity, the Un-set's "any number"
      g.lineWidth = 11; g.strokeStyle = g.fillStyle;
      for (const dx of [-1, 1]) { g.beginPath(); g.arc(50 + dx * 19, 50, 19, 0, 7); g.stroke(); } return;
    }
    case '½': { // half a mana
      g.font = `700 84px Spectral, Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.fillText('½', 50, 82); g.textAlign = 'left'; return;
    }
    default: {
      // Anything else — a generic like 2, 10 or 100, or a code with no drawing of its own — is set in a heavy
      // serif, big enough that a single digit stands about two-thirds of the pip tall as on a printed card,
      // and shrunk until it fits the 100-unit box, so a long number stays inside its pip instead of being
      // clipped by it. It is centred on its own ink, not on the font's baseline.
      const big = 98, room = 80, font = s => `800 ${s}px Spectral, Georgia, serif`;
      g.font = font(big); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      const w = g.measureText(c).width, s = w > room ? Math.max(20, big * room / w) : big;
      if (s !== big) g.font = font(s);
      const m = g.measureText(c), up = m.actualBoundingBoxAscent || s * .66, down = m.actualBoundingBoxDescent || 0;
      g.fillText(c, 50, 50 + (up - down) / 2); g.textAlign = 'left'; return;
    }
  }
}
function symBg(c) { return SYM_BG[c] || SYM_BG.N; }
// Glyphs are drawn once per color and pixel size onto a small canvas, so cut-outs stay transparent.
const glyphCache = new Map();
function glyphImg(c, color, px) {
  px = Math.max(16, Math.min(512, Math.ceil(px)));
  const key = c + '|' + color + '|' + px;
  let cv = glyphCache.get(key); if (cv) return cv;
  if (glyphCache.size > 400) glyphCache.clear();
  cv = document.createElement('canvas'); cv.width = cv.height = px;
  const g = cv.getContext('2d'); g.scale(px / 100, px / 100); g.fillStyle = color; glyph(g, c);
  glyphCache.set(key, cv); return cv;
}
// Pip look: classic (colored with drop shadow), flat (colored), outline, solid (one color), glyph (symbol only).
let curPip = { kind: 'classic', color: '#ffffff' };
// Hand-drawn pixel sprites for the mana symbols (10 × 10 inside an 18 × 18 disc).
const PIX_SPR = {
  W: ['....##....', '.#......#.', '...####...', '..######..', '#.######.#', '#.######.#', '..######..', '...####...', '.#......#.', '....##....'],
  U: ['....##....', '....##....', '...####...', '..######..', '..######..', '.########.', '.##.#####.', '.##.#####.', '..######..', '...####...'],
  B: ['..######..', '.########.', '##########', '##..##..##', '##..##..##', '##########', '.###..###.', '..######..', '..#.##.#..', '..######..'],
  R: ['....#.....', '....##....', '...###.#..', '..####.##.', '..#######.', '.########.', '.###..###.', '.##....##.', '.##....##.', '..######..'],
  G: ['...####...', '..######..', '.########.', '.########.', '..######..', '.########.', '##########', '.########.', '....##....', '...####...'],
  C: ['....##....', '...####...', '..##..##..', '.##....##.', '##......##', '##......##', '.##....##.', '..##..##..', '...####...', '....##....'],
  T: ['...####.#.', '..##..###.', '.##....##.', '.#....###.', '##........', '##........', '.#......#.', '.##....##.', '..##..##..', '...####...'],
  Q: ['.#.####...', '.###..##..', '.##....##.', '.###....#.', '........##', '........##', '.#......#.', '.##....##.', '..##..##..', '...####...'],
  X: ['##......##', '.##....##.', '..##..##..', '...####...', '....##....', '....##....', '...####...', '..##..##..', '.##....##.', '##......##'],
  S: ['...#..#...', '..##..##..', '.###..###.', '..######..', '...####...', '...####...', '..######..', '.###..###.', '..##..##..', '...#..#...'],
};
const PIX_DIG = ['###,#.#,#.#,#.#,###', '.#.,##.,.#.,.#.,###', '###,..#,###,#..,###', '###,..#,###,..#,###', '#.#,#.#,###,..#,..#',
  '###,#..,###,..#,###', '###,#..,###,#.#,###', '###,..#,..#,.#.,.#.', '###,#.#,###,#.#,###', '###,#.#,###,..#,###'].map(d => d.split(','));
const PIX_COL = { W: '#f8e6a0', U: '#49a7ea', B: '#9a8aad', R: '#f2674f', G: '#46b85f', C: '#cfc8c2', N: '#cfc8c2' };
function pixelSym(code) {
  const n = 18, c = document.createElement('canvas'); c.width = c.height = n;
  const cg = c.getContext('2d', { willReadFrequently: true });
  const own = symLib.get(code);
  if (own && own.img.naturalWidth) { cg.drawImage(own.img, 0, 0, n, n); return c; }
  const parts = code.split('/'), hyb = parts.length === 2 && parts[1] !== 'P';
  const col = k => PIX_COL[k] || PIX_COL.N;
  const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const id = cg.createImageData(n, n), d = id.data, put = (x, y, [r, g2, b]) => { const i = (y * n + x) * 4; d[i] = r; d[i + 1] = g2; d[i + 2] = b; d[i + 3] = 255; };
  // the disc: dark rim, color fill (split for hybrids), a lighter highlight at the top left
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dist = Math.hypot(x + .5 - n / 2, y + .5 - n / 2);
    if (dist > n / 2) continue;
    if (dist > n / 2 - 1.3) { put(x, y, [20, 20, 22]); continue; }
    const k = hyb && x + y > n - 1 ? parts[1] : parts[0], base = rgb(col(k));
    const hl = dist > n / 2 - 3.2 && x + y < n - 4, sh = dist > n / 2 - 2.6 && x + y > n + 6;
    put(x, y, hl ? base.map(v => Math.min(255, v + 45)) : sh ? base.map(v => v * .78 | 0) : base);
  }
  // the symbol, in dark pixels
  const ink = [20, 20, 22], stamp = (rows, ox, oy, sx = 1, sy = 1) => rows.forEach((row, j) => [...row].forEach((ch, i) => {
    if (ch !== '#') return; for (let a = 0; a < sx; a++) for (let b = 0; b < sy; b++) put(ox + i * sx + a, oy + j * sy + b, ink);
  }));
  const main = parts[0];
  if (/^\d+$/.test(main)) {
    const ds = main.slice(0, 2).split('').map(Number);
    if (ds.length === 1) stamp(PIX_DIG[ds[0]], 6, 4, 2, 2);
    else { stamp(PIX_DIG[ds[0]], 5, 4, 1, 2); stamp(PIX_DIG[ds[1]], 10, 4, 1, 2); }
  } else if (!hyb && PIX_SPR[main]) stamp(PIX_SPR[main], 4, 4);
  else if (hyb) { // two small marks for a hybrid: the first color's sprite in its half
    if (PIX_SPR[parts[0]]) stamp(PIX_SPR[parts[0]].filter((_, j) => j % 2 === 0).map(r => [...r].filter((_, i) => i % 2 === 0).join('')), 4, 4);
    if (PIX_SPR[parts[1]]) stamp(PIX_SPR[parts[1]].filter((_, j) => j % 2 === 0).map(r => [...r].filter((_, i) => i % 2 === 0).join('')), 9, 9);
    if (/^\d$/.test(parts[0])) stamp(PIX_DIG[+parts[0]], 4, 3);
  } else { // anything else: the drawn glyph, shrunk and made hard-edged
    cg.putImageData(id, 0, 0);
    const t = document.createElement('canvas'); t.width = t.height = n; const tg = t.getContext('2d', { willReadFrequently: true });
    tg.drawImage(glyphImg(main, '#141416', 40), 4, 4, 10, 10);
    const td = tg.getImageData(0, 0, n, n); for (let i = 3; i < td.data.length; i += 4) td.data[i] = td.data[i] > 110 ? 255 : 0; tg.putImageData(td, 0, 0);
    cg.drawImage(t, 0, 0); return c;
  }
  if (parts[1] === 'P') for (const [x, y] of [[3, 13], [14, 13], [3, 4], [14, 4]]) put(x, y, ink);
  cg.putImageData(id, 0, 0);
  return c;
}
const pixelSyms = new Map();
function drawSym(g, code, x, y, d, shadow = true) { // x,y = top-left
  code = code.toUpperCase().replace(/\s/g, '');
  if (curPip.kind === 'pixel') { // the classic symbol drawn tiny, hard-edged, then blown up without smoothing
    const key = code + '|' + symVersion;
    let c = pixelSyms.get(key);
    if (!c) { c = pixelSym(code); if (pixelSyms.size > 200) pixelSyms.clear(); pixelSyms.set(key, c); }
    g.save(); g.imageSmoothingEnabled = false;
    g.drawImage(c, x, y, d, d); g.restore();
    return;
  }
  const own = symLib.get(code);
  if (own && own.img.naturalWidth) { // the user's own image replaces the drawn symbol, fitted inside the circle's square
    const iw = own.img.naturalWidth, ih = own.img.naturalHeight, k = d / Math.max(iw, ih);
    g.drawImage(own.img, x + (d - iw * k) / 2, y + (d - ih * k) / 2, iw * k, ih * k);
    return;
  }
  const parts = code.split('/'), hybrid = parts.length === 2 && parts[1] !== 'P';
  const cx = x + d / 2, cy = y + d / 2, r = d / 2;
  let { kind, color } = curPip;
  if (kind === 'inked') { kind = 'outline'; if (/^[WUBRG]$/.test(parts[0])) color = TINT[parts[0]]; } // an outline in each colour's own ink; generic mana keeps the layer's ink
  const filled = kind === 'classic' || kind === 'flat' || kind === 'letters';
  const ink = filled ? '#111' : kind === 'solid' ? (lum(color) > .55 ? '#111' : '#fff') : color;
  const t = g.getTransform(), scale = Math.hypot(t.a, t.b) || 1;
  const put = (c, gx, gy, gs) => { // Letters colored: the colour's letter in place of its drawing; everything else keeps its glyph
    if (kind !== 'letters' || !/^[WUBRGC]$/.test(c)) return g.drawImage(glyphImg(c, ink, gs * scale), gx, gy, gs, gs);
    g.save(); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = `800 ${gs * .8}px "Rubik", system-ui, sans-serif`; g.fillText(c, gx + gs / 2, gy + gs * .8); g.restore();
  };
  g.save();
  if ((kind === 'classic' || kind === 'letters') && shadow) { g.fillStyle = 'rgba(0,0,0,.85)'; g.beginPath(); g.arc(cx - d * .05, cy + d * .07, r, 0, 7); g.fill(); }
  if (filled || kind === 'solid') {
    g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.clip();
    if (filled && hybrid) {
      g.fillStyle = symBg(parts[0]); g.fillRect(x, y, d, d);
      g.fillStyle = symBg(parts[1]); g.beginPath(); g.moveTo(x + d, y); g.lineTo(x + d, y + d); g.lineTo(x, y + d); g.fill();
    } else { g.fillStyle = filled ? symBg(parts[0]) : color; g.fillRect(x, y, d, d); }
    g.restore();
  }
  if (kind === 'outline') { g.strokeStyle = color; g.lineWidth = d * .07; g.beginPath(); g.arc(cx, cy, r - d * .035, 0, 7); g.stroke(); }
  if (hybrid) {
    const hs = d * (kind === 'outline' ? .42 : .5);
    put(parts[0], x + d * .08, y + d * .08, hs); put(parts[1], x + d * .92 - hs, y + d * .92 - hs, hs);
    if (!filled) { g.strokeStyle = ink; g.lineWidth = d * .05; g.beginPath(); g.moveTo(cx + r * .62, cy - r * .62); g.lineTo(cx - r * .62, cy + r * .62); g.stroke(); }
  } else {
    const inset = kind === 'glyph' ? 0 : kind === 'outline' ? .15 : .08;
    put(parts[0], x + d * inset, y + d * inset, d * (1 - 2 * inset));
    if (parts[1] === 'P') { g.strokeStyle = ink; g.lineWidth = d * .06; g.beginPath(); g.arc(cx, cy, r * .55, 0, 7); g.stroke(); }
  }
  g.restore();
}
function parseCost(s) { return [...(s || '').matchAll(/\{([^}]+)\}/g)].map(m => m[1]); }

// ---------- the user's own symbols ----------
// symLib maps a code (B, 2, HEART, …) to { src, img }. Set symbols use SET (all rarities) and SET:C/U/R/M.
// Images are shrunk to 256 px and kept in this browser's localStorage, shared by every card.
const symLib = new Map();
let symVersion = 0;
function loadSymbols() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('proxyforge.symbols') || '{}') || {}; } catch (e) {}
  for (const [code, src] of Object.entries(saved)) putSymbol(code, src, false);
}
function putSymbol(code, src, save = true) {
  const img = new Image();
  img.onload = () => { symVersion++; draw(); };
  img.src = src;
  symLib.set(code, { src, img }); symVersion++;
  return save ? saveSymbols() : true;
}
function saveSymbols() {
  try { localStorage.setItem('proxyforge.symbols', JSON.stringify(Object.fromEntries([...symLib].map(([k, v]) => [k, v.src])))); return true; }
  catch (e) { return false; }
}
function shrinkImage(file, max = 256) {
  return loadBlobImage(file).then(img => {
    let w = img.naturalWidth || max, h = img.naturalHeight || max;
    const k = Math.min(1, max / Math.max(w, h)); w = Math.max(1, Math.round(w * k)); h = Math.max(1, Math.round(h * k));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    return c.toDataURL('image/png');
  });
}
// Rarity colors follow the usual card convention: common black, uncommon silver, rare gold, mythic orange-red.
const RARITY = {
  C: { name: 'Common', stops: ['#141414', '#3d3d3d', '#141414'], edge: '#e8e8e8' },
  U: { name: 'Uncommon', stops: ['#5b707e', '#e2eaef', '#5b707e'], edge: '#111111' },
  R: { name: 'Rare', stops: ['#82611a', '#f3da86', '#82611a'], edge: '#111111' },
  M: { name: 'Mythic', stops: ['#ad2e0b', '#fba23b', '#ad2e0b'], edge: '#111111' },
};
function builtinSetShape() { // a simple faceted gem, used until the user uploads a set symbol
  const c = document.createElement('canvas'); c.width = 180; c.height = 160;
  const g = c.getContext('2d'); g.fillStyle = '#000';
  g.beginPath(); g.moveTo(40, 12); g.lineTo(140, 12); g.lineTo(172, 54); g.lineTo(90, 150); g.lineTo(8, 54); g.closePath(); g.fill();
  g.globalCompositeOperation = 'destination-out'; g.lineWidth = 7; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(14, 54); g.lineTo(166, 54); g.moveTo(62, 14); g.lineTo(52, 54); g.lineTo(90, 144); g.lineTo(128, 54); g.lineTo(118, 14); g.stroke();
  return c;
}
const rarityCache = new Map();
// Official set symbols, fetched from Scryfall by set code and kept for the visit.
const setIcons = new Map();
function setIcon(code) {
  code = String(code || '').trim().toLowerCase(); if (!/^[a-z0-9]{2,6}$/.test(code)) return null;
  const got = setIcons.get(code);
  if (got) return got.img && got.img.naturalWidth ? got.img : null;
  setIcons.set(code, { loading: true });
  (async () => {
    try {
      const j = await sf('/sets/' + code), svg = await (await fetch(j.icon_svg_uri)).text();
      const img = await loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg width="400" height="400" preserveAspectRatio="xMidYMid meet" ')));
      setIcons.set(code, { img }); rarityCache.clear(); symVersion++; draw();
      if ($('setCode').value.trim().toLowerCase() === code) $('setCodeHint').textContent = `Using the ${j.name} set symbol from Scryfall. Clear the code to use your own.`;
    } catch (e) {
      setIcons.set(code, { failed: true });
      if ($('setCode').value.trim().toLowerCase() === code) $('setCodeHint').textContent = `No set “${code.toUpperCase()}” found on Scryfall. Check the code, or clear it to use your own symbol.`;
    }
  })();
  return null;
}
function rarityImage(r, tint, code) {
  if (!RARITY[r]) return null;
  const icon = code ? setIcon(code) : null;
  const own = icon ? null : symLib.get('SET:' + r);
  if (own && own.img.naturalWidth) return own.img;
  const base = symLib.get('SET'), src = icon || (base && base.img.naturalWidth ? base.img : null);
  if (src && !tint) return src;
  const key = r + '|' + (icon ? 'set:' + code.toLowerCase() : src ? symVersion : 'builtin');
  if (rarityCache.has(key)) return rarityCache.get(key);
  const shape = src || builtinSetShape();
  const sw = shape.naturalWidth || shape.width, sh = shape.naturalHeight || shape.height;
  const k = 200 / Math.max(sw, sh), w = Math.round(sw * k), h = Math.round(sh * k), m = 10;
  const layer = (color, grad) => { // the symbol's silhouette filled with a color or gradient
    const c = document.createElement('canvas'); c.width = w + m * 2; c.height = h + m * 2;
    const g = c.getContext('2d'); g.drawImage(shape, m, m, w, h); g.globalCompositeOperation = 'source-in';
    if (grad) { const gr = g.createLinearGradient(0, 0, c.width, c.height); grad.forEach((st, i) => gr.addColorStop(i / (grad.length - 1), st)); g.fillStyle = gr; }
    else g.fillStyle = color;
    g.fillRect(0, 0, c.width, c.height); return c;
  };
  const edge = layer(RARITY[r].edge), fill = layer(null, RARITY[r].stops);
  const out = document.createElement('canvas'); out.width = w + m * 2; out.height = h + m * 2;
  const g = out.getContext('2d');
  for (let a = 0; a < 16; a++) g.drawImage(edge, Math.cos(a * Math.PI / 8) * 7, Math.sin(a * Math.PI / 8) * 7);
  g.drawImage(fill, 0, 0);
  if (rarityCache.size > 40) rarityCache.clear();
  rarityCache.set(key, out); return out;
}
// Draws the set symbol right-aligned at `right`, centered on cy, `h` tall. Returns its width (0 if none).
function drawRarity(g, o, right, cy, h) {
  const img = rarityImage(o.rarity, o.setTint, o.setCode); if (!img) return 0;
  const w = h * (img.naturalWidth || img.width) / (img.naturalHeight || img.height);
  g.drawImage(img, right - w, cy - h / 2, w, h); return w;
}
loadSymbols();

// ---------- rich text ----------
const BODY = '"Crimson Text", Georgia, serif';
// Rich text uses curFam / curLH; custom layers swap them in while they draw.
let curFam = { f: BODY, wt: 400 }, curLH = 1.16;
function bodyFont(size, it, bold) { return `${it ? 'italic ' : ''}${bold ? 600 : curFam.wt} ${size}px ${curFam.f}`; }
function parseRich(text, baseItalic) {
  const paras = [];
  let depth = 0, manual = false;
  for (let line of (text || '').split('\n')) {
    const chunks = [];
    const ch = line.match(/^\s*((?:I|II|III|IV|V|VI)(?:\s*,\s*(?:I|II|III|IV|V|VI))*)\s+[—–-]\s+/);
    if (ch) { chunks.chapter = ch[1].split(/\s*,\s*/); line = line.slice(ch[0].length); }
    // A planeswalker's loyalty abilities read "+1: …" / "−3: …" / "0: …" / "−X: …". The cost is not the
    // first words of the line: drawn inline it is a sign the reader has to notice before the ability, and it
    // wraps as though it were prose. Kept apart, it can be drawn as the badge it is — which is what a real
    // card does. A line that merely mentions a colon ("{T}: Add {G}.") has no cost and is left alone.
    const lc = line.match(/^\s*([+−-]\s*(?:\d+|X)|\d+|X)\s*:\s*/i);
    if (lc && richCosts) { chunks.cost = lc[1].replace(/\s+/g, ''); line = line.slice(lc[0].length); }
    for (const word of line.split(/ +/)) {
      if (!word) continue;
      const segs = []; let buf = '', bufIt = null;
      const flush = () => { if (buf) segs.push({ t: 'txt', s: buf, it: bufIt }); buf = ''; };
      for (let i = 0; i < word.length; i++) {
        const ch = word[i];
        if (ch === '{') {
          const j = word.indexOf('}', i);
          if (j > i) { flush(); segs.push({ t: 'sym', s: word.slice(i + 1, j) }); i = j; continue; }
        }
        if (ch === '*') { flush(); manual = !manual; continue; }
        if (ch === '(') depth++;
        const it = baseItalic || manual || depth > 0;
        if (ch === ')') depth = Math.max(0, depth - 1);
        if (it !== bufIt) flush();
        bufIt = it; buf += ch;
      }
      flush();
      if (segs.length) chunks.push(segs);
    }
    markKeywords(chunks);
    paras.push(chunks);
  }
  return paras;
}
// Keywords that can be shown as colored capitals or highlighted tags (a layer's "Keywords" setting).
const KEYWORDS = new Set(('flying haste trample vigilance deathtouch lifelink menace reach defender flash hexproof indestructible shroud prowess ward equip ' +
  'cycling kicker flashback convoke delve cascade persist undying infect wither fear intimidate protection crew storm affinity annihilator exalted evolve ' +
  'flanking horsemanship shadow toxic training vanishing echo madness morph ninjutsu unearth dash blitz escape foretell disturb emerge changeling ' +
  'islandwalk swampwalk forestwalk mountainwalk plainswalk landwalk bushido rampage bloodthirst devour mentor riot afflict embalm eternalize exploit ' +
  'scry surveil investigate explore proliferate connive amass populate fight mill adapt bolster manifest monstrosity transform').split(' '));
const KEY_PAIRS = new Set(['first strike', 'double strike', 'split second', 'totem armor', 'umbra armor', 'living weapon', 'battle cry']);
function markKeywords(chunks) {
  const word = ch => ch.filter(x => x.t === 'txt' && !x.it).map(x => x.s).join('').toLowerCase().replace(/[^a-z]/g, '');
  const mark = ch => { for (const x of ch) if (x.t === 'txt' && !x.it) x.kw = true; };
  for (let i = 0; i < chunks.length; i++) {
    const w = word(chunks[i]); if (!w) continue;
    if (i + 1 < chunks.length && KEY_PAIRS.has(w + ' ' + word(chunks[i + 1]))) { mark(chunks[i]); mark(chunks[i + 1]); chunks[i + 1][0].pair = true; i++; continue; }
    if (KEYWORDS.has(w)) mark(chunks[i]);
  }
}
let curKw = null; // { mode: 'color' | 'chip', color, ink } while a layer that highlights keywords is drawn
// Whether the rules text being parsed starts its lines with loyalty costs. Only a planeswalker's does: the
// same "+1: …" shape in a creature's text is a triggered ability or a reminder, and must be left as it is.
let richCosts = false;
// Rules text for a card: a planeswalker's lines are loyalty abilities, and their costs are badges.
function parseRules(o, text, italic) {
  const walker = numberKind(o) === 'loyalty';
  const was = richCosts; richCosts = walker;
  try { return parseRich(text, italic); } finally { richCosts = was; }
}
function measureChunk(g, chunk, size) {
  let w = 0;
  for (const s of chunk) {
    if (s.t === 'sym') w += size * .96 + size * .08;
    else if (s.kw && curKw) { g.font = bodyFont(size, false); w += g.measureText(s.s.toUpperCase()).width + (curKw.mode === 'chip' ? size * .36 : 0); }
    else { g.font = bodyFont(size, s.it); w += g.measureText(s.s).width; }
  }
  return w;
}
const chapterIndent = size => size * 1.85;
const chapterH = (n, size) => n * size * 1.18 + (n - 1) * size * .16;
function layoutRich(g, paras, size, maxW) {
  g.font = bodyFont(size, false); const space = g.measureText(' ').width;
  const out = [];
  for (const chunks of paras) {
    const lines = []; let cur = [], curW = 0;
    const room = maxW - (chunks.chapter ? chapterIndent(size) : chunks.cost ? costIndent(chunks.cost, size) : 0);
    for (const ch of chunks) {
      const w = measureChunk(g, ch, size);
      if (cur.length && curW + space + w > room) { lines.push(cur); cur = []; curW = 0; }
      cur.push({ ch, w }); curW += (cur.length > 1 ? space : 0) + w;
    }
    if (cur.length) lines.push(cur);
    if (chunks.chapter) lines.chapter = chunks.chapter;
    if (chunks.cost) lines.cost = chunks.cost;
    out.push(lines);
  }
  const lh = size * curLH, pg = size * .32;
  const paraH = p => Math.max(Math.max(1, p.length) * lh, p.chapter ? chapterH(p.chapter.length, size) : 0, p.cost ? costBadgeH(size) : 0);
  let h = 0; out.forEach((p, i) => { h += paraH(p) + (i ? (p.chapter ? pg * 2 : pg) : 0); });
  return { paras: out, h, lh, pg, space, maxW, paraH };
}
// A chapter badge: a hexagon with a Roman numeral, light or dark to suit the text color.
function drawChapter(g, num, x, y, w, h, color) {
  const darkText = lum(/^#[0-9a-f]{6}$/i.test(color) ? color : '#ffffff') < .5;
  g.save();
  g.beginPath(); g.moveTo(x + h * .28, y); g.lineTo(x + w - h * .28, y); g.lineTo(x + w, y + h / 2); g.lineTo(x + w - h * .28, y + h); g.lineTo(x + h * .28, y + h); g.lineTo(x, y + h / 2); g.closePath();
  g.fillStyle = darkText ? '#2b2620' : '#ece5d4'; g.fill();
  g.lineWidth = Math.max(1, h * .07); g.strokeStyle = darkText ? '#8b7d64' : '#2b2620'; g.stroke();
  g.fillStyle = darkText ? '#f3ecdc' : '#1d1a15'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 ${h * .62}px "Spectral", Georgia, serif`; g.fillText(num, x + w / 2, y + h * .54);
  g.restore();
}

// ---------- the number in the corner ----------
// Scryfall keeps a creature's power and toughness, a planeswalker's loyalty and a battle's defense in three
// different JSON keys. The tool carries all three in the one `pt` field, so drafts, print-sheet cards and
// saved styles keep working — which means what the number *means* has to come from the type line, the one
// place that says which of the three this card prints.
// Real battles are printed sideways. On the full-art layouts a battle is drawn in a landscape frame
// (H wide, W tall) turned onto the usual upright card, top edge to the left as on the printed card, so
// every file, the print sheet and the cut lines stay one portrait size. The other layouts place things
// in fixed portrait positions, so they keep battles upright (with the defense shield).
const isLandscape = o => numberKind(o) === 'defense' && (o.layout === 'fade' || o.layout === 'panel') && o.battleLand !== false;
function numberKind(o) {
  const t = String(o.type_line ?? o.type ?? '');
  if (/\bPlaneswalker\b/i.test(t)) return 'loyalty';
  if (/\bBattle\b/i.test(t)) return 'defense';
  // A creature is the only card that prints a power and a toughness, so anything else — an artifact, an
  // instant, a land — has no number to name. Returning 'pt' for those labelled the field "Power / toughness"
  // for a value the card will never print.
  if (/\bCreature\b/i.test(t)) return 'pt';
  if (/\bVehicle\b/i.test(t)) return 'pt';
  return String(o.pt || '').includes('/') ? 'pt' : 'none';
}
const NUMBER_LABEL = { pt: 'Power / toughness', loyalty: 'Loyalty', defense: 'Defense', none: 'Number (this card prints none)' };
const NUMBER_HINT = { pt: '2/3', loyalty: '4', defense: '3', none: '—' };
// No word is printed on the card for any of the three kinds. A power and a toughness in a corner is
// unambiguous, and a loyalty or a defense is read from its shield the way a mana cost is read from its
// pips — printing "LOYALTY 5" states what the shape already says. The field label in the editor still
// names it (NUMBER_LABEL), because that is where a reader needs telling.
// How far a text box may grow up into the art before the text is shrunk below the readable floor instead.
const RULES_GROW = 240;
// The shield a loyalty and a defense are printed in: a wide top tapering to a point. Using the plate a
// creature's power/toughness uses is what makes a planeswalker proxy read as a creature with a strange
// power, so for these two the shape is the part that matters.
function shieldPath(g, x, y, w, h) {
  g.beginPath();
  g.moveTo(x + w * .5, y + h);
  g.lineTo(x + w * .07, y + h * .61);
  g.quadraticCurveTo(x, y + h * .55, x, y + h * .45);
  g.lineTo(x, y + h * .16);
  g.quadraticCurveTo(x, y, x + w * .16, y);
  g.lineTo(x + w * .84, y);
  g.quadraticCurveTo(x + w, y, x + w, y + h * .16);
  g.lineTo(x + w, y + h * .45);
  g.quadraticCurveTo(x + w, y + h * .55, x + w * .93, y + h * .61);
  g.closePath();
}
const shieldW = h => h * .84;
// The number in its shield, right-aligned at `right` with its top at `top`. Returns the width drawn.
function drawShield(g, text, right, top, h, face, ink, font) {
  const w = shieldW(h);
  g.save();
  shieldPath(g, right - w, top, w, h);
  g.fillStyle = face; g.fill();
  g.lineWidth = Math.max(1.5, h * .07); g.strokeStyle = ink; g.stroke();
  g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const t = fitText(g, text, font, h * .62, h * .34, w - h * .2), m = g.measureText(t);
  // Centre the glyphs themselves, a third of the way down: with a cap-height font the baseline lands at 54%
  // as before, and a font whose digits fill the whole em (the pixel font) no longer pokes out of the top.
  const asc = m.actualBoundingBoxAscent || h * .34, desc = m.actualBoundingBoxDescent || 0;
  g.fillText(t, right - w / 2, top + h * .33 + (asc - desc) / 2);
  g.restore();
  return w;
}
// A loyalty or a defense. Right-aligned at `right`, top at `top`, `h` tall. The shape is what says which
// number this is, so no word is printed: the shield is to a planeswalker what a pip is to a mana cost, and
// a card that spells it out reads as a proxy explaining itself. A creature's P/T keeps the layout's own
// plate, which is the same argument in the other direction — a power and a toughness need no label either.
function drawNumberShield(g, o, kind, right, top, h, face, ink, font) {
  return drawShield(g, o.pt, right, top, h, face, ink, font);
}
// The number's name follows the type line as it is typed, not only after a lookup.
function syncNumberField() {
  const k = numberKind({ type: $('type')?.value || '' });
  const lab = $('ptLabel'); if (lab) lab.textContent = NUMBER_LABEL[k];
  $('pt').placeholder = NUMBER_HINT[k];
  const row = $('battleLandRow'); if (row) row.hidden = k !== 'defense';
  return k;
}
// A loyalty ability's cost — +1, −3, 0, −X — is a cost, not the first words of a sentence, so it is drawn in
// a badge beside the ability the way a saga's chapter numeral is. Scryfall writes the minus as U+2212 rather
// than a hyphen, so both are accepted wherever these costs are read.
const LOYALTY_COST = /^\s*([+−-]?(?:\d+|X))\s*:\s*/i;
// The badge's number is printed at least as large as the readable floor for rules text (TEXT_FLOOR.rules),
// so a "−12" on a small rules box stays legible; the badge grows around it.
const costBadgeFont = size => Math.max(size * .82, TEXT_FLOOR.rules * .82, 20);
const costBadgeH = size => costBadgeFont(size) * 1.5;
const costBadgeW = (cost, size) => Math.max(costBadgeH(size) * .84, costBadgeFont(size) * (.5 + .58 * String(cost).length));
const costIndent = (cost, size) => costBadgeW(cost, size) + size * .34;
// edge: { color, w } outlines the badge as heavily as the text around it is outlined, so it holds up on busy art
function drawCostBadge(g, cost, x, y, size, color, edge) {
  const h = costBadgeH(size), w = costBadgeW(cost, size);
  const darkText = lum(/^#[0-9a-f]{6}$/i.test(color) ? color : '#ffffff') < .5;
  g.save();
  shieldPath(g, x, y, w, h);
  if (edge) { g.save(); g.lineJoin = 'round'; g.lineWidth = edge.w * 2; g.strokeStyle = edge.color; g.stroke(); g.restore(); }
  g.fillStyle = darkText ? '#2b2620' : '#ece5d4'; g.fill();
  g.lineWidth = Math.max(1, h * .07); g.strokeStyle = darkText ? '#8b7d64' : '#2b2620'; g.stroke();
  g.fillStyle = darkText ? '#f3ecdc' : '#1d1a15'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 ${costBadgeFont(size)}px "Spectral", Georgia, serif`;
  g.fillText(cost, x + w / 2, y + h * .45);
  g.restore();
}

const lineW = (line, lay) => line.reduce((s, it, i) => s + it.w + (i ? lay.space : 0), 0);
// opt: align/w (align lines inside width w), paint(text,x,y) for effects, boxes (collects line rects), dry (measure only)
// While a custom layout is drawn, every line of text (and every badge, pip row or shield) records where it
// landed, in card units, so the automatic playtest note can be placed clear of all of it, wrapped credit
// lines and a style's own captions included.
let inkLog = null;
function logInkRect(g, x, y, w, h) {
  if (!inkLog || inkLog.skip || !(w > 1) || !(h > 1)) return;
  const m = inkLog.inv.multiply(g.getTransform());
  const pts = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([px, py]) => m.transformPoint(new DOMPoint(px, py)));
  inkLog.boxes.push({ left: Math.min(...pts.map(q => q.x)), right: Math.max(...pts.map(q => q.x)), top: Math.min(...pts.map(q => q.y)), bottom: Math.max(...pts.map(q => q.y)) });
}
function logInkBounds(b) { // a drawLayer result in card units, possibly rotated about its centre
  if (!inkLog || !b || b.art) return;
  const r = (+b.rot || 0) * Math.PI / 180, cx = b.cx ?? b.x + b.w / 2, cy = b.cy ?? b.y + b.h / 2;
  const pts = [[b.x, b.y], [b.x + b.w, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h]].map(([x, y]) => [
    cx + (x - cx) * Math.cos(r) - (y - cy) * Math.sin(r), cy + (x - cx) * Math.sin(r) + (y - cy) * Math.cos(r)]);
  inkLog.boxes.push({ left: Math.min(...pts.map(q => q[0])), right: Math.max(...pts.map(q => q[0])), top: Math.min(...pts.map(q => q[1])), bottom: Math.max(...pts.map(q => q[1])) });
}
function drawRich(g, lay, size, x, y, color, opt = {}) { // y = top
  const { align = 'left', w = 0, paint = null, boxes = null, dry = false } = opt;
  let cy = y;
  g.fillStyle = color; g.textBaseline = 'alphabetic';
  lay.paras.forEach((lines, pi) => {
    if (pi) cy += lines.chapter ? lay.pg * 2 : lay.pg;
    if (!lines.length) { cy += lay.lh; return; }
    const top = cy;
    const ind = lines.chapter ? chapterIndent(size) : lines.cost ? costIndent(lines.cost, size) : 0;
    const room = (w || lay.maxW || 0) - ind;
    if (lines.cost && !dry) drawCostBadge(g, lines.cost, x, cy + (lay.lh * Math.max(1, lines.length) - costBadgeH(size)) / 2, size, color, opt.edge);
    if (lines.chapter && !dry) {
      if (pi && lay.paras[pi - 1].chapter) { // a rule between chapters
        g.save(); g.globalAlpha = .35; g.fillStyle = color; g.fillRect(x, cy - lay.pg - 1, w || lay.maxW || 0, Math.max(1, size * .05)); g.restore();
      }
      const bh = size * 1.18, bw = size * 1.5;
      lines.chapter.forEach((num, k) => drawChapter(g, num, x, cy + k * (bh + size * .16), bw, bh, color));
      g.fillStyle = color;
    }
    for (const line of lines) {
      const base = cy + size * .88, lw = lineW(line, lay);
      const off = ind + (align === 'center' ? (room - lw) / 2 : align === 'right' ? room - lw : 0);
      if (boxes) boxes.push({ x: x + off, y: cy, w: lw, h: lay.lh });
      if (dry) { cy += lay.lh; continue; }
      logInkRect(g, x + off, cy, lw, lay.lh);
      let cx = x + off;
      line.forEach((item, idx) => {
        if (idx && curKw && curKw.mode === 'chip' && item.ch[0]?.kw && line[idx - 1].ch[line[idx - 1].ch.length - 1]?.kw && item.ch[0].pair) {
          g.save(); g.shadowColor = 'transparent'; g.fillStyle = curKw.color; g.fillRect(cx - 1, base - size * .8, lay.space + 2, size * 1.02); g.restore(); // join two-word keywords
        }
        if (idx) cx += lay.space;
        for (const s of item.ch) {
          if (s.t === 'sym') {
            const d = size * .96;
            drawSym(g, s.s, cx + size * .04, base - d * .82, d, true);
            cx += d + size * .08;
          } else if (s.kw && curKw) {
            const t = s.s.toUpperCase(); g.font = bodyFont(size, false); const tw = g.measureText(t).width;
            if (curKw.mode === 'chip') {
              g.save(); g.shadowColor = 'transparent';
              const ph = size * 1.02, py = base - size * .8;
              g.beginPath(); g.moveTo(cx + size * .12, py); g.lineTo(cx + tw + size * .36, py); g.lineTo(cx + tw + size * .36, py + ph - size * .12); g.lineTo(cx + tw + size * .24, py + ph); g.lineTo(cx, py + ph); g.lineTo(cx, py + size * .12); g.closePath();
              g.fillStyle = curKw.color; g.fill(); g.fillStyle = curKw.ink; g.fillText(t, cx + size * .18, base); g.restore();
              cx += tw + size * .36;
            } else { g.fillStyle = curKw.color; g.fillText(t, cx, base); cx += tw; }
            g.fillStyle = color;
          } else {
            g.font = bodyFont(size, s.it); g.fillStyle = color;
            if (paint) paint(s.s, cx, base); else g.fillText(s.s, cx, base);
            cx += g.measureText(s.s).width;
          }
        }
      });
      cy += lay.lh;
    }
    cy = Math.max(cy, top + lay.paraH(lines));
  });
  return cy;
}

