
// ---------- 3D Interactive Card Viewer (Pokémon-TCG-style tilt, gyro, foil & dynamic light) ----------
(() => {
  const modal = $('cardViewerModal');
  if (!modal) return;

  const FOILS = ['matte', 'traditional', 'etched', 'cosmos', 'prismatic', 'surge'];
  const LIGHTS = ['follow', 'orbit', 'drag', 'off'];
  const IMG_EXT = /\.(png|jpe?g|webp|avif)$/i;
  const BACK_NAME = /^(card[-_ ]?)?back\b/i;

  const stage = $('cvStage');
  const cardEl = $('cvCard');
  const frontWrap = $('cvFrontWrap');
  const backWrap = $('cvBackWrap');
  const frontImg = $('cvFrontImg');
  const backImg = $('cvBackImg');
  const lightOrb = $('cvLightOrb');
  const deckTitleEl = $('cvDeckTitle');
  const counterEl = $('cvCounter');
  const nameEl = $('cvCardName');
  const prevBtn = $('cvPrev');
  const nextBtn = $('cvNext');
  const searchEl = $('cvSearch');
  const gridOverlay = $('cvGridOverlay');
  const binderGrid = $('cvBinderGrid');
  const gridBtn = $('cvGridBtn');
  const dropHint = $('cvDropHint');
  const cropBtn = $('cvCropBleedBtn');
  const gyroBtn = $('cvGyroBtn');
  const backSel = $('cvBackSelect');
  const lightIntEl = $('cvLightInt');

  const cv = {
    open: false,
    source: 'current', // 'current' | 'sheet' | 'folder'
    cards: [],         // [{ name, url, isObjectUrl, hasBleed }]
    filtered: [],
    index: 0,
    folderName: 'My Proxies',
    folderBackUrl: null,
    folderBackIsObj: false,
    customBackUrl: null,
    defaultBackUrl: null,
    foil: 'prismatic',
    lightMode: 'follow',
    lightInt: 1,
    cropBleed: false,
    gridOpen: false,
    // 3D spring state
    rx: 0, ry: 0, trx: 0, try_: 0,
    flip: 0, tflip: 0,
    zoom: 1, tzoom: 1,
    pressZ: 0, tpressZ: 0,
    lx: 0.5, ly: 0.38, tlx: 0.5, tly: 0.38,
    dragLx: 0.5, dragLy: 0.32,
    orbitPhase: 0,
    // Gyro
    gyroOn: false,
    gyroBaseBeta: null,
    gyroBaseGamma: null,
    // RAF
    raf: 0,
    lastTs: 0,
    // Object URL tracking
    objUrls: new Set(),
    prevFocus: null,
  };

  try {
    const savedFoil = localStorage.getItem('pf.cv.foil');
    if (savedFoil && FOILS.includes(savedFoil)) cv.foil = savedFoil;
    const savedLight = localStorage.getItem('pf.cv.light');
    if (savedLight && LIGHTS.includes(savedLight)) cv.lightMode = savedLight;
    const savedInt = localStorage.getItem('pf.cv.lightInt');
    if (savedInt != null && !Number.isNaN(Number(savedInt))) cv.lightInt = Math.max(0, Math.min(1.5, Number(savedInt) / 100));
  } catch (e) {}

  function makeObjUrl(blob) {
    const u = URL.createObjectURL(blob);
    cv.objUrls.add(u);
    return u;
  }
  function revokeCardUrls() {
    for (const c of cv.cards) {
      if (c.isObjectUrl && cv.objUrls.has(c.url)) {
        URL.revokeObjectURL(c.url);
        cv.objUrls.delete(c.url);
      }
    }
    if (cv.folderBackIsObj && cv.folderBackUrl && cv.objUrls.has(cv.folderBackUrl)) {
      URL.revokeObjectURL(cv.folderBackUrl);
      cv.objUrls.delete(cv.folderBackUrl);
    }
    cv.folderBackUrl = null;
    cv.folderBackIsObj = false;
  }

  function ensureDefaultBack() {
    if (!cv.defaultBackUrl) {
      try {
        cv.defaultBackUrl = proxyForgeBack(2).toDataURL('image/png');
      } catch (e) {
        cv.defaultBackUrl = '';
      }
    }
    return cv.defaultBackUrl;
  }

  function resolveBackUrl() {
    const mode = backSel.value;
    if (mode === 'custom' && cv.customBackUrl) return { url: cv.customBackUrl, cropBleed: cv.cropBleed };
    if (mode === 'pf') return { url: ensureDefaultBack(), cropBleed: true };
    // Auto: folder back -> sheet cardBack -> standardized Proxy Forge default back
    if (cv.source === 'folder' && cv.folderBackUrl) return { url: cv.folderBackUrl, cropBleed: cv.cropBleed };
    if ($('cardBack').value === 'mine' && typeof backImg !== 'undefined' && backImg) {
      try {
        return { url: backPng(2).toDataURL('image/png'), cropBleed: true };
      } catch (e) {}
    }
    if ($('cardBack').value === 'plain') {
      try {
        return { url: plainBack(2).toDataURL('image/png'), cropBleed: true };
      } catch (e) {}
    }
    return { url: ensureDefaultBack(), cropBleed: true };
  }

  function applyBack() {
    const b = resolveBackUrl();
    if (backImg.getAttribute('src') !== b.url) backImg.src = b.url;
    backWrap.classList.toggle('cv-crop-bleed', !!b.cropBleed);
  }

  function naturalSortKey(name) {
    const base = String(name || '').replace(/\.[^.]+$/, '');
    const m = base.match(/^(T?)(\d+)/i);
    if (m) return [m[1] ? 1 : 0, Number(m[2]), base.toLowerCase()];
    return [2, Number.MAX_SAFE_INTEGER, base.toLowerCase()];
  }
  function compareCardFiles(a, b) {
    const ka = naturalSortKey(a.name), kb = naturalSortKey(b.name);
    if (ka[0] !== kb[0]) return ka[0] - kb[0];
    if (ka[1] !== kb[1]) return ka[1] - kb[1];
    return ka[2].localeCompare(kb[2]);
  }
  function cleanCardLabel(filename) {
    return String(filename || '')
      .replace(/\.[^.]+$/, '')
      .replace(/^T?\d+[ab]?[\s_-]+/i, '')
      .replace(/_/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim() || filename;
  }

  function applyFilter() {
    const q = (searchEl.value || '').trim().toLowerCase();
    cv.filtered = q ? cv.cards.filter(c => c.name.toLowerCase().includes(q)) : cv.cards.slice();
    if (!cv.filtered.length) {
      cv.index = 0;
    } else if (cv.index >= cv.filtered.length) {
      cv.index = cv.filtered.length - 1;
    }
    renderActiveCard();
    if (cv.gridOpen) renderGrid();
  }

  function renderActiveCard() {
    const list = cv.filtered;
    const total = list.length;
    const cur = list[cv.index];
    counterEl.textContent = total ? `${cv.index + 1} / ${total}` : '0 / 0';
    prevBtn.hidden = total <= 1;
    nextBtn.hidden = total <= 1;
    searchEl.hidden = cv.cards.length <= 1;
    deckTitleEl.textContent = cv.source === 'folder' ? cv.folderName : (cv.source === 'sheet' ? 'Print Sheet' : 'Current Card');
    if (cur) {
      if (frontImg.getAttribute('src') !== cur.url) frontImg.src = cur.url;
      nameEl.textContent = cur.name;
      // Auto-detect bleed when image loads if user hasn't forced it
      frontWrap.classList.toggle('cv-crop-bleed', cv.cropBleed);
    } else {
      frontImg.removeAttribute('src');
      nameEl.textContent = 'No matching cards';
    }
    applyBack();
    for (const b of modal.querySelectorAll('[data-cv-src]')) {
      b.setAttribute('aria-pressed', String(b.dataset.cvSrc === cv.source));
    }
  }

  function renderGrid() {
    binderGrid.innerHTML = '';
    const frag = document.createDocumentFragment();
    cv.filtered.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cv-grid-item' + (idx === cv.index ? ' active' : '');
      btn.innerHTML = `<div class="cv-grid-thumb${cv.cropBleed ? ' cv-crop-bleed' : ''}"><img loading="lazy" alt=""></div><span class="cv-grid-label"></span>`;
      btn.querySelector('img').src = c.url;
      btn.querySelector('.cv-grid-label').textContent = c.name;
      btn.onclick = () => {
        cv.index = idx;
        setGridOpen(false);
        renderActiveCard();
      };
      frag.appendChild(btn);
    });
    binderGrid.appendChild(frag);
  }

  function setGridOpen(open) {
    cv.gridOpen = !!open;
    gridOverlay.hidden = !cv.gridOpen;
    gridBtn.setAttribute('aria-pressed', String(cv.gridOpen));
    if (cv.gridOpen) renderGrid();
  }

  function loadCurrentCard() {
    revokeCardUrls();
    cv.source = 'current';
    const live = $('card');
    let url = '';
    let hasBleed = false;
    try {
      const form = readForm();
      hasBleed = !!form.bleed;
      url = cardCanvas({ kind: 'made', form, img: st.img, zoom: st.zoom, ox: st.ox, oy: st.oy }, 1.5).toDataURL('image/png');
    } catch (e) {
      try { url = $('card') ? $('card').toDataURL('image/png') : ''; } catch (e2) {}
    }
    const cardName = (readForm().name || 'Current Card').trim();
    cv.cards = url ? [{ name: cardName, url, isObjectUrl: false, hasBleed }] : [];
    cv.filtered = cv.cards.slice();
    cv.index = 0;
    cv.cropBleed = hasBleed;
    cropBtn.setAttribute('aria-pressed', String(cv.cropBleed));
    searchEl.value = '';
    renderActiveCard();
  }

  function loadSheetCards() {
    revokeCardUrls();
    cv.source = 'sheet';
    const items = [];
    for (const e of (typeof sheet !== 'undefined' ? sheet : [])) {
      try {
        const c = e.kind === 'finished'
          ? cardPng({}, e, 300, false)
          : cardCanvas(e, 1);
        const url = c.toDataURL('image/png');
        items.push({ name: e.form?.name || e.name || 'Card', url, isObjectUrl: false, hasBleed: false });
      } catch (err) {}
    }
    if (!items.length) {
      loadCurrentCard();
      nameEl.textContent = (nameEl.textContent || 'Current Card') + ' (print sheet is empty)';
      return;
    }
    cv.cards = items;
    cv.filtered = items.slice();
    cv.index = 0;
    cv.cropBleed = false;
    cropBtn.setAttribute('aria-pressed', 'false');
    searchEl.value = '';
    renderActiveCard();
  }

  async function loadFilesList(files, folderLabel) {
    const imgs = Array.from(files || []).filter(f => f && IMG_EXT.test(f.name) && !/^preview/i.test(f.name));
    if (!imgs.length) return;
    revokeCardUrls();
    cv.source = 'folder';

    let detectedFolder = folderLabel || '';
    if (!detectedFolder && imgs[0].webkitRelativePath) {
      detectedFolder = imgs[0].webkitRelativePath.split('/')[0] || '';
    }
    cv.folderName = detectedFolder || `${imgs.length} Proxy Cards`;

    const fronts = [];
    let backFile = null;
    for (const f of imgs) {
      const base = f.name.replace(/\.[^.]+$/, '');
      if (BACK_NAME.test(base) && !backFile) backFile = f;
      else fronts.push(f);
    }
    fronts.sort(compareCardFiles);

    if (backFile) {
      cv.folderBackUrl = makeObjUrl(backFile);
      cv.folderBackIsObj = true;
    }

    const loaded = fronts.map(f => ({
      name: cleanCardLabel(f.name),
      url: makeObjUrl(f),
      isObjectUrl: true,
      hasBleed: false,
    }));
    cv.cards = loaded;
    cv.filtered = loaded.slice();
    cv.index = 0;
    searchEl.value = '';

    // Auto-detect MPC bleed aspect ratio (2.75 / 3.75 ≈ 0.733 vs 2.5 / 3.5 ≈ 0.714)
    if (loaded[0]) {
      const probe = new Image();
      probe.onload = () => {
        const ratio = probe.naturalWidth / probe.naturalHeight;
        const looksBleed = Math.abs(ratio - (2.75 / 3.75)) < 0.012;
        cv.cropBleed = looksBleed;
        cropBtn.setAttribute('aria-pressed', String(looksBleed));
        frontWrap.classList.toggle('cv-crop-bleed', looksBleed);
        applyBack();
      };
      probe.src = loaded[0].url;
    }

    setGridOpen(false);
    renderActiveCard();
  }

  function setFoil(f) {
    if (!FOILS.includes(f)) return;
    cv.foil = f;
    cardEl.dataset.foil = f;
    for (const b of $('cvFoilGroup').querySelectorAll('[data-foil]')) {
      b.setAttribute('aria-pressed', String(b.dataset.foil === f));
    }
    try { localStorage.setItem('pf.cv.foil', f); } catch (e) {}
  }

  function setLightMode(m) {
    if (!LIGHTS.includes(m)) return;
    cv.lightMode = m;
    cardEl.dataset.light = m;
    lightOrb.hidden = m !== 'drag';
    for (const b of $('cvLightGroup').querySelectorAll('[data-light]')) {
      b.setAttribute('aria-pressed', String(b.dataset.light === m));
    }
    if (m === 'drag') {
      cv.tlx = cv.dragLx;
      cv.tly = cv.dragLy;
      positionOrb();
    }
    try { localStorage.setItem('pf.cv.light', m); } catch (e) {}
  }

  function positionOrb() {
    if (lightOrb.hidden) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    lightOrb.style.left = `${(cv.lx * 100).toFixed(2)}%`;
    lightOrb.style.top = `${(cv.ly * 100).toFixed(2)}%`;
  }

  function stepCard(delta) {
    const n = cv.filtered.length;
    if (n <= 1) return;
    cv.index = (cv.index + delta + n) % n;
    renderActiveCard();
    // Subtle spring nudge in browse direction
    cv.try_ = Math.max(-24, Math.min(24, delta * 14));
  }

  function flipCard(dir = 1) {
    cv.tflip = Math.round(cv.tflip / 180) * 180 + 180 * (dir >= 0 ? 1 : -1);
  }

  function resetView() {
    cv.trx = 0; cv.try_ = 0; cv.tflip = 0; cv.tzoom = 1; cv.tpressZ = 0;
    cv.tlx = 0.5; cv.tly = 0.38; cv.dragLx = 0.5; cv.dragLy = 0.32;
    cv.gyroBaseBeta = null; cv.gyroBaseGamma = null;
  }

  function tick(ts) {
    if (!cv.open) { cv.raf = 0; return; }
    const dt = cv.lastTs ? Math.min(0.05, (ts - cv.lastTs) / 1000) : 0.016;
    cv.lastTs = ts;
    const k = 1 - Math.exp(-12 * dt);
    const kf = 1 - Math.exp(-9 * dt);

    if (cv.lightMode === 'orbit') {
      cv.orbitPhase += dt * 1.15;
      cv.tlx = 0.5 + Math.cos(cv.orbitPhase) * 0.42;
      cv.tly = 0.44 + Math.sin(cv.orbitPhase * 1.3) * 0.36;
    } else if (cv.lightMode === 'follow') {
      cv.tlx = 0.5 + (cv.try_ / 32) * 0.42;
      cv.tly = 0.44 - (cv.trx / 32) * 0.38;
    } else if (cv.lightMode === 'drag') {
      cv.tlx = cv.dragLx;
      cv.tly = cv.dragLy;
    }

    cv.rx += (cv.trx - cv.rx) * k;
    cv.ry += (cv.try_ - cv.ry) * k;
    cv.flip += (cv.tflip - cv.flip) * kf;
    cv.zoom += (cv.tzoom - cv.zoom) * k;
    cv.pressZ += (cv.tpressZ - cv.pressZ) * k;
    cv.lx += (cv.tlx - cv.lx) * k;
    cv.ly += (cv.tly - cv.ly) * k;

    const tiltMag = Math.min(1, Math.hypot(cv.rx, cv.ry) / 26);
    const angle = 118 + cv.ry * 1.8 - cv.rx * 1.2;
    const intVal = cv.lightMode === 'off' ? 0 : cv.lightInt;

    cardEl.style.setProperty('--rx', `${cv.rx.toFixed(2)}deg`);
    cardEl.style.setProperty('--ry', `${cv.ry.toFixed(2)}deg`);
    cardEl.style.setProperty('--flip', `${cv.flip.toFixed(2)}deg`);
    cardEl.style.setProperty('--zoom', cv.zoom.toFixed(3));
    cardEl.style.setProperty('--press-z', `${cv.pressZ.toFixed(1)}px`);
    cardEl.style.setProperty('--lx', `${(cv.lx * 100).toFixed(2)}%`);
    cardEl.style.setProperty('--ly', `${(cv.ly * 100).toFixed(2)}%`);
    cardEl.style.setProperty('--mx', cv.lx.toFixed(3));
    cardEl.style.setProperty('--my', cv.ly.toFixed(3));
    cardEl.style.setProperty('--bgx', `${(100 - cv.lx * 100).toFixed(2)}%`);
    cardEl.style.setProperty('--bgy', `${(100 - cv.ly * 100).toFixed(2)}%`);
    cardEl.style.setProperty('--angle', `${angle.toFixed(1)}deg`);
    cardEl.style.setProperty('--tilt-mag', tiltMag.toFixed(3));
    cardEl.style.setProperty('--light-int', intVal.toFixed(2));
    modal.style.setProperty('--bgx', `${(cv.lx * 100).toFixed(1)}%`);
    modal.style.setProperty('--bgy', `${(cv.ly * 100).toFixed(1)}%`);

    positionOrb();
    cv.raf = requestAnimationFrame(tick);
  }

  function openViewer(src = 'current') {
    cv.prevFocus = document.activeElement;
    cv.open = true;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setFoil(cv.foil);
    setLightMode(cv.lightMode);
    lightIntEl.value = String(Math.round(cv.lightInt * 100));
    resetView();
    if (src === 'sheet') loadSheetCards();
    else if (src === 'folder' && cv.source === 'folder' && cv.cards.length) renderActiveCard();
    else loadCurrentCard();
    cv.lastTs = 0;
    if (!cv.raf) cv.raf = requestAnimationFrame(tick);
    $('cvClose').focus();
  }

  function closeViewer() {
    cv.open = false;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (cv.raf) { cancelAnimationFrame(cv.raf); cv.raf = 0; }
    stopGyro();
    if (cv.prevFocus && typeof cv.prevFocus.focus === 'function') {
      try { cv.prevFocus.focus(); } catch (e) {}
    }
  }

  // ---------- Gyroscope Tilt (Android & iOS) ----------
  function onDeviceOrientation(ev) {
    if (!cv.gyroOn || ev.beta == null || ev.gamma == null) return;
    if (cv.gyroBaseBeta == null) { cv.gyroBaseBeta = ev.beta; cv.gyroBaseGamma = ev.gamma; }
    const db = ev.beta - cv.gyroBaseBeta;
    const dg = ev.gamma - cv.gyroBaseGamma;
    cv.trx = Math.max(-28, Math.min(28, -db * 0.85));
    cv.try_ = Math.max(-28, Math.min(28, dg * 0.95));
  }
  async function toggleGyro() {
    if (cv.gyroOn) { stopGyro(); return; }
    if (typeof DeviceOrientationEvent === 'undefined') {
      gyroBtn.textContent = 'No Gyro';
      setTimeout(() => { gyroBtn.textContent = 'Gyro Tilt'; }, 1800);
      return;
    }
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') return;
      }
      cv.gyroOn = true;
      cv.gyroBaseBeta = null;
      cv.gyroBaseGamma = null;
      window.addEventListener('deviceorientation', onDeviceOrientation, true);
      gyroBtn.setAttribute('aria-pressed', 'true');
    } catch (e) {}
  }
  function stopGyro() {
    if (!cv.gyroOn) return;
    cv.gyroOn = false;
    window.removeEventListener('deviceorientation', onDeviceOrientation, true);
    gyroBtn.setAttribute('aria-pressed', 'false');
  }

  // ---------- Pointer, Touch, Flick & Pinch Gestures ----------
  const activePointers = new Map();
  let dragStart = null;
  let lastTapTime = 0;
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  let draggingOrb = false;

  lightOrb.addEventListener('pointerdown', e => {
    e.stopPropagation();
    draggingOrb = true;
    try { lightOrb.setPointerCapture(e.pointerId); } catch (err) {}
  });
  lightOrb.addEventListener('pointermove', e => {
    if (!draggingOrb) return;
    const r = stage.getBoundingClientRect();
    cv.dragLx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    cv.dragLy = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
  });
  const endOrb = () => { draggingOrb = false; };
  lightOrb.addEventListener('pointerup', endOrb);
  lightOrb.addEventListener('pointercancel', endOrb);

  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('button, input, select, .cv-grid-overlay, .cv-light-orb')) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now() });
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}

    if (activePointers.size === 2) {
      const [p1, p2] = [...activePointers.values()];
      pinchStartDist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
      pinchStartZoom = cv.tzoom;
      dragStart = null;
      return;
    }

    stage.classList.add('cv-grabbing');
    cv.tpressZ = -18;
    dragStart = { x: e.clientX, y: e.clientY, t: performance.now(), lastX: e.clientX, lastT: performance.now(), vx: 0, moved: 0 };
  });

  stage.addEventListener('pointermove', e => {
    if (!activePointers.has(e.pointerId)) {
      // Gentle hover tilt on desktop mice when not dragging
      if (e.pointerType === 'mouse' && !cv.gyroOn && !cv.gridOpen && cv.open) {
        const r = stage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        cv.try_ = Math.max(-22, Math.min(22, nx * 36));
        cv.trx = Math.max(-22, Math.min(22, -ny * 36));
      }
      return;
    }
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now() });

    if (activePointers.size === 2) {
      const [p1, p2] = [...activePointers.values()];
      const d = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
      cv.tzoom = Math.max(0.75, Math.min(2.2, pinchStartZoom * (d / pinchStartDist)));
      return;
    }
    if (!dragStart) return;
    const now = performance.now();
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    const ddt = Math.max(1, now - dragStart.lastT);
    dragStart.vx = (e.clientX - dragStart.lastX) / ddt; // px/ms
    dragStart.lastX = e.clientX;
    dragStart.lastT = now;
    dragStart.moved = Math.max(dragStart.moved, Math.hypot(dx, dy));

    if (cv.lightMode === 'drag') {
      const r = stage.getBoundingClientRect();
      cv.dragLx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      cv.dragLy = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      return;
    }

    const r = stage.getBoundingClientRect();
    const sens = Math.max(180, Math.min(r.width, r.height) * 0.55);
    cv.try_ = Math.max(-34, Math.min(34, (dx / sens) * 34));
    cv.trx = Math.max(-34, Math.min(34, (-dy / sens) * 34));
  });

  function onPointerEnd(e) {
    activePointers.delete(e.pointerId);
    if (activePointers.size === 0) {
      stage.classList.remove('cv-grabbing');
      cv.tpressZ = 0;
      if (dragStart) {
        const now = performance.now();
        // Fast horizontal flick spins / flips the card
        if (cv.lightMode !== 'drag' && Math.abs(dragStart.vx) > 1.15 && dragStart.moved > 55) {
          flipCard(dragStart.vx > 0 ? 1 : -1);
        } else if (dragStart.moved < 10) {
          if (now - lastTapTime < 310) {
            flipCard(1);
            lastTapTime = 0;
          } else {
            lastTapTime = now;
          }
        }
        if (!cv.gyroOn) { cv.trx = 0; cv.try_ = 0; }
        dragStart = null;
      }
    }
  }
  stage.addEventListener('pointerup', onPointerEnd);
  stage.addEventListener('pointercancel', onPointerEnd);
  stage.addEventListener('pointerleave', () => {
    if (!activePointers.size && !cv.gyroOn) { cv.trx = 0; cv.try_ = 0; }
  });
  stage.addEventListener('wheel', e => {
    if (!cv.open || cv.gridOpen) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.09 : 0.92;
    cv.tzoom = Math.max(0.75, Math.min(2.2, cv.tzoom * factor));
  }, { passive: false });

  // ---------- Drag & Drop Folder / Images onto Stage ----------
  async function readEntryFiles(entry, out) {
    if (!entry) return;
    if (entry.isFile) {
      await new Promise(res => entry.file(f => { out.push(f); res(); }, () => res()));
    } else if (entry.isDirectory) {
      const reader = entry.createReader();
      let batch;
      do {
        batch = await new Promise(res => reader.readEntries(res, () => res([])));
        for (const child of batch) await readEntryFiles(child, out);
      } while (batch.length);
    }
  }
  stage.addEventListener('dragover', e => {
    e.preventDefault();
    stage.classList.add('cv-dragover');
    dropHint.hidden = false;
  });
  stage.addEventListener('dragleave', e => {
    if (e.target === stage) {
      stage.classList.remove('cv-dragover');
      dropHint.hidden = true;
    }
  });
  stage.addEventListener('drop', async e => {
    e.preventDefault();
    stage.classList.remove('cv-dragover');
    dropHint.hidden = true;
    const items = e.dataTransfer?.items;
    if (items && items.length && typeof items[0].webkitGetAsEntry === 'function') {
      const gathered = [];
      let label = '';
      for (const it of items) {
        const ent = it.webkitGetAsEntry();
        if (ent?.isDirectory && !label) label = ent.name;
        await readEntryFiles(ent, gathered);
      }
      if (gathered.length) { await loadFilesList(gathered, label); return; }
    }
    if (e.dataTransfer?.files?.length) await loadFilesList(e.dataTransfer.files);
  });

  // ---------- UI Wire-Up ----------
  $('openCardViewer').onclick = () => openViewer('current');
  $('inspectCard3d').onclick = () => openViewer('current');
  $('cvClose').onclick = closeViewer;
  prevBtn.onclick = () => stepCard(-1);
  nextBtn.onclick = () => stepCard(1);
  gridBtn.onclick = () => setGridOpen(!cv.gridOpen);
  searchEl.oninput = applyFilter;
  $('cvFlipBtn').onclick = () => flipCard(1);
  $('cvResetBtn').onclick = resetView;
  gyroBtn.onclick = toggleGyro;
  cropBtn.onclick = () => {
    cv.cropBleed = !cv.cropBleed;
    cropBtn.setAttribute('aria-pressed', String(cv.cropBleed));
    frontWrap.classList.toggle('cv-crop-bleed', cv.cropBleed);
    applyBack();
    if (cv.gridOpen) renderGrid();
  };
  lightIntEl.oninput = () => {
    cv.lightInt = Math.max(0, Math.min(1.5, Number(lightIntEl.value) / 100));
    try { localStorage.setItem('pf.cv.lightInt', lightIntEl.value); } catch (e) {}
  };

  for (const b of modal.querySelectorAll('[data-cv-src]')) {
    b.onclick = () => {
      if (b.dataset.cvSrc === 'current') loadCurrentCard();
      else if (b.dataset.cvSrc === 'sheet') loadSheetCards();
    };
  }
  $('cvOpenFolder').onclick = () => $('cvFolderInput').click();
  $('cvFolderInput').onchange = e => {
    if (e.target.files?.length) loadFilesList(e.target.files);
    e.target.value = '';
  };
  $('cvAddFiles').onclick = () => $('cvFilesInput').click();
  $('cvFilesInput').onchange = e => {
    if (e.target.files?.length) loadFilesList(e.target.files);
    e.target.value = '';
  };

  for (const b of $('cvFoilGroup').querySelectorAll('[data-foil]')) {
    b.onclick = () => setFoil(b.dataset.foil);
  }
  for (const b of $('cvLightGroup').querySelectorAll('[data-light]')) {
    b.onclick = () => setLightMode(b.dataset.light);
  }

  backSel.onchange = () => {
    if (backSel.value === 'custom' && !cv.customBackUrl) {
      $('cvBackInput').click();
      return;
    }
    applyBack();
  };
  $('cvBackInput').onchange = e => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) { if (!cv.customBackUrl) backSel.value = 'auto'; return; }
    if (cv.customBackUrl && cv.objUrls.has(cv.customBackUrl)) {
      URL.revokeObjectURL(cv.customBackUrl);
      cv.objUrls.delete(cv.customBackUrl);
    }
    cv.customBackUrl = makeObjUrl(f);
    backSel.value = 'custom';
    applyBack();
  };
  $('cvSaveBackBtn').onclick = () => {
    try {
      const c = proxyForgeBack(2); // 600 DPI (1650 x 2250) with 1/8" bleed
      c.toBlob(blob => {
        if (!blob) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'proxy-forge-default-back-600dpi.png';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      }, 'image/png');
    } catch (err) {}
  };

  window.addEventListener('keydown', e => {
    if (!cv.open) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') {
      if (e.key === 'Escape') e.target.blur();
      return;
    }
    if (e.key === 'Escape') {
      if (cv.gridOpen) setGridOpen(false);
      else closeViewer();
    } else if (e.key === 'ArrowLeft') { e.preventDefault(); stepCard(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepCard(1); }
    else if (e.key === ' ') { e.preventDefault(); flipCard(1); }
    else if (e.key === 'f' || e.key === 'F') {
      setFoil(FOILS[(FOILS.indexOf(cv.foil) + 1) % FOILS.length]);
    } else if (e.key === 'g' || e.key === 'G') {
      setGridOpen(!cv.gridOpen);
    }
  });

  if (window.__pf) {
    window.__pf.cardViewer = {
      open: openViewer,
      close: closeViewer,
      setFoil,
      setLightMode,
      flip: flipCard,
      state: () => ({ open: cv.open, foil: cv.foil, lightMode: cv.lightMode, flip: cv.tflip, cards: cv.cards.length, index: cv.index }),
    };
  }
})();
