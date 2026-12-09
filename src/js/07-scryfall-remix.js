// ---------- card lookup (Scryfall) ----------
// Scryfall's public API needs no key and allows browser requests. They ask for ~10 requests a second at most.
const SF = 'https://api.scryfall.com';
let sfLast = 0;
// Named cards, printings and set info answer the same way for everyone, so they're cached on this device
// (IndexedDB, store "api"). Random cards and one-off searches never are.
const SF_CACHE_DAYS = 30, SF_CACHE_MAX = 4000;
// Only answers that are the same for everyone: a named card, a search page, a set's info, or one card by id.
// Random cards, /cards/collection and the bulk files are never stored.
const sfCacheable = path => /^\/cards\/(named|search)\?/.test(path) || /^\/sets\/[a-z0-9]+\/?$/i.test(path) || /^\/cards\/[0-9a-f-]{8,}$/i.test(path);
const sfMem = new Map();
function sfTrimCache() { // keep the cache from growing without limit: drop the oldest half once it's full
  idb.apiAll().then(rows => {
    if (rows.length <= SF_CACHE_MAX) return;
    rows.sort((a, b) => (a.t || 0) - (b.t || 0));
    for (const row of rows.slice(0, rows.length - SF_CACHE_MAX)) idb.apiDel(row.k).catch(() => {});
  }).catch(() => {});
}
async function sfCached(path) {
  if (sfMem.has(path)) return sfMem.get(path);
  const key = 'sf:' + path;
  let row = null;
  try { row = await idb.apiGet(key); } catch (e) { row = null; }
  if (row && row.j && Date.now() - (row.t || 0) < SF_CACHE_DAYS * 864e5) { sfMem.set(path, row.j); return row.j; }
  return null;
}
async function sfStore(path, j) {
  sfMem.set(path, j);
  try { await idb.apiPut({ k: 'sf:' + path, t: Date.now(), j }); sfTrimCache(); } catch (e) { /* full or blocked: the lookup still worked */ }
}
async function sf(path, opts = {}) {
  const cacheable = sfCacheable(path) && (!opts.method || opts.method === 'GET');
  if (cacheable) { const hit = await sfCached(path); if (hit) return hit; }
  const wait = sfLast + 110 - Date.now(); if (wait > 0) await new Promise(r => setTimeout(r, wait));
  sfLast = Date.now();
  const r = await fetch(path.startsWith('http') ? path : SF + path, { ...opts, headers: { Accept: 'application/json', ...(opts.headers || {}) } });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.object === 'error') throw new Error(j?.details || 'Scryfall didn’t answer. Check your connection.');
  // Awaited, not fired and forgotten: the caller fills the form as soon as this returns, and a reload
  // between that and the IndexedDB write landed would miss the reply that was supposed to be cached —
  // which is exactly what the "second lookup is served from IndexedDB" test caught, one run in four.
  if (cacheable) await sfStore(path, j);
  return j;
}
const RARITY_CODE = { common: 'C', uncommon: 'U', rare: 'R', mythic: 'M', special: 'R', bonus: 'M' };
function sideOf(card, i) { return card.card_faces && card.card_faces[i] && (card.card_faces[i].oracle_text != null || card.card_faces[i].type_line) ? card.card_faces[i] : null; }
// Text fields for one side of a Scryfall card (front side unless i says otherwise).
function cardText(card, i = 0) {
  const f = sideOf(card, i) || card;
  const pick = k => f[k] ?? card[k];
  const pt = pick('power') != null ? `${pick('power')}/${pick('toughness')}` : pick('loyalty') ?? pick('defense') ?? '';
  const colors = f.colors || card.colors || [], type = pick('type_line') || '';
  const color = colors.length > 1 ? 'M' : colors[0] || (/\bLand\b/.test(type) ? 'L' : /\bArtifact\b/.test(type) ? 'A' : 'C');
  return {
    // realName is cleared: a real card's text replaces whatever card was renamed before (a stale real name would print under the new card)
    name: pick('name') || '', realName: '', cost: pick('mana_cost') || '', type, type_line: type,
    rules: pick('oracle_text') || '', flavor: pick('flavor_text') || '', pt: String(pt),
    info: [card.collector_number, (card.set || '').toUpperCase(), (card.lang || 'en').toUpperCase()].filter(Boolean).join(' · '),
    rarity: RARITY_CODE[card.rarity] || '', setCode: (card.set || '').toUpperCase(), color, artist: pick('artist') || '',
    art: (f.image_uris || card.image_uris || {}).art_crop || '',
  };
}
async function fetchArt(url) {
  const r = await fetch(url); if (!r.ok) throw new Error('art');
  const blob = await r.blob();
  return { blob, img: await loadBlobImage(blob) };
}
// Plain art for cards added without official art: a soft gradient in the card's color.
const PLACE = { W: ['#f4ecd2', '#b9ab84'], U: ['#5e9bd1', '#14324f'], B: ['#5a4a58', '#141014'], R: ['#e0784f', '#5a1a10'], G: ['#6fa46a', '#18341a'],
  M: ['#e3c46c', '#6e5420'], A: ['#b8c2c9', '#4a545b'], L: ['#b39a7a', '#4a3a2a'], C: ['#c9c4bd', '#5c5853'] };
const placeCache = new Map();
async function placeholderArt(color) {
  if (placeCache.has(color)) return placeCache.get(color);
  const c = document.createElement('canvas'); c.width = 600; c.height = 840;
  const g = c.getContext('2d'), [a, b] = PLACE[color] || PLACE.C;
  const gr = g.createRadialGradient(300, 300, 40, 300, 420, 620); gr.addColorStop(0, a); gr.addColorStop(1, b);
  g.fillStyle = gr; g.fillRect(0, 0, 600, 840);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const v = { blob, img: await loadBlobImage(blob) };
  placeCache.set(color, v); return v;
}

const look = { card: null, prints: [] };
let acTimer = 0, acSeq = 0;
$('lookupName').addEventListener('input', () => {
  clearTimeout(acTimer);
  const q = $('lookupName').value.trim();
  if (q.length < 2) return;
  acTimer = setTimeout(async () => {
    const seq = ++acSeq;
    try {
      const j = await sf('/cards/autocomplete?q=' + encodeURIComponent(q));
      if (seq !== acSeq) return;
      const list = $('lookupList'); list.textContent = '';
      for (const n of j.data.slice(0, 20)) { const o = document.createElement('option'); o.value = n; list.append(o); }
    } catch (e) {}
  }, 250);
});
$('lookupName').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); lookupCard(); } });
$('lookupGo').onclick = () => lookupCard();
async function lookupCard() {
  const q = $('lookupName').value.trim();
  if (!q) { $('status').textContent = 'Type a card name to look up.'; $('lookupName').focus(); return; }
  $('status').textContent = `Looking up “${q}”…`; $('lookupGo').disabled = true;
  try {
    const card = await sf('/cards/named?fuzzy=' + encodeURIComponent(q));
    showLookup(card);
    await applyLookup();
  } catch (e) { $('status').textContent = e.message.includes('Too many') ? 'Several cards match that. Type more of the name.' : e.message; }
  $('lookupGo').disabled = false;
}
// Shows a card in the lookup panel (printings and sides) so it can be switched or given its official art.
function showLookup(card) {
  look.card = card; look.prints = [card];
  $('lookupName').value = card.name;
  fillPrintings(card);
  const faces = (card.card_faces || []).filter((f, i) => sideOf(card, i));
  $('lookupFaceWrap').hidden = faces.length < 2;
  $('lookupFace').textContent = '';
  faces.forEach((f, i) => { const o = document.createElement('option'); o.value = i; o.textContent = (i ? 'Back: ' : 'Front: ') + f.name; $('lookupFace').append(o); });
  $('lookupMore').hidden = false;
  loadPrintings(card);
}
function fillPrintings(current) {
  const sel = $('lookupPrint'); sel.textContent = '';
  for (const p of look.prints) {
    const o = document.createElement('option'); o.value = p.id;
    o.textContent = `${p.set_name} (${p.set.toUpperCase()}) #${p.collector_number}${p.released_at ? ' · ' + p.released_at.slice(0, 4) : ''}`;
    sel.append(o);
  }
  sel.value = current.id;
}
async function loadPrintings(card) { // every English printing, newest first; the list can span several pages
  try {
    let url = card.prints_search_uri, all = [];
    for (let page = 0; url && page < 4; page++) { const j = await sf(url); all = all.concat(j.data); url = j.has_more ? j.next_page : null; }
    if (look.card !== card || !all.length) return;
    if (!all.some(p => p.id === card.id)) all.unshift(card);
    look.prints = all; fillPrintings(card);
  } catch (e) {}
}
$('lookupPrint').onchange = () => { look.card = look.prints.find(p => p.id === $('lookupPrint').value) || look.card; applyLookup(); };
$('lookupFace').onchange = () => applyLookup();
$('lookupArt').onchange = () => { if (look.card && $('lookupArt').checked) applyLookup(); };
async function applyLookup(withArt = $('lookupArt').checked) {
  const card = look.card; if (!card) return;
  const t = cardText(card, +$('lookupFace').value || 0);
  const { art, artist, ...fields } = t;
  writeForm(fields);
  st.edits++; // a lookup is an edit: a first-visit remix still in flight must not overwrite it
  if ($('artist').value === 'Sample art') $('artist').value = '';
  $('status').textContent = `Filled in “${t.name}”.`;
  if (withArt && art) {
    try {
      const a = await fetchArt(art);
      if (look.card !== card) return;
      st.img = a.img; st.blob = a.blob; st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1; st.sample = false; useOwnArt(false);
      $('artist').value = artist; setCredit(null);
      $('status').textContent = `Filled in “${t.name}” with its official art.`;
    } catch (e) { $('status').textContent = `Filled in “${t.name}”, but its art couldn’t be loaded.`; }
  }
  $('randomNote').hidden = true;
  renderLayerList(); saveDraft(); draw();
}

// ---------- deck list ----------
const DECK_HEAD = /^(deck|main ?deck|mainboard|sideboard|commander|companion|maybeboard|considering|tokens?|about|name\s.*|lands?|creatures?|spells?|instants?|sorceries|artifacts?|enchantments?|planeswalkers?)\s*(\(\d+\))?:?$/i;
function parseDeck(text) {
  const out = new Map();
  for (let line of text.split(/\r?\n/)) {
    line = line.replace(/^\s*SB:\s*/i, '').replace(/\s+\*[A-Z]+\*\s*$/, '').replace(/\s+#.*$/, '').trim();
    if (!line || line.startsWith('//') || line.startsWith('#') || DECK_HEAD.test(line)) continue;
    const m = line.match(/^(\d+)\s*x?\s+(.+)$/i);
    let n = m ? parseInt(m[1]) : 1, rest = m ? m[2] : line, set = '', num = '';
    const sm = rest.match(/^(.+?)\s+[(\[]([A-Za-z0-9]{2,6})[)\]](?:\s+([A-Za-z0-9★\-]+))?$/);
    if (sm) { rest = sm[1]; set = sm[2].toLowerCase(); num = sm[3] || ''; }
    const name = rest.trim(); if (!name || n < 1) continue;
    const id = set && num ? { set, collector_number: num } : set ? { name, set } : { name };
    const key = JSON.stringify(id);
    const e = out.get(key); if (e) e.n += n; else out.set(key, { id, n, label: name });
  }
  return [...out.values()];
}
// ---------- basic lands ----------
const BASICS = {
  Plains: ['W', ['meadow', 'field', 'plain', 'prairie', 'harvest', 'pasture', 'wheat']],
  Island: ['U', ['island', 'sea', 'coast', 'ocean', 'bay', 'lake', 'shore']],
  Swamp: ['B', ['swamp', 'marsh', 'moonlight', 'ruins', 'night', 'pond']],
  Mountain: ['R', ['mountain', 'mountains', 'alps', 'volcano', 'cliff', 'rocks']],
  Forest: ['G', ['forest', 'woods', 'trees', 'grove', 'oaks', 'wood']],
  Wastes: ['C', ['desert', 'dunes', 'wasteland', 'ruins', 'rocks']],
};
$('landOpen').onclick = () => { $('landPanel').hidden = false; $('landPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
$('landCancel').onclick = () => { $('landPanel').hidden = true; };
$('landGo').onclick = async () => {
  const lands = [...document.querySelectorAll('.landPick:checked')].map(x => x.value);
  if (!lands.length) { $('status').textContent = 'Tick at least one land.'; return; }
  const n = Math.max(1, Math.min(40, Math.round(+$('landCopies').value || 1))), vary = $('landVary').checked, mode = $('landArt').value, snow = $('landSnow').checked;
  const base = readForm(), btn = $('landGo'); btn.disabled = true;
  let made = 0, fails = 0;
  const total = lands.length * (vary ? n : 1);
  try {
    for (const land of lands) {
      const [m, words] = BASICS[land], name = (snow ? 'Snow-Covered ' : '') + land;
      for (let k = 0; k < (vary ? n : 1); k++) {
        $('status').textContent = `Making ${name} (${made + 1} of ${total})…`;
        let a = null, artist = '';
        try {
          if (mode === 'pd') { a = await findArt([...words].sort(() => Math.random() - .5)); artist = a.artist; }
          else if (mode === 'own') { a = await ownArt(true); artist = a.artist; }
          else if (mode === 'photo') {
            const items = (await ART_SOURCES.photos.more({ q: pick(words), offset: Math.random() < .5 ? 0 : 24 })).filter(x => !usedArt.has(x.key));
            if (!items.length) throw 0;
            const it = pick(items); usedArt.add(it.key);
            const r = await fetch(it.full); if (!r.ok) throw 0;
            const blob = await r.blob(); a = { img: await loadBlobImage(blob), blob }; artist = it.artist;
          }
          else if (mode === 'official') {
            const card = await sf('/cards/random?q=' + encodeURIComponent(`!"${name}" game:paper`));
            const t = cardText(card); if (t.art) { a = await fetchArt(t.art); artist = t.artist || ''; }
          }
        } catch (e) { fails++; }
        if (!a) a = await placeholderArt(m);
        const form = {
          ...base, name, cost: '', type: (snow ? 'Basic Snow Land' : 'Basic Land') + (land === 'Wastes' ? '' : ' — ' + land),
          rules: `({T}: Add {${m}}.)`, flavor: '', pt: '', color: m, artist, realName: '', rarity: base.rarity ? 'C' : '', // basics are common; not the real name or rarity of the card that was on screen
        };
        const e = { id: newId(), kind: 'made', form, img: a.img, blob: a.blob, zoom: 1, ox: 0, oy: 0, copies: vary ? 1 : n, order: Date.now() + made };
        await fontsReadyFor(form); makeThumb(e); sheet.push(e); persist(e);
        made++; if (made % 4 === 0) renderSheet();
      }
    }
    $('status').textContent = `Added ${lands.length * n} lands to the print sheet.` + (fails ? ` ${fails} couldn’t get art, so they have placeholder art.` : '');
    $('landPanel').hidden = true;
  } catch (e) { $('status').textContent = (made ? `Made ${made} lands, then stopped: ` : '') + e.message; }
  btn.disabled = false; renderSheet();
};
$('deckOpen').onclick = () => { $('deckPanel').hidden = false; $('deckText').focus(); };
$('deckCancel').onclick = () => { $('deckPanel').hidden = true; };
$('deckGo').onclick = async () => {
  const rows = parseDeck($('deckText').value);
  if (!rows.length) { $('status').textContent = 'Paste a deck list first, one card per line, like “4 Lightning Bolt”.'; return; }
  const btn = $('deckGo'); btn.disabled = true;
  const artMode = $('deckArt').value, withArt = artMode === 'official', base = readForm(), retry = [], missing = [];
  let added = 0, copies = 0, artFail = 0, backs = 0;
  const BACKED = /^(transform|modal_dfc|double_faced_token|reversible_card|art_series)$/;
  let pending = [];
  const addCard = async (card, r) => {
    const k = seq++;
    pending.push(makeEntry(card, r, 0, k));
    if (BACKED.test(card.layout || '') && sideOf(card, 1)) pending.push(makeEntry(card, r, 1, k));
    if (pending.length >= 3) await flush();
  };
  const flush = async () => {
    const list = pending; pending = [];
    const done = await Promise.all(list);
    for (const e of done.sort((a, b) => a.seq - b.seq)) { delete e.seq; sheet.push(e); persist(e); if (e.face) backs++; else { added++; copies += e.copies; } delete e.face; }
    renderSheet();
  };
  let seq = 0;
  const makeEntry = async (card, r, face, k) => {
    const mySeq = k * 2 + face;
    $('status').textContent = `Adding ${added + 1} of ${rows.length}: ${card.name}…`;
    const { art, artist, ...fields } = cardText(card, face);
    let a = null;
    if (withArt && art) { try { a = await fetchArt(art); } catch (e) { artFail++; } }
    const official = !!a;
    let pdArtist = '';
    if (!a && artMode === 'pd') { try { a = await cardArt(fields); pdArtist = a.artist; } catch (e) { artFail++; } }
    if (!a && artMode === 'own') { try { a = await ownArt(true); pdArtist = a.artist; } catch (e) { artFail++; } }
    if (!a) a = await placeholderArt(fields.color);
    const form = { ...base, ...fields, artist: official ? artist : pdArtist };
    const e = { id: newId(), kind: 'made', form, img: a.img, blob: a.blob, zoom: 1, ox: 0, oy: 0, copies: Math.min(99, r.n), order: Date.now() + mySeq, seq: mySeq, face };
    await fontsReadyFor(form); makeThumb(e);
    return e;
  };
  try {
    for (let i = 0; i < rows.length; i += 75) {
      const batch = rows.slice(i, i + 75);
      $('status').textContent = `Looking up ${rows.length} card${rows.length > 1 ? 's' : ''}…`;
      const j = await sf('/cards/collection', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifiers: batch.map(r => r.id) }) });
      const lost = new Set((j.not_found || []).map(x => JSON.stringify(x)));
      const found = [...j.data];
      for (const r of batch) {
        if (lost.has(JSON.stringify(r.id))) { retry.push(r); continue; }
        const card = found.shift(); if (card) await addCard(card, r); else retry.push(r);
      }
    }
    // Not found exactly (typos, split cards written "Fire // Ice", unknown set codes): try a looser search by name.
    await flush();
    for (const r of retry.slice(0, 25)) {
      try { await addCard(await sf('/cards/named?fuzzy=' + encodeURIComponent(r.label.split(/\s*\/\/?\s*/)[0])), r); }
      catch (e) { missing.push(r.label); }
    }
    await flush();
    missing.push(...retry.slice(25).map(r => r.label));
    let msg = added ? `Added ${added} card${added > 1 ? 's' : ''} (${copies} cop${copies > 1 ? 'ies' : 'y'}) to the print sheet.` : 'No cards were added.';
    if (backs) msg += ` Double-faced cards got their back face too (${backs}).`;
    if (artFail) msg += ` ${artFail} couldn’t get ${artMode === 'pd' ? 'matching' : 'official'} art, so they have placeholder art.`;
    if (missing.length) msg += ` Couldn’t find: ${missing.slice(0, 8).join(', ')}${missing.length > 8 ? ` and ${missing.length - 8} more` : ''}.`;
    $('status').textContent = msg;
    if (added && !missing.length) { $('deckText').value = ''; $('deckPanel').hidden = true; }
  } catch (e) { $('status').textContent = (added ? `Added ${added} cards, then stopped: ` : '') + e.message; }
  btn.disabled = false; renderSheet();
};

// ---------- remix ----------
// Rolls any mix of three parts: text (a random real card from Scryfall), art (public-domain art from
// Wikimedia Commons, searched with words from the card) and look. Locked parts are skipped by Remix.
const PARTS = ['text', 'art', 'look'];
let locks = {};
try { locks = JSON.parse(localStorage.getItem('proxyforge.locks') || '{}') || {}; } catch (e) {}
const PART_NAME = { text: 'text', art: 'art', look: 'look' };
function showLocks() {
  for (const k of PARTS) {
    const b = $('lock-' + k), on = !!locks[k];
    b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'Unlock ' : 'Lock ') + PART_NAME[k]);
    b.title = on ? `Locked: Remix keeps this ${PART_NAME[k]}` : `Lock the ${PART_NAME[k]} so Remix keeps it`;
  }
}
for (const k of PARTS) {
  $('lock-' + k).onclick = () => { locks[k] = !locks[k]; try { localStorage.setItem('proxyforge.locks', JSON.stringify(locks)); } catch (e) {} showLocks(); };
  $('roll-' + k).onclick = () => remix([k]);
}
$('remixAll').onclick = () => remixUnlocked();
function remixUnlocked() {
  const parts = PARTS.filter(k => !locks[k]);
  if (!parts.length) { $('status').textContent = 'Everything is locked. Unlock a part to remix it.'; return; }
  remix(parts);
}
showLocks();

const SF_RANDOM = 'game:paper lang:en -is:funny -is:digital -type:token -type:emblem -type:basic -layout:art_series -layout:planar -layout:scheme -layout:vanguard';
const MOODS = {
  W: ['angel', 'sun', 'knight', 'cathedral', 'saint', 'dawn'], U: ['sea', 'storm', 'ship', 'moon', 'waterfall', 'wave'],
  B: ['skull', 'night', 'death', 'ruins', 'cemetery', 'demon'], R: ['fire', 'volcano', 'battle', 'dragon', 'sunset', 'war'],
  G: ['forest', 'tiger', 'lion', 'mountain', 'garden', 'bear'], M: ['allegory', 'procession', 'myth', 'triumph', 'feast'],
  A: ['armor', 'clock', 'sword', 'sculpture', 'crown'], L: ['landscape', 'valley', 'river', 'mountain', 'castle'],
  C: ['ruins', 'cave', 'desert', 'fog', 'stone'],
};
const STOP = new Set('the of and a an to in on for with from at by into your you this that its it is are be as or all each other target creature card cards'.split(' '));
// Search words for art: a creature type or a word from the name first, then a mood that fits the card's color.
// Search words for art, most specific first:
// lands: landscape words for their land types (or their color), then a word from the name;
// everything else: its creature or other subtypes, then a word from the name, then moods for its color.
const LAND_WORDS = { Plains: ['meadow', 'field', 'prairie', 'pasture', 'harvest'], Island: ['island', 'sea', 'coast', 'ocean', 'bay'],
  Swamp: ['swamp', 'marsh', 'bog', 'moonlight'], Mountain: ['mountain', 'mountains', 'alps', 'volcano', 'cliff'], Forest: ['forest', 'woods', 'grove', 'trees'] };
const isLand = o => /(^|[^a-z])land([^a-z]|$)/i.test(o.type || '');
function artWords(o, extra = []) {
  const name = (o.name || '').replace(/[^A-Za-z\s']/g, ' ').split(/\s+/).filter(w => w.length > 3 && !STOP.has(w.toLowerCase()));
  const col = cardColor(o), words = [];
  if (isLand(o)) {
    const types = Object.keys(LAND_WORDS).filter(t => (o.type || '').split(/[^A-Za-z]+/).includes(t));
    const fromColor = { W: 'Plains', U: 'Island', B: 'Swamp', R: 'Mountain', G: 'Forest' }[col];
    for (const t of (types.length ? types : fromColor ? [fromColor] : [])) words.push(...[...LAND_WORDS[t]].sort(() => RNG() - .5).slice(0, 2));
    if (name.length) words.push(pick(name));
    words.push('landscape', pick(MOODS.L));
    return [...new Set(words.map(w => w.toLowerCase()))];
  }
  words.push(...extra);
  const sub = ((o.type || '').split(/[—-]/)[1] || '').split(/\s+/).filter(w => w.length > 2);
  words.push(...[...sub].sort(() => RNG() - .5));
  if (name.length) words.push(pick(name));
  const mood = MOODS[col] || MOODS.C;
  words.push(pick(mood), pick(MOODS[pick(Object.keys(MOODS))]));
  return [...new Set(words.map(w => w.toLowerCase()))];
}
// Art for a card: lands get either a landscape painting or a landscape photo; everything else a painting.
async function cardArt(o, extra = []) {
  const words = artWords(o, extra);
  if (isLand(o) && RNG() < .5) {
    for (const w of words.slice(0, 3)) {
      try {
        const items = (await ART_SOURCES.photos.more({ q: w, offset: RNG() < .5 ? 0 : 24 })).filter(x => seededPick || !usedArt.has(x.key));
        if (!items.length) continue;
        const it = pick(items); usedArt.add(it.key);
        const r = await fetch(it.full); if (!r.ok) continue;
        const blob = await r.blob();
        return { img: await loadBlobImage(blob), blob, artist: it.artist, title: it.title, url: it.page, word: w, source: 'Wikimedia Commons photos', license: it.license };
      } catch (e) {}
    }
  }
  return findArt(words);
}
const COMMONS = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*';
const usedArt = new Set();
const plain = html => { const d = new DOMParser().parseFromString(html || '', 'text/html'); return (d.body.textContent || '').replace(/\s+/g, ' ').trim(); };
async function findArt(words) {
  for (const w of words.slice(0, 4)) {
    for (const offset of [pick([0, 0, 20, 40]), 0]) {
      const q = `intitle:${w.replace(/[^a-z]/gi, '')} "Google Art Project" filetype:bitmap`; // word in the artwork's title
      let j;
      try {
        const r = await fetch(`${COMMONS}&generator=search&gsrnamespace=6&gsrlimit=20&gsroffset=${offset}&gsrsearch=${encodeURIComponent(q)}` +
          '&prop=imageinfo&iiprop=url|size|extmetadata&iiextmetadatafilter=LicenseShortName|Artist&iiurlwidth=1600&iiurlheight=1600');
        j = await r.json();
      } catch (e) { throw new Error('Couldn’t reach Wikimedia Commons for art.'); }
      const pages = Object.values(j.query?.pages || {}).filter(p => {
        const i = p.imageinfo?.[0]; if (!i || (!seededPick && usedArt.has(p.title))) return false;
        const lic = i.extmetadata?.LicenseShortName?.value || '', ratio = i.width / i.height;
        return /public domain|cc0|pd/i.test(lic) && ratio > 0.45 && ratio < 1.9 && Math.min(i.width, i.height) >= 900;
      });
      if (!pages.length) { if (offset === 0) break; continue; }
      const p = pick(pages), i = p.imageinfo[0];
      try {
        const r = await fetch(i.thumburl || i.url); if (!r.ok) throw 0;
        const blob = await r.blob(), img = await loadBlobImage(blob);
        usedArt.add(p.title);
        let artist = plain(i.extmetadata?.Artist?.value);
        if (!artist || /unknown/i.test(artist)) artist = 'Unknown artist';
        if (artist.length > 48) artist = artist.slice(0, 46).trim() + '…';
        const title = p.title.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '').replace(/\s*-\s*Google Art Project.*$/i, '').replace(/_/g, ' ');
        return { img, blob, artist, title, url: i.descriptionurl, word: w };
      } catch (e) { continue; }
    }
  }
  throw new Error('Couldn’t find matching art this time.');
}
function setCredit(a) {
  const el = $('artCredit'); el.textContent = '';
  if (!a) { el.hidden = true; return; }
  const link = document.createElement('a'); link.href = a.url; link.target = '_blank'; link.rel = 'noopener'; link.textContent = a.title;
  el.append('Art: ', link, ` · ${a.artist} · ${a.license || 'public domain'}, from ${a.source || 'Wikimedia Commons'} (searched for “${a.word}”). Search for something else above, or put your own art on it.`);
  el.hidden = false;
}
let remixing = false;
async function remix(parts, firstVisit = false) {
  if (remixing) return;
  remixing = true;
  const btns = ['remixAll', 'shuffle', ...PARTS.map(k => 'roll-' + k)].map($);
  btns.forEach(b => b.disabled = true);
  const edits = st.edits, notes = [];
  $('status').textContent = 'Remixing…';
  try {
    let card = null, fields = null;
    if (parts.includes('text')) {
      try { card = await sf('/cards/random?q=' + encodeURIComponent(SF_RANDOM)); const { art, artist, ...f } = cardText(card); fields = f; }
      catch (e) { const ex = pick(EXAMPLES); fields = { ...ex, realName: '', color: costColor(ex), info: '', rarity: '' }; notes.push('Scryfall didn’t answer, so this is one of the built-in examples.'); }
    }
    let art = null;
    if (parts.includes('art')) {
      const o = { ...readForm(), ...(fields || {}) };
      try { art = randSrc === 'commons' ? await cardArt(o) : { ...(await ownArt(true)), own: true }; } catch (e) { notes.push(e.message); }
    }
    if (firstVisit && st.edits !== edits) return; // the visitor started editing; leave their card alone
    if (parts.includes('look')) writeForm(randomLook());
    if (fields) {
      writeForm(fields);
      if (card) { showLookup(card); $('lookupName').value = card.name; }
    }
    if (art) {
      st.img = art.img; st.blob = art.blob; st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1; st.sample = false; useOwnArt(!!art.own);
      $('artist').value = art.artist; $('cardNotice').hidden = true; setCredit(art.own ? null : art);
    } else if (fields && st.sample) $('artist').value = 'Sample art';
    renderLayerList(); saveDraft(); draw();
    const what = parts.length === 3 ? 'Remixed' : 'New ' + parts.map(k => PART_NAME[k]).join(' and ');
    $('status').textContent = notes.length ? notes.join(' ') : firstVisit ? '' : `${what}${fields ? `: “${fields.name}”` : ''}.`;
  } finally {
    remixing = false; btns.forEach(b => b.disabled = false);
  }
}

// ---------- your card ----------
// A birthday (and the day, and a mood) becomes a seed; the seed picks a real card of the mood's color from Scryfall,
// its art and its look, the same way every time.
// Star signs: each has a color, kinds of cards it leans toward (a Scryfall search) and art words.
const ZODIAC = [ // [name, symbol, element, color, card themes, art words, last day as MMDD]
  ['Capricorn', '♑', 'earth', 'B', 't:goat OR t:demon OR o:sacrifice', ['goat', 'mountain', 'winter'], 119],
  ['Aquarius', '♒', 'air', 'U', 't:bird OR t:elemental OR t:djinn OR keyword:flying', ['water', 'sky', 'storm'], 218],
  ['Pisces', '♓', 'water', 'U', 't:fish OR t:merfolk OR t:leviathan OR t:serpent OR t:kraken OR t:octopus OR t:whale', ['fish', 'sea', 'ocean'], 320],
  ['Aries', '♈', 'fire', 'R', 't:goat OR t:warrior OR t:berserker OR keyword:haste', ['ram', 'battle', 'fire'], 419],
  ['Taurus', '♉', 'earth', 'G', 't:ox OR t:beast OR t:boar OR t:elk', ['bull', 'pasture', 'garden'], 520],
  ['Gemini', '♊', 'air', 'U', 't:shapeshifter OR o:copy', ['twins', 'mirror', 'sky'], 620],
  ['Cancer', '♋', 'water', 'U', 't:crab OR t:turtle OR t:merfolk OR t:otter', ['crab', 'shore', 'moon'], 722],
  ['Leo', '♌', 'fire', 'W', 't:cat OR t:noble OR t:lion', ['lion', 'sun', 'crown'], 822],
  ['Virgo', '♍', 'earth', 'W', 't:cleric OR t:druid OR o:"gain"', ['maiden', 'harvest', 'wheat'], 922],
  ['Libra', '♎', 'air', 'W', 't:advisor OR t:soldier OR o:"each player"', ['justice', 'balance', 'scales'], 1022],
  ['Scorpio', '♏', 'water', 'B', 't:scorpion OR t:insect OR t:spider OR keyword:deathtouch', ['scorpion', 'night', 'poison'], 1121],
  ['Sagittarius', '♐', 'fire', 'R', 't:archer OR t:centaur OR keyword:reach', ['archer', 'centaur', 'hunt'], 1221],
];
function signOf(birth) {
  const [, m, d] = (birth || '').split('-').map(Number); if (!m) return null;
  const md = m * 100 + d;
  return ZODIAC.find(z => md <= z[6]) || ZODIAC[0]; // after Dec 21 wraps to Capricorn
}
function showSign() {
  const z = signOf($('mcBirth').value);
  $('mcSign').textContent = z ? `${z[1]} ${z[0]}, a ${z[2]} sign` : '';
}
function manaValue(o) {
  return [...(o.cost || '').matchAll(/\{([^}]+)\}/g)].reduce((t, m) => { const c = m[1].split('/')[0]; return t + (/^\d+$/.test(c) ? +c : /^[XYZ]$/i.test(c) ? 0 : 1); }, 0);
}
function seedOf(str) { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0; }
async function showMyCard() {
  const birth = $('mcBirth').value;
  if (!birth) { $('mcBirth').focus(); $('status').textContent = 'Pick your birthday first.'; return; }
  for (let t = 0; remixing && t < 60; t++) { $('status').textContent = 'One moment…'; await new Promise(r => setTimeout(r, 250)); } // let a remix that's under way finish
  if (remixing) return;
  try { localStorage.setItem('proxyforge.mycard', JSON.stringify({ birth, mood: $('mcMood').value, daily: $('mcDaily').checked })); } catch (e) {}
  const today = new Date(), day = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const daily = $('mcDaily').checked;
  let mood = $('mcMood').value;
  remixing = true; RNG = rng(seedOf(`${birth}|${daily ? day : ''}|${mood}`)); seededPick = true;
  const btns = ['remixAll', 'mcGo', ...PARTS.map(k => 'roll-' + k)].map($);
  btns.forEach(b => b.disabled = true);
  $('status').textContent = 'Reading the stars…';
  try {
    const z = signOf(birth);
    if (mood === 'any') mood = z ? z[3] : pick(['W', 'U', 'B', 'R', 'G', 'M']);
    const colorQ = `${SF_RANDOM} ${mood === 'M' ? 'c:m' : 'c=' + mood}`;
    let q = z ? `${colorQ} (${z[4]})` : colorQ, first;
    try { first = await sf(`/cards/search?order=name&unique=cards&q=${encodeURIComponent(q)}`); } catch (e) { first = null; }
    if (!first || !first.total_cards) { q = colorQ; first = await sf(`/cards/search?order=name&unique=cards&q=${encodeURIComponent(q)}`); } // no card of that color fits the sign
    const idx = Math.floor(RNG() * (first.total_cards || first.data.length)), per = first.data.length || 175;
    const pageNo = Math.floor(idx / per) + 1;
    const page = pageNo === 1 ? first : await sf(`/cards/search?order=name&unique=cards&page=${pageNo}&q=${encodeURIComponent(q)}`);
    const card = page.data[idx % per] || page.data[0];
    const { art: _a, artist: _b, ...fields } = cardText(card);
    let art = null, note = '';
    try {
      if (randSrc === 'commons') art = await cardArt({ ...readForm(), ...fields }, z && !/land/i.test(fields.type || '') ? [pick(z[5])] : []);
      else { // your own pictures, picked by the seed
        if (randSrc === 'folder' && await folderReady(true)) { const f = folder.files[Math.floor(RNG() * folder.files.length)], file = f.getFile ? await f.getFile() : f; art = { img: await loadBlobImage(file), blob: file, artist: '', own: true }; }
        else { const items = userArtItems(await idb.artAll()).sort((a, b) => a.added - b.added); if (items.length) { const it = items[Math.floor(RNG() * items.length)]; art = { img: await loadBlobImage(it.blob), blob: it.blob, artist: it.artist || '', own: true }; } }
      }
    } catch (e) { note = ' (no art this time: ' + e.message + ')'; }
    const look = randomLook();
    writeForm(look); writeForm(fields); showLookup(card); $('lookupName').value = card.name;
    if (art) {
      st.img = art.img; st.blob = art.blob; st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1; st.sample = false; useOwnArt(!!art.own);
      $('artist').value = art.artist; $('cardNotice').hidden = true; setCredit(art.own ? null : art);
    }
    st.edits++; activeStyle = null; markStyle(); renderLayerList(); saveDraft(); draw();
    const MOOD = { W: 'hopeful', U: 'calm', B: 'brooding', R: 'passionate', G: 'balanced', M: 'dreamy' };
    $('status').textContent = `Your ${daily ? 'card for today' : 'card'}: “${card.name}”, ${MOOD[mood]}${z ? `, ${z[1]} ${z[0]}` : ''}.${note}`;
  } catch (e) {
    $('status').textContent = 'Couldn’t reach Scryfall for your card. Try again in a moment.';
  } finally {
    RNG = Math.random; seededPick = false; remixing = false; btns.forEach(b => b.disabled = false);
  }
}
$('mcGo').onclick = showMyCard;
$('mcBirth').addEventListener('input', showSign);
try { const m = JSON.parse(localStorage.getItem('proxyforge.mycard') || 'null'); if (m) { $('mcBirth').value = m.birth || ''; $('mcMood').value = m.mood || 'any'; $('mcDaily').checked = m.daily !== false; } } catch (e) {}
showSign();

// ---------- art filter controls ----------
const FX_PAIRS = [['#1d1442', '#ffcf70', 'Midnight gold'], ['#2b0a0a', '#ff6b4a', 'Ember'], ['#0b2545', '#8ee3ef', 'Deep sea'], ['#1a1f16', '#c6ff4a', 'Toxic'],
  ['#111111', '#f1ead8', 'Newsprint'], ['#3a0ca3', '#ff8fd8', 'Vapor'], ['#3b1f0e', '#f4d6a0', 'Parchment'], ['#0d3b2e', '#f6f1d1', 'Verdigris']];
for (const [a, b, name] of FX_PAIRS) {
  const btn = document.createElement('button'); btn.type = 'button'; btn.title = name; btn.setAttribute('aria-label', name);
  btn.style.background = `linear-gradient(135deg, ${a} 50%, ${b} 50%)`;
  btn.onclick = () => { $('fxDark').value = a; $('fxLight').value = b; st.edits++; saveDraft(); draw(); };
  $('fxPal').append(btn);
}
function updateFxUI() {
  const fx = $('artFx').value;
  $('wearMore').hidden = $('wear').value === 'none' && $('misprint').value === 'none';
  $('fxAmtWrap').hidden = fx === 'none';
  $('fxAmtLabel').textContent = { stencil: 'Threshold', linedraw: 'Detail', pixtone: 'Pixel size', xray: 'Contrast', fried: 'Crunch', glass: 'Pane size', woodcut: 'Line size', blueprint: 'Detail', pencil: 'Shading', pixel: 'Pixel size', paint: 'Brush size', halftone: 'Dot size', pop: 'Dot size', posterize: 'Fewer colors', grain: 'Amount' }[fx] || 'Contrast';
  $('fxColors').hidden = !(fx === 'duotone' || fx === 'halftone');
  $('fxDarkLabel').firstChild.textContent = fx === 'halftone' ? 'Ink ' : 'Shadows ';
  $('fxLightLabel').firstChild.textContent = fx === 'halftone' ? 'Paper ' : 'Highlights ';
}
$('artFx').addEventListener('input', updateFxUI);
$('wear').addEventListener('input', updateFxUI);
$('misprint').addEventListener('input', updateFxUI);
$('wearShuffle').onclick = () => { $('wearSeed').value = String(Math.floor(Math.random() * 1e6)); st.edits++; saveDraft(); draw(); };
updateFxUI();

