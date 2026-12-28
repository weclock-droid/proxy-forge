// ---------- reference panel: built only into a local copy of the page (npm run build:local) ----------
// The data is built into this page by tools/build.mjs out of the project's own markdown files,
// so this stays one file that works from disk, from a web server or offline. Nothing is fetched.
const refDocs = (() => {
  try {
    const el = $('refData');
    const j = el && el.textContent.trim() ? JSON.parse(el.textContent) : null;
    return j && Array.isArray(j.docs) ? j.docs : [];
  } catch (e) { return []; }
})();
const esc0 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Reference lines are full of links, so bare URLs become real ones, and **bold** becomes bold.
const escBold = s => esc0(s)
  .replace(/(^|[\s(])(https?:\/\/[^\s)<]+)/g, (m, pre, url) => `${pre}<a href="${url}" target="_blank" rel="noopener">${url}</a>`)
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/(^|\s)([a-z0-9-]+\.(?:exe|js|png|mtga|tga|zip)\b)/gi, '$1<code class="code">$2</code>');
const escRx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Search terms, with a hyphen-free twin so "bleed-edge" and "bleed edge" find each other.
function refTerms() {
  const out = [];
  for (const raw of ($('refQ').value.match(/"[^"]*"|\S+/g) || [])) {
    const t = raw.replace(/^"|"$/g, '');
    if (!t) continue;
    const v = [...new Set([t, t.replace(/[-_]+/g, ' ')])].filter(Boolean);
    out.push(v.map(x => new RegExp(escRx(x), 'gi')));
  }
  return out;
}
function refRanges(text, variants) {
  const out = [];
  for (const rx of variants) {
    rx.lastIndex = 0;
    let m; while ((m = rx.exec(text))) { if (m[0]) out.push([m.index, m.index + m[0].length]); if (!m[0]) rx.lastIndex++; }
  }
  return out.sort((a, b) => a[0] - b[0]).reduce((acc, r) => { const p = acc[acc.length - 1]; if (p && r[0] <= p[1]) p[1] = Math.max(p[1], r[1]); else acc.push(r.slice()); return acc; }, []);
}
function refMark(text, ranges) {
  let out = '', i = 0;
  for (const [a, b] of ranges) { if (a < i) continue; out += escBold(String(text).slice(i, a)) + '<mark class="refmark">' + escBold(String(text).slice(a, b)) + '</mark>'; i = b; }
  return out + escBold(String(text).slice(i));
}
const refOpen = new Set();   // section keys the reader opened by hand
const refKey = (doc, i) => doc.id + ':' + i;
function refCardFrom(sec) { return sec && sec.card ? sec.card : null; }
// Fills the editor from a card entry in the local reference data.
function refLoadCard(sec) {
  const c = refCardFrom(sec); if (!c) return;
  const name = sec.title.replace(/^\d+\s*·\s*/, '').trim();
  if (st.layers.length && !confirm(`Load “${name}” into the editor?\n\nThis replaces the card you're editing, including its custom layers.`)) return;
  st.layers = []; st.sel = null; st.blank = false;
  st.editingId = null; updateSheetButtons();
  writeForm({ ...BLANK, name, cost: c.cost || '', type: c.type || '', rules: c.rules || '', flavor: '', pt: c.pt || '',
    artist: c.artist || '', info: c.info || '', note: '', layout: 'fade', border: 'none', round: true, rarity: '', setCode: '' });
  saveDraft(); draw();
  $('status').textContent = c.iko ? `Loaded ${name}. It plays as ${c.iko}.` : `Loaded ${name}.`;
  $('name').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function refRender() {
  const list = $('refList'), q = $('refQ').value.trim(), set = $('refSet').value;
  const terms = refTerms();
  list.innerHTML = '';
  if (!refDocs.length) {
    $('refCount').textContent = 'No reference data built in';
    list.innerHTML = '<p class="refnone">This copy of the page has no reference data baked in. Run <code class="code">node tools/build.mjs</code> in the project folder, then reload.</p>';
    return;
  }
  let secsShown = 0, secsAll = 0, hits = 0, anyOpen = false;
  const frag = document.createDocumentFragment();
  for (const doc of refDocs) {
    if (set !== 'all' && doc.id !== set) continue;
    const parts = [];
    doc.sections.forEach((sec, i) => {
      secsAll++;
      const titleRanges = terms.length ? terms.flatMap(v => refRanges(sec.title, v)) : [];
      const titleHit = terms.length ? terms.every(v => refRanges(sec.title, v).length) : false;
      let items = sec.items.map(it => ({ ...it, r: terms.flatMap(v => refRanges(it.text, v)) }));
      if (terms.length) {
        items = items.map(it => {  // a term can also be satisfied by the section title
          if (it.r.length) return it;
          return titleHit ? { ...it, r: [] } : null;
        }).filter(Boolean);
        if (!items.length) return;
      }
      secsShown++;
      hits += items.length;
      const key = refKey(doc, i);
      const open = terms.length ? true : refOpen.has(key);
      if (open) anyOpen = true;
      const d = document.createElement('details');
      d.className = 'refsec'; d.dataset.key = key; d.open = open;
      const card = refCardFrom(sec);
      d.innerHTML = `<summary><span>${titleRanges.length ? refMark(sec.title, titleRanges) : escBold(sec.title)}</span>`
        + `<span class="count">${items.length}</span></summary>`
        + `<ul class="refitems">` + items.map(it =>
            `<li class="${it.tag ? it.tag.split(' ')[0].toLowerCase() : ''}">`
            + (it.tag ? `<span class="reftag">${esc0(it.tag)}</span>` : '')
            + `${it.r.length ? refMark(it.text, it.r) : escBold(it.text)}</li>`).join('')
        + `</ul>`
        + (card ? `<div class="actions"><button type="button" class="refmore" data-load="${key}">Load into the editor</button></div>` : '');
      d.addEventListener('toggle', () => { if (d.open) refOpen.add(key); else refOpen.delete(key); });
      parts.push(d);
    });
    if (parts.length) for (const p of parts) frag.appendChild(p);
  }
  list.appendChild(frag);
  $('refCount').textContent = terms.length
    ? (secsShown ? `${secsShown} of ${secsAll} sections match “${q}” · ${hits} line${hits === 1 ? '' : 's'}` : `Nothing matches “${q}”`)
    : `${secsAll} sections · ${refDocs.reduce((n, d) => n + d.sections.length, 0)} in all`;
  $('refWhere').textContent = terms.length ? 'Highlighted below.' : 'Showing every section.';
  if (!secsShown) list.innerHTML = `<p class="refnone">Nothing matches “${esc0(q)}”. Try fewer words, or switch Sections to Everything.</p>`;
}
$('refQ').addEventListener('input', () => refRender());
$('refClear').onclick = () => { $('refQ').value = ''; refRender(); $('refQ').focus(); };
$('refSet').addEventListener('change', refRender);
$('refOpenAll').onclick = () => { for (const d of $('refList').querySelectorAll('.refsec')) { d.open = true; refOpen.add(d.dataset.key); } };
$('refCloseAll').onclick = () => { for (const d of $('refList').querySelectorAll('.refsec')) { d.open = false; refOpen.delete(d.dataset.key); } };
$('refList').addEventListener('click', e => {
  const b = e.target.closest('button[data-load]'); if (!b) return;
  const [docId, i] = b.dataset.load.split(':');
  const doc = refDocs.find(d => d.id === docId); if (!doc) return;
  refLoadCard(doc.sections[+i]);
});
// The published page carries no reference data (it comes from private local files), so the panel stays hidden.
if (refDocs.length) { $('ref').hidden = false; refRender(); } else $('refCount').textContent = 'No reference data built in';

// One small, read-mostly surface for tests/*.test.mjs. This is not part of the app's UI contract:
// nothing in this page reads it. It exists so the pure helpers can be exercised outside a browser, and
// it sits here, after every helper it names, so nothing is touched before it's initialised.
window.__pf = {
  W, H, BLEED, SAFE,
  fileBase, sfCacheable, refRanges, idb, cardCanvas, bleedSeam, proxyForgeBack,
  styles: () => STYLES.map(sty => ({ id: sty.id, preset: sty.preset || null, f: sty.f || {}, layers: styleLayers(sty) })),
  refDocs: () => refDocs,
  parseDeck: (...a) => parseDeck(...a),
  refTerms: (...a) => refTerms(...a),
};

// ---------- boot ----------
const draft = loadDraft();
if (draft) writeForm(draft);
st.img = st.sampleImg = makeSampleArt();
$('ornFile').addEventListener('change', e => loadOrnament(e.target.files[0]));
$('ornClear').addEventListener('click', () => { $('ornFile').value = ''; setOrnament(null); });
$('scaleFile').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (!f || !f.type.startsWith('image/')) return; loadBlobImage(f).then(setScaleTex).catch(() => {}); });
$('scaleClear').addEventListener('click', () => { $('scaleFile').value = ''; setScaleTex(null); });
try { const kept = localStorage.getItem('pf-scaletex'); if (kept) { const im = new Image(); im.onload = () => setScaleTex(im); im.src = kept; } } catch (e) {}
try { const kept = localStorage.getItem('pf-ornament'); if (kept) { const im = new Image(); im.onload = () => setOrnament(im); im.src = kept; } } catch (e) {}
st.img.onload = draw;
if (!draft) randomStart();
draw();
if (!draft) remix(['text', 'art'], true);
const fams = ['700 20px Spectral', '700 20px Cinzel', '700 20px "Cormorant SC"', '20px "IM Fell English SC"', '20px "Crimson Text"', 'italic 20px "Crimson Text"', '600 20px "IBM Plex Sans"'];
if (document.fonts) {
  Promise.all(fams.map(f => document.fonts.load(f).catch(() => {}))).then(() => { glyphCache.clear(); draw(); restoreSheet(); });
  document.fonts.ready.then(() => { glyphCache.clear(); draw(); });
  document.fonts.addEventListener?.('loadingdone', () => { glyphCache.clear(); draw(); });
} else restoreSheet();
