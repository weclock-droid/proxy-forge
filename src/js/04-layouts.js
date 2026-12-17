// ---------- wrist computer layout ----------
// A rugged wrist-worn computer: olive metal casing with colored side grips, a curved CRT screen with
// scanlines and a green readout, a dark type bar and a riveted panel for the rules.
const WRIST_ACC = { W: '#d6cca6', U: '#4a74b4', B: '#6b5293', R: '#b0473b', G: '#3e7d47', C: '#8b9097' };
// How much taller the Wrist layout's rules panel has to be for its text to fit at the readable floor. The
// screen above gives up that much height, and the type bar and lower casing move up with the panel, so the
// type line is never covered. Capped so the screen keeps most of its art.
const WRIST_GROW_MAX = 150;
let wristMeasure = null;
function wristLayout(g, o) {
  const paras = [...(o.rules ? parseRules(o, o.rules, false) : []), ...(o.flavor ? parseRich(o.flavor, true) : [])];
  if (!paras.length) return { paras, lay: null, fs: 32, grow: 0 };
  const was = { fam: curFam, lh: curLH }; curFam = FONTS.plex; curLH = 1.14;
  const room = 236 - (o.pt ? 10 : 0), wid = W - 2 * 84;
  let fs = 32, lay;
  for (; fs >= TEXT_FLOOR.rules; fs--) { lay = layoutRich(g, paras, fs, wid); if (lay.h <= room) break; }
  if (fs < TEXT_FLOOR.rules) { fs = TEXT_FLOOR.rules; lay = layoutRich(g, paras, fs, wid); }
  curFam = was.fam; curLH = was.lh;
  return { paras, lay, fs, grow: Math.max(0, Math.min(Math.ceil(lay.h - room), WRIST_GROW_MAX)) };
}
function wristGrow(o) {
  if (!wristMeasure) wristMeasure = document.createElement('canvas').getContext('2d');
  return wristLayout(wristMeasure, o).grow;
}
function renderWrist(g, o) {
  const HUD = FONTS.terminal, SANS = FONTS.plex;
  ensureFont(HUD, 'STATINVDATAMAPRADIOHPAPRADLVL0123456789/WRIST-COMP 3000');
  ensureFont(SANS, (o.name || '') + (o.type || '') + (o.rules || '') + (o.flavor || ''));
  const syms = parseCost(o.cost), cols = [...new Set((syms.join('').match(/[WUBRG]/g) || []))];
  const fb = /^[WUBRG]$/.test(o.color) ? o.color : 'C';
  const accL = WRIST_ACC[cols[0] || fb], accR = WRIST_ACC[cols[cols.length - 1] || fb];
  let hsh = 7; for (const ch of o.name || 'x') hsh = Math.imul(hsh ^ ch.charCodeAt(0), 16777619);
  const n = (k, m) => Math.abs((hsh >>> k) % m);
  const R = rng(hsh);
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const dark = '#121611';
  g.save();
  g.fillStyle = '#0c0e0b'; g.fillRect(0, 0, W, H);
  // Every part is a separate piece laid on the one below: a flat fill, a light edge along its top,
  // a darker edge along its bottom, a crisp dark outline and a hard shadow underneath.
  const INK = '#0a0c08';
  const piece = (path, fill, o2 = {}) => {
    const { shadow = 6, hi = .24, lo = .36, line = 3.5 } = o2;
    if (shadow) { g.save(); g.translate(shadow * .4, shadow); path(); g.fillStyle = 'rgba(0,0,0,.58)'; g.fill(); g.restore(); }
    path(); g.fillStyle = fill; g.fill();
    g.save(); path(); g.clip();
    if (o2.grain) { // weathered cast-metal texture
      for (let i = 0; i < o2.grain; i++) { g.fillStyle = R() < .5 ? 'rgba(255,255,230,.045)' : 'rgba(0,0,0,.085)'; g.fillRect(o2.box[0] + R() * o2.box[2], o2.box[1] + R() * o2.box[3], 1.6, 1.6); }
    }
    g.lineWidth = 4;
    if (hi) { g.save(); g.translate(0, 3); path(); g.strokeStyle = `rgba(255,255,235,${hi})`; g.stroke(); g.restore(); }
    if (lo) { g.save(); g.translate(0, -3); path(); g.strokeStyle = `rgba(0,0,0,${lo})`; g.stroke(); g.restore(); }
    g.restore();
    if (line) { path(); g.lineWidth = line; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); }
  };
  const box = (x, y, w, h, r) => () => rr(x, y, w, h, r);
  const hdr = 0; // the original header already clears the ⅛″ safety line
  // Ribbed wrist-cuff clamps & recessed color-coded inserts along both sides
  for (const [x, c] of [[16, accL], [W - 46, accR]]) {
    piece(box(x, 64 + hdr, 30, 890 - hdr, 8), '#26281f', { shadow: 4, hi: .16 });
    const cuffC = mixHex(c, '#2d3024', .38);
    for (let y = 82 + hdr; y < 928; y += 46) {
      piece(box(x + 4, y, 22, 36, 4), cuffC, { shadow: 0, hi: .25, lo: .4, line: 2.5 });
      g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + 6, y + 17, 18, 2.2);
    }
  }
  // Weathered Pip-Boy 3000 cast-metal chassis (upper and lower halves)
  const wl = wristLayout(g, o), G = wl.grow; // the rules' extra height, taken from the screen
  const metalTop = g.createLinearGradient(0, 96, 0, 648 - G);
  metalTop.addColorStop(0, '#555844'); metalTop.addColorStop(.55, '#464938'); metalTop.addColorStop(1, '#373a2c');
  piece(box(34, 96 + hdr, W - 68, 552 - hdr - G, 26), metalTop, { grain: 1000, box: [34, 96 + hdr, W - 68, 552 - hdr - G] });
  const metalBot = g.createLinearGradient(0, 652 - G, 0, 956);
  metalBot.addColorStop(0, '#4c4f3d'); metalBot.addColorStop(.6, '#3e4132'); metalBot.addColorStop(1, '#323528');
  piece(box(40, 652 - G, W - 80, 304 + G, 20), metalBot, { grain: 700, box: [40, 652 - G, W - 80, 304 + G] });
  // Recessed chassis seam channel across the hinge
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(46, 642 - G); g.lineTo(W - 46, 642 - G); g.stroke();
  g.strokeStyle = 'rgba(255,255,230,.12)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(46, 645 - G); g.lineTo(W - 46, 645 - G); g.stroke();
  // Chunky hex-head chassis bolts
  const hexBolt = (x, y, r0 = 8) => {
    const hexPath = () => {
      g.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 6 + i * Math.PI / 3;
        if (i === 0) g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
        else g.lineTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
      }
      g.closePath();
    };
    piece(hexPath, '#8b8a76', { shadow: 2.5, hi: .45, lo: .45, line: 2 });
    g.beginPath(); g.arc(x, y, r0 * .42, 0, 7); g.fillStyle = '#25261e'; g.fill();
  };
  for (const [x, y] of [[56, 118 + hdr], [W - 56, 118 + hdr], [58, 676 - G], [W - 58, 676 - G], [58, 932], [W - 58, 932]]) hexBolt(x, y);
  // Slotted speaker grille on the lower chassis
  for (let k = 0; k < 6; k++) piece(box(76 + k * 15, 940, 8, 22, 3), '#1b1d15', { shadow: 0, hi: 0, lo: 0, line: 2 });

  // Stamped model plate & recessed title bar
  piece(box(48, 12 + hdr, 168, 26, 5), '#3e4131', { shadow: 3, hi: .28, lo: .35, line: 2.5 });
  g.font = `400 18px ${HUD.f}`; g.fillStyle = '#d6dcba'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WRIST-COMP 3000', 132, 26 + hdr);
  piece(box(40, 38 + hdr, W - 80, 78, 12), dark, { hi: .14, lo: .55 });
  rr(45, 43 + hdr, W - 90, 68, 9); g.lineWidth = 1.5; g.strokeStyle = 'rgba(92,255,125,.28)'; g.stroke();
  const costPip = fitCostD(syms.length, 42, costRoomBeside(g, o.name || '', `600 ${TEXT_FLOOR.name}px ${SANS.f}`, W - 56 - 64 - 18, syms.length));
  const costLeft = syms.length ? drawCostRight(g, syms, W - 56, 77, costPip) : W - 56;
  g.fillStyle = '#e8ffe8'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillText(fitText(g, o.name || '', px => `600 ${px}px ${SANS.f}`, 44, TEXT_FLOOR.name, costLeft - 64 - 18), 64, 92);

  // Heavy curved CRT visor housing & phosphor-green screen
  piece(box(86, 122 + hdr, W - 172, 436 - hdr - G, 38), '#181b14', { hi: .2, lo: .55 });
  rr(98, 132 + hdr, W - 196, 416 - hdr - G, 32); g.lineWidth = 2.5; g.strokeStyle = 'rgba(130,255,130,.14)'; g.stroke();
  const ar = artRect(o);
  g.save(); rr(ar.x, ar.y, ar.w, ar.h, 28); g.clip();
  drawArt(g, ar, (curArt || st).img);
  g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(45,255,105,.44)'; g.fillRect(ar.x, ar.y, ar.w, ar.h);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(14,56,22,.22)'; g.fillRect(ar.x, ar.y, ar.w, ar.h);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgba(0,0,0,.36)'; for (let y = ar.y; y < ar.y + ar.h; y += 3) g.fillRect(ar.x, y, ar.w, 1.3);
  g.fillStyle = 'rgba(0,0,0,.07)'; for (let x = ar.x; x < ar.x + ar.w; x += 3) g.fillRect(x, ar.y, 1, ar.h);
  const roll = ar.y + ar.h * (.25 + R() * .5), rb = g.createLinearGradient(0, roll - 30, 0, roll + 30);
  rb.addColorStop(0, 'rgba(150,255,175,0)'); rb.addColorStop(.5, 'rgba(150,255,175,.12)'); rb.addColorStop(1, 'rgba(150,255,175,0)');
  g.fillStyle = rb; g.fillRect(ar.x, roll - 30, ar.w, 60);
  const vg = g.createRadialGradient(W / 2, ar.y + ar.h / 2, ar.h * .32, W / 2, ar.y + ar.h / 2, ar.w * .62);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.62)'); g.fillStyle = vg; g.fillRect(ar.x, ar.y, ar.w, ar.h);
  const gl = g.createLinearGradient(ar.x, ar.y, ar.x + ar.w * .5, ar.y + ar.h * .55);
  gl.addColorStop(0, 'rgba(255,255,255,.15)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(ar.x, ar.y, ar.w, ar.h);
  // Top Pip-Boy tab bar (STAT | INV | DATA | MAP | RADIO) & bottom segmented status bars
  for (const [y0, y1] of [[ar.y, ar.y + 66], [ar.y + ar.h, ar.y + ar.h - 68]]) {
    const sh = g.createLinearGradient(0, y0, 0, y1); sh.addColorStop(0, 'rgba(0,14,2,.72)'); sh.addColorStop(1, 'rgba(0,14,2,0)');
    g.fillStyle = sh; g.fillRect(ar.x, Math.min(y0, y1), ar.w, 70);
  }
  const green = 'rgba(130,255,130,.94)';
  g.strokeStyle = green; g.fillStyle = green; g.lineWidth = 2.2; g.font = `400 22px ${HUD.f}`; g.textBaseline = 'alphabetic';
  const x0 = ar.x + 22, x1 = ar.x + ar.w - 22;
  const tabs = ['STAT', 'INV', 'DATA', 'MAP', 'RADIO'], tseg = (x1 - x0) / tabs.length;
  g.beginPath(); g.moveTo(x0, ar.y + 42); g.lineTo(x0, ar.y + 48); g.lineTo(x1, ar.y + 48); g.lineTo(x1, ar.y + 42); g.stroke();
  g.textAlign = 'center';
  tabs.forEach((t, i) => {
    const cx = x0 + tseg * (i + .5);
    if (i === 0) {
      const tw = g.measureText(t).width + 18;
      g.fillStyle = 'rgba(20,90,32,.75)'; g.fillRect(cx - tw / 2, ar.y + 14, tw, 28);
      g.strokeRect(cx - tw / 2, ar.y + 14, tw, 28);
      g.fillStyle = '#dfffdf';
    } else g.fillStyle = green;
    g.fillText(t, cx, ar.y + 36);
  });
  // Bottom Pip-Boy segmented HP / AP / RAD readout
  const hpVal = n(5, 280) + 120, radVal = n(13, 95);
  const stats = [
    ['HP', `${hpVal}/400`, hpVal / 400],
    ['AP', '90/90', 1],
    ['RAD', String(radVal).padStart(3, '0'), radVal / 100],
  ];
  const by0 = ar.y + ar.h - 18, sseg = (x1 - x0) / stats.length;
  g.font = `400 20px ${HUD.f}`;
  stats.forEach(([lbl, val, pct], i) => {
    const sx = x0 + sseg * i + 6, sw = sseg - 14;
    g.fillStyle = green; g.textAlign = 'left'; g.fillText(lbl, sx, by0 - 14);
    g.textAlign = 'right'; g.fillText(val, sx + sw, by0 - 14);
    g.strokeStyle = 'rgba(130,255,130,.55)'; g.lineWidth = 1.5; g.strokeRect(sx, by0 - 10, sw, 8);
    g.fillStyle = 'rgba(92,255,125,.85)'; g.fillRect(sx + 2, by0 - 8, Math.max(4, (sw - 4) * pct), 4);
  });
  g.restore();

  // Left bezel: analog RAD/PWR needle gauge, rotary selector dial, and PWR vacuum bulb
  const gauge = (gx, gy, gr) => {
    piece(() => { g.beginPath(); g.arc(gx, gy, gr + 4, 0, 7); }, '#7c785c', { shadow: 3, hi: .4, lo: .4, line: 2.5 });
    g.beginPath(); g.arc(gx, gy, gr, 0, 7); g.fillStyle = '#151812'; g.fill();
    g.beginPath(); g.arc(gx, gy, gr * .82, Math.PI * .8, Math.PI * 1.55); g.strokeStyle = '#3dff6e'; g.lineWidth = 2.5; g.stroke();
    g.beginPath(); g.arc(gx, gy, gr * .82, Math.PI * 1.55, Math.PI * 2.2); g.strokeStyle = '#ff9a2e'; g.lineWidth = 2.5; g.stroke();
    const ang = Math.PI * (0.95 + (n(9, 100) / 100) * 1.1);
    g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + Math.cos(ang) * gr * .75, gy + Math.sin(ang) * gr * .75);
    g.strokeStyle = '#ff5436'; g.lineWidth = 2; g.stroke();
    g.beginPath(); g.arc(gx, gy, 3, 0, 7); g.fillStyle = '#c9c4a4'; g.fill();
  };
  gauge(62, 186, 17);
  // Rotary selector dial
  const dx = 62, dy = 268, dr = 17;
  piece(() => { g.beginPath(); g.arc(dx, dy, dr, 0, 7); }, '#2e3026', { shadow: 3, hi: .3, lo: .45, line: 2.5 });
  piece(() => { g.beginPath(); g.arc(dx, dy, dr * .68, 0, 7); }, '#636552', { shadow: 0, hi: .35, lo: .35, line: 2 });
  const da = -Math.PI * .35 + (n(11, 5) - 2) * .35;
  g.beginPath(); g.moveTo(dx, dy); g.lineTo(dx + Math.cos(da) * dr * .62, dy + Math.sin(da) * dr * .62);
  g.strokeStyle = '#ff9a2e'; g.lineWidth = 2.5; g.stroke();

  const bulb = (x, y, r0, col, on = true) => { // a glass bulb in a metal rim: glow, dome, filament, glare
    const [cr, cg, cb] = hex(col);
    if (on) { const halo = g.createRadialGradient(x, y, r0 * .5, x, y, r0 * 3.2); halo.addColorStop(0, `rgba(${cr},${cg},${cb},.55)`); halo.addColorStop(1, `rgba(${cr},${cg},${cb},0)`); g.fillStyle = halo; g.fillRect(x - r0 * 3.2, y - r0 * 3.2, r0 * 6.4, r0 * 6.4); }
    const rim = g.createLinearGradient(x - r0, y - r0, x + r0, y + r0); rim.addColorStop(0, '#e7e4cf'); rim.addColorStop(.5, '#77735c'); rim.addColorStop(1, '#2b2a1f');
    g.beginPath(); g.arc(x, y, r0 * 1.38, 0, 7); g.fillStyle = 'rgba(0,0,0,.5)'; g.fill();
    g.beginPath(); g.arc(x, y, r0 * 1.3, 0, 7); g.fillStyle = rim; g.fill();
    const dome = g.createRadialGradient(x - r0 * .25, y - r0 * .3, r0 * .1, x, y, r0);
    if (on) { dome.addColorStop(0, '#ffffff'); dome.addColorStop(.3, `rgb(${Math.min(255, cr + 70)},${Math.min(255, cg + 70)},${Math.min(255, cb + 70)})`); dome.addColorStop(1, `rgb(${cr * .55 | 0},${cg * .55 | 0},${cb * .55 | 0})`); }
    else { dome.addColorStop(0, `rgb(${cr * .5 | 0},${cg * .5 | 0},${cb * .5 | 0})`); dome.addColorStop(1, `rgb(${cr * .2 | 0},${cg * .2 | 0},${cb * .2 | 0})`); }
    g.beginPath(); g.arc(x, y, r0, 0, 7); g.fillStyle = dome; g.fill();
    g.strokeStyle = on ? 'rgba(255,250,220,.75)' : 'rgba(255,255,255,.15)'; g.lineWidth = Math.max(1, r0 * .1); // the filament
    g.beginPath(); g.moveTo(x - r0 * .4, y + r0 * .2); for (let k = 1; k <= 6; k++) g.lineTo(x - r0 * .4 + k * r0 * .133, y + r0 * .2 + (k % 2 ? -1 : 1) * r0 * .14); g.stroke();
    g.beginPath(); g.ellipse(x - r0 * .35, y - r0 * .42, r0 * .32, r0 * .18, -.6, 0, 7); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); // glare
    g.beginPath(); g.arc(x, y, r0 * 1.3, 0, 7); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(x, y, r0, 0, 7); g.lineWidth = 1.5; g.stroke();
  };
  bulb(64, 512 - G, 12, '#ff9a2e');
  g.font = `400 16px ${HUD.f}`; g.fillStyle = 'rgba(230,226,190,.8)'; g.textAlign = 'center'; g.fillText('PWR', 64, 542 - G); g.textAlign = 'left';
  // Right bezel: 3 status LEDs + knurled tuning thumbwheel
  bulb(W - 63, 166, 9.5, '#3dff6e'); bulb(W - 63, 202, 9.5, '#ffc93d', n(17, 2) === 0); bulb(W - 63, 238, 9.5, '#ff3b2f', n(19, 3) === 0);
  piece(box(W - 50, 274, 28, 92, 7), '#323426', { shadow: 4, hi: .28, lo: .45, line: 3 });
  g.fillStyle = INK; for (let y = 284; y < 358; y += 9) g.fillRect(W - 46, y, 20, 2.5);

  // Recessed terminal type bar
  piece(box(42, 566 - G, W - 84, 62, 10), '#101711', { hi: .14, lo: .55 });
  rr(47, 571 - G, W - 94, 52, 7); g.lineWidth = 1.5; g.strokeStyle = 'rgba(92,255,125,.32)'; g.stroke();
  const rw = drawRarity(g, o, W - 60, 597 - G, 32);
  g.fillStyle = '#e4ffe4'; g.textAlign = 'left';
  g.fillText(fitText(g, o.type || '', px => `500 ${px}px ${SANS.f}`, 32, 14, W - 84 - 40 - (rw ? rw + 14 : 0)), 62, 609 - G);

  // Unified recessed phosphor-green CRT terminal rules screen
  const { paras, lay, fs } = wl, room = 236, growAmt = G;
  const panelY = 670 - growAmt, panelH = 262 + growAmt;
  piece(box(58, panelY - 6, W - 116, panelH + 12, 12), '#1c2019', { shadow: 3, hi: .12, lo: .4, line: 3 });
  rr(64, panelY, W - 128, panelH, 8); g.fillStyle = '#0b140c'; g.fill();
  g.save(); rr(64, panelY, W - 128, panelH, 8); g.clip();
  g.fillStyle = 'rgba(80,255,110,.04)'; for (let y = panelY; y < panelY + panelH; y += 4) g.fillRect(64, y, W - 128, 1.5);
  const pg = g.createRadialGradient(W / 2, panelY + panelH / 2, 40, W / 2, panelY + panelH / 2, W * .48);
  pg.addColorStop(0, 'rgba(30,90,40,.14)'); pg.addColorStop(1, 'rgba(0,0,0,.35)');
  g.fillStyle = pg; g.fillRect(64, panelY, W - 128, panelH);
  g.restore();
  rr(64, panelY, W - 128, panelH, 8); g.lineWidth = 2; g.strokeStyle = 'rgba(92,255,125,.48)'; g.stroke();
  if (paras.length) {
    curFam = SANS; curLH = 1.14;
    g.save(); g.shadowColor = 'rgba(60,255,100,.35)'; g.shadowBlur = 4;
    drawRich(g, lay, fs, 84, panelY + 12 + Math.max(0, (room + growAmt - (o.pt ? 10 : 0) - lay.h) / 2), '#dcffdc');
    g.restore();
    curFam = { f: BODY, wt: 400 }; curLH = 1.16;
  }
  // Bottom hinge latch with brass indicator
  piece(() => { g.beginPath(); g.moveTo(W / 2 - 50, 940); g.lineTo(W / 2 + 50, 940); g.lineTo(W / 2 + 38, 974); g.lineTo(W / 2 - 38, 974); g.closePath(); }, dark, { shadow: 4, hi: .15, lo: .5, line: 3 });
  piece(() => { g.beginPath(); g.moveTo(W / 2 - 18, 950); g.lineTo(W / 2 + 18, 950); g.lineTo(W / 2, 966); g.closePath(); }, '#c9b27a', { shadow: 0, hi: .5, lo: .3, line: 2 });
  // Power / toughness or loyalty/defense CRT readout module
  const numKind = numberKind(o);
  if (o.pt && numKind === 'pt') {
    piece(box(W - 172, 922, 128, 68, 8), '#5f614d', { shadow: 5, hi: .4, lo: .35, line: 3.5 });
    piece(box(W - 165, 929, 114, 54, 5), '#0b140c', { shadow: 0, hi: .15, lo: .4, line: 2 });
    rr(W - 163, 931, 110, 50, 4); g.lineWidth = 1.5; g.strokeStyle = 'rgba(92,255,125,.45)'; g.stroke();
    g.fillStyle = '#8dff85'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(fitText(g, o.pt, px => `400 ${px}px ${HUD.f}`, 56, 20, 108), W - 108, 958);
    g.textBaseline = 'alphabetic';
  } else if (o.pt) {
    // The readout plate is sized to the shield and its margin. It used to reserve room for the word
    // "LOYALTY" beside the number; the shape carries that now, so the plate is only as wide as it needs.
    g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    const h = 64, font = px => `400 ${px}px ${HUD.f}`;
    const plateW = shieldW(h) + 24;
    piece(box(W - 60 - plateW, 922, plateW, h, 6), '#0b140c', { shadow: 5, hi: .18, lo: .45, line: 3 });
    drawNumberShield(g, o, numKind, W - 72, 922, h, '#142616', '#8dff85', font);
    g.textBaseline = 'alphabetic';
  }
  const info = [o.info, o.artist ? '✎ ' + o.artist : ''].filter(Boolean).join('   ');
  footerPass = () => {
    g.font = `500 19px ${SANS.f}`; g.fillStyle = '#e9e6df'; g.textAlign = 'left'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 3; g.fillText(info, 44, H - 20);
    if (o.note) footNote(g, o.note, W - (o.pt ? 190 : 44), H - 20, 44 + g.measureText(info).width, `500 {px}px ${SANS.f}`, 19);
  };
  g.restore();
}

// ---------- the card ----------
// "Proxy" and "Playtest" mean the same thing on these cards; the Card wording setting swaps one for the other.
function swapLabel(t, mode) {
  if (!t || !mode || mode === 'design') return t;
  if (mode === 'playtest') return t.replace(/Proxy(?= —)/g, 'Playtest card').replace(/\bPROXY\b/g, 'PLAYTEST').replace(/\bProxy\b/g, 'Playtest');
  return t.replace(/Playtest card/g, 'Proxy').replace(/PLAYTEST CARD/g, 'PROXY').replace(/\bPLAYTEST\b/g, 'PROXY').replace(/\bPlaytest\b/g, 'Proxy').replace(/試作/g, 'PROXY');
}
// The artist / collector line is drawn last of all, after wear, misprints and gloss, so no effect can hide it.
// Layouts register how to draw theirs here instead of drawing it straight away.
let footerPass = null;
// A renamed card: rules that mention the card by its real name ("Sisay, Weatherlight Captain gets +1/+1",
// "less than Sisay's power") use the new name instead.
function selfName(rules, real, name) {
  real = real.trim(); name = name.trim(); if (!rules) return rules;
  const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let out = rules.replace(new RegExp(esc(real), 'g'), name);
  const short = real.includes(',') ? real.split(',')[0].trim() : '';
  if (short && short.length > 2) out = out.replace(new RegExp('\\b' + esc(short) + '\\b(?!,)', 'g'), name);
  return out;
}
function render(g, o, bleed, art = st) {
  footerPass = null;
  const prevArt = curArt;
  curArt = art || st;
  try {
  if (o.label && o.label !== 'design') o = { ...o, note: swapLabel(o.note, o.label) };
  if ((o.realName || '').trim() && (o.name || '').trim() && o.realName.trim() !== o.name.trim()) o = { ...o, rules: selfName(o.rules, o.realName, o.name) };
  if (o.aiArt) o = { ...o, artist: [o.artist, 'AI: ' + ((o.aiModel || '').trim() || 'model not given')].filter(Boolean).join(' · ') };
  const borderCol = o.border === 'none' ? '#0b0b0c' : o.border === 'gilt' ? '#b8964c' : o.border;
  const shade = +o.shade, size = +o.size;
  g.save();
  g.clearRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);
  // outer shape
  g.save();
  if (bleed) {
    g.fillStyle = borderCol; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);
  } else {
    g.beginPath(); g.roundRect(0, 0, W, H, o.round ? 36 : 0); g.clip();
    g.fillStyle = borderCol; g.fillRect(0, 0, W, H);
  }
  if (o.border === 'gilt') drawGilt(g, bleed);

  curPip = { kind: o.pipStyle || 'classic', color: o.pipColor || '#ffffff' };
  curFx = o;
  if (o.layout === 'framed') renderFramed(g, o, size, borderCol);
  else if (o.layout === 'console') renderConsole(g, o, size);
  else if (o.layout === 'wrist') renderWrist(g, o);
  else if (o.layout === 'custom') renderCustom(g, o, bleed);
  else if (isLandscape(o)) renderBattle(g, o, shade, size, bleed);
  else renderFullArt(g, o, shade, size, bleed);
  drawMisprint(g, o, bleed);
  drawWear(g, o);
  if (o.gloss) drawGloss(g);
  if (footerPass && !o.noText) { const f = footerPass; footerPass = null; g.save(); f(); g.restore(); }
  g.restore();
  g.restore();
  } finally { curArt = prevArt; }
}
// Gold foil: a warm gradient, a tiled pattern of dark and bright flecks, and a soft diagonal sheen.
let giltTile = null;
function drawGilt(g, bleed) {
  const m = bleed ? BLEED : 0;
  if (!giltTile) {
    giltTile = document.createElement('canvas'); giltTile.width = giltTile.height = 400;
    const t = giltTile.getContext('2d'), R = rng(1937);
    t.fillStyle = '#c9a54e'; t.fillRect(0, 0, 400, 400);
    for (let i = 0; i < 5200; i++) {
      const x = R() * 400, y = R() * 400, r = .6 + R() * R() * 3.2, dark = R() < .55;
      t.fillStyle = dark ? `rgba(92,62,18,${.25 + R() * .5})` : `rgba(255,236,170,${.3 + R() * .5})`;
      t.beginPath(); t.ellipse(x, y, r, r * (.5 + R() * .5), R() * 3, 0, Math.PI * 2); t.fill();
    }
    t.strokeStyle = 'rgba(80,52,14,.18)'; t.lineWidth = 1.2; // faint engraved swirls
    for (let i = 0; i < 14; i++) { const x = R() * 400, y = R() * 400, r = 14 + R() * 30; t.beginPath(); t.arc(x, y, r, R() * 6, R() * 6 + 2.4); t.stroke(); }
  }
  g.save();
  const pat = g.createPattern(giltTile, 'repeat'); pat.setTransform(new DOMMatrix([.5, 0, 0, .5, 0, 0]));
  g.fillStyle = pat; g.fillRect(-m, -m, W + m * 2, H + m * 2);
  const sh = g.createLinearGradient(0, 0, W, H);
  sh.addColorStop(0, 'rgba(255,240,190,.28)'); sh.addColorStop(.35, 'rgba(255,240,190,0)'); sh.addColorStop(.6, 'rgba(90,60,15,.22)'); sh.addColorStop(.8, 'rgba(255,240,190,.2)'); sh.addColorStop(1, 'rgba(90,60,15,.25)');
  g.fillStyle = sh; g.fillRect(-m, -m, W + m * 2, H + m * 2);
  g.restore();
}
// Light catching a clear plastic case: two soft diagonal sheens, a bright edge and a few scuffs in the plastic.
function drawGloss(g) {
  g.save();
  g.globalCompositeOperation = 'screen';
  const band = (x0, w, a) => {
    const gr = g.createLinearGradient(x0, 0, x0 + w, w * .6);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x0 + w, 0); g.lineTo(x0 + w - H * .55, H); g.lineTo(x0 - H * .55, H); g.closePath(); g.fill();
  };
  band(W * .42, 190, .16); band(W * .78, 70, .12);
  const top = g.createLinearGradient(0, 0, 0, H * .3); top.addColorStop(0, 'rgba(255,255,255,.1)'); top.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = top; g.fillRect(0, 0, W, H * .3);
  g.globalCompositeOperation = 'source-over';
  g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 3; g.beginPath(); g.roundRect(7, 7, W - 14, H - 14, 30); g.stroke();
  const R = rng(4242); g.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = R() * W, y = R() * H, l = 10 + R() * 70, an = -.5 + R() * .3;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l);
    g.strokeStyle = `rgba(255,255,255,${.06 + R() * .1})`; g.lineWidth = .6 + R(); g.stroke();
  }
  g.restore();
}

// ---------- print errors ----------
// Mistakes from a cheap print run, modeled on real ink plates (cyan, magenta, yellow and black):
// light  = toner specks and uneven toner, like a photocopy;
// off    = a color misprint: the black plate printed in magenta or cyan in some bands, a yellow ghost
//          of the card a little lower, color-bar stripes, plates slightly out of line;
// bad    = all of that, stronger, with a miscut and ink-starved streaks.
// Seeded like the wear marks, so the preview, PNG and print sheet match.
const MISPRINT = { light: 1, off: 2, bad: 3 };
let misCanvas = null;
function drawMisprint(g, o, bleed) {
  const lv = MISPRINT[o.misprint]; if (!lv) return;
  let seed = 2166136261; for (const ch of (o.name || 'card') + 'press' + o.misprint + (o.wearSeed || 0)) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  const R = rng(seed), t = g.getTransform(), u = Math.hypot(t.a, t.b) || 1;
  const m = bleed ? BLEED : 0;
  if (lv >= 2 && !(g === ctx && canvas.classList.contains('dragging'))) { // skipped mid-drag; drawn again when you let go
    // the card's area in canvas pixels
    const rx = Math.max(0, Math.floor(t.e - m * u)), ry = Math.max(0, Math.floor(t.f - m * u));
    const rw = Math.min(g.canvas.width - rx, Math.ceil((W + m * 2) * u)), rh = Math.min(g.canvas.height - ry, Math.ceil((H + m * 2) * u));
    if (rw > 8 && rh > 8) {
      const src = g.getImageData(rx, ry, rw, rh), d = src.data, n = rw * rh;
      // split into ink plates
      const K = new Uint8Array(n), C = new Uint8Array(n), M = new Uint8Array(n), Y = new Uint8Array(n);
      for (let p = 0, q = 0; p < n; p++, q += 4) {
        if (d[q + 3] < 128) continue; // see-through (rounded corners): no ink, not black ink
        const r = d[q], gg = d[q + 1], b = d[q + 2], mx = Math.max(r, gg, b), k = 255 - mx;
        K[p] = k;
        if (mx > 0) { C[p] = (mx - r) * 255 / mx; M[p] = (mx - gg) * 255 / mx; Y[p] = (mx - b) * 255 / mx; }
      }
      const off = () => { const a = R() * Math.PI * 2, dd = (lv === 2 ? 1.5 : 3) * (.5 + R()) * u; return [Math.round(Math.cos(a) * dd), Math.round(Math.sin(a) * dd)]; };
      // miscut moves the whole print; plates each drift a little on top of that
      let cx = 0, cy = 0;
      if (lv === 3) { const k = 10 * u * (.6 + R() * .8); if (R() < .5) cx = Math.round((R() < .5 ? -1 : 1) * k); else cy = Math.round((R() < .5 ? -1 : 1) * k); }
      const [kx, ky] = off().map(v => Math.round(v * .4)), [ccx, ccy] = off(), [mmx, mmy] = off(), [yyx, yyy] = off();
      // bands where the black plate came out in magenta (1) or cyan (2) — never yellow, so text stays readable
      const rowInk = new Uint8Array(rh), rowShift = new Int16Array(rh);
      const putBand = (y0, hh, ink, sh) => {
        for (let y = Math.max(0, y0 | 0); y < Math.min(rh, (y0 + hh) | 0); y++) { rowInk[y] = ink; rowShift[y] = sh; }
      };
      // Signature MSCHF misprint: magenta across lower title & mid-art, plus cyan/magenta accent in lower rules
      putBand((52 + R() * 24) * u, (32 + R() * 26) * u, 1, Math.round((R() - .5) * 4 * u));
      putBand((310 + R() * 140) * u, (95 + R() * 90) * u, 1, Math.round((R() - .5) * 6 * u));
      putBand((720 + R() * 140) * u, (42 + R() * 54) * u, R() < .55 ? 2 : 1, Math.round((R() - .5) * 5 * u));
      if (lv >= 3) {
        for (let b = 0; b < 2; b++) putBand(R() * rh, (40 + R() * 90) * u, R() < .5 ? 1 : 2, Math.round((R() - .5) * 8 * u));
      }
      // a yellow ghost of everything, printed lower down
      const gy = Math.round((70 + R() * 90) * u), gx = Math.round((R() - .5) * 8 * u), gA = .36 + R() * .22;
      const g0 = R() * rh * .5 | 0, g1 = Math.min(rh, g0 + (rh * (.35 + R() * .45) | 0));
      const at = (A, x, y) => (x < 0 || y < 0 || x >= rw || y >= rh) ? 0 : A[y * rw + x];
      const out = g.createImageData(rw, rh), o2 = out.data;
      const MIX = [[1, 1, 1], [.08, .92, .42], [.92, .28, .08]]; // how much of R, G, B each ink takes away
      for (let y = 0; y < rh; y++) {
        const ink = MIX[rowInk[y]], sh = rowShift[y], ghost = y >= g0 && y < g1;
        for (let x = 0; x < rw; x++) {
          const p = y * rw + x, q = p * 4;
          const k = at(K, x - cx - kx - sh, y - cy - ky) / 255;
          const c = at(C, x - cx - ccx, y - cy - ccy) / 255, mm = at(M, x - cx - mmx, y - cy - mmy) / 255;
          let yy = at(Y, x - cx - yyx, y - cy - yyy) / 255;
          if (ghost) yy = 1 - (1 - yy) * (1 - at(K, x - cx - gx, y - cy - gy) / 255 * gA);
          o2[q] = 255 * (1 - c) * (1 - k * ink[0]);
          o2[q + 1] = 255 * (1 - mm) * (1 - k * ink[1]);
          o2[q + 2] = 255 * (1 - yy) * (1 - k * ink[2]);
          o2[q + 3] = d[q + 3];
        }
      }
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      if (!misCanvas) misCanvas = document.createElement('canvas');
      misCanvas.width = rw; misCanvas.height = rh; misCanvas.getContext('2d').putImageData(out, 0, 0);
      g.clearRect(rx, ry, rw, rh); g.drawImage(misCanvas, rx, ry);
      g.restore();
    }
  }

  g.save();
  const x0 = -m, y0 = -m, w = W + m * 2, h = H + m * 2;
  g.globalCompositeOperation = 'multiply';
  // color-bar stripes running across the sheet
  if (lv >= 2) {
    const bar = (y, hh, col, a) => {
      g.fillStyle = col; g.globalAlpha = a; g.fillRect(x0, y, w, hh);
      g.globalAlpha = 1; g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,255,255,.55)'; // white scan gaps inside the band
      for (let k = 0; k < hh / 9; k++) if (R() < .5) g.fillRect(x0, y + R() * hh, w, .6 + R() * 1.4);
      g.globalCompositeOperation = 'multiply';
    };
    bar(y0 + 10 + R() * 10, 7 + R() * 7, '#ffe41a', .85);
    bar(y0 + 22 + R() * 10, 3 + R() * 4, R() < .5 ? '#e8357d' : '#28b4dc', .85);
    const midY = 340 + R() * 140;
    bar(midY, 28 + R() * 32, '#ffe41a', .82);
    bar(midY + 46 + R() * 24, 6 + R() * 8, R() < .55 ? '#28b4dc' : '#e8357d', .85);
    const lowY = 675 + R() * 65;
    bar(lowY, 6 + R() * 8, '#e8357d', .88);
    bar(lowY + 10, 4 + R() * 4, '#28b4dc', .82);
    bar(lowY + 18, 12 + R() * 14, '#ffe41a', .8);
    const footY = 968 + R() * 14;
    bar(footY, 3, '#28b4dc', .75);
    bar(footY + 5, 4, '#ffe41a', .7);
    if (lv >= 3) {
      bar(170 + R() * 110, 14 + R() * 18, '#28b4dc', .8);
    }
  }
  // uneven toner: soft lighter streaks
  g.globalCompositeOperation = 'screen';
  for (let i = 0; i < lv; i++) {
    const pos = x0 + R() * w, sw = 6 + R() * 24 * lv, a = .06 + R() * .07 * lv;
    const gr = g.createLinearGradient(pos - sw, 0, pos + sw, 0);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(pos - sw, y0, sw * 2, h);
  }
  // toner specks, some in little clusters, more toward the edges
  g.globalCompositeOperation = 'source-over';
  const speck = (x, y, r, a) => { g.fillStyle = `rgba(22,24,32,${a})`; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
  for (let i = 0; i < 70 + lv * 30; i++) {
    let x = R() * W, y = R() * H;
    if (R() < .5) { if (R() < .5) x = R() < .5 ? R() * 60 : W - R() * 60; else y = R() < .5 ? R() * 60 : H - R() * 60; }
    speck(x, y, .4 + R() * R() * 2.4, .35 + R() * .5);
    if (R() < .12) for (let k = 0; k < 6; k++) speck(x + (R() - .5) * 18, y + (R() - .5) * 18, .3 + R() * 1.1, .3 + R() * .5);
  }
  if (lv === 3) for (let i = 0; i < 2; i++) { // a couple of ink blots
    const bx = 60 + R() * (W - 120), by = 60 + R() * (H - 120), r0 = 3 + R() * 6;
    g.fillStyle = 'rgba(22,24,32,.7)'; g.beginPath();
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, rr = r0 * (.7 + R() * .6); g[k ? 'lineTo' : 'moveTo'](bx + Math.cos(a) * rr, by + Math.sin(a) * rr); }
    g.closePath(); g.fill();
  }
  g.restore();
}

// ---------- wear & aging ----------
// A worn paperback: yellowed paper, grime along the edges, rubbed-off ink, cracked spine and creases,
// chipped and torn edges, folded corners, crinkled laminate and old sticker residue.
// The marks are seeded by the card's name (and the Shuffle damage button), so the preview, PNG and print sheet match.
// They're drawn once per size into an offscreen canvas and reused.
function rng(seed) {
  return () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const WEAR = { light: 1, worn: 2, beat: 3, wrecked: 4 };
const wearCache = new Map();
let grainTile = null;
function drawWear(g, o) {
  const lv = WEAR[o.wear]; if (!lv) return;
  let seed = 2166136261; for (const ch of (o.name || 'card') + o.wear + (o.wearSeed || 0)) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  const t = g.getTransform(), sc = Math.min(3, Math.hypot(t.a, t.b) || 1);
  g.save();
  // yellowed paper, darker edges and grime
  g.globalCompositeOperation = 'multiply';
  g.fillStyle = `rgba(236, 214, 170, ${0.1 * lv})`; g.fillRect(0, 0, W, H);
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.8);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(70,45,18,${0.13 * lv})`);
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  for (const [x0, y0, x1, y1, rx, ry, rw, rh] of [[0, 0, 0, 46, 0, 0, W, 46], [0, H, 0, H - 46, 0, H - 46, W, 46], [0, 0, 46, 0, 0, 0, 46, H], [W, 0, W - 46, 0, W - 46, 0, 46, H]]) {
    const eg = g.createLinearGradient(x0, y0, x1, y1);
    eg.addColorStop(0, `rgba(90,60,25,${0.1 * lv})`); eg.addColorStop(1, 'rgba(90,60,25,0)');
    g.fillStyle = eg; g.fillRect(rx, ry, rw, rh);
  }
  g.globalCompositeOperation = 'source-over';
  const key = [seed, lv, Math.round(sc * 100)].join('|');
  let c = wearCache.get(key);
  if (!c) {
    c = document.createElement('canvas'); c.width = Math.ceil(W * sc); c.height = Math.ceil(H * sc);
    const mg = c.getContext('2d'); mg.setTransform(sc, 0, 0, sc, 0, 0); wearMarks(mg, rng(seed), lv);
    if (wearCache.size > 10) wearCache.delete(wearCache.keys().next().value);
    wearCache.set(key, c);
  }
  g.drawImage(c, 0, 0, W, H);
  g.restore();
}
const PAPER = '#e6d8b8', PAPER_DEEP = '#cdbb93';
function wearMarks(g, R, lv) {
  const light = a => `rgba(247, 240, 224, ${a})`, dark = a => `rgba(22, 14, 6, ${a})`;
  const n = (...v) => v[lv - 1];
  g.lineCap = 'round'; g.lineJoin = 'round';
  // paper grain
  if (!grainTile) {
    const c = document.createElement('canvas'); c.width = c.height = 192;
    const cg = c.getContext('2d'), id = cg.createImageData(192, 192), r2 = rng(99);
    for (let i = 0; i < id.data.length; i += 4) { const v = r2() < .5 ? 0 : 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = r2() < .35 ? 26 : 0; }
    cg.putImageData(id, 0, 0); grainTile = c;
  }
  g.globalAlpha = Math.min(1, 0.35 * lv); g.fillStyle = g.createPattern(grainTile, 'repeat'); g.fillRect(0, 0, W, H); g.globalAlpha = 1;

  // rubbed-off ink: patches of short light strokes, mostly near the edges, all rubbed one way
  for (let p = 0; p < n(1, 4, 8, 13); p++) {
    let x = R() * W, y = R() * H;
    if (R() < .75) { const e = Math.floor(R() * 4), d = R() * 110; if (e === 0) y = d; else if (e === 1) x = W - d; else if (e === 2) y = H - d; else x = d; }
    const rad = 22 + R() * (25 + lv * 22), dir = R() * Math.PI;
    for (let i = 0; i < 50 + lv * 35; i++) {
      const a = R() * Math.PI * 2, d = Math.pow(R(), .7) * rad, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
      const len = 2 + R() * (6 + lv * 3), ang = dir + (R() - .5) * .5;
      g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len);
      g.strokeStyle = light((.06 + R() * .3) * (1 - d / rad) * (.6 + lv * .15)); g.lineWidth = .5 + R() * (1 + lv * .4); g.stroke();
    }
  }
  // fine scratches
  for (let i = 0; i < lv * 35; i++) {
    const x = R() * W, y = R() * H, len = 8 + R() * 60, ang = R() * Math.PI;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(ang + .2) * len / 2, y + Math.sin(ang + .2) * len / 2, x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    g.strokeStyle = light(.1 + R() * .22); g.lineWidth = .4 + R() * .8; g.stroke();
  }

  // cracked ink: a wandering white line that sometimes branches
  const crack = (x, y, ang, len, w, a, wob, depth = 0) => {
    const kids = [];
    g.beginPath(); g.moveTo(x, y);
    for (let d = 0; d < len;) {
      const st = 3 + R() * 6; ang += (R() - .5) * wob; x += Math.cos(ang) * st; y += Math.sin(ang) * st; d += st; g.lineTo(x, y);
      if (depth < 2 && R() < .06) kids.push([x, y, ang + (R() < .5 ? 1 : -1) * (.5 + R() * .9), (len - d) * (.25 + R() * .4)]);
    }
    g.strokeStyle = light(a); g.lineWidth = w; g.stroke();
    for (const [kx, ky, ka, kl] of kids) crack(kx, ky, ka, kl, w * .6, a * .85, wob, depth + 1);
  };
  // spine: a fold line near the left edge with cracks running along it
  if (lv >= 2) {
    const x0 = 20 + R() * 16;
    for (const [dx, col, wd] of [[0, light(.35), 2.4], [2.2, dark(.25), 1.4]]) {
      g.beginPath(); g.moveTo(x0 + dx, 0);
      for (let y = 0; y <= H; y += 30) g.lineTo(x0 + dx + (R() - .5) * 2.5, y);
      g.strokeStyle = col; g.lineWidth = wd; g.stroke();
    }
    for (let i = 0; i < n(0, 5, 10, 16); i++) {
      const down = R() < .5;
      crack(x0 + (R() - .5) * 26, R() * H, (down ? 1 : -1) * Math.PI / 2 + (R() - .5) * .3, 40 + R() * (80 + lv * 60), .8 + R() * 1.2, .5 + R() * .35, .22);
    }
  }
  // creases: a fold line, and on worn cards cracked ink along it
  for (let i = 0; i < n(1, 2, 3, 5); i++) {
    const side = R() < .5, a = [side ? 0 : R() * W, side ? R() * H : 0], b = [side ? W : R() * W, side ? R() * H : H];
    const m = [(a[0] + b[0]) / 2 + (R() - .5) * 140, (a[1] + b[1]) / 2 + (R() - .5) * 140];
    const at = s => [(1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * m[0] + s * s * b[0], (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * m[1] + s * s * b[1]];
    for (const [dx, col, wd] of [[0, light(.16 + .05 * lv), 1.5], [1.5, dark(.14 + .04 * lv), 1]]) {
      g.beginPath(); g.moveTo(a[0] + dx, a[1] + dx); g.quadraticCurveTo(m[0] + dx, m[1] + dx, b[0] + dx, b[1] + dx);
      g.strokeStyle = col; g.lineWidth = wd; g.stroke();
    }
    if (lv >= 2) {
      const s0 = R() * .5, s1 = Math.min(1, s0 + .2 + R() * (.15 * lv));
      g.beginPath();
      for (let s = s0; s <= s1; s += .006) { const [x, y] = at(s); g.lineTo(x + (R() - .5) * 2.4, y + (R() - .5) * 2.4); }
      g.strokeStyle = light(.45 + .1 * lv); g.lineWidth = 1 + R() * .8; g.stroke();
      for (let k = 0; k < lv * 3; k++) {
        const s = s0 + R() * (s1 - s0), [x, y] = at(s), [x2, y2] = at(Math.min(1, s + .01));
        crack(x, y, Math.atan2(y2 - y, x2 - x) + (R() < .5 ? 1 : -1) * (1 + R() * .5), 8 + R() * 30, .7, .55, .6, 1);
      }
    }
  }

  // torn-paper helpers: exposed paper with white fibers and a shadow on the cover side
  const fibers = (pts, a) => {
    g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    g.strokeStyle = light(a); g.lineWidth = 1.3; g.stroke();
    for (let i = 0; i < pts.length; i += 2) {
      const [x, y] = pts[i], ang = R() * Math.PI * 2, l = 1 + R() * 3.5;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang) * l, y + Math.sin(ang) * l); g.strokeStyle = light(a * .8); g.lineWidth = .6; g.stroke();
    }
  };
  const fillPoly = (pts, fill) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = fill; g.fill(); };
  // chipped edges: bites out of the cover showing the paper underneath
  const chip = (x, y, nx, ny, len, depth) => {
    const tx = -ny, ty = nx, k = Math.max(4, Math.round(len / 4)), inner = [];
    for (let i = 0; i <= k; i++) {
      const t = i / k - .5, d = depth * Math.pow(Math.sin(Math.PI * (i / k)), .8) * (.55 + R() * .7);
      inner.push([x + tx * t * len + nx * d, y + ty * t * len + ny * d]);
    }
    const out = [[x + tx * (-.5 * len) - nx * 3, y + ty * (-.5 * len) - ny * 3], ...inner, [x + tx * (.5 * len) - nx * 3, y + ty * (.5 * len) - ny * 3]];
    g.save(); g.translate(nx * 1.4, ny * 1.4); fillPoly(out, dark(.3)); g.restore();
    fillPoly(out, PAPER); fibers(inner, .85);
  };
  for (let i = 0; i < n(3, 12, 22, 34); i++) {
    const e = Math.floor(R() * 4), t = .04 + R() * .92, len = 6 + R() * (10 + lv * 12), depth = 2 + R() * (3 + lv * 4);
    if (e === 0) chip(t * W, 0, 0, 1, len, depth); else if (e === 1) chip(W, t * H, -1, 0, len, depth);
    else if (e === 2) chip(t * W, H, 0, -1, len, depth); else chip(0, t * H, 1, 0, len, depth);
  }
  // whitened edges where the ink rubbed through
  const speck = (x, y, r, a) => { g.beginPath(); g.ellipse(x, y, r, r * (.4 + R() * .8), R() * Math.PI, 0, 7); g.fillStyle = light(a); g.fill(); };
  for (let i = 0; i < lv * 230; i++) {
    const e = Math.floor(R() * 4), t = R(), d = Math.pow(R(), 2.6) * (6 + lv * 8);
    const x = e === 0 ? t * W : e === 1 ? W - d : e === 2 ? t * W : d, y = e === 0 ? d : e === 1 ? t * H : e === 2 ? H - d : t * H;
    speck(x, y, .4 + R() * (.8 + lv * .5), .25 + R() * .5);
  }
  // corners: rounded off and frayed, paper showing
  for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [W, 0, -1, 1], [W, H, -1, -1], [0, H, 1, -1]]) {
    if (lv === 1 && R() < .6) continue;
    const r = 8 + R() * (6 + lv * 10), pts = [[cx - sx * 3, cy + sy * r * 1.2]];
    for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI / 2, rr = r * (.6 + R() * .6); pts.push([cx + sx * (r - Math.cos(a) * rr) * (1 - i / 10) + sx * Math.sin(a) * rr * .2, cy + sy * (r - Math.sin(a) * rr)]); }
    pts.push([cx + sx * r * 1.2, cy - sy * 3]);
    fillPoly(pts, PAPER); fibers(pts.slice(1, -1), .8);
    for (let i = 0; i < lv * 30; i++) { const a = R() * Math.PI / 2, d = r + Math.pow(R(), 1.5) * r * 1.6; speck(cx + sx * Math.cos(a) * d, cy + sy * Math.sin(a) * d, .6 + R() * 2, .3 + R() * .45); }
  }
  // a folded-over corner
  if (lv >= 3 && R() < (lv === 4 ? 1 : .55)) {
    const [cx, cy, sx, sy] = pick2(R, [[0, 0, 1, 1], [W, 0, -1, 1], [W, H, -1, -1], [0, H, 1, -1]]), f = 45 + R() * 55;
    const A = [cx + sx * f, cy], B = [cx, cy + sy * f], F = [cx + sx * f, cy + sy * f];
    fillPoly([A, [cx, cy], B], PAPER_DEEP);
    g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 8; g.shadowOffsetX = sx * 2; g.shadowOffsetY = sy * 2;
    const fg = g.createLinearGradient(A[0], A[1], F[0], F[1]); fg.addColorStop(0, '#f2e7cc'); fg.addColorStop(1, PAPER_DEEP);
    fillPoly([A, B, F], fg); g.restore();
    g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.strokeStyle = light(.7); g.lineWidth = 1.2; g.stroke();
  }
  // tears: a jagged split from an edge, paper showing through, the flap lifting a little
  for (let i = 0; i < n(0, 0, 1, 2); i++) {
    const e = Math.floor(R() * 4), t = .15 + R() * .7;
    let [x, y] = e === 0 ? [t * W, 0] : e === 1 ? [W, t * H] : e === 2 ? [t * W, H] : [0, t * H];
    let ang = [Math.PI / 2, Math.PI, -Math.PI / 2, 0][e] + (R() - .5) * 1.1;
    const len = 110 + R() * (120 + lv * 70), maxGap = 3 + lv * 1.6 + R() * 3, L = [], Rt = [];
    for (let d = 0; d <= len; d += 5 + R() * 6) {
      ang += (R() - .5) * .45; x += Math.cos(ang) * 8; y += Math.sin(ang) * 8;
      const gap = maxGap * Math.pow(1 - d / len, .8), nx = -Math.sin(ang), ny = Math.cos(ang);
      L.push([x - nx * gap / 2 + (R() - .5) * 1.6, y - ny * gap / 2 + (R() - .5) * 1.6]);
      Rt.push([x + nx * gap / 2 + (R() - .5) * 1.6, y + ny * gap / 2 + (R() - .5) * 1.6]);
    }
    g.save(); g.translate(1.6, 1.6); fillPoly([...L, ...Rt.slice().reverse()], dark(.35)); g.restore();
    fillPoly([...L, ...Rt.slice().reverse()], PAPER);
    fibers(L, .85); fibers(Rt, .85);
    g.beginPath(); L.forEach(([px, py], k) => k ? g.lineTo(px - 2, py - 2) : g.moveTo(px - 2, py - 2)); g.strokeStyle = light(.22); g.lineWidth = 3; g.stroke();
  }
  // crinkled laminate: thin glossy wrinkles in one area
  if (lv >= 3) {
    const cx = 120 + R() * (W - 240), cy = H * .45 + R() * H * .45, rad = 70 + R() * 90;
    for (let i = 0; i < 10 + lv * 5; i++) {
      const a = R() * Math.PI * 2, d = R() * rad, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, l = 15 + R() * 50, ang = R() * Math.PI;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(ang + .5) * l * .5, y + Math.sin(ang + .5) * l * .5, x + Math.cos(ang) * l, y + Math.sin(ang) * l);
      g.strokeStyle = light(.12 + R() * .25); g.lineWidth = .7 + R() * 1.6; g.stroke();
    }
  }
  // the remains of an old price sticker
  if (lv >= 3 && R() < .6) {
    const x = W - 230 + R() * 60, y = 60 + R() * 90, w = 130 + R() * 30, h = 62 + R() * 14, rot = (R() - .5) * .14;
    g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.translate(-w / 2, -h / 2);
    const torn = [[0, 0], [w * (.55 + R() * .3), 0]];
    for (let k = 1; k <= 8; k++) torn.push([w * (.5 + R() * .45) - k * 2, (h * k) / 8]);
    torn.push([0, h]);
    g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 3; g.shadowOffsetY = 1; fillPoly(torn, '#ece3cd'); g.restore();
    g.globalCompositeOperation = 'multiply'; fillPoly(torn, 'rgba(190,160,110,.35)'); g.globalCompositeOperation = 'source-over';
    for (let r = 0; r < 4; r++) for (let cx = 8; cx < w * .5; cx += 6 + R() * 10) { g.fillStyle = dark(.3 + R() * .2); g.fillRect(cx, 10 + r * 13, 3 + R() * 6, 4); } // faded print
    fibers(torn.slice(1, -1), .7);
    // residue where the rest of it was peeled off
    for (let i = 0; i < 40; i++) speck(w * (.55 + R() * .4), R() * h, .8 + R() * 2.5, .25 + R() * .35);
    g.restore();
  }
  // a faint ring stain
  if (lv >= 3) {
    const x = 120 + R() * (W - 240), y = 180 + R() * (H - 360), r = 60 + R() * 40;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = 'rgba(150, 105, 45, .05)'; g.fill();
    g.beginPath(); g.arc(x, y, r, R() * 2, R() * 2 + 5.4); g.strokeStyle = 'rgba(120, 80, 30, .16)'; g.lineWidth = 5; g.stroke();
  }
}
const pick2 = (R, a) => a[Math.floor(R() * a.length)];

// fw x fh is the frame being drawn in: the card itself, or the landscape frame of a battle (renderBattle).
function renderFullArt(g, o, shade, size, bleed, fw = W, fh = H) {
  const borderless = o.border === 'none', land = fw !== W;
  const ar = !land ? artRect(o) : borderless ? { x: 0, y: 0, w: fw, h: fh } : { x: 30, y: 30, w: fw - 60, h: fh - 60 };
  g.save();
  if (borderless) {
    const r = bleed ? { x: -BLEED, y: -BLEED, w: fw + BLEED * 2, h: fh + BLEED * 2 } : ar;
    // keep art framing identical to non-bleed: draw relative to ar, but don't clip to it
    drawArt(g, ar, (curArt || st).img, fw, fh);
    if (bleed) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#0b0b0c'; g.fillRect(r.x, r.y, r.w, r.h); g.globalCompositeOperation = 'source-over'; }
  } else {
    g.beginPath(); g.roundRect(ar.x, ar.y, ar.w, ar.h, 14); g.clip();
    drawArt(g, ar, (curArt || st).img, fw, fh);
  }

  // Sideways, the upright footer (credit, collector line, note) runs along the card's bottom edge, which is
  // the frame's left end, so the name band and the text box start after it.
  const L = land ? 110 : 48, R = fw - 48, innerW = R - L;
  // ---- title ----
  const cost = parseCost(o.cost), costD = 38;
  const titleTop = 46, titleBase = 92, costMid = 79;
  // The cost row may take at most 55% of the band; the name keeps the rest. Without this a fifteen-symbol
  // cost ate the whole title, then the card (see fitCostD).
  const costRight = R - 8, costRoom = innerW * .55;
  const costPip = fitCostD(cost.length, costD, costRoom);
  if (o.layout === 'panel') {
    g.fillStyle = `rgba(10,9,11,${shade})`; g.beginPath(); g.roundRect(L - 6, titleTop, innerW + 12, 66, 12); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; g.stroke();
  } else {
    const gr = g.createLinearGradient(0, 0, 0, titleTop + 144);
    gr.addColorStop(0, `rgba(0,0,0,${shade})`); gr.addColorStop(.55, `rgba(0,0,0,${shade * .55})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(-BLEED, -BLEED, fw + BLEED * 2, titleTop + 144 + BLEED);
  }
  const costLeft = cost.length ? drawCostRight(g, cost, costRight, costMid, costPip) : costRight;
  if (o.name) {
    g.fillStyle = '#fff'; g.textBaseline = 'alphabetic';
    g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 6;
    const drawn = fitText(g, o.name, s => titleFont(o, s), 40, TEXT_FLOOR.name, costLeft - L - 24);
    g.fillText(drawn, L + 10, safeTitleBase(g, drawn, titleBase, titleTop + 58));
    g.shadowBlur = 0;
  }

  // ---- text box ----
  const padX = 22, boxL = L - 6, boxW = innerW + 12, textW = boxW - padX * 2;
  const bottom = fh - 75, maxH = Math.min(520, fh - 420), minH = 250;
  const rules = parseRules(o, o.rules, false), flav = parseRich(o.flavor, true);
  const typeH = o.type ? 50 : 0;
  let fs = size, lr, lf, contentH;
  // The loop stops *at* the floor: `fs >= TEXT_FLOOR.rules` so fs never goes below 24.
  for (fs = Math.max(size, TEXT_FLOOR.rules); fs >= TEXT_FLOOR.rules; fs -= 1) {
    lr = layoutRich(g, rules, fs, textW); lf = layoutRich(g, flav, fs, textW);
    contentH = 22 + typeH + (o.rules ? lr.h : 0) + (o.flavor ? (o.rules ? 26 : 0) + lf.h : 0) + (o.pt ? 52 : 18);
    if (contentH <= maxH) break;
  }
  lr = layoutRich(g, rules, fs, textW); lf = layoutRich(g, flav, fs, textW);
  contentH = 22 + typeH + (o.rules ? lr.h : 0) + (o.flavor ? (o.rules ? 26 : 0) + lf.h : 0) + (o.pt ? 52 : 18);
  // Still too tall at the readable floor: the box grows up into the art rather than shrinking the text past
  // the size the tool promises, which is the trade the README describes.
  const boxH = Math.max(minH, Math.min(contentH, maxH + RULES_GROW)), top = bottom - boxH;

  if (o.layout === 'panel') {
    g.fillStyle = `rgba(10,9,11,${shade})`; g.beginPath(); g.roundRect(boxL, top, boxW, boxH, 14); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2; g.stroke();
  } else {
    const gr = g.createLinearGradient(0, top - 140, 0, top + 40);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${shade})`);
    g.fillStyle = gr; g.fillRect(-BLEED, top - 140, fw + BLEED * 2, 180);
    g.fillStyle = `rgba(0,0,0,${shade})`; g.fillRect(-BLEED, top + 39, fw + BLEED * 2, fh - top + BLEED);
  }

  let y = top + 18;
  const tx = boxL + padX;
  if (o.type) {
    const rw = drawRarity(g, o, boxL + boxW - padX, y + 21, 34);
    g.fillStyle = '#fff';
    g.fillText(fitText(g, o.type, s => titleFont(o, s), 31, 16, textW - (rw ? rw + 12 : 0)), tx, y + 31);
    y += typeH;
  }
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 3;
  if (o.rules) y = drawRich(g, lr, fs, tx, y, '#f4f1ec');
  if (o.flavor) {
    if (o.rules) { y += 10; g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(tx + 4, y, textW - 8, 1.5); y += 16; g.shadowBlur = 3; }
    y = drawRich(g, lf, fs, tx, y, '#e9e4dc');
  }
  if (o.pt) {
    const k = numberKind(o);
    g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 4;
    if (k === 'pt') {
      g.fillStyle = '#fff';
      g.font = titleFont(o, 40); g.textAlign = 'right';
      g.fillText(o.pt, boxL + boxW - padX + 2, bottom - 16); g.textAlign = 'left';
    } else drawNumberShield(g, o, k, boxL + boxW - padX + 2, bottom - 54, 42, 'rgba(18,17,20,.86)', '#f6f3ee', px => titleFont(o, px));
  }
  g.shadowBlur = 0;
  g.restore();
  // Recorded now, drawn by render() at the end in the card's own frame: upright along the bottom, as on a
  // printed battle.
  drawFooter(g, o, '#e8e4de', 1005);
}
function renderBattle(g, o, shade, size, bleed) {
  g.save();
  g.translate(0, H); g.rotate(-Math.PI / 2);
  renderFullArt(g, o, shade, size, bleed, H, W);
  g.restore();
}

// ---------- starship console layout ----------
// A retro-futuristic computer-panel frame: rounded elbow bars in pastel colors, black panels,
// condensed orange capitals and small panel numbers. Lands get a tall art window.
const CONSOLE = {
  W: ['#f3d488', '#d9a85f', '#c9a6dc'], U: ['#9cc3f5', '#c4a2e0', '#7fa8d8'], B: ['#b994dc', '#8e74c4', '#d8a2c6'],
  R: ['#ff9f8c', '#ee7d70', '#f2c46e'], G: ['#a3e0c8', '#78c4ae', '#c9e89c'], M: ['#f2c46e', '#ff9f8c', '#9cc3f5'],
  A: ['#bcd8e8', '#c9b9a7', '#9db4c4'], L: ['#c4a2e0', '#ff9f8c', '#9cc3f5'], C: ['#d2d8dd', '#a9b4bd', '#e2cba6'],
};
const CON_TEXT = '#ffa040';
const consoleLand = o => /\bLand\b/.test(o.type || '') && !/\bCreature\b/.test(o.type || '');
function conFont(px, wt = 600) { return `${wt} ${px}px "Antonio", "Arial Narrow", sans-serif`; }
function renderConsole(g, o, size) {
  ensureFont(FONTS.antonio, (o.name || '') + (o.type || '') + (o.rules || ''));
  const pal = CONSOLE[o.color] || CONSOLE.C, [c1, c2, c3] = pal, land = consoleLand(o);
  let hsh = 7; for (const ch of o.name || 'x') hsh = Math.imul(hsh ^ ch.charCodeAt(0), 16777619);
  const num = k => String(Math.abs(hsh * (k + 3) % 99999)).padStart(5, '0');
  const tiny = (t, x, y, col = '#000', al = 'left') => { g.font = conFont(11, 600); g.fillStyle = col; g.textAlign = al; g.fillText(t, x, y); };
  g.save();
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const ar = artRect(o);
  g.save(); g.beginPath(); g.rect(ar.x, ar.y, ar.w, ar.h); g.clip(); drawArt(g, ar, (curArt || st).img); g.restore();
  // art window frame: thin pastel lines with short colored segments
  const segLine = (x, y, w, h, cols) => { let cx = x; const parts = [.42, .2, .08, .3]; cols.forEach((c, i) => { const ww = w * parts[i % parts.length]; g.fillStyle = c; g.fillRect(cx, y, ww - 3, h); cx += ww; }); };
  segLine(18, ar.y - 10, W - 36, 5, [c1, c3, c2, c1]);
  segLine(18, ar.y + ar.h + 5, W - 36, 5, [c2, c1, c3, c2]);
  g.fillStyle = c1; g.fillRect(18, ar.y - 10, 5, ar.h + 20); g.fillRect(W - 23, ar.y - 10, 5, ar.h + 20);
  tiny(String(hsh >>> 0).slice(-3), ar.x + ar.w - 8, ar.y + 16, '#fff', 'right');
  tiny(num(4).slice(0, 6), ar.x + ar.w - 8, ar.y + ar.h - 8, '#fff', 'right');

  // header: an elbow on the left, a thin bar along the top, the name and cost in the black panel
  const elbow = (x, y, w, h, barH, barW, r, col, down = true) => {
    g.beginPath();
    if (down) { // vertical bar at x..x+w going down from y, bar to the right along the top
      g.moveTo(x, y + h); g.lineTo(x, y + r); g.arcTo(x, y, x + r, y, r); g.lineTo(x + barW, y); g.lineTo(x + barW, y + barH);
      g.lineTo(x + w + 14, y + barH); g.arcTo(x + w, y + barH, x + w, y + barH + 14, 14); g.lineTo(x + w, y + h);
    } else { // vertical bar going up to y+h, bar along the bottom
      g.moveTo(x, y); g.lineTo(x, y + h - r); g.arcTo(x, y + h, x + r, y + h, r); g.lineTo(x + barW, y + h); g.lineTo(x + barW, y + h - barH);
      g.lineTo(x + w + 14, y + h - barH); g.arcTo(x + w, y + h - barH, x + w, y + h - barH - 14, 14); g.lineTo(x + w, y);
    }
    g.closePath(); g.fillStyle = col; g.fill();
  };
  const hdr = 0; // the original header already clears the ⅛″ safety line
  elbow(18, 18 + hdr, 74, 96, 12, W - 36, 36, c1);
  g.fillStyle = c2; g.fillRect(18, 74 + hdr, 74, 4); // a dividing notch in the elbow
  g.fillStyle = '#000'; g.fillRect(18, 74 + hdr, 74, 3);
  tiny('PNL ' + num(1), 24, 64 + hdr); tiny('01-' + num(2), 24, 94 + hdr);
  g.fillStyle = c3; g.fillRect(W - 30, 18 + hdr, 12, 96);
  segLine(92, 104 + hdr, W - 140, 6, [c2, c3, c1, c2]);
  // cost on the right, name filling the rest
  const syms = parseCost(o.cost), d = 40;
  const nameBase = 84;
  // The console band runs from the name at x108 to the right edge, and the name needs 110 of that; the rest
  // is the cost row's room. A long cost shrinks here rather than pushing the name off the left of the band.
  const costPip = fitCostD(syms.length, d, costRoomBeside(g, upper(o.name || ''), conFont(TEXT_FLOOR.name, 700), W - 42 - 124, syms.length));
  const costLeft = syms.length ? drawCostRight(g, syms, W - 42, 64, costPip) : W - 42;
  g.fillStyle = CON_TEXT; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const nameDrawn = fitText(g, upper(o.name || ''), px => conFont(px, 700), 52, TEXT_FLOOR.name, costLeft - 110 - 14);
  g.fillText(nameDrawn, 108, safeTitleBase(g, nameDrawn, nameBase, ar.y - 22));

  const bottomLine = () => {
    g.textBaseline = 'alphabetic';
    const info = [o.info, o.artist ? '✎ ' + o.artist : ''].filter(Boolean).join('   ');
    footerPass = () => {
    g.font = conFont(19, 600); g.fillStyle = '#e9e6df'; g.textAlign = 'left'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 3; g.fillText(upper(info), 34, H - 20);
    if (o.note) footNote(g, o.note, W - (o.pt ? 200 : 34), H - 20, 34 + g.measureText(upper(info)).width, conFont(19, 600).replace(/\d+(?:\.\d+)?px/, '{px}px'), 19);
    };
  };
  if (land) {
    // lands: a short elbow at the bottom with the mana symbols, the type in big orange letters
    const h = 120, y0 = H - 52 - h;
    elbow(18, y0, 92, h, 12, W - 36, 34, c2, false);
    g.fillStyle = c3; g.fillRect(W - 30, y0, 12, h);
    if (o.rules) { // rules in the black band between the art and the bottom elbow
      curFam = FONTS.antonio; curLH = 1.08;
      const top = ar.y + ar.h + 20, room = y0 - 12 - top, paras = parseRules(o, upper(o.rules), false);
      let fs = 24, lay;
      for (; fs >= 11; fs--) { lay = layoutRich(g, paras, fs, W - 84); if (lay.h <= room) break; }
      drawRich(g, lay, fs, 42, top + Math.max(0, (room - lay.h) / 2), CON_TEXT);
      curFam = { f: BODY, wt: 400 }; curLH = 1.16;
    }
    // the colors the land makes: from its cost, its basic land types, or the mana its rules add
    const BASIC = { Plains: 'W', Island: 'U', Swamp: 'B', Mountain: 'R', Forest: 'G' };
    let ps = syms.filter(x => /^[WUBRGC]$/.test(x));
    if (!ps.length) ps = Object.entries(BASIC).filter(([t]) => (o.type || '').split(/[^A-Za-z]+/).includes(t)).map(([, c]) => c);
    if (!ps.length) ps = [...new Set([...(o.rules || '').matchAll(/\{([WUBRGC])\}/g)].map(m => m[1]))];
    ps.slice(0, 3).forEach((sy, i, a) => drawSym(g, sy, 40, y0 + (h - 12 - a.length * 36) / 2 + i * 36, 32, true));
    g.fillStyle = CON_TEXT; g.textAlign = 'left'; g.textBaseline = 'middle';
    const rw = drawRarity(g, o, W - 46, y0 + h / 2, 30);
    g.fillText(fitText(g, upper(o.type || ''), px => conFont(px, 700), 46, 18, W - 46 - (rw ? rw + 16 : 0) - 130), 128, y0 + h / 2 + 2);
    g.textBaseline = 'alphabetic';
    bottomLine(); g.restore(); return;
  }
  // text section: a tall elbow on the left, the type line on a pale tab, rules in orange capitals
  const ty = ar.y + ar.h + 22, bottom = H - 50;
  elbow(18, ty, 74, bottom - ty, 12, W - 36, 40, c2);
  g.fillStyle = '#000';
  for (const f of [.3, .62, .8]) g.fillRect(18, ty + (bottom - ty) * f, 74, 4);
  tiny('02-' + num(5), 24, ty + 58); tiny('03-' + num(6), 24, ty + (bottom - ty) * .62 - 8); tiny('04-' + num(7), 24, ty + (bottom - ty) * .8 + 20);
  // bottom bar
  g.fillStyle = c3; g.fillRect(92, bottom - 12, W - 110 - (o.pt ? 140 : 0), 12);
  g.fillStyle = c1; g.fillRect(W - 30, ty, 12, bottom - ty - (o.pt ? 70 : 0));
  // type tab - position depends on rules measurement, so measure first
  const tabY = ty + 24, tabH = 46, tabR = W - 42;
  // rules and flavor
  // The power/toughness tab's geometry is settled first, because the rules have to stop above it: taking
  // the reserve from the tab's real top rather than a guessed constant is what keeps the last line's
  // descenders out of the tab when the text is long.
  const pw = 128, ph = 50, py = bottom - 34, pxl = W - 42 - pw;
  curFam = FONTS.antonio; curLH = 1.12;
  const tx = 116, tw = W - tx - 54, top = tabY + tabH + 18;
  const avail = bottom - 22 - top - (o.pt ? (bottom - 22 - py) + 14 : 0);
  const rules = parseRules(o, upper(o.rules || ''), false), flav = parseRich(upper(o.flavor || ''), true);
  let fs = Math.round(size * 1.05), lr, lf, hh;
  for (; fs >= TEXT_FLOOR.rules; fs--) {
    lr = layoutRich(g, rules, fs, tw); lf = layoutRich(g, flav, fs, tw);
    hh = (o.rules ? lr.h : 0) + (o.flavor ? (o.rules ? fs * .7 : 0) + lf.h : 0);
    if (hh <= avail) break;
  }
  // Still too tall at the readable floor: the box grows up into the type tab rather than shrinking the text
  // past the size the tool promises. The type tab moves up with the box.
  const grow = Math.max(0, Math.min(Math.ceil(hh - avail), RULES_GROW));
  const tabYAdj = tabY - grow;
  // draw type tab at adjusted position
  g.beginPath(); g.roundRect(108, tabYAdj, tabR - 108, tabH, [tabH / 2, 6, 6, tabH / 2]); g.fillStyle = mixHex(c1, '#ffffff', .35); g.fill();
  g.textBaseline = 'middle';
  const rw = drawRarity(g, o, tabR - 14, tabYAdj + tabH / 2, 28);
  g.fillStyle = '#1a1a1a'; g.textAlign = 'left';
  g.fillText(fitText(g, upper(o.type || ''), px => conFont(px, 600), 30, 14, tabR - 130 - (rw ? rw + 12 : 0)), 130, tabYAdj + tabH / 2 + 2);
  g.textBaseline = 'alphabetic';
  // The grown text box runs from (top - grow) down to the P/T area; center the text in that grown height.
  let y = top - grow + Math.max(0, (avail + grow - hh) / 2);
  if (o.rules) y = drawRich(g, lr, fs, tx, y, CON_TEXT);
  if (o.flavor) { if (o.rules) y += fs * .7; drawRich(g, lf, fs, tx, y, '#ffc58a'); }
  curFam = { f: BODY, wt: 400 }; curLH = 1.16;
  // power/toughness tab, or a shield for a loyalty or a defense
  if (o.pt) {
    const k = numberKind(o);
    if (k === 'pt') {
      g.beginPath(); g.roundRect(pxl, py, pw, ph, [25, 6, 6, 25]); g.fillStyle = mixHex(c1, '#ffffff', .35); g.fill();
      g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(fitText(g, o.pt, p2 => conFont(p2, 700), 40, 16, pw - 18), pxl + pw / 2, py + ph / 2);
      g.textBaseline = 'alphabetic';
    } else {
      g.save(); g.textBaseline = 'alphabetic';
      drawNumberShield(g, o, k, W - 42, py - 14, 62, mixHex(c1, '#ffffff', .35), '#1a1a1a', px => conFont(px, 700));
      g.restore();
    }
  }
  bottomLine();
  g.restore();
}
function renderFramed(g, o, size, borderCol) {
  const [frame, box] = FRAMES[o.color] || FRAMES.B;
  const inner = { x: 30, y: 30, w: W - 60, h: H - 60 };
  const dark = '#141211';
  g.fillStyle = frame; g.beginPath(); g.roundRect(inner.x, inner.y, inner.w, inner.h, 14); g.fill();
  // texture-ish sheen
  const sh = g.createLinearGradient(0, 30, 0, H - 30);
  sh.addColorStop(0, 'rgba(255,255,255,.12)'); sh.addColorStop(.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.15)');
  g.fillStyle = sh; g.fill();

  const bar = (x, y, w, h) => {
    g.fillStyle = box; g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2.5; g.stroke();
  };
  // title
  const tbTop = 46;
  bar(46, tbTop, 658, 62);
  const cost = parseCost(o.cost);
  // Same split as the full-art layouts: the cost row takes at most 55% of the title bar, and the pips
  // shrink to fit it rather than running over the name and off the card.
  const costPip = fitCostD(cost.length, 36, 648 * .55);
  const costLeft = cost.length ? drawCostRight(g, cost, 694, 77, costPip) : 694;
  if (o.name) {
    g.fillStyle = dark;
    const drawn = fitText(g, o.name, s => titleFont(o, s), 38, TEXT_FLOOR.name, costLeft - 66 - 14);
    g.fillText(drawn, 64, safeTitleBase(g, drawn, 90, tbTop + 56));
  }
  // art
  const ar = artRect(o);
  g.save(); g.beginPath(); g.rect(ar.x, ar.y, ar.w, ar.h); g.clip(); drawArt(g, ar, (curArt || st).img); g.restore();
  g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.strokeRect(ar.x, ar.y, ar.w, ar.h);
  // The text is measured before the type bar is drawn, because a text box that has to grow upward takes
  // the type bar with it — the same trade the full-art layouts make, and the one the README describes.
  const tb = { x: 58, y: 662, w: 634, h: 300 };
  const padX = 20, textW = tb.w - padX * 2, avail = tb.h - 28 - (o.pt ? 22 : 0);
  const rules = parseRules(o, o.rules, false), flav = parseRich(o.flavor, true);
  let fs = size, lr, lf, h;
  // Stops *at* the floor: `fs >= TEXT_FLOOR.rules` so fs never goes below 24.
  for (fs = Math.max(size, TEXT_FLOOR.rules); fs >= TEXT_FLOOR.rules; fs -= 1) {
    lr = layoutRich(g, rules, fs, textW); lf = layoutRich(g, flav, fs, textW);
    h = (o.rules ? lr.h : 0) + (o.flavor ? (o.rules ? 24 : 0) + lf.h : 0);
    if (h <= avail) break;
  }
  lr = layoutRich(g, rules, fs, textW); lf = layoutRich(g, flav, fs, textW);
  h = (o.rules ? lr.h : 0) + (o.flavor ? (o.rules ? 24 : 0) + lf.h : 0);
  // Still too tall at the readable floor: the box grows up into the art rather than shrinking the text
  // past the size the tool promises. The type bar moves up with the box, leaving the art window shorter.
  const grow = Math.max(0, Math.min(Math.ceil(h - avail), RULES_GROW));
  const typeY = 598 - grow;
  // type
  bar(46, typeY, 658, 56);
  if (o.type) {
    const rw = drawRarity(g, o, 694, typeY + 28, 34);
    g.fillStyle = dark;
    g.fillText(fitText(g, o.type, s => titleFont(o, s), 30, 16, 620 - (rw ? rw + 12 : 0)), 64, typeY + 39);
  }
  // text box
  const tbY = tb.y - grow, tbH = tb.h + grow, availBox = tbH - 28 - (o.pt ? 22 : 0);
  g.fillStyle = box; g.fillRect(tb.x, tbY, tb.w, tbH);
  g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 2; g.strokeRect(tb.x, tbY, tb.w, tbH);
  let y = tbY + 14 + Math.max(0, (availBox - h) / 2) * (o.flavor ? 0 : 1);
  if (!o.rules && !o.flavor) y = tbY + 14;
  if (o.rules) y = drawRich(g, lr, fs, tb.x + padX, y, dark);
  if (o.flavor) {
    if (o.rules) { y += 10; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(tb.x + padX + 10, y, textW - 20, 1.5); y += 14; }
    drawRich(g, lf, fs, tb.x + padX, y, dark);
  }
  if (o.pt) {
    const k = numberKind(o);
    if (k === 'pt') {
      bar(566, 940, 132, 58);
      g.fillStyle = dark; g.font = titleFont(o, 38); g.textAlign = 'center';
      g.fillText(fitText(g, o.pt, s => titleFont(o, s), 38, 18, 116), 632, 982); g.textAlign = 'left';
    } else drawNumberShield(g, o, k, 698, 940, 54, box, dark, px => titleFont(o, px));
  }
  // The credit line at 1018 sits outside the ⅛″ safety line; the collector line is allowed to.
  drawFooter(g, o, lum(frame) > .55 ? '#1a1816' : '#f0ece6', 1018, null); // below the P/T box, so the note can sit at the right edge
}

// Picks dark or light ink for small text from what's already drawn behind it, so credit lines stay readable over any art.
function inkBehind(g, x, y, w, h, fallback) {
  try {
    const t = g.getTransform(), px = Math.max(0, Math.round(t.a * x + t.e)), py = Math.max(0, Math.round(t.d * y + t.f));
    const pw = Math.min(g.canvas.width - px, Math.round(t.a * w)), ph = Math.min(g.canvas.height - py, Math.round(t.d * h));
    if (pw < 1 || ph < 1) return fallback;
    const d = g.getImageData(px, py, pw, ph).data; let sum = 0, n = 0;
    for (let i = 0; i < d.length; i += 16) { if (d[i + 3] < 128) continue; sum += .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]; n++; }
    if (!n) return fallback;
    return sum / n > 140 ? '#1a1816' : '#f0ece6';
  } catch (e) { return fallback; }
}
// The bottom-right note ("not for sale"), right-aligned at x, kept clear of the credit that ends at leftEnd:
// a little smaller if needed, or on the line above when there's no room beside it.
function footNote(g, text, x, y, leftEnd, font, size) {
  g.save(); g.textAlign = 'right';
  let s = size; g.font = font.replace('{px}', s);
  while (s > 15 && x - g.measureText(text).width < leftEnd + 18) { s--; g.font = font.replace('{px}', s); }
  g.fillText(text, x, x - g.measureText(text).width < leftEnd + 18 ? y - size * 1.25 : y);
  g.restore();
}
// Where the automatic note goes: the lowest clear spot in the footer, trying the side opposite the credit
// first, then the other anchors, at 18 units and then 15, never higher than just above the credit. "Clear"
// means its box (with its backing pill) touches no text, badge or shield actually drawn on this card.
function placeAutoNote(g, o, L, boxes, footTop = H - 60) {
  const text = o.note || '';
  const pref = L.align === 'center' ? ['center', 'right', 'left'] : L.align === 'left' ? ['left', 'right', 'center'] : ['right', 'left', 'center'];
  const gap = 4;
  for (const sz of [18, 16, 15]) {
    g.save(); g.font = `600 ${sz}px "IBM Plex Sans", system-ui, sans-serif`; const tw = g.measureText(text).width; g.restore();
    const h = sz + 8; // the pill: 4 above the cap height, 4 below the baseline
    // Only the footer band: beside, below or just above the credit. Higher up it would sit among the rules.
    for (let top = Math.min(H - 14, +L.noteBottom || H) - h; top >= Math.max(H * .75, footTop - h - 12); top -= 2) {
      for (const align of pref) {
        const anchor = align === 'left' ? 34 : align === 'center' ? W / 2 : W - 34;
        const l = (align === 'left' ? anchor : align === 'center' ? anchor - tw / 2 : anchor - tw) - 10, r = l + tw + 20;
        if (l < 8 || r > W - 8) continue;
        if (boxes.some(B => l < B.right + gap && r > B.left - gap && top < B.bottom + gap && top + h > B.top - gap)) continue;
        return { ...L, x: 34, w: W - 68, align, size: sz, y: top + 4 };
      }
    }
  }
  return L; // nowhere clear: keep the default spot rather than drop the note
}
function drawAutoNote(g, o, L) {
  const text = o.note || '';
  if (!text) return;
  g.save();
  let s = Math.max(15, +L.size || 18);
  g.font = `600 ${s}px "IBM Plex Sans", system-ui, sans-serif`; // y is the pill's top + 4; the baseline is y + s
  const avail = Math.max(30, +L.w);
  while (s > 15 && g.measureText(text).width > avail) {
    s--;
    g.font = `600 ${s}px "IBM Plex Sans", system-ui, sans-serif`;
  }
  const align = L.align === 'left' ? 'left' : L.align === 'center' ? 'center' : 'right';
  const x = align === 'left' ? +L.x : align === 'center' ? +L.x + +L.w / 2 : +L.x + +L.w;
  const y = +L.y + s;
  const tw = g.measureText(text).width;
  const x0 = align === 'left' ? x : align === 'center' ? x - tw / 2 : x - tw;
  const behind = statsBehind(g, x0 - 6, y - s - 3, tw + 12, s + 6);
  if (behind && behind.dev > 18) {
    g.save();
    g.fillStyle = behind.mean > 140 ? 'rgba(255,255,255,.82)' : 'rgba(0,0,0,.64)';
    g.beginPath(); g.roundRect(x0 - 10, y - s - 4, tw + 20, s + 8, (s + 8) / 2); g.fill();
    g.restore();
    g.fillStyle = behind.mean > 140 ? '#1c1a18' : '#f4f1ea';
  } else {
    const ink = /^#[0-9a-f]{6}$/i.test(L.color) ? L.color : '#f4f1ea';
    g.fillStyle = behind && Math.abs(lum(ink) * 255 - behind.mean) < 95
      ? behind.mean > 140 ? '#1c1a18' : '#f4f1ea'
      : ink;
  }
  g.textAlign = align; g.textBaseline = 'alphabetic';
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 3;
  g.fillText(text, x, y);
  g.restore();
}
function drawFooter(g, o, color, y, rightLimit) {
  footerPass = () => drawFooterNow(g, o, color, y, rightLimit);
}
function drawFooterNow(g, o, color, y, rightLimit) {
  color = inkBehind(g, 40, y - 18, W - 80, 24, color);
  g.save();
  g.shadowColor = color === '#1a1816' ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.6)'; g.shadowBlur = 4;
  g.fillStyle = color; g.textBaseline = 'alphabetic';
  g.font = `600 20px "IBM Plex Sans", system-ui, sans-serif`;
  let left = o.info || '';
  if (o.artist) left += (left ? '   ' : '') + '✎ ' + o.artist;
  if (left) g.fillText(left, 52, y);
  const creditEnd = 52 + (left ? g.measureText(left).width : 0);
  if (o.note) {
    // Beside the credit when there is room (a little smaller if needed), otherwise on its own line just
    // above the credit at the left, where the text box has already ended and the P/T box isn't.
    const nf = px => `400 ${px}px "IBM Plex Sans", system-ui, sans-serif`, right = rightLimit ? rightLimit - 12 : W - 52;
    let px = 18; g.font = nf(px);
    while (px > 15 && right - g.measureText(o.note).width < creditEnd + 18) g.font = nf(--px);
    if (right - g.measureText(o.note).width >= creditEnd + 18) { g.textAlign = 'right'; g.fillText(o.note, right, y); }
    else { g.font = nf(16); g.textAlign = 'left'; g.fillText(o.note, 52, y - 28); }
    g.textAlign = 'left';
  }
  g.restore();
}

