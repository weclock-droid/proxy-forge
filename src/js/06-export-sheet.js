// ---------- preview & export ----------
let raf = 0;
function draw() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    const o = readForm();
    $('bdPick').textContent = st.img && st.img.backdrop ? 'Remove backdrop picture' : 'Add backdrop picture';
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    render(ctx, o, false);
    drawGuides(ctx, o);
    drawSelection(ctx, o);
    updateQuality(o);
    refreshStyles();
  });
}
// Preview-only: outline and resize handles on the selected custom layer, and a center line when snapped.
function drawSelection(g, o) {
  if (o.layout !== 'custom') return;
  g.save();
  if (st.snapped) {
    g.setLineDash([8, 6]); g.lineWidth = 2; g.strokeStyle = '#ff3bd4';
    g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke(); g.setLineDash([]);
  }
  const b = st.layerBounds.find(x => x.id === st.sel);
  if (b) {
    g.translate(b.cx, b.cy); g.rotate(b.rot * Math.PI / 180);
    const hw = b.w / 2 + 4, hh = b.h / 2 + 4;
    g.setLineDash([8, 6]); g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.7)'; g.strokeRect(-hw, -hh, hw * 2, hh * 2);
    g.lineWidth = 2; g.strokeStyle = '#33e0ff'; g.strokeRect(-hw, -hh, hw * 2, hh * 2); g.setLineDash([]);
    g.fillStyle = '#33e0ff'; g.strokeStyle = '#000'; g.lineWidth = 2.5;
    if (b.resizeW) { g.beginPath(); g.arc(b.w / 2, 0, 10, 0, 7); g.fill(); g.stroke(); }
    if (b.resizeH) { g.beginPath(); g.rect(-10, b.h / 2 - 10, 20, 20); g.fill(); g.stroke(); }
  }
  g.restore();
}
// Preview-only overlay: a dashed outline of where the art shows, and, while dragging,
// a faint view of the parts of the image hidden under the border and frame.
function drawGuides(g, o) {
  drawSafeGuides(g, o);
  if (!$('guides').checked) return;
  const r = artRect(o);
  g.save();
  if (drag && !drag.layer && st.img) {
    g.beginPath(); g.rect(0, 0, W, H); g.rect(r.x, r.y, r.w, r.h); g.clip('evenodd');
    g.globalAlpha = 0.4; drawArt(g, r, st.img); g.globalAlpha = 1;
  }
  g.restore(); g.save();
  g.setLineDash([10, 7]); g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.75)'; g.strokeRect(r.x, r.y, r.w, r.h);
  g.lineWidth = 2; g.strokeStyle = '#33e0ff'; g.strokeRect(r.x, r.y, r.w, r.h);
  g.setLineDash([]);
  const label = o.layout === 'framed' ? 'Art window' : o.border === 'none' ? 'Art area (whole card)' : 'Art area (inside the border)';
  g.font = '600 15px "IBM Plex Sans", system-ui, sans-serif';
  // Inside the art's top-left corner. Above it is where the title band now sits, and this label must not
  // be mistaken for card text even in a preview.
  const tw = g.measureText(label).width, lx = r.x + 8, ly = r.y + 8;
  g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(lx, ly, tw + 14, 22);
  g.fillStyle = '#33e0ff'; g.fillText(label, lx + 7, ly + 16);
  g.restore();
}
// The safety margin: a line ⅛" inside the cut on every side, which is ¼" in from the edge of the bleed
// file (twice the bleed). Print shops cut a little off-centre, so anything that has to survive the
// guillotine belongs inside this line. At 300 units to the inch the inset is 37.5 units.
function drawSafeGuides(g, o) {
  if (!$('safeGuides').checked) return;
  const m = SAFE;
  g.save();
  // Shade the strip outside the line, so the safe area reads at a glance.
  g.beginPath(); g.rect(0, 0, W, H); g.rect(m, m, W - 2 * m, H - 2 * m); g.clip('evenodd');
  g.fillStyle = 'rgba(0, 180, 110, .16)'; g.fillRect(0, 0, W, H);
  g.restore();
  g.save();
  g.setLineDash([10, 7]); g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.7)'; g.strokeRect(m, m, W - 2 * m, H - 2 * m);
  g.lineWidth = 2; g.strokeStyle = '#2fd07f'; g.strokeRect(m, m, W - 2 * m, H - 2 * m);
  g.setLineDash([]);
  // The label sits in the strip above the top line, which no card text may occupy, so it never covers a name.
  const label = 'Safety margin · ⅛″ inside the cut';
  g.font = '600 15px "IBM Plex Sans", system-ui, sans-serif';
  const lw = g.measureText(label).width;
  // When both guides are on the two lines can sit close together, so say which is which on the same row.
  const note = $('guides').checked ? '· dashed cyan = art area' : '';
  g.font = '600 13px "IBM Plex Sans", system-ui, sans-serif';
  const nw = g.measureText(note).width;
  g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(m + 8, 13, lw + nw + 20, 22);
  g.font = '600 15px "IBM Plex Sans", system-ui, sans-serif';
  g.fillStyle = '#2fd07f'; g.fillText(label, m + 15, 29);
  if (note) {
    g.font = '600 13px "IBM Plex Sans", system-ui, sans-serif';
    g.fillStyle = '#33e0ff'; g.fillText(note, m + 15 + lw + 4, 29);
  }
  g.restore();
}
// Card space is 300 units per inch (750 units = 2.5"), so print dpi = 300 / (units per image pixel).
function updateQuality(o) {
  const q = $('quality'), img = st.img;
  if (!img || !img.naturalWidth || st.sample) { q.innerHTML = ''; return; }
  const r = artRect(o);
  const dpi = Math.round(300 / (Math.max(bleedRect(r).w / img.naturalWidth, bleedRect(r).h / img.naturalHeight) * st.zoom));
  const [cls, word] = dpi >= 300 ? ['good', 'Sharp'] : dpi >= 200 ? ['ok', 'Okay'] : ['bad', 'Soft'];
  const need = `${Math.round(r.w)} × ${Math.round(r.h)}`;
  const full = r.w * r.h > W * H * .6, target = full ? [1500, 2000] : [1200, 900];
  const small = Math.max(img.naturalWidth, img.naturalHeight) < Math.max(...target) || Math.min(img.naturalWidth, img.naturalHeight) < Math.min(...target);
  const goal = ` Print-shop guides suggest at least ${target[0]} × ${target[1]} px for ${full ? 'full-card' : 'framed'} art${small ? '; an AI upscaler can enlarge smaller pictures' : ''}.`;
  const tip = (dpi >= 300 ? 'Plenty of detail for printing.'
    : dpi >= 200 ? `Fine for casual play, slightly soft up close. For crisp prints use at least ${need} px for this layout.`
    : `This will look blurry when printed. Find a larger version (at least ${need} px for this layout), or zoom out.`) + (small ? goal : '');
  q.innerHTML = `<span class="pill ${cls}">${word} · ${dpi} dpi</span><span>Your image is ${img.naturalWidth} × ${img.naturalHeight} px. ${tip}</span>`;
}
// Card space is 300 units per inch, so the scale for a given dpi is dpi / 300.
function exportDpi() { return Math.max(300, Math.min(1200, +$('exportDpi').value || 600)); }
try { const d = localStorage.getItem('proxyforge.dpi'); if (d) $('exportDpi').value = d; } catch (e) {}
$('exportDpi').addEventListener('change', () => { try { localStorage.setItem('proxyforge.dpi', $('exportDpi').value); } catch (e) {} });
const fileBase = name => (String(name || 'card').replace(/[^\w\- ]+/g, '').trim() || 'card');
// Draws one card (the one being edited, or a print-sheet entry) to a canvas at the given dpi, with or without bleed.
function cardPng(o, art, dpi, bleed) {
  const k = dpi / 300, m = bleed ? BLEED : 0, c = document.createElement('canvas');
  c.width = Math.round((W + m * 2) * k); c.height = Math.round((H + m * 2) * k);
  const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, m * k, m * k);
  if (art.finished && bleed && !art.hasBleed) { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(mirrorBleed(art.img, k), 0, 0); return c; }
  if (art.finished) { // a finished card image: fill the card (and its bleed) edge to edge
    if (art.hasBleed && !bleed) { const iw = art.img.naturalWidth, ih = art.img.naturalHeight, bx = iw * (.125 / 2.75), by = ih * (.125 / 3.75); g.drawImage(art.img, bx, by, iw - 2 * bx, ih - 2 * by, 0, 0, W, H); return c; }
    const s0 = Math.max((W + m * 2) / art.img.naturalWidth, (H + m * 2) / art.img.naturalHeight), w = art.img.naturalWidth * s0, h = art.img.naturalHeight * s0;
    g.fillStyle = '#000'; g.fillRect(-m, -m, W + m * 2, H + m * 2); g.drawImage(art.img, (W - w) / 2, (H - h) / 2, w, h);
    return c;
  }
  render(g, { ...o, bleed: !!bleed, round: bleed ? false : o.round }, bleed, art);
  // Print shops need whatever touches the cut line to carry on to the bleed edge. Many styles only draw the card
  // itself and leave the bleed one flat color; when the bleed doesn't continue the card's edges, build it from
  // the card: render the card on its own (square corners) and extend its edges outward.
  // Checked side by side: real art already reaching the bleed is kept, only the sides that stop at the cut are extended.
  const M = Math.round(BLEED * k), seams = bleed ? bleedSeam(c, M) : [0, 0, 0, 0];
  if (seams.some(v => v > 22)) {
    const cc = document.createElement('canvas'); cc.width = Math.round(W * k); cc.height = Math.round(H * k);
    const cg = cc.getContext('2d'); cg.setTransform(k, 0, 0, k, 0, 0);
    // only the art and backgrounds: no names, rules or credits get mirrored into the bleed
    const bare = { ...o, bleed: false, round: false, noText: true, name: '', cost: '', type: '', rules: '', flavor: '', pt: '', artist: '', info: '', note: '', rarity: '', setCode: '', wear: 'none', misprint: 'none', gloss: false };
    bare.layers = (o.layers || []).filter(L => L.src === 'art' || (L.src === 'custom' && !String(L.text || '').trim()));
    render(cg, bare, false, art);
    const b = addBleed(cc), ext = document.createElement('canvas'); ext.width = c.width; ext.height = c.height;
    ext.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
    g.setTransform(1, 0, 0, 1, 0, 0);
    const strip = (x, y, w, h) => { g.clearRect(x, y, w, h); g.drawImage(ext, x, y, w, h, x, y, w, h); };
    if (seams[0] > 22) strip(0, 0, c.width, M);
    if (seams[1] > 22) strip(0, c.height - M, c.width, M);
    if (seams[2] > 22) strip(0, 0, M, c.height);
    if (seams[3] > 22) strip(c.width - M, 0, M, c.height);
  }
  return c;
}
// How different the bleed is from the card just inside the cut line, for each side [top, bottom, left, right]
// (0 = continues seamlessly).
function bleedSeam(c, M) {
  const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data;
  const px = (x, y) => (y * w + x) * 4, diff = (a, b) => Math.abs(d[a] - d[b]) + Math.abs(d[a + 1] - d[b + 1]) + Math.abs(d[a + 2] - d[b + 2]);
  const sum = [0, 0, 0, 0]; let n = 0;
  for (let t = .03; t < .97; t += .01) {
    const x = Math.round(M + (w - 2 * M) * t), y = Math.round(M + (h - 2 * M) * t), o = M >> 1, i = 6;
    sum[0] += diff(px(x, o), px(x, M + i)); sum[1] += diff(px(x, h - 1 - o), px(x, h - 1 - M - i));
    sum[2] += diff(px(o, y), px(M + i, y)); sum[3] += diff(px(w - 1 - o, y), px(w - 1 - M - i, y)); n++;
  }
  return sum.map(v => v / n);
}
// The playtest-card guidelines ask for accurate artist credit; remind (once per card) before saving without it.
function creditOk(o) {
  if ((o.artist || '').trim() || o.aiArt || st.sample || st.creditAsked === (o.name || '')) return true;
  st.creditAsked = o.name || '';
  return confirm('This card has no artist credit. Please add the artist’s name (or tick “AI-generated” and the model) under Card text.\n\nSave anyway?');
}
async function exportPng(printShop) {
  const o = readForm(), bleed = printShop === true, dpi = printShop === true ? 800 : exportDpi();
  if (!creditOk(o)) { $('artist').focus(); return; }
  await fontsReadyFor(o);
  const c = cardPng(o, { img: st.img, zoom: st.zoom, ox: st.ox, oy: st.oy }, dpi, bleed);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const filename = fileBase(o.name) + (bleed ? ' (bleed)' : '') + ` ${dpi}dpi.png`;
  await saveBlob(blob, filename, $('status'));
  if ($('status').textContent.startsWith('Saved')) $('status').textContent += ` · ${c.width} × ${c.height} px`;
}
async function saveBlob(blob, filename, status) {
  let dl = null;
  try { dl = window.claude?.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
  if (dl) {
    try { await dl.save({ filename, data: blob }); status.textContent = 'Saved ' + filename; }
    catch (e) { status.textContent = e && e.code === 'declined' ? 'Save cancelled.' : 'Saving is unavailable here. Open the downloaded copy of this page in your browser instead.'; }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  status.textContent = 'Saved ' + filename;
}

// ---------- ornament image ----------
// A small picture with a transparent background that a style can place as decoration (Irezumi draws it on
// black cards instead of its own masks). Kept in this browser, shrunk to 600 px, so it survives a reload; it
// never leaves the machine. ornHalo is the same shape in cream, drawn a little larger behind it.
function setOrnament(img) {
  st.orn = img; st.ornHalo = null;
  if (img) {
    const k = Math.min(1, 600 / Math.max(img.width, img.height)), w = Math.round(img.width * k), h = Math.round(img.height * k);
    const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
    const halo = document.createElement('canvas'); halo.width = w; halo.height = h; const hg = halo.getContext('2d');
    hg.drawImage(c, 0, 0); hg.globalCompositeOperation = 'source-in'; hg.fillStyle = '#efe4cc'; hg.fillRect(0, 0, w, h);
    st.orn = c; st.ornHalo = halo;
    try { localStorage.setItem('pf-ornament', c.toDataURL('image/png')); } catch (e) { /* too big for storage: it still works until reload */ }
  } else { try { localStorage.removeItem('pf-ornament'); } catch (e) {} }
  draw();
}
function loadOrnament(file) {
  if (!file || !file.type.startsWith('image/')) return;
  loadBlobImage(file).then(setOrnament).catch(() => {});
}
// Draw the ornament centred on (cx, cy), about 2.3r wide (the size of a blossom of radius r), with its cream
// halo behind it.
function drawOrnament(g, cx, cy, r, rot) {
  const o = st.orn, w = r * 2.3, h = w * o.height / o.width, t = Math.max(2, r * .06);
  g.save(); g.translate(cx, cy); g.rotate(rot);
  for (const [dx, dy] of [[-t, 0], [t, 0], [0, -t], [0, t], [-t * .7, -t * .7], [t * .7, -t * .7], [-t * .7, t * .7], [t * .7, t * .7]]) g.drawImage(st.ornHalo, -w / 2 + dx, -h / 2 + dy, w, h);
  g.drawImage(o, -w / 2, -h / 2, w, h);
  g.restore();
}
// A seamless scale texture for the dragon frame, kept in this browser (shrunk to 1024 px) like the ornament.
function setScaleTex(img) {
  st.scaleTex = null;
  if (img) {
    const k = Math.min(1, 1024 / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    st.scaleTex = c;
    try { localStorage.setItem('pf-scaletex', c.toDataURL('image/jpeg', .9)); } catch (e) { /* too big for storage: it still works until reload */ }
  } else { try { localStorage.removeItem('pf-scaletex'); } catch (e) {} }
  draw();
}
// ---------- image input ----------
function loadFile(file) {
  if (!file || !file.type.startsWith('image/')) { $('status').textContent = 'That file isn’t an image. Try a JPG, PNG or WebP.'; return; }
  loadBlobImage(file).then(img => {
    st.prev = { img: st.img, blob: st.blob, zoom: st.zoom, ox: st.ox, oy: st.oy, sample: st.sample };
    checkFinishedCard(img, file);
    st.img = img; st.blob = file; st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1;
    useOwnArt(true);
    if (st.sample && $('artist').value === 'Sample art') $('artist').value = '';
    st.sample = false; $('status').textContent = ''; setCredit(null); st.edits++; draw();
    if (typeof libAdd === 'function') libAdd(file, file.name, '');
  }, () => { $('status').textContent = 'Couldn’t read that image.'; });
}
// A finished card is 63 × 88 mm (ratio ≈ 0.716). If a new image has that shape, it's probably
// a complete card, and running it through the editor would put a second border around it.
function borderInfo(img) {
  const c = document.createElement('canvas'); c.width = 100; c.height = 140;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, 100, 140);
  const d = g.getImageData(0, 0, 100, 140).data, lum = [];
  for (let y = 0; y < 140; y++) for (let x = 0; x < 100; x++) {
    const edge = x < 3 || x >= 97 || y < 3 || y >= 137, corner = (x < 9 || x >= 91) && (y < 9 || y >= 131);
    if (!edge || corner) continue;
    const i = (y * 100 + x) * 4; if (d[i + 3] < 128) continue;
    lum.push(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
  }
  const mean = lum.reduce((a, b) => a + b, 0) / lum.length;
  const sd = Math.sqrt(lum.reduce((a, b) => a + (b - mean) ** 2, 0) / lum.length);
  return { uniform: sd < 28, mean };
}
function checkFinishedCard(img, file) {
  const ratio = img.naturalWidth / img.naturalHeight, box = $('cardNotice');
  st.pendingFinished = null;
  if (Math.abs(ratio - 63 / 88) > 0.03) { box.hidden = true; return; }
  const b = borderInfo(img);
  const tone = b.mean < 70 ? 'black' : b.mean > 190 ? 'white' : 'solid';
  $('cardNoticeText').textContent = b.uniform
    ? `This looks like a finished card: it's card-shaped and already has a ${tone} border. Using it here would add a second border.`
    : `This image is card-shaped. If it's already a finished card (for example a borderless one), using it here would add a border around it.`;
  st.pendingFinished = file; box.hidden = false;
}
$('useAsIs').onclick = async () => {
  const file = st.pendingFinished; if (!file) return;
  $('cardNotice').hidden = true; st.pendingFinished = null;
  if (st.prev) { Object.assign(st, st.prev); $('zoom').value = st.zoom; }
  await addFinished([file]); draw();
  document.querySelector('.sheet').scrollIntoView({ behavior: 'smooth', block: 'start' });
};
$('useAsArt').onclick = () => { $('cardNotice').hidden = true; st.pendingFinished = null; };
$('pick').onclick = () => $('file').click();
$('file').onchange = e => { loadFile(e.target.files[0]); e.target.value = ''; };
const drop = $('drop');
['dragenter', 'dragover'].forEach(t => document.addEventListener(t, e => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(t => document.addEventListener(t, e => { e.preventDefault(); if (t === 'drop' || !e.relatedTarget) drop.classList.remove('over'); }));
document.addEventListener('drop', e => { const f = e.dataTransfer?.files?.[0]; if (f) loadFile(f); });
document.addEventListener('paste', e => {
  const item = [...(e.clipboardData?.items || [])].find(i => i.type.startsWith('image/'));
  if (item) { e.preventDefault(); loadFile(item.getAsFile()); }
});

// pan & zoom on the card
// One pointer drags the art; two pointers (fingers) pinch to zoom and move together.
// In the custom layout, a pointer that starts on a layer moves, resizes or (pinch/scroll) scales that layer instead.
let drag = null, hit = null;
const pts = new Map();
const pinchState = () => {
  const [a, b] = [...pts.values()];
  return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
};
const layerById = id => st.layers.find(l => l.id === id);
const boundOf = id => st.layerBounds.find(b => b.id === id);
const unitsPerPx = () => W / canvas.getBoundingClientRect().width;
function cardPoint(e) { const r = canvas.getBoundingClientRect(), k = W / r.width; return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k }; }
function toLocal(p, b) {
  const a = -b.rot * Math.PI / 180, dx = p.x - b.cx, dy = p.y - b.cy;
  return { x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a) };
}
function hitLayer(p) {
  if ($('layout').value !== 'custom') return null;
  const tol = 14 * unitsPerPx(), B = st.layerBounds;
  const sb = boundOf(st.sel);
  if (sb) {
    const l = toLocal(p, sb);
    if (sb.resizeW && Math.hypot(l.x - sb.w / 2, l.y) < tol) return { id: sb.id, mode: 'w' };
    if (sb.resizeH && Math.hypot(l.x, l.y - sb.h / 2) < tol) return { id: sb.id, mode: 'h' };
  }
  for (let i = B.length - 1; i >= 0; i--) {
    const b = B[i], l = toLocal(p, b);
    if (Math.abs(l.x) <= b.w / 2 + 6 && Math.abs(l.y) <= b.h / 2 + 6) {
      // inside an art window you pan the picture; grab its edge to move the window
      if (b.art && Math.abs(l.x) < b.w / 2 - tol && Math.abs(l.y) < b.h / 2 - tol) continue;
      return { id: b.id, mode: 'move' };
    }
  }
  return null;
}
const startGesture = () => {
  const L = hit && layerById(hit.id);
  if (pts.size >= 2) {
    const p = pinchState();
    if (L) { hit.mode = 'move'; drag = { ...p, pinch: true, layer: L.id, size0: +L.size }; }
    else drag = { ...p, pinch: true, zoom: st.zoom, ox: st.ox, oy: st.oy };
  } else if (pts.size === 1) {
    const [p] = pts.values();
    if (L) {
      const b = boundOf(L.id);
      drag = { x: p.x, y: p.y, layer: L.id, mode: hit.mode, lx: +L.x, ly: +L.y, lw: +L.w, lh: +L.h || (b ? b.h : 100), rot: +L.rot || 0, cxOff: b ? b.cx - L.x : L.w / 2 };
    } else drag = { x: p.x, y: p.y, ox: st.ox, oy: st.oy };
  } else drag = null;
};
canvas.addEventListener('pointerdown', e => {
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pts.size === 1) { hit = hitLayer(cardPoint(e)); if (hit && hit.id !== st.sel) selectLayer(hit.id); }
  canvas.setPointerCapture(e.pointerId); canvas.classList.add('dragging');
  startGesture();
});
canvas.addEventListener('pointermove', e => {
  if (!drag) { // hover cursor for mouse users
    const h = e.pointerType === 'mouse' ? hitLayer(cardPoint(e)) : null;
    canvas.style.cursor = !h ? '' : h.mode === 'w' ? 'ew-resize' : h.mode === 'h' ? 'ns-resize' : 'move';
    return;
  }
  if (!pts.has(e.pointerId)) return;
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const k = W / canvas.getBoundingClientRect().width;
  if (drag.layer) {
    const L = layerById(drag.layer); if (!L) return;
    if (drag.pinch && pts.size >= 2) {
      L.size = Math.round(Math.min(300, Math.max(6, drag.size0 * pinchState().d / drag.d)));
    } else {
      const dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k, a = drag.rot * Math.PI / 180;
      if (drag.mode === 'move') {
        L.x = Math.round(drag.lx + dx); L.y = Math.round(drag.ly + dy);
        st.snapped = Math.abs(L.x + drag.cxOff - W / 2) < 8;
        if (st.snapped) L.x = Math.round(W / 2 - drag.cxOff);
      } else if (drag.mode === 'w') L.w = Math.max(40, Math.round(drag.lw + dx * Math.cos(a) + dy * Math.sin(a)));
      else L.h = Math.max(30, Math.round(drag.lh - dx * Math.sin(a) + dy * Math.cos(a)));
    }
    syncEditor(); draw(); return;
  }
  if (drag.pinch && pts.size >= 2) {
    const p = pinchState();
    st.zoom = Math.min(4, Math.max(.3, drag.zoom * p.d / drag.d));
    $('zoom').value = st.zoom;
    panArt((p.x - drag.x) * k, (p.y - drag.y) * k);
  } else {
    panArt((e.clientX - drag.x) * k, (e.clientY - drag.y) * k);
  }
  draw();
});
// On a sideways battle the art is drawn in the turned frame, so a drag on screen turns with it.
function panArt(dx, dy) {
  if (isLandscape(readForm())) { st.ox = drag.ox - dy; st.oy = drag.oy + dx; }
  else { st.ox = drag.ox + dx; st.oy = drag.oy + dy; }
}
const endDrag = e => {
  pts.delete(e.pointerId);
  if (!pts.size) { if (drag && drag.layer) saveDraft(); hit = null; st.snapped = false; }
  startGesture(); // lifting one finger of a pinch carries on as a drag
  if (!drag) canvas.classList.remove('dragging');
  draw();
};
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerup', () => { if ($('misprint').value !== 'none') setTimeout(draw, 0); });
canvas.addEventListener('wheel', e => {
  e.preventDefault();
  const h = hitLayer(cardPoint(e)), L = h && layerById(h.id);
  if (L) {
    L.size = Math.round(Math.min(300, Math.max(6, L.size * (e.deltaY < 0 ? 1.06 : 1 / 1.06))));
    if (L.id !== st.sel) selectLayer(L.id); else syncEditor();
    draw(); saveDraft(); return;
  }
  st.zoom = Math.min(4, Math.max(.3, st.zoom * (e.deltaY < 0 ? 1.06 : 1 / 1.06)));
  $('zoom').value = st.zoom; draw();
}, { passive: false });
$('zoom').oninput = e => { st.zoom = +e.target.value; draw(); };
$('guides').onchange = draw;
$('safeGuides').onchange = () => { try { localStorage.setItem('proxyforge.safeGuides', $('safeGuides').checked ? '1' : ''); } catch (e) {} draw(); };
try { if (localStorage.getItem('proxyforge.safeGuides')) $('safeGuides').checked = true; } catch (e) {}
$('artFit').onchange = () => draw();
$('cutBg').onclick = () => {
  if (!st.img || st.sample) { $('status').textContent = 'Add your own picture first, then remove its background.'; return; }
  const c = cutPlainBackground(st.img);
  if (!c) { $('status').textContent = 'This picture’s edges aren’t a plain white, grey or checkerboard background, so there’s nothing to cut away.'; return; }
  c.toBlob(async blob => {
    if (!blob) return;
    try {
      const img = await loadBlobImage(blob);
      st.prev = { img: st.img, blob: st.blob, zoom: st.zoom, ox: st.ox, oy: st.oy, sample: st.sample };
      img.cutOut = true; st.img = img; st.blob = blob; st.edits++;
      $('status').textContent = 'Background removed. The card’s color now shows behind the picture.'; draw();
    } catch (e) {}
  }, 'image/png');
};
// The backdrop belongs to the picture it sits behind: a copy of the picture carries it, so cards already on the
// print sheet keep theirs until they're updated.
async function withBackdrop(bd, blob) {
  try {
    const img = st.blob ? await loadBlobImage(st.blob) : await loadImage(st.img.src);
    st.prev = { img: st.img, blob: st.blob, zoom: st.zoom, ox: st.ox, oy: st.oy, sample: st.sample };
    img.cutOut = st.img.cutOut; if (bd) { img.backdrop = bd; img.backdropBlob = blob; }
    st.img = img; st.edits++;
    $('status').textContent = bd ? 'Backdrop added. It shows wherever the picture is see-through.' : 'Backdrop removed.'; draw();
  } catch (e) {}
}
$('bdPick').onclick = () => {
  if (!st.img || st.sample) { $('status').textContent = 'Add your own picture first, then a backdrop to go behind it.'; return; }
  if (st.img.backdrop) withBackdrop(null); else $('bdFile').click();
};
$('bdFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f || !st.img) return;
  try { await withBackdrop(await loadBlobImage(f), f); } catch (err) { $('status').textContent = 'Couldn’t open that picture.'; }
};
$('resetArt').onclick = () => { st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1; draw(); };
$('save').onclick = () => exportPng(false);
$('setCode').addEventListener('input', () => { $('setCodeHint').textContent = 'Uses the symbol from Scryfall instead of your own. Clear it to use your own symbol.'; });
const syncAi = () => { $('aiModel').disabled = !$('aiArt').checked; };
$('aiArt').addEventListener('input', syncAi); syncAi();
$('saveBleed').onclick = () => exportPng(true);
// ---------- custom layout editor ----------
const LPROPS = {
  src: 's', text: 's', font: 's', size: 'n', color: 's', align: 's', w: 'n', h: 'n', rot: 'n', ls: 'n', lh: 'n',
  upper: 'b', vert: 'b', fit: 'b', italic: 'b', effect: 's', effColor: 's', effSize: 'n',
  bg: 's', bgColor: 's', bgOp: 'n', pad: 'n', rad: 'n', bdW: 'n', bdColor: 's', pip: 's', pipColor: 's', kw: 's', kwColor: 's'
};
const optionsHtml = map => Object.entries(map).map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
$('L-src').innerHTML = optionsHtml(SRC_LABEL);
$('newSrc').innerHTML = optionsHtml(SRC_LABEL);
const FONT_GROUPS = ['Classic', 'Fantasy', 'Horror', 'Display', 'Comic', 'Sci-fi & retro', 'Handwritten'];
function fontOptions(sel, valueOf) { // fills a <select> with every font, grouped
  sel.textContent = '';
  for (const grp of FONT_GROUPS) {
    const og = document.createElement('optgroup'); og.label = grp;
    for (const [k, f] of Object.entries(FONTS)) if (f.g === grp) { const o = document.createElement('option'); o.value = valueOf(k, f); o.textContent = f.label; og.append(o); }
    if (og.children.length) sel.append(og);
  }
}
const famOf = f => f.f.match(/"([^"]+)"/)[1];
fontOptions($('L-font'), k => k);
fontOptions($('titleFont'), (k, f) => famOf(f));
function updateLook() {
  if (typeof updateFxUI === 'function') try { updateFxUI(); } catch (e) {}
  const custom = $('layout').value === 'custom';
  $('customSet').hidden = !custom;
  document.querySelectorAll('.fixedOnly').forEach(el => { el.hidden = custom; });
  if (custom && !st.layers.length && !st.blank) applyPreset('clean', true);
  renderLayerList(); syncEditor();
}
function renderLayerList() {
  const box = $('layerList'); box.textContent = '';
  const o = { ...readFormText() };
  for (const L of st.layers) {
    const b = document.createElement('button'); b.type = 'button';
    const t = layerText(L, o);
    b.textContent = L.src === 'custom' ? `“${(L.text || '').slice(0, 22) || 'empty'}”` : SRC_LABEL[L.src] + (t || L.src === 'art' ? '' : ' (empty)');
    b.setAttribute('aria-pressed', L.id === st.sel ? 'true' : 'false');
    b.onclick = () => selectLayer(L.id);
    box.append(b);
  }
}
function readFormText() { const o = { rarity: $('rarity').value }; for (const k of TEXT_KEYS) o[k] = $(k).value; return o; }
function syncEditor() {
  const L = layerById(st.sel);
  $('layerEd').hidden = !L || $('layout').value !== 'custom';
  if (!L) return;
  for (const [k, t] of Object.entries(LPROPS)) {
    const el = $('L-' + k); if (document.activeElement === el && t !== 'b') continue;
    if (t === 'b') el.checked = !!L[k]; else el.value = L[k];
  }
  $('L-textWrap').hidden = L.src !== 'custom';
  try { syncDesignColors(); } catch (e) {}
}
function selectLayer(id) { st.sel = id; renderLayerList(); syncEditor(); draw(); }
function layersChanged() { renderLayerList(); syncEditor(); draw(); saveDraft(); if (typeof syncDesignColors === 'function') syncDesignColors(); }
function applyPreset(name, quiet) {
  st.blank = false;
  st.layers = (PRESETS[name] || PRESETS.clean)().map(l => ({ ...LDEF, ...l, id: newLid() }));
  st.sel = st.layers.find(l => l.src === 'name')?.id || st.layers[0].id;
  if (!quiet) layersChanged();
}
for (const [k, t] of Object.entries(LPROPS)) {
  $('L-' + k).addEventListener('input', e => {
    const L = layerById(st.sel); if (!L) return;
    L[k] = t === 'b' ? e.target.checked : t === 'n' ? +e.target.value : e.target.value;
    if (k === 'src' && L.src === 'custom' && !L.text) L.text = 'Your text';
    if (k === 'bg' && /sticker|barcode|price|burst/.test(L.bg) && (L.bgColor === '#000000' || +L.bgOp < .6)) {
      Object.assign(L, { bgColor: L.bg === 'price' ? '#f6c64a' : L.bg === 'burst' ? '#ffd93b' : '#efe9dc', bgOp: 1, color: '#151515', effect: 'none', rad: Math.min(+L.rad || 0, 6) });
      syncEditor();
    }
    if (k === 'src' || k === 'text') { renderLayerList(); syncEditor(); }
    draw(); saveDraft();
  });
}
$('applyPreset').onclick = () => applyPreset($('preset').value);
$('addLayer').onclick = () => {
  const src = $('newSrc').value;
  const L = { ...LDEF, id: newLid(), src, x: 100, y: 420, w: 550, size: src === 'cost' ? 40 : 44, text: src === 'custom' ? 'Your text' : '', font: src === 'rules' || src === 'flavor' || src === 'rulesflavor' ? 'crimson' : 'spectral' };
  st.layers.push(L); st.sel = L.id; layersChanged();
};
$('dupLayer').onclick = () => {
  const L = layerById(st.sel); if (!L) return;
  const c = { ...L, id: newLid(), x: L.x + 20, y: L.y + 20 };
  st.layers.splice(st.layers.indexOf(L) + 1, 0, c); st.sel = c.id; layersChanged();
};
const moveLayer = dir => {
  const i = st.layers.findIndex(l => l.id === st.sel), j = i + dir;
  if (i < 0 || j < 0 || j >= st.layers.length) return;
  [st.layers[i], st.layers[j]] = [st.layers[j], st.layers[i]]; layersChanged();
};
$('upLayer').onclick = () => moveLayer(1);
$('downLayer').onclick = () => moveLayer(-1);
$('centerLayer').onclick = () => {
  const L = layerById(st.sel), b = boundOf(st.sel); if (!L) return;
  L.x = Math.round(W / 2 - (b ? b.w : L.w) / 2); layersChanged();
};
$('delLayer').onclick = () => {
  const i = st.layers.findIndex(l => l.id === st.sel); if (i < 0) return;
  st.layers.splice(i, 1);
  st.sel = st.layers.length ? st.layers[Math.min(i, st.layers.length - 1)].id : null; layersChanged();
};
$('layout').addEventListener('input', () => { st.blank = false; updateLook(); });
// Typing the type line is what tells the tool whether the number in the corner is a power and a toughness,
// a loyalty or a defense, so the label follows it as it is typed.
$('type').addEventListener('input', syncNumberField);
for (const k of [...TEXT_KEYS, 'rarity']) $(k).addEventListener('input', renderLayerList);

$('clear').onclick = () => { // a completely blank template: no text, layers, border, art or effects
  writeForm({ ...Object.fromEntries(TEXT_KEYS.map(k => [k, ''])), layout: 'custom', border: 'none', round: false, bleed: false, rarity: '', setCode: '',
    artFx: 'none', wear: 'none', misprint: 'none', gloss: false, aiArt: false, aiModel: '', layers: [] });
  st.sel = null; st.img = null; st.blob = null; st.sample = false; st.editingId = null;
  st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1;
  saveDraft(); updateSheetButtons(); renderSheet(); draw(); $('name').focus();
};

// ---------- print sheet ----------
const sheet = [];
const sheetStatus = () => $('status');
const idb = (() => {
  let p;
  const open = () => p || (p = new Promise((res, rej) => {
    const r = indexedDB.open('proxyforge', 3);
    r.onupgradeneeded = () => {
      const db = r.result;
      if (!db.objectStoreNames.contains('cards')) db.createObjectStore('cards', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('art')) db.createObjectStore('art', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('api')) db.createObjectStore('api', { keyPath: 'k' });
    };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn, store = 'cards') => {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction(store, mode), req = fn(t.objectStore(store));
      t.oncomplete = () => res(req && req.result); t.onerror = () => rej(t.error);
    });
  };
  return {
    all: () => tx('readonly', s => s.getAll()), put: v => tx('readwrite', s => s.put(v)), del: id => tx('readwrite', s => s.delete(id)),
    artAll: () => tx('readonly', s => s.getAll(), 'art'), artPut: v => tx('readwrite', s => s.put(v), 'art'), artDel: id => tx('readwrite', s => s.delete(id), 'art'),
    apiGet: k => tx('readonly', s => s.get(k), 'api'), apiPut: v => tx('readwrite', s => s.put(v), 'api'),
    apiAll: () => tx('readonly', s => s.getAll(), 'api'), apiDel: k => tx('readwrite', s => s.delete(k), 'api'),
  };
})();
function persist(e) {
  const { img, thumb, backImg, ...rest } = e;
  // a cut-out's flag and its backdrop live on the picture, which isn't stored, so they're saved alongside it
  idb.put({ ...rest, cutOut: !!(img && img.cutOut), bdBlob: (img && img.backdropBlob) || null }).catch(() => {});
}
const newId = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function cardCanvas(e, res) {
  const c = document.createElement('canvas'); c.width = Math.round(W * res); c.height = Math.round(H * res);
  const g = c.getContext('2d'); g.setTransform(res, 0, 0, res, 0, 0);
  if (e.kind === 'made') {
    render(g, { ...e.form, round: false }, false, { img: e.img, zoom: e.zoom, ox: e.ox, oy: e.oy });
  } else {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    if (e.hasBleed) { // trim the bleed: the card is the middle 2.5 x 3.5 in of the 2.75 x 3.75 in image
      const iw = e.img.naturalWidth, ih = e.img.naturalHeight, bx = iw * (.125 / 2.75), by = ih * (.125 / 3.75);
      g.drawImage(e.img, bx, by, iw - 2 * bx, ih - 2 * by, 0, 0, W, H);
    } else {
      const s = Math.max(W / e.img.naturalWidth, H / e.img.naturalHeight), w = e.img.naturalWidth * s, h = e.img.naturalHeight * s;
      g.drawImage(e.img, (W - w) / 2, (H - h) / 2, w, h);
    }
  }
  return c;
}
function makeThumb(e) { e.thumb = cardCanvas(e, 0.4).toDataURL('image/jpeg', 0.85); }

function updateSheetButtons() {
  const editing = st.editingId && sheet.some(e => e.id === st.editingId);
  if (!editing) st.editingId = null;
  $('addSheet').textContent = editing ? 'Update card on sheet' : 'Add to print sheet';
  $('addNew').hidden = !editing;
}
async function addCurrent(asNew) {
  if (!st.img) { sheetStatus().textContent = 'Add some art first.'; return; }
  const form = readForm();
  let e = !asNew && st.editingId ? sheet.find(x => x.id === st.editingId) : null;
  const updating = !!e;
  if (e) {
    Object.assign(e, { form, img: st.img, blob: st.blob || null, zoom: st.zoom, ox: st.ox, oy: st.oy });
  } else {
    e = { id: newId(), kind: 'made', form, img: st.img, blob: st.blob || null, zoom: st.zoom, ox: st.ox, oy: st.oy, copies: 1, order: Date.now() };
    sheet.push(e);
  }
  await fontsReadyFor(form);
  makeThumb(e); persist(e);
  st.editingId = e.id;
  sheetStatus().textContent = `${updating ? 'Updated' : 'Added'} “${form.name || 'Untitled'}” on the print sheet.`;
  updateSheetButtons(); renderSheet();
}
function loadImage(src) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
}
async function loadBlobImage(blob) {
  const url = URL.createObjectURL(blob);
  try { return await loadImage(url); } finally { URL.revokeObjectURL(url); }
}
async function addFinished(files) {
  let n = 0, bled = 0;
  for (const f of files) {
    if (!f.type.startsWith('image/')) continue;
    try {
      const img = await loadBlobImage(f);
      // a print-shop render has an extra 1/8" all round: 2.75 x 3.75 in instead of 2.5 x 3.5
      const ratio = img.naturalWidth / img.naturalHeight, hasBleed = Math.abs(ratio - 2.75 / 3.75) < .006;
      if (hasBleed) bled++;
      const e = { id: newId(), kind: 'image', form: { name: f.name.replace(/\.[^.]+$/, '').replace(/\s*\(bleed\).*$/i, '') }, img, blob: f, zoom: 1, ox: 0, oy: 0, copies: 1, order: Date.now() + n, hasBleed };
      makeThumb(e); sheet.push(e); persist(e); n++;
    } catch (err) {}
  }
  sheetStatus().textContent = n ? `Added ${n} card image${n > 1 ? 's' : ''} to the print sheet.` + (bled ? ` ${bled} had a ⅛″ bleed edge; it's trimmed off for printing at home and kept for print-shop zips.` : '') : 'None of those files could be read as images.';
  renderSheet();
}
function editEntry(id) {
  const e = sheet.find(x => x.id === id); if (!e || e.kind !== 'made') return;
  writeForm(e.form);
  Object.assign(st, { img: e.img, blob: e.blob, zoom: e.zoom, ox: e.ox, oy: e.oy, sample: false, editingId: id });
  $('zoom').value = e.zoom; saveDraft(); updateSheetButtons(); renderSheet(); draw();
  sheetStatus().textContent = `Editing “${e.form.name || 'Untitled'}”. Press Update card on sheet when you're done.`;
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function removeEntry(id) {
  const i = sheet.findIndex(x => x.id === id); if (i < 0) return;
  sheet.splice(i, 1); idb.del(id).catch(() => {});
  if (st.editingId === id) st.editingId = null;
  updateSheetButtons(); renderSheet();
}
function renderSheet() {
  const list = $('thumbs'); list.textContent = '';
  const total = sheet.reduce((s, e) => s + e.copies, 0);
  for (const e of sheet) {
    const li = document.createElement('li'); li.className = 'thumb' + (e.id === st.editingId ? ' editing' : '');
    const pic = document.createElement('div'); pic.className = 'pic';
    const im = document.createElement('img'); im.src = e.thumb; im.alt = e.form.name || 'Card'; pic.append(im);
    if (e.kind === 'image') { const t = document.createElement('span'); t.className = 'tag'; t.textContent = 'Image'; pic.append(t); }
    const name = document.createElement('div'); name.className = 'name'; name.textContent = e.form.name || 'Untitled';
    const ctl = document.createElement('div'); ctl.className = 'ctl';
    const n = document.createElement('input'); n.type = 'number'; n.min = 1; n.max = 99; n.value = e.copies; n.id = 'copies-' + e.id;
    n.setAttribute('aria-label', 'Copies of ' + (e.form.name || 'card')); n.title = 'Copies';
    n.oninput = () => { const v = Math.max(1, Math.min(99, parseInt(n.value) || 1)); e.copies = v; persist(e); updateCount(); };
    const times = document.createElement('span'); times.className = 'hint'; times.textContent = 'Copies';
    ctl.append(times, n);
    const bk = document.createElement('select'); bk.id = 'back-' + e.id; bk.title = 'Card back for this card (print-shop zip)'; bk.setAttribute('aria-label', 'Card back for ' + (e.form.name || 'card'));
    for (const [v, t] of [['', 'Sheet’s back'], ['plain', 'Plain back'], ['image', e.backImg ? 'Own back ✓' : 'Own back…'], ['none', 'No back']]) bk.add(new Option(t, v));
    bk.value = e.back || '';
    bk.onchange = () => { if (bk.value === 'image') { pickEntryBack(e); return; } e.back = bk.value; persist(e); };
    ctl.append(bk);
    if (e.kind === 'made') { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Edit'; b.onclick = () => editEntry(e.id); ctl.append(b); }
    const x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.textContent = '✕'; x.title = 'Remove from sheet'; x.setAttribute('aria-label', 'Remove ' + (e.form.name || 'card') + ' from sheet'); x.onclick = () => removeEntry(e.id);
    ctl.append(x);
    li.append(pic, name, ctl); list.append(li);
  }
  $('sheetEmpty').hidden = sheet.length > 0;
  updateCount();
}
function updateCount() {
  const total = sheet.reduce((s, e) => s + e.copies, 0), pages = Math.ceil(total / 9);
  $('sheetCount').textContent = total ? `${total} card${total > 1 ? 's' : ''} · ${pages} page${pages > 1 ? 's' : ''} · 9 per page${orderFit(total)}` : 'No cards yet.';
  $('savePdf').disabled = !total; $('saveZip').disabled = !total;
}
async function saveZip() {
  const status = sheetStatus();
  if (!window.JSZip) { status.textContent = 'The zip builder didn’t load. Check your internet connection and reload the page.'; return; }
  const btn = $('saveZip'); btn.disabled = true;
  try {
    // Files are numbered in sheet order (001, 002…) so a print shop's upload keeps the order; with "one file per
    // copy" each copy is its own file, for shops that fill one slot per file. When cards have different backs,
    // each front gets a back with the same number in backs/.
    const zip = new window.JSZip(), missing = [], dpi = +$('zipDpi').value || 800, each = $('zipEach').checked;
    const total = sheet.reduce((s, e) => s + (each ? e.copies : 1), 0), pad = Math.max(3, String(total).length);
    const backKey = e => e.back === 'image' ? (e.backImg ? 'img:' + e.id : 'sheet') : e.back || 'sheet';
    const mixed = new Set(sheet.map(backKey)).size > 1, backs = new Map();
    const backFor = async e => {
      const key = backKey(e); if (backs.has(key)) return backs.get(key);
      const c = key === 'sheet' ? backPng(dpi / 300) : key === 'none' ? null : key === 'plain' ? plainBack(dpi / 300) : key === 'pf' ? proxyForgeBack(dpi / 300)
        : cardPng({}, { img: e.backImg, finished: true, hasBleed: Math.abs(e.backImg.naturalWidth / e.backImg.naturalHeight - 2.75 / 3.75) < .006 }, dpi, true);
      const blob = c ? await new Promise(r => c.toBlob(r, 'image/png')) : null; backs.set(key, blob); return blob;
    };
    let num = 0;
    for (let i = 0; i < sheet.length; i++) {
      const e = sheet[i]; status.textContent = `Rendering card ${i + 1} of ${sheet.length}…`;
      if (e.kind === 'made') { await fontsReadyFor(e.form); if (!(e.form.artist || '').trim() && !e.form.aiArt) missing.push(e.form.name || 'Untitled'); }
      const c = e.kind === 'made' ? cardPng(e.form, { img: e.img, zoom: e.zoom, ox: e.ox, oy: e.oy }, dpi, true) : cardPng({}, { img: e.img, finished: true, hasBleed: e.hasBleed }, dpi, true);
      const blob = await new Promise(r => c.toBlob(r, 'image/png'));
      const base = fileBase(e.form && e.form.name), back = mixed ? await backFor(e) : null;
      for (let k = 0; k < (each ? e.copies : 1); k++) {
        const no = String(++num).padStart(pad, '0');
        zip.file(`${no} ${base}${!each && e.copies > 1 ? ` (x${e.copies})` : ''}.png`, blob);
        if (back) zip.file(`backs/${no} back.png`, back);
      }
      await new Promise(r => setTimeout(r, 0));
    }
    if (!mixed) { const back = await backFor(sheet[0] || {}); if (back) zip.file('back.png', back); }
    status.textContent = 'Zipping…';
    const out = await zip.generateAsync({ type: 'blob' });
    await saveBlob(out, `proxy-sheet-${dpi}dpi-bleed.zip`, status);
    if (missing.length) status.textContent += ` · No artist credit on: ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? '…' : ''}`;
  } catch (err) { status.textContent = 'Couldn’t build the zip: ' + (err.message || err); }
  btn.disabled = !sheet.length;
}
$('saveZip').onclick = saveZip;
// "Print shop's order sizes": shops that price by set order sizes charge the same for any count up to the next size,
// so the card count shows the size it falls in and the free slots left.
function orderSizes() { return [...new Set(($('orderSizes').value.match(/\d+/g) || []).map(Number).filter(n => n > 0))].sort((a, b) => a - b); }
function orderFit(total) {
  const sizes = orderSizes(); if (!sizes.length) return '';
  const fit = sizes.find(n => n >= total);
  if (!fit) return ` · more than your largest order size (${sizes[sizes.length - 1]})`;
  return fit === total ? ` · exactly fills the ${fit} order size` : ` · fits the ${fit} order size, ${fit - total} free slot${fit - total > 1 ? 's' : ''}`;
}
let backTarget = null;
function pickEntryBack(e) { backTarget = e; $('entryBackFile').click(); }
$('entryBackFile').onchange = async ev => {
  const f = ev.target.files[0], e = backTarget; ev.target.value = ''; backTarget = null;
  if (e && f) {
    try { e.backImg = await loadBlobImage(f); e.backBlob = f; e.back = 'image'; persist(e); sheetStatus().textContent = `Card back for “${e.form.name || 'Untitled'}” set to “${f.name}”.`; }
    catch (err) { sheetStatus().textContent = 'That card back couldn’t be read.'; }
  }
  renderSheet();
};
$('entryBackFile').addEventListener('cancel', () => { backTarget = null; renderSheet(); }); // put the card's back menu back
for (const [id, def] of [['zipDpi', '800'], ['orderSizes', '']]) {
  try { const v = localStorage.getItem('proxyforge.' + id); if (v != null) $(id).value = v || def; } catch (e) {}
  $(id).addEventListener('change', () => { try { localStorage.setItem('proxyforge.' + id, $(id).value); } catch (e) {} });
}
try { if (localStorage.getItem('proxyforge.zipEach') === '0') $('zipEach').checked = false; } catch (e) {}
$('zipEach').addEventListener('change', () => { try { localStorage.setItem('proxyforge.zipEach', $('zipEach').checked ? '1' : '0'); } catch (e) {} });
$('orderSizes').addEventListener('input', updateCount);
// Adds a 1/8" bleed to a finished card image that has none, at the image's own resolution (its pixels are kept
// exactly; only the edge is added). Rounded corners (transparent, or on a plain background) are squared off first
// by carrying the straight border next to them into the corner. Then a card with a solid border has that border
// stretched outward; full-art cards have their edges mirrored outward, the usual print-shop trick.
function addBleed(img) {
  const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, Mx = Math.round(w * .125 / 2.5), My = Math.round(h * .125 / 3.5);
  const src = document.createElement('canvas'); src.width = w; src.height = h;
  const sg = src.getContext('2d', { willReadFrequently: true }); sg.drawImage(img, 0, 0);
  const a = sg.getImageData(0, 0, w, h).data, N = w * h;
  const rgb = new Uint8ClampedArray(N * 3);
  for (let p = 0; p < N; p++) { rgb[p * 3] = a[p * 4]; rgb[p * 3 + 1] = a[p * 4 + 1]; rgb[p * 3 + 2] = a[p * 4 + 2]; }
  const near = (p, q) => Math.abs(rgb[p * 3] - rgb[q * 3]) + Math.abs(rgb[p * 3 + 1] - rgb[q * 3 + 1]) + Math.abs(rgb[p * 3 + 2] - rgb[q * 3 + 2]);
  // corner mask: transparent pixels, or (for cards saved on a plain background) pixels matching the corner's color
  let m = new Uint8Array(N), R = Math.round(w * .02);
  for (const [cx, cy] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]]) {
    const c0 = cy * w + cx, clear = a[c0 * 4 + 3] < 250, box = Math.round(Math.min(w, h) * .12), sx = cx ? -1 : 1, sy = cy ? -1 : 1;
    const inside = q => clear ? a[q * 4 + 3] < 250 : near(q, c0) < 90;
    // only a corner if it differs from the border a little way in (otherwise the card is already square)
    const probe = (cy + sy * Math.round(box * .6)) * w + cx + sx * Math.round(box * .6);
    if (!clear && near(probe, c0) < 60) continue;
    const seen = new Uint8Array(box * box), stack = [0, 0];
    while (stack.length) {
      const y = stack.pop(), x = stack.pop(); if (x < 0 || y < 0 || x >= box || y >= box || seen[y * box + x]) continue;
      seen[y * box + x] = 1; const q = (cy + sy * y) * w + cx + sx * x;
      if (!inside(q)) continue;
      m[q] = 1; R = Math.max(R, x + 8, y + 8); stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }
  }
  for (let pass = 0; pass < 4; pass++) { // grow the mask over the curve's soft, colored edge
    const g2 = m.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x; if (!m[p]) continue; if (x) g2[p - 1] = 1; if (x < w - 1) g2[p + 1] = 1; if (y) g2[p - w] = 1; if (y < h - 1) g2[p + w] = 1; }
    m = g2;
  }
  // square the corners: copy the straight border (past the curve) along the row or column into the corner
  const out = rgb.slice();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = y * w + x; if (!m[p]) continue;
    const horiz = Math.min(y, h - 1 - y) < Math.min(x, w - 1 - x);
    const q = horiz ? y * w + (x < R ? R : x >= w - R ? w - 1 - R : x) : (y < R ? R : y >= h - R ? h - 1 - R : y) * w + x;
    out[p * 3] = rgb[q * 3]; out[p * 3 + 1] = rgb[q * 3 + 1]; out[p * 3 + 2] = rgb[q * 3 + 2];
  }
  // is there a solid border? (an even color a few pixels in, all the way round)
  const d = Math.max(2, Math.round(w * .004)), ring = [];
  for (let t = .1; t < .9; t += .02) ring.push(d * w + Math.round(w * t), (h - 1 - d) * w + Math.round(w * t), Math.round(h * t) * w + d, Math.round(h * t) * w + w - 1 - d);
  const mean = [0, 1, 2].map(c => ring.reduce((s, p) => s + out[p * 3 + c], 0) / ring.length);
  const solid = ring.reduce((s, p) => s + Math.abs(out[p * 3] - mean[0]) + Math.abs(out[p * 3 + 1] - mean[1]) + Math.abs(out[p * 3 + 2] - mean[2]), 0) / ring.length < 30;
  // A thin frame (a dark or light edge narrower than the bleed, like a worn black border): mirroring the whole
  // bleed width would pull the card face out past it, so mirror back and forth within the frame band instead.
  const lum = p => .3 * out[p * 3] + .59 * out[p * 3 + 1] + .11 * out[p * 3 + 2];
  let band = Math.max(Mx, My);
  if (!solid) {
    const edgeL = [], deepL = [], widths = [];
    for (let t = .1; t < .9; t += .02) {
      const x = Math.round(w * t), y = Math.round(h * t);
      for (const [e0, step] of [[d * w + x, w], [(h - 1 - d) * w + x, -w], [y * w + d, 1], [y * w + w - 1 - d, -1]]) {
        const e = lum(e0); edgeL.push(e); deepL.push(lum(e0 + step * (Mx - d)));
        let k = 0; while (k < Mx && Math.abs(lum(e0 + step * k) - e) < 60) k++; widths.push(k + d);
      }
    }
    const mean = a => a.reduce((s, v) => s + v, 0) / a.length, em = mean(edgeL);
    const dev = mean(edgeL.map(v => Math.abs(v - em))), apart = mean(edgeL.map((v, i) => Math.abs(v - deepL[i])));
    if (apart > 90 && dev < 50) { widths.sort((p, q) => p - q); band = Math.max(4, Math.min(band, widths[widths.length >> 1] - 2)); }
  }
  const fold = k => { k %= 2 * band; return k < band ? k : 2 * band - 1 - k; }; // distance past the edge -> distance in from it
  const OW = w + 2 * Mx, OH = h + 2 * My, res = new ImageData(OW, OH), o = res.data;
  const clampX = x => x < R ? R : x >= w - R ? w - 1 - R : x, clampY = y => y < R ? R : y >= h - R ? h - 1 - R : y;
  for (let Y = 0; Y < OH; Y++) for (let X = 0; X < OW; X++) {
    let x = X - Mx, y = Y - My, p;
    if (solid) {
      if (x >= d && y >= d && x < w - d && y < h - d) p = y * w + x;
      else { // nearest edge's line, d pixels in (past any glow on the very edge)
        const dt = y, db = h - 1 - y, dl = x, dr = w - 1 - x, mn = Math.min(dt, db, dl, dr);
        p = mn === dt ? d * w + clampX(Math.min(Math.max(x, 0), w - 1)) : mn === db ? (h - 1 - d) * w + clampX(Math.min(Math.max(x, 0), w - 1))
          : mn === dl ? clampY(Math.min(Math.max(y, 0), h - 1)) * w + d : clampY(Math.min(Math.max(y, 0), h - 1)) * w + w - 1 - d;
      }
    } else { // mirror
      if (x < 0) x = fold(-1 - x); else if (x >= w) x = w - 1 - fold(x - w);
      if (y < 0) y = fold(-1 - y); else if (y >= h) y = h - 1 - fold(y - h);
      p = y * w + x;
    }
    const q = (Y * OW + X) * 4; o[q] = out[p * 3]; o[q + 1] = out[p * 3 + 1]; o[q + 2] = out[p * 3 + 2]; o[q + 3] = 255;
  }
  const c = document.createElement('canvas'); c.width = OW; c.height = OH; c.getContext('2d').putImageData(res, 0, 0);
  return c;
}
// The same, scaled to a card at k times card units (for print-shop zips).
function mirrorBleed(img, k) {
  const b = addBleed(img), c = document.createElement('canvas'); c.width = Math.round((W + 2 * BLEED) * k); c.height = Math.round((H + 2 * BLEED) * k);
  c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return c;
}
let bleedStatus = null; // report where the button was pressed
$('pickBleed').onclick = () => { bleedStatus = sheetStatus(); $('bleedFiles').click(); };
$('pickBleed2').onclick = () => { bleedStatus = $('status'); $('bleedFiles').click(); };
$('bleedFiles').onchange = async e => {
  const files = [...e.target.files].filter(f => f.type.startsWith('image/')); e.target.value = '';
  const status = bleedStatus || sheetStatus(); if (!files.length) return;
  const out = [];
  for (let i = 0; i < files.length; i++) {
    status.textContent = `Adding bleed to ${i + 1} of ${files.length}…`;
    try {
      const img = await loadBlobImage(files[i]);
      if (Math.abs(img.naturalWidth / img.naturalHeight - 2.75 / 3.75) < .006) { out.push({ name: files[i].name, skip: true }); continue; }
      const c = addBleed(img);
      out.push({ name: fileBase(files[i].name.replace(/\.[^.]+$/, '')) + ' (bleed).png', blob: await new Promise(r => c.toBlob(r, 'image/png')) });
    } catch (err) { out.push({ name: files[i].name, bad: true }); }
  }
  const ok = out.filter(x => x.blob), skipped = out.filter(x => x.skip).length, bad = out.filter(x => x.bad).length;
  if (ok.length === 1) await saveBlob(ok[0].blob, ok[0].name, status);
  else if (ok.length > 1) {
    if (!window.JSZip) { status.textContent = 'The zip builder didn’t load. Check your connection, or add bleed to one image at a time.'; return; }
    const zip = new window.JSZip(); ok.forEach(x => zip.file(x.name, x.blob));
    await saveBlob(await zip.generateAsync({ type: 'blob' }), 'cards-with-bleed.zip', status);
  } else status.textContent = '';
  const notes = [];
  if (skipped) notes.push(`${skipped} already had a bleed edge and ${skipped > 1 ? 'were' : 'was'} skipped`);
  if (bad) notes.push(`${bad} couldn’t be read`);
  if (notes.length) status.textContent = (status.textContent ? status.textContent + ' · ' : '') + notes.join(', ') + '.';
};
// Card back for print-shop zips: a plain design, or the user's own image (kept in this browser).
let backImg = null;
function plainBack(k) {
  const m = BLEED, c = document.createElement('canvas'); c.width = Math.round((W + m * 2) * k); c.height = Math.round((H + m * 2) * k);
  const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, m * k, m * k);
  const gr = g.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, H * .7); gr.addColorStop(0, '#5b3a22'); gr.addColorStop(1, '#1e120a');
  g.fillStyle = gr; g.fillRect(-m, -m, W + m * 2, H + m * 2);
  g.strokeStyle = '#c9a25e'; g.lineWidth = 10; g.beginPath(); g.roundRect(40, 40, W - 80, H - 80, 30); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.ellipse(W / 2, H / 2, 250, 360, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#e9d3a2'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 74px ${FONTS.cinzel.f}`; g.fillText(swapLabel('PLAYTEST', readForm().label), W / 2, H / 2 - 30);
  g.font = `700 34px ${FONTS.cinzel.f}`; g.fillText('NOT FOR SALE', W / 2, H / 2 + 50);
  return c;
}
function proxyForgeBack(k) {
  const m = BLEED, c = document.createElement('canvas');
  c.width = Math.round((W + m * 2) * k); c.height = Math.round((H + m * 2) * k);
  const g = c.getContext('2d');
  g.setTransform(k, 0, 0, k, m * k, m * k);

  // Obsidian-slate radial background extending through the full bleed area
  const bg = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, H * 0.72);
  bg.addColorStop(0, '#1e273c');
  bg.addColorStop(0.55, '#0e131f');
  bg.addColorStop(1, '#06080c');
  g.fillStyle = bg;
  g.fillRect(-m, -m, W + m * 2, H + m * 2);

  // Subtle fine diagonal weave texture
  g.save();
  g.strokeStyle = 'rgba(255, 255, 255, 0.025)';
  g.lineWidth = 1.5;
  for (let i = -H; i < W + H; i += 22) {
    g.beginPath(); g.moveTo(i, -m); g.lineTo(i - H * 0.6, H + m); g.stroke();
    g.beginPath(); g.moveTo(i, -m); g.lineTo(i + H * 0.6, H + m); g.stroke();
  }
  g.restore();

  // Concentric compass / guilloche background rings
  const cx = W / 2, cy = H / 2;
  g.save();
  for (const [r, alpha, lw, dash] of [
    [325, 0.08, 1.5, []], [295, 0.14, 1.2, [6, 8]], [265, 0.11, 1.2, []],
    [225, 0.16, 2, []], [185, 0.12, 1.2, [3, 6]],
  ]) {
    g.beginPath(); g.setLineDash(dash); g.strokeStyle = `rgba(212, 175, 92, ${alpha})`; g.lineWidth = lw;
    g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  }
  g.setLineDash([]);
  g.restore();

  // Outer brushed-gold and inner hairline steel frames
  const goldGrad = g.createLinearGradient(0, 0, W, H);
  goldGrad.addColorStop(0, '#f0d38c');
  goldGrad.addColorStop(0.32, '#a77e32');
  goldGrad.addColorStop(0.55, '#e8c673');
  goldGrad.addColorStop(0.82, '#8b6625');
  goldGrad.addColorStop(1, '#d8b464');
  g.strokeStyle = goldGrad;
  g.lineWidth = 8;
  g.beginPath(); g.roundRect(42, 42, W - 84, H - 84, 30); g.stroke();

  g.strokeStyle = 'rgba(155, 178, 214, 0.42)';
  g.lineWidth = 2;
  g.beginPath(); g.roundRect(58, 58, W - 116, H - 116, 20); g.stroke();

  // Tactical corner L-brackets
  g.strokeStyle = goldGrad;
  g.lineWidth = 5;
  const bl = 54, bp = 76;
  const corners = [
    [bp, bp + bl, bp, bp, bp + bl, bp],
    [W - bp - bl, bp, W - bp, bp, W - bp, bp + bl],
    [bp, H - bp - bl, bp, H - bp, bp + bl, H - bp],
    [W - bp - bl, H - bp, W - bp, H - bp, W - bp, H - bp - bl],
  ];
  for (const [x1, y1, x2, y2, x3, y3] of corners) {
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.stroke();
  }

  // Central Forge Crest — outer metallic ring & 8-pointed compass star
  g.save();
  g.fillStyle = 'rgba(10, 14, 22, 0.85)';
  g.beginPath(); g.arc(cx, cy, 178, 0, Math.PI * 2); g.fill();
  g.strokeStyle = goldGrad; g.lineWidth = 6;
  g.beginPath(); g.arc(cx, cy, 178, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = 'rgba(155, 178, 214, 0.35)'; g.lineWidth = 2;
  g.beginPath(); g.arc(cx, cy, 162, 0, Math.PI * 2); g.stroke();

  // 8-point compass star behind anvil
  g.save();
  g.translate(cx, cy);
  g.fillStyle = 'rgba(212, 175, 92, 0.18)';
  g.strokeStyle = 'rgba(232, 198, 115, 0.55)';
  g.lineWidth = 1.6;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const outer = i % 2 === 0 ? 150 : 108;
    const inner = 28;
    g.beginPath();
    g.moveTo(Math.cos(a) * outer, Math.sin(a) * outer);
    g.lineTo(Math.cos(a + Math.PI / 8) * inner, Math.sin(a + Math.PI / 8) * inner);
    g.lineTo(Math.cos(a - Math.PI / 8) * inner, Math.sin(a - Math.PI / 8) * inner);
    g.closePath();
    g.fill(); g.stroke();
  }

  // Stylized geometric forge anvil & glowing diamond spark
  g.fillStyle = goldGrad;
  g.beginPath();
  g.moveTo(-78, -6);
  g.lineTo(76, -6);
  g.quadraticCurveTo(96, -2, 108, 14);
  g.lineTo(54, 24);
  g.quadraticCurveTo(38, 30, 38, 50);
  g.lineTo(66, 70);
  g.lineTo(66, 82);
  g.lineTo(-62, 82);
  g.lineTo(-62, 70);
  g.lineTo(-34, 50);
  g.quadraticCurveTo(-34, 30, -48, 22);
  g.lineTo(-104, 8);
  g.quadraticCurveTo(-92, -6, -78, -6);
  g.closePath();
  g.fill();

  // Crisp diamond spark floating above anvil
  const spark = g.createLinearGradient(0, -102, 0, -24);
  spark.addColorStop(0, '#fff2c2');
  spark.addColorStop(0.5, '#f0c45d');
  spark.addColorStop(1, '#9ac7ff');
  g.fillStyle = spark;
  g.beginPath();
  g.moveTo(0, -100);
  g.lineTo(28, -58);
  g.lineTo(0, -18);
  g.lineTo(-28, -58);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  g.lineWidth = 1.6;
  g.stroke();
  g.restore();

  // Five symmetrical neutral metallic dots around outer crest ring
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    const dx = cx + Math.cos(a) * 206;
    const dy = cy + Math.sin(a) * 206;
    g.fillStyle = '#0e131f';
    g.beginPath(); g.arc(dx, dy, 13, 0, Math.PI * 2); g.fill();
    g.strokeStyle = goldGrad; g.lineWidth = 2.5; g.stroke();
    g.fillStyle = '#e8c673';
    g.beginPath(); g.arc(dx, dy, 5, 0, Math.PI * 2); g.fill();
  }
  g.restore();

  // Clean engraved title & footer text
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = goldGrad;
  g.font = `700 62px ${FONTS.cinzel.f}`;
  g.fillText('PROXY FORGE', cx, 182);

  g.strokeStyle = 'rgba(212, 175, 92, 0.45)';
  g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(cx - 180, 224); g.lineTo(cx + 180, 224); g.stroke();

  g.fillStyle = 'rgba(180, 194, 218, 0.72)';
  g.font = '600 22px "IBM Plex Sans", system-ui, sans-serif';
  g.fillText('STANDARDIZED EDITION', cx, H - 222);

  g.fillStyle = goldGrad;
  g.font = `700 26px ${FONTS.cinzel.f}`;
  g.fillText('PLAYTEST • NOT FOR SALE', cx, H - 178);

  return c;
}
function backPng(k) {
  if ($('cardBack').value === 'pf') return proxyForgeBack(k);
  if ($('cardBack').value === 'plain') return plainBack(k);
  if ($('cardBack').value === 'mine' && backImg) return cardPng({}, { img: backImg, finished: true, hasBleed: Math.abs(backImg.naturalWidth / backImg.naturalHeight - 2.75 / 3.75) < .006 }, k * 300, true);
  return null;
}
$('cardBack').addEventListener('change', () => {
  try { localStorage.setItem('proxyforge.cardBack', $('cardBack').value); } catch (e) {}
  if ($('cardBack').value === 'mine' && !backImg) $('cardBackFile').click();
});
$('cardBackFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) { if (!backImg) $('cardBack').value = 'none'; return; }
  try { backImg = await loadBlobImage(f); await idb.artPut({ id: '__back', blob: f, name: f.name, added: 0 }); sheetStatus().textContent = `Card back set to “${f.name}”.`; }
  catch (err) { $('cardBack').value = 'none'; sheetStatus().textContent = 'That card back couldn’t be read.'; }
};
try { const v = localStorage.getItem('proxyforge.cardBack'); if (v) $('cardBack').value = v; } catch (e) {}
idb.artAll().then(items => { const b = items.find(x => x.id === '__back'); if (b) loadBlobImage(b.blob).then(i => { backImg = i; }); }).catch(() => {});
async function savePdf() {
  const status = sheetStatus();
  if (!window.jspdf) { status.textContent = 'The PDF builder didn’t load. Check your internet connection and reload the page.'; return; }
  const btn = $('savePdf'); btn.disabled = true; status.textContent = 'Building PDF…';
  try {
    const paper = $('paper').value, gap = +$('gap').value;
    const edgeColor = $('edgeColor').value, cornerColor = $('cornerColor').value;
    const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const marks = edgeColor !== 'none' || cornerColor !== 'none';
    const doc = new window.jspdf.jsPDF({ unit: 'in', format: paper, orientation: 'portrait', compress: true });
    const pw = doc.internal.pageSize.getWidth(), ph = doc.internal.pageSize.getHeight();
    const cw = 2.5, ch = 3.5, mx = (pw - (3 * cw + 2 * gap)) / 2, my = (ph - (3 * ch + 2 * gap)) / 2;
    const xs = [0, 1, 2].map(c => mx + c * (cw + gap)), ys = [0, 1, 2].map(r => my + r * (ch + gap));
    // Every card edge, de-duplicated (cards with no gap share their cut lines).
    const ex = [...new Set(xs.flatMap(x => [x, x + cw]).map(v => +v.toFixed(4)))];
    const ey = [...new Set(ys.flatMap(y => [y, y + ch]).map(v => +v.toFixed(4)))];
    const drawEdges = () => {
      if (edgeColor === 'none') return;
      doc.setDrawColor(...rgb(edgeColor)); doc.setLineWidth(0.008);
      const top = ys[0], bot = ys[2] + ch, left = xs[0], right = xs[2] + cw, pad = 0.04;
      for (const x of ex) { doc.line(x, 0.1, x, top - pad); doc.line(x, bot + pad, x, ph - 0.1); }
      for (const y of ey) { doc.line(0.1, y, left - pad, y); doc.line(right + pad, y, pw - 0.1, y); }
    };
    // Small + at every card corner, drawn on top of the cards so they show where to cut between them.
    const drawCorners = () => {
      if (cornerColor === 'none') return;
      const arm = 0.09;
      doc.setDrawColor(...rgb(cornerColor)); doc.setLineWidth(0.01);
      for (const x of ex) for (const y of ey) { doc.line(x - arm, y, x + arm, y); doc.line(x, y - arm, x, y + arm); }
    };
    const list = sheet.flatMap(e => Array(e.copies).fill(e));
    const done = new Map();
    for (let i = 0; i < list.length; i++) {
      const e = list[i], k = i % 9;
      if (k === 0) { if (i) doc.addPage(paper, 'portrait'); drawEdges(); }
      if (!done.has(e.id)) { if (e.kind === 'made') await fontsReadyFor(e.form); done.set(e.id, cardCanvas(e, RES).toDataURL('image/jpeg', 0.92)); }
      doc.addImage(done.get(e.id), 'JPEG', xs[k % 3], ys[(k / 3) | 0], cw, ch, e.id, 'NONE');
      if (k === 8 || i === list.length - 1) drawCorners();
      status.textContent = `Building PDF… ${i + 1} of ${list.length}`;
      await new Promise(r => setTimeout(r, 0));
    }
    const pages = Math.ceil(list.length / 9);
    await saveBlob(doc.output('blob'), `Proxy sheet (${list.length} cards, ${pages} page${pages > 1 ? 's' : ''}).pdf`, status);
  } catch (err) {
    console.error(err); status.textContent = 'Couldn’t build the PDF: ' + (err && err.message || err);
  } finally { btn.disabled = false; updateCount(); }
}
async function restoreSheet() {
  let rows = [];
  try { rows = await idb.all() || []; } catch (e) { return; }
  rows.sort((a, b) => a.order - b.order);
  for (const r of rows) {
    try {
      const img = r.blob ? await loadBlobImage(r.blob) : (st.sampleImg.complete ? st.sampleImg : await loadImage(st.sampleImg.src));
      if (r.blob) {
        img.cutOut = !!r.cutOut;
        if (r.bdBlob) { try { img.backdrop = await loadBlobImage(r.bdBlob); img.backdropBlob = r.bdBlob; } catch (err) {} }
      }
      const { cutOut, bdBlob, ...rr } = r, e = { ...rr, img };
      if (r.backBlob) { try { e.backImg = await loadBlobImage(r.backBlob); } catch (err) { e.back = ''; } } if (e.kind === 'made') await fontsReadyFor(e.form); makeThumb(e); sheet.push(e);
    } catch (err) {}
  }
  renderSheet();
}
$('addSheet').onclick = () => addCurrent(false);
$('addNew').onclick = () => addCurrent(true);
$('pickFinished').onclick = () => $('finished').click();
$('finished').onchange = e => { addFinished([...e.target.files]); e.target.value = ''; };
$('savePdf').onclick = savePdf;
for (const k of FIELDS) $(k).addEventListener('input', () => { st.edits++; draw(); saveDraft(); $('randomNote').hidden = true; });

// First visit (nothing saved yet): show a random example card in a random look.
let lastPick = '';
let RNG = Math.random, seededPick = false; // RNG becomes a seeded generator while "your card" is being made
const pick = a => a[Math.floor(RNG() * a.length)];
// A random look: layout (or a custom-layout design), border, title font, shading and symbol style. Sets st.layers.
let lastLook = '';
function randomLook() {
  let lk;
  do lk = pick([['fade'], ['panel'], ['framed'], ['console'], ...Object.keys(PRESETS).map(p => ['custom', p])]); while (lk.join() === lastLook && !seededPick);
  lastLook = lk.join();
  st.layers = [];
  if (lk[0] === 'custom') applyPreset(lk[1], true);
  const bold = lk[1] === 'comic' || lk[1] === 'poster';
  return {
    layout: lk[0],
    // full-art looks run the art to the edge (and into the bleed); only framed layouts get a solid border
    border: lk[0] === 'fade' || (lk[0] === 'custom' && RNG() < .5) ? 'none' : pick(['#0b0b0c', '#0b0b0c', '#0b0b0c', '#f3f1ec', '#a9abae', '#b8964c', 'none']),
    titleFont: RNG() < .6 ? pick(['Spectral', 'Cinzel', 'Cormorant SC', 'IM Fell English SC']) : famOf(pick(Object.values(FONTS).filter(f => f.g !== 'Handwritten' || RNG() < .3))),
    ...(RNG() < .35 ? (() => { const [a, b] = pick(FX_PAIRS); return { artFx: pick(['duotone', 'duotone', 'halftone', 'pop', 'bw', 'posterize', 'grain', 'paint']), fxDark: a, fxLight: b, fxAmt: String(Math.round((0.3 + RNG() * 0.4) * 100) / 100) }; })() : { artFx: 'none' }),
    shade: String(Math.round((0.6 + RNG() * 0.3) * 100) / 100),
    wear: RNG() < .3 ? pick(['light', 'worn', 'worn', 'beat', 'wrecked']) : 'none', wearSeed: String(Math.floor(RNG() * 1e6)),
    misprint: RNG() < .12 ? pick(['light', 'light', 'off', 'bad']) : 'none',
    pipStyle: bold ? pick(['outline', 'solid', 'glyph']) : pick(['classic', 'classic', 'flat', 'outline', 'solid', 'glyph']),
    pipColor: pick(['#ffffff', '#ffffff', '#111111', '#f2c14e', '#ff5d8f', '#4cc9f0', '#90e39a']),
  };
}
function costColor(card) {
  const colors = [...new Set(parseCost(card.cost).filter(c => 'WUBRG'.includes(c)))];
  return colors.length > 1 ? 'M' : colors[0] || (card.type.includes('Artifact') ? 'A' : 'C');
}
function randomStart() {
  let card;
  do card = pick(EXAMPLES); while (card.name === lastPick);
  lastPick = card.name;
  writeForm({ ...SAMPLE, ...card, color: costColor(card), ...randomLook() });
  st.img = st.sampleImg; st.sample = true; st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1; st.ownArt = false;
  $('randomNote').hidden = false;
  draw();
}
// Buttons (banner and the always-visible ones) start a fresh example, so stop editing any print-sheet card and save it as the draft.
const leaveSheetCard = () => { st.editingId = null; updateSheetButtons(); renderSheet(); };
$('shuffle').onclick = () => remixUnlocked();
$('useDefault').onclick = $('defaultBtn').onclick = () => {
  leaveSheetCard();
  st.layers = []; st.sel = null;
  writeForm(SAMPLE);
  st.img = st.sampleImg; st.blob = null; st.sample = true; st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1; st.ownArt = false;
  $('randomNote').hidden = true; setCredit(null); saveDraft(); draw();
};

