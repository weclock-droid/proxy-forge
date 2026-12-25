// ---------- drawing helpers ----------
// Shrinks text to fit maxW, down to minSize. If it still doesn't fit at minSize it is truncated with an
// ellipsis rather than allowed to overflow: a name or type line wider than its box would otherwise run
// into the mana cost or past the safety margin, and no amount of shrinking fixes a name that is simply
// longer than the space. Returns the string to draw, so callers can use the result instead of the input.
function fitText(g, text, font, maxSize, minSize, maxW) {
  let s = maxSize;
  for (; s > minSize; s -= 1) { g.font = font(s); if (g.measureText(text).width <= maxW) break; }
  g.font = font(s);
  if (g.measureText(text).width <= maxW) return text;
  let cut = text;
  while (cut.length > 1 && g.measureText(cut + '…').width > maxW) cut = cut.slice(0, -1);
  return cut + '…';
}
// A cost row is right-aligned at `right` with pips `d` across, 10% of the diameter apart. A cost can be far
// wider than the band it sits in — the rules allow fifteen symbols, even though no printed card has them —
// so callers ask for the diameter that fits their room first (fitCostD). Without that the row walks left
// over the name and then off the card, which is what a long cost used to do in every layout.
function costRowW(n, d) { return n * d + Math.max(0, n - 1) * d * .1; }
// The largest diameter, never above the authored one, whose row of `n` pips fits `room`. Half size is the
// floor: below that a symbol stops being readable as a symbol, and an absurd cost is better slightly long
// than unreadable. n pips and n-1 gaps of 10% need d * (n + (n-1) * .1).
// Room for a cost row that shares a band with the name: the name gets the width it needs at its readable
// floor first, and the cost row the rest: never less than a quarter of the band, and never so little that a pip
// drops under 24 units across. Pips shrink before a name is cut short.
function costRoomBeside(g, name, font, band, n) {
  g.save(); g.font = font; const need = g.measureText(name || '').width + 8; g.restore();
  return Math.max(band * .25, n * 24 * 1.1, band - need);
}
function fitCostD(n, d, room) {
  if (n < 2 || !(room > 0)) return d;
  return Math.max(d * .5, Math.min(d, room / (n + (n - 1) * .1)));
}
function drawCostRight(g, syms, right, cy, d) {
  const gap = d * .1; let x = right - costRowW(syms.length, d);
  const start = x;
  for (const s of syms) { drawSym(g, s, x, cy - d / 2, d, true); x += d + gap; }
  return start;
}
const FRAMES = {
  W: ['#e6dfc6', '#f6f1e2'], U: ['#2f73ad', '#dce8f2'], B: ['#3b3533', '#d9d2cf'], R: ['#c0533a', '#f2ddd0'],
  G: ['#36754a', '#d8e7d6'], M: ['#c8a148', '#f2e7c6'], A: ['#8d989e', '#e3e7e9'], L: ['#8f765b', '#e9dfd1'], C: ['#c4c0b9', '#efede8']
};
function lum(hex) { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }

// Art that reaches an edge of the card is sized to cover the 1/8" bleed past that edge too, so a print-shop
// file has real art all the way out (the preview and the print match: the extra is just cut off on screen).
function bleedRect(r, fw = W, fh = H) {
  const l = r.x <= .5 ? -BLEED : r.x, t = r.y <= .5 ? -BLEED : r.y;
  const rt = r.x + r.w >= fw - .5 ? fw + BLEED : r.x + r.w, b = r.y + r.h >= fh - .5 ? fh + BLEED : r.y + r.h;
  return { x: l, y: t, w: rt - l, h: b - t };
}
function drawArt(g, rect, img, fw = W, fh = H, art = curArt || st) {
  rect = bleedRect(rect, fw, fh);
  if (!img || !img.naturalWidth) { g.fillStyle = '#222'; g.fillRect(rect.x, rect.y, rect.w, rect.h); return; }
  const src = fxImage(img, curFx);
  const whole = curFx && curFx.artFit === 'whole';
  const bd = img.backdrop && img.backdrop.naturalWidth ? img.backdrop : null;
  if (bd) { // a backdrop picture behind a cut-out or transparent picture: fills the art area, a little darker so the character stands out
    const k = Math.max(rect.w / bd.naturalWidth, rect.h / bd.naturalHeight), bw = bd.naturalWidth * k, bh = bd.naturalHeight * k;
    g.save(); g.beginPath(); g.rect(rect.x, rect.y, rect.w, rect.h); g.clip();
    if ('filter' in g) g.filter = 'brightness(.78)';
    g.drawImage(fxImage(bd, curFx), rect.x + (rect.w - bw) / 2, rect.y + (rect.h - bh) / 2, bw, bh);
    g.restore();
  } else if (img.cutOut) { // a cut-out character: a soft glow in the card's color behind it
    const col = TINT[cardColor(curFx || {})] || TINT.C, gr = g.createRadialGradient(rect.x + rect.w / 2, rect.y + rect.h * .42, 0, rect.x + rect.w / 2, rect.y + rect.h * .42, Math.max(rect.w, rect.h) * .75);
    gr.addColorStop(0, mixHex(col, '#ffffff', .18)); gr.addColorStop(.6, col); gr.addColorStop(1, mixHex(col, '#000000', .65));
    g.fillStyle = gr; g.fillRect(rect.x, rect.y, rect.w, rect.h);
  }
  if (whole && !img.cutOut && !bd) { // the gaps around the whole picture get a blurred, darkened copy of it
    const k = Math.max(rect.w / img.naturalWidth, rect.h / img.naturalHeight) * 1.08, bw = img.naturalWidth * k, bh = img.naturalHeight * k;
    g.save(); g.beginPath(); g.rect(rect.x, rect.y, rect.w, rect.h); g.clip();
    if ('filter' in g) g.filter = 'blur(18px) brightness(.45)';
    g.drawImage(src, rect.x + (rect.w - bw) / 2, rect.y + (rect.h - bh) / 2, bw, bh);
    g.restore();
  }
  const base = (whole ? Math.min : Math.max)(rect.w / img.naturalWidth, rect.h / img.naturalHeight);
  const s = base * (art?.zoom ?? 1), w = img.naturalWidth * s, h = img.naturalHeight * s;
  g.drawImage(src, rect.x + (rect.w - w) / 2 + (art?.ox ?? 0), rect.y + (rect.h - h) / 2 + (art?.oy ?? 0), w, h);
}
// Cuts a character out of a plain background: white, light grey, or a painted grey-and-white checkerboard
// (common in "transparent" PNGs saved from the web). Only background connected to the picture's edges goes,
// so white inside the character (eyes, shirts, highlights) stays. Returns a new canvas, or null if the edges
// aren't a plain light background.
function cutPlainBackground(img) {
  const k = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, w, h);
  const id = g.getImageData(0, 0, w, h), d = id.data;
  const light = i => d[i + 3] < 20 || (Math.min(d[i], d[i + 1], d[i + 2]) > 178 && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) < 18);
  let edge = 0, lit = 0;
  for (let x = 0; x < w; x += 2) for (const y of [0, h - 1]) { edge++; if (light((y * w + x) * 4)) lit++; }
  for (let y = 0; y < h; y += 2) for (const x of [0, w - 1]) { edge++; if (light((y * w + x) * 4)) lit++; }
  if (lit / edge < .6) return null;
  const seen = new Uint8Array(w * h), stack = [];
  const push = (x, y) => { const j = y * w + x; if (!seen[j] && light(j * 4)) { seen[j] = 1; stack.push(j); } };
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (stack.length) {
    const j = stack.pop(), x = j % w, y = (j - x) / w;
    if (x > 0) push(x - 1, y); if (x < w - 1) push(x + 1, y); if (y > 0) push(x, y - 1); if (y < h - 1) push(x, y + 1);
  }
  for (let j = 0; j < w * h; j++) if (seen[j]) d[j * 4 + 3] = 0;
  // soften the cut by one pixel: edge pixels next to removed background become half transparent
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const j = y * w + x; if (seen[j]) continue;
    if (seen[j - 1] || seen[j + 1] || seen[j - w] || seen[j + w]) d[j * 4 + 3] = Math.min(d[j * 4 + 3], 150);
  }
  g.putImageData(id, 0, 0);
  return c;
}

// ---------- art filters ----------
// The filtered art is made once per image and setting (at most 1800 px on the long side) and cached.
let curFx = null;
let curArt = null;
const fxCache = new WeakMap();
const hex = c => [1, 3, 5].map(i => parseInt((c || '#000000').slice(i, i + 2), 16) || 0);
// Duotone pairs for each card color (shadows, highlights), like old paperback cover printing.
const CARDTONE = { W: ['#3a2f1a', '#f3e3b2'], U: ['#0e3436', '#a6dcd2'], B: ['#1d1426', '#bca9cc'], R: ['#3d120c', '#f2b48a'], G: ['#14301a', '#b9dba4'],
  M: ['#3a2a08', '#f1d47c'], A: ['#25282c', '#d4d8dc'], L: ['#2e2414', '#e0cca4'], C: ['#2a2a2a', '#dcd8cc'] };
function fxImage(img, o) {
  let fx = o && o.artFx; if (!fx || fx === 'none') return img;
  if (fx === 'lino') { const [d] = CARDTONE[cardColor(o)] || CARDTONE.C; o = { ...o, fxDark: TINT[cardColor(o)] || d }; }
  if (fx === 'linedraw' || fx === 'pixtone') o = { ...o, fxDark: NEON[cardColor(o)] || NEON.C, fxLight: '#fff1c4' };
  if (fx === 'risotone') { const [ink, paper] = RISO[cardColor(o)] || RISO.C, [r, g2, b] = hex(ink); o = { ...o, fxDark: '#' + [r, g2, b].map(v => Math.round(v * .8).toString(16).padStart(2, '0')).join(''), fxLight: paper }; fx = 'duotone'; }
  if (fx === 'cardtone') { const [d, l] = CARDTONE[cardColor(o)] || CARDTONE.C; o = { ...o, fxDark: d, fxLight: l }; fx = 'duotone'; }
  const amt = Math.max(0, Math.min(1, +o.fxAmt || 0)), key = [fx, /^(lino|linedraw|pixtone)$/.test(fx) ? cardColor(o) : '', o.fxDark, o.fxLight, amt].join('|');
  let m = fxCache.get(img); if (!m) fxCache.set(img, m = new Map());
  if (m.has(key)) return m.get(key);
  const iw = img.naturalWidth, ih = img.naturalHeight, k = Math.min(1, 1800 / Math.max(iw, ih));
  const w = Math.max(1, Math.round(iw * k)), h = Math.max(1, Math.round(ih * k));
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (fx === 'pixel') { // shrink to a few dozen pixels across, cut the colors, and blow it back up with hard edges
    // below 0.25 the effect also keeps more pixels and more colour levels, for busy art that turns to mush
    const extra = Math.max(0, .25 - amt) / .25;
    const cols = Math.round(150 - amt * 100 + extra * 60), rows = Math.max(1, Math.round(cols * h / w));
    const t = document.createElement('canvas'); t.width = cols; t.height = rows;
    const tg = t.getContext('2d', { willReadFrequently: true }); tg.drawImage(img, 0, 0, cols, rows);
    const id = tg.getImageData(0, 0, cols, rows), d = id.data, step = 255 / (5 + Math.round(extra * 3));
    for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) d[i + k] = Math.min(255, Math.round(Math.min(255, d[i + k] * 1.08) / step) * step);
    tg.putImageData(id, 0, 0);
    g.imageSmoothingEnabled = false; g.drawImage(t, 0, 0, w, h);
    if (m.size > 6) m.delete(m.keys().next().value); m.set(key, c); return c;
  }
  if (fx === 'fried') { // over-saved meme: crushed down and blown up, colors cranked, grainy, warm
    const k2 = .18 + (1 - amt) * .3, sw = Math.max(8, Math.round(w * k2)), sh = Math.max(8, Math.round(h * k2));
    const t = document.createElement('canvas'); t.width = sw; t.height = sh; t.getContext('2d').drawImage(img, 0, 0, sw, sh);
    g.imageSmoothingEnabled = true; g.drawImage(t, 0, 0, w, h);
    const id = g.getImageData(0, 0, w, h), d = id.data, sat = 1.8 + amt * 1.4, con = 1.3 + amt * .8, step = 255 / 6;
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i] * 1.12, gg = d[i + 1] * .98, b = d[i + 2] * .8; const l = .299 * r + .587 * gg + .114 * b;
      r = l + (r - l) * sat; gg = l + (gg - l) * sat; b = l + (b - l) * sat;
      r = (r - 128) * con + 140; gg = (gg - 128) * con + 128; b = (b - 128) * con + 116;
      const n = (Math.random() - .5) * 60 * amt;
      d[i] = Math.round((r + n) / step) * step; d[i + 1] = Math.round((gg + n) / step) * step; d[i + 2] = Math.round((b + n) / step) * step;
    }
    g.putImageData(id, 0, 0);
    if (m.size > 6) m.delete(m.keys().next().value); m.set(key, c); return c;
  }
  if (fx === 'lowres') { // blurry zoomed cryptid/UFO sighting photo: downscale, smooth upscale, slightly desaturated
    const scale = 0.28 - amt * 0.16;
    const sw = Math.max(48, Math.round(w * scale)), sh = Math.max(48, Math.round(h * scale));
    const t = document.createElement('canvas'); t.width = sw; t.height = sh;
    t.getContext('2d').drawImage(img, 0, 0, sw, sh);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'low';
    g.drawImage(t, 0, 0, w, h);
    const id = g.getImageData(0, 0, w, h), d = id.data, sat = 0.72, con = 1.06;
    for (let i = 0; i < d.length; i += 4) {
      const l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      for (let ch = 0; ch < 3; ch++) {
        const v = (l + (d[i + ch] - l) * sat - 128) * con + 128;
        d[i + ch] = Math.max(0, Math.min(255, v));
      }
    }
    g.putImageData(id, 0, 0);
    if (m.size > 6) m.delete(m.keys().next().value); m.set(key, c); return c;
  }
  if (/^(glass|woodcut|blueprint|pencil|lino|stencil|linedraw|pixtone|xray)$/.test(fx)) {
    craftFx(c, g, img, iw, ih, amt, fx, o.fxDark, o.fxLight);
    if (m.size > 6) m.delete(m.keys().next().value); m.set(key, c); return c;
  }
  if (fx === 'paint') { oilPaint(c, g, img, iw, ih, amt); if (m.size > 6) m.delete(m.keys().next().value); m.set(key, c); return c; }
  if (fx === 'halftone' || fx === 'pop') halftone(g, img, w, h, amt, fx === 'pop', hex(o.fxDark), o.fxLight);
  else {
    g.drawImage(img, 0, 0, w, h);
    const id = g.getImageData(0, 0, w, h), d = id.data;
    const [dr, dg, db] = hex(o.fxDark), [lr, lg, lb] = hex(o.fxLight);
    const con = 0.7 + amt * 1.6, levels = Math.round(2 + (1 - amt) * 6), step = 255 / (levels - 1), noise = amt * 70;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], gg = d[i + 1], b = d[i + 2];
      let t = (0.299 * r + 0.587 * gg + 0.114 * b) / 255;
      if (fx === 'bw' || fx === 'sepia' || fx === 'duotone') t = Math.max(0, Math.min(1, (t - 0.5) * con + 0.5));
      if (fx === 'bw') { d[i] = d[i + 1] = d[i + 2] = t * 255; }
      else if (fx === 'sepia') { d[i] = Math.min(255, t * 255 * 1.07 + 20); d[i + 1] = t * 255 * 0.88 + 10; d[i + 2] = t * 255 * 0.66; }
      else if (fx === 'duotone') { d[i] = dr + (lr - dr) * t; d[i + 1] = dg + (lg - dg) * t; d[i + 2] = db + (lb - db) * t; }
      else if (fx === 'posterize') { d[i] = Math.round(r / step) * step; d[i + 1] = Math.round(gg / step) * step; d[i + 2] = Math.round(b / step) * step; }
      else if (fx === 'copy' || fx === 'copyinv') {
        // high-contrast toner: a grainy threshold into dark ink on cream paper (or inverted chalk on charcoal)
        const px = (i >> 2) % w, py = (i >> 2) / w | 0, hsh = Math.imul((px >> 1) * 374761393 + (py >> 1) * 668265263, 1274126177) >>> 0;
        let v = (t - 0.5) * (1.6 + amt * 3) + 0.5 + ((hsh & 1023) / 1023 - 0.5) * (0.75 - amt * 0.35);
        v = v < .42 ? 0 : v > .58 ? 1 : (v - .42) / .16;
        if (fx === 'copyinv') {
          d[i] = 21 + (236 - 21) * v; d[i + 1] = 21 + (234 - 21) * v; d[i + 2] = 23 + (228 - 23) * v;
        } else {
          d[i] = 27 + (241 - 27) * v; d[i + 1] = 29 + (236 - 29) * v; d[i + 2] = 38 + (222 - 38) * v;
        }
      }
      else if (fx === 'grain') { const n = (Math.random() - 0.5) * noise; d[i] = r + n; d[i + 1] = gg + n; d[i + 2] = b + n; }
    }
    g.putImageData(id, 0, 0);
  }
  if (m.size > 6) m.delete(m.keys().next().value);
  m.set(key, c); return c;
}
// Hand-made looks worked on the pixels, at up to 1100 px:
// glass = panes of flat color with dark lead lines and a glow in each pane;
// woodcut = carved ink lines that thicken in the shadows, on cream paper;
// blueprint = the picture's edges as white lines on blue, over a grid;
// pencil = graphite outlines and cross-hatching on sketchbook paper.
function craftFx(c, g, img, iw, ih, amt, fx, inkHex, lightHex) {
  const k = Math.min(1, 1100 / Math.max(iw, ih)), w = Math.max(1, Math.round(iw * k)), h = Math.max(1, Math.round(ih * k));
  c.width = w; c.height = h; g.drawImage(img, 0, 0, w, h);
  const src = g.getImageData(0, 0, w, h), d = src.data, n = w * h, out = g.createImageData(w, h), o = out.data;
  const L = new Float32Array(n);
  for (let p = 0, q = 0; p < n; p++, q += 4) L[p] = (0.299 * d[q] + 0.587 * d[q + 1] + 0.114 * d[q + 2]) / 255;
  const edge = () => { // Sobel edge strength, 0..1
    const E = new Float32Array(n);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const p = y * w + x, a = L[p - w - 1], b = L[p - w], cc = L[p - w + 1], dd = L[p - 1], f = L[p + 1], gg = L[p + w - 1], hh = L[p + w], ii = L[p + w + 1];
      const gx = cc + 2 * f + ii - a - 2 * dd - gg, gy = gg + 2 * hh + ii - a - 2 * b - cc;
      E[p] = Math.min(1, Math.hypot(gx, gy) * 1.4);
    }
    return E;
  };
  const set = (p, r, g2, b) => { const q = p * 4; o[q] = r; o[q + 1] = g2; o[q + 2] = b; o[q + 3] = 255; };
  const hash = (x, y) => (Math.imul(x * 374761393 + y * 668265263, 1274126177) >>> 0) / 4294967296;
  if (fx === 'glass') {
    const cell = Math.round((14 + amt * 46) * w / 1100), gw = Math.ceil(w / cell) + 1, gh = Math.ceil(h / cell) + 1;
    const sx = new Float32Array(gw * gh), sy = new Float32Array(gw * gh);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const s0 = j * gw + i; sx[s0] = (i + .15 + hash(i, j) * .7) * cell; sy[s0] = (j + .15 + hash(j + 99, i) * .7) * cell; }
    const owner = new Int32Array(n), dist = new Float32Array(n), dist2 = new Float32Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const ci = Math.floor(x / cell), cj = Math.floor(y / cell); let best = 1e9, second = 1e9, who = 0;
      for (let j = cj - 1; j <= cj + 1; j++) for (let i = ci - 1; i <= ci + 1; i++) {
        if (i < 0 || j < 0 || i >= gw || j >= gh) continue;
        const s0 = j * gw + i, dd = (sx[s0] - x) ** 2 + (sy[s0] - y) ** 2;
        if (dd < best) { second = best; best = dd; who = s0; } else if (dd < second) second = dd;
      }
      const p = y * w + x; owner[p] = who; dist[p] = Math.sqrt(best); dist2[p] = Math.sqrt(second) - Math.sqrt(best);
    }
    const sr = new Float32Array(gw * gh), sg = new Float32Array(gw * gh), sb = new Float32Array(gw * gh), cnt = new Float32Array(gw * gh);
    for (let p = 0, q = 0; p < n; p++, q += 4) { const s0 = owner[p]; sr[s0] += d[q]; sg[s0] += d[q + 1]; sb[s0] += d[q + 2]; cnt[s0]++; }
    const lead = Math.max(1.5, cell * .09);
    for (let p = 0; p < n; p++) {
      const s0 = owner[p], m = cnt[s0] || 1;
      if (dist2[p] < lead) { set(p, 22, 20, 18); continue; }
      let r = sr[s0] / m, g2 = sg[s0] / m, b = sb[s0] / m; const l = (r + g2 + b) / 3;
      r = l + (r - l) * 1.45; g2 = l + (g2 - l) * 1.45; b = l + (b - l) * 1.45; // richer glass
      const glow = 1.18 - Math.min(1, dist[p] / cell) * .4, grain = .94 + hash(p % w, p / w | 0) * .1;
      set(p, Math.min(255, r * glow * grain), Math.min(255, g2 * glow * grain), Math.min(255, b * glow * grain));
    }
  } else if (fx === 'stencil') { // two flat colors, like a spray-paint stencil or photocopied poster
    const thr = .32 + amt * .36;
    for (let p = 0; p < n; p++) { const nz = (hash(p % w, p / w | 0) - .5) * .08; if (L[p] + nz > thr) set(p, 244, 244, 240); else set(p, 20, 20, 24); }
  } else if (fx === 'linedraw') { // the picture's main outlines as thick colored strokes on black
    const k2 = Math.max(2, Math.round(w / 260)), sw = Math.ceil(w / k2), sh = Math.ceil(h / k2);
    const t = document.createElement('canvas'); t.width = sw; t.height = sh; const tg = t.getContext('2d', { willReadFrequently: true });
    tg.filter = 'blur(1.4px)'; tg.drawImage(img, 0, 0, sw, sh);
    const d2 = tg.getImageData(0, 0, sw, sh).data, S = new Float32Array(sw * sh);
    for (let q = 0, i = 0; q < S.length; q++, i += 4) S[q] = (0.299 * d2[i] + 0.587 * d2[i + 1] + 0.114 * d2[i + 2]) / 255;
    const [ar, ag, ab] = hex(inkHex || '#29c6ff'), [lr, lg, lb] = hex(lightHex || '#fff1c4'), thr = .2 - amt * .12;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const sx = Math.min(sw - 2, Math.max(1, x / k2 | 0)), sy = Math.min(sh - 2, Math.max(1, y / k2 | 0)), q = sy * sw + sx;
      const e = Math.hypot(S[q + 1] - S[q - 1], S[q + sw] - S[q - sw]);
      const p = y * w + x;
      if (e > thr) { const top = y < h * (.35 + hash(x >> 5, 3) * .1); if (top) set(p, ar, ag, ab); else set(p, lr, lg, lb); }
      else set(p, 6, 6, 8);
    }
  } else if (fx === 'pixtone') { // chunky pixels in shades of the card's color on a dark ground
    const cols = Math.round(110 - amt * 70), cell = w / cols, rows = Math.ceil(h / cell);
    const t = document.createElement('canvas'); t.width = cols; t.height = rows; const tg = t.getContext('2d', { willReadFrequently: true });
    tg.drawImage(img, 0, 0, cols, rows);
    const d2 = tg.getImageData(0, 0, cols, rows).data, [ar, ag, ab] = hex(inkHex || '#29c6ff'), bg = [30, 26, 36];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const q = ((y / cell | 0) * cols + (x / cell | 0)) * 4, l = (0.299 * d2[q] + 0.587 * d2[q + 1] + 0.114 * d2[q + 2]) / 255;
      const lv = Math.round(Math.max(0, (l - .25) / .75) * 4) / 4, p = y * w + x;
      if (lv <= 0) set(p, ...bg); else set(p, bg[0] + (ar - bg[0]) * lv + (lv === 1 ? 40 : 0), bg[1] + (ag - bg[1]) * lv + (lv === 1 ? 40 : 0), bg[2] + (ab - bg[2]) * lv + (lv === 1 ? 40 : 0));
    }
  } else if (fx === 'xray') { // inverted, lavender, grainy, like film on a light box
    const E = edge(), con = .8 + amt * 1.2;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x, inv = 1 - L[p];
      let v = Math.max(0, Math.min(1, E[p] * 2 * con + Math.pow(inv, 3) * .3 + L[p] * .12 + .04));
      v = Math.max(0, Math.min(1, v + (hash(x, y) - .5) * .12));
      if (hash(x >> 2, y * 7) > .9992) v = 1;
      set(p, 18 + v * 210, 16 + v * 200, 28 + v * 222);
    }
  } else if (fx === 'woodcut' || fx === 'lino') {
    const [ir, ig, ib] = fx === 'lino' ? hex(inkHex || '#2f5f9e') : [26, 20, 16], [pr, pg, pb] = fx === 'lino' ? [250, 250, 246] : [239, 230, 210];
    const freq = (.9 - amt * .55) * w / 1100;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x, t = Math.max(0, Math.min(1, (L[p] - .5) * 1.5 + .5));
      const wave = .5 + .5 * Math.sin((y + Math.sin(x * .013) * 9 + Math.sin(x * .041 + y * .01) * 3) * freq);
      const ink = t < .12 || (t < .9 && wave > t * 1.05);
      if (ink) set(p, ir, ig, ib); else set(p, pr, pg, pb);
    }
  } else if (fx === 'blueprint') {
    const E = edge(), thr = .32 - amt * .22, grid = Math.round(44 * w / 1100);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x, line = Math.max(0, Math.min(1, (E[p] - thr) / .2));
      const gl = (x % grid === 0 || y % grid === 0) ? .16 : (x % (grid / 4 | 0) === 0 || y % (grid / 4 | 0) === 0) ? .06 : 0;
      const fill = (1 - L[p]) * .08, v = Math.min(1, line * .95 + gl + fill);
      set(p, 24 + (235 - 24) * v, 74 + (244 - 74) * v, 140 + (255 - 140) * v);
    }
  } else { // pencil
    const E = edge(), hatch = .25 + amt * .45;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x, t = L[p];
      let v = 1 - Math.max(0, Math.min(1, (E[p] - .12) / .45)) * .85;
      if (t < hatch && (x + y) % 7 < 1.2) v *= .55 + t;
      if (t < hatch * .55 && (x - y + 1000) % 7 < 1.2) v *= .55 + t;
      v *= .96 + hash(x >> 1, y >> 1) * .05;
      set(p, 58 + (244 - 58) * v, 58 + (240 - 58) * v, 62 + (232 - 62) * v);
    }
  }
  g.putImageData(out, 0, 0);
}
// Oil painting: a Kuwahara filter (each pixel takes the average of its calmest neighbouring square,
// which flattens detail into brush-like patches while keeping edges), richer color, and a canvas weave.
// Worked at up to 1100 px for speed; `amt` is the brush size.
function oilPaint(c, g, img, iw, ih, amt) {
  const k = Math.min(1, 1100 / Math.max(iw, ih)), w = Math.max(1, Math.round(iw * k)), h = Math.max(1, Math.round(ih * k));
  c.width = w; c.height = h; g.drawImage(img, 0, 0, w, h);
  const id = g.getImageData(0, 0, w, h), d = id.data, W1 = w + 1, n = W1 * (h + 1);
  const sR = new Int32Array(n), sG = new Int32Array(n), sB = new Int32Array(n), sL = new Float64Array(n), sQ = new Float64Array(n);
  for (let y = 0; y < h; y++) {
    let rr = 0, gg = 0, bb = 0, ll = 0, qq = 0;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, L = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      rr += d[i]; gg += d[i + 1]; bb += d[i + 2]; ll += L; qq += L * L;
      const j = (y + 1) * W1 + x + 1, u = y * W1 + x + 1;
      sR[j] = sR[u] + rr; sG[j] = sG[u] + gg; sB[j] = sB[u] + bb; sL[j] = sL[u] + ll; sQ[j] = sQ[u] + qq;
    }
  }
  const r = Math.max(2, Math.round((2 + amt * 7) * Math.max(w, h) / 1100)), out = g.createImageData(w, h), o = out.data;
  const box = (a, x0, y0, x1, y1) => a[y1 * W1 + x1] - a[y0 * W1 + x1] - a[y1 * W1 + x0] + a[y0 * W1 + x0];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let best = Infinity, br = 0, bg = 0, bb = 0;
    for (let q = 0; q < 4; q++) {
      const x0 = Math.max(0, q & 1 ? x : x - r), x1 = Math.min(w, (q & 1 ? x + r : x) + 1);
      const y0 = Math.max(0, q & 2 ? y : y - r), y1 = Math.min(h, (q & 2 ? y + r : y) + 1);
      const cnt = (x1 - x0) * (y1 - y0), mL = box(sL, x0, y0, x1, y1) / cnt, v = box(sQ, x0, y0, x1, y1) / cnt - mL * mL;
      if (v < best) { best = v; br = box(sR, x0, y0, x1, y1) / cnt; bg = box(sG, x0, y0, x1, y1) / cnt; bb = box(sB, x0, y0, x1, y1) / cnt; }
    }
    const i = (y * w + x) * 4, L = 0.299 * br + 0.587 * bg + 0.114 * bb, sat = 1.18;
    o[i] = L + (br - L) * sat; o[i + 1] = L + (bg - L) * sat; o[i + 2] = L + (bb - L) * sat; o[i + 3] = 255;
  }
  g.putImageData(out, 0, 0);
  // canvas weave
  const t = document.createElement('canvas'); t.width = t.height = 6;
  const tg = t.getContext('2d'); tg.fillStyle = '#fff'; tg.fillRect(0, 0, 6, 6); tg.fillStyle = '#d8d0c0'; tg.fillRect(0, 0, 6, 1); tg.fillRect(0, 3, 1, 3); tg.fillRect(3, 0, 1, 3);
  g.globalCompositeOperation = 'multiply'; g.globalAlpha = .55; g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
}
// Dots on a 45° screen; darker areas get bigger dots. `amt` is the dot size.
function halftone(g, img, w, h, amt, color, ink, paper) {
  const cols = Math.round(38 + (1 - amt) * 110), cell = w / cols, rows = Math.ceil(h / cell);
  const sc = document.createElement('canvas'); sc.width = cols; sc.height = rows;
  const sg = sc.getContext('2d', { willReadFrequently: true }); sg.drawImage(img, 0, 0, cols, rows);
  const d = sg.getImageData(0, 0, cols, rows).data;
  g.fillStyle = color ? '#fbf6ea' : paper; g.fillRect(0, 0, w, h);
  if (!color) g.fillStyle = `rgb(${ink.join(',')})`;
  const cos = Math.SQRT1_2, reach = Math.hypot(w, h);
  if (!color) g.beginPath();
  for (let v = -reach; v < reach; v += cell) for (let u = -reach; u < reach; u += cell) {
    const x = w / 2 + (u - v) * cos, y = h / 2 + (u + v) * cos;
    if (x < -cell || y < -cell || x > w + cell || y > h + cell) continue;
    const ix = Math.min(cols - 1, Math.max(0, Math.floor(x / cell))), iy = Math.min(rows - 1, Math.max(0, Math.floor(y / cell))), i = (iy * cols + ix) * 4;
    const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
    const r = cell * 0.72 * Math.sqrt(color ? Math.max(0.12, 1 - lum * 0.8) : 1 - lum);
    if (r < 0.3) continue;
    if (color) { const s = 1.25; g.fillStyle = `rgb(${Math.min(255, d[i] * s)},${Math.min(255, d[i + 1] * s)},${Math.min(255, d[i + 2] * s)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    else { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }
  }
  if (!color) g.fill();
}

function artRect(o) {
  const aw = o.layout === 'custom' && (o.layers || []).find(l => l.src === 'art');
  if (aw) return { x: +aw.x, y: +aw.y, w: +aw.w, h: +aw.h || 400, win: true, arch: aw.bg === 'arch', crt: aw.bg === 'crt', rad: +aw.rad || 0, clean: aw.bg === 'arch' || aw.bg === 'crt' || +aw.rad > 0 || aw.bg === 'box' };
  if (o.layout === 'framed') return { x: 58, y: 118, w: 634, h: 472 };
  if (o.layout === 'wrist') return { x: 108, y: 140, w: 534, h: 400 - wristGrow(o) };
  if (o.layout === 'console') return consoleLand(o) ? { x: 30, y: 132, w: 690, h: o.rules ? 616 : 718 } : { x: 30, y: 132, w: 690, h: 410 };
  if (o.border === 'none') return { x: 0, y: 0, w: W, h: H };
  return { x: 30, y: 30, w: W - 60, h: H - 60 };
}

