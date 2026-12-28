// ---------- one-click styles ----------
// Each style sets the look fields (and a custom-layout design where it uses one); text, art and frame color stay.
const STYLES = [
  { id: 'classic', name: 'Classic', preset: 'classic', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'retro', name: 'Old school', preset: 'oldschool', f: { layout: 'custom', border: '#f3f1ec', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'gilded', name: 'Gilded', preset: 'gilded', f: { layout: 'custom', border: 'gilt', pipStyle: 'flat', pipColor: '#ffffff' } },
  { id: 'fullart', name: 'Full art', f: { layout: 'fade', border: 'none', titleFont: 'Spectral', shade: '0.78', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'borderless', name: 'Borderless', preset: 'borderless', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'showcase', name: 'Showcase', f: { layout: 'panel', border: '#a9abae', titleFont: 'Cinzel', shade: '0.8', pipStyle: 'flat', pipColor: '#ffffff' } },
  { id: 'noir', name: 'Noir', f: { layout: 'fade', border: 'none', titleFont: 'Playfair Display', shade: '0.85', pipStyle: 'glyph', pipColor: '#ffffff', artFx: 'bw', fxAmt: '0.7' } },
  { id: 'popart', name: 'Pop art', preset: 'comic', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'outline', pipColor: '#ffffff', artFx: 'pop', fxAmt: '0.45' } },
  { id: 'riso', name: 'Risograph', preset: 'riso', f: { layout: 'custom', border: '#f4eedb', pipStyle: 'outline', pipColor: '#16377d', artFx: 'duotone', fxDark: '#1c448f', fxLight: '#ff70b8', fxAmt: '0.62' } },
  { id: 'retrogame', name: 'Retro game', preset: 'retro', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'classic', pipColor: '#ffffff', wear: 'light' } },
  { id: 'modern', name: 'Modern game', preset: 'modern', f: { layout: 'custom', border: 'none', pipStyle: 'flat', pipColor: '#ffffff', gloss: true } },
  { id: 'vhs', name: 'VHS tape', preset: 'vhs', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff', wear: 'light', gloss: true } },
  { id: 'macro', name: 'Image macro', preset: 'macro', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'demotiv', name: 'Demotivational', preset: 'demotiv', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'fried', name: 'Deep fried', preset: 'macro', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff', artFx: 'fried', fxAmt: '0.6', misprint: 'light' } },
  { id: 'splatter', name: 'Blood drip', preset: 'splatter', f: { layout: 'custom', border: 'none', pipStyle: 'solid', pipColor: '#141418', artFx: 'stencil', fxAmt: '0.5' } },
  { id: 'pixglow', name: 'Pixel glow', preset: 'pixglow', f: { layout: 'custom', border: 'none', pipStyle: 'pixel', pipColor: '#ffffff', artFx: 'pixtone', fxAmt: '0.5' } },
  { id: 'glowline', name: 'Neon line art', preset: 'glowline', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff', artFx: 'linedraw', fxAmt: '0.5' } },
  { id: 'retroposter', name: 'Retro poster', preset: 'retroposter', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff', wear: 'light' } },
  { id: 'xray', name: 'X-ray', preset: 'xray', f: { layout: 'custom', border: 'none', pipStyle: 'solid', pipColor: '#c9c3dc', artFx: 'xray', fxAmt: '0.5' } },
  { id: 'desktop', name: 'Desktop dialog', preset: 'desktop', f: { layout: 'custom', border: 'none', pipStyle: 'pixel', pipColor: '#ffffff' } },
  { id: 'menublue', name: 'Menu window: blue bevel', preset: 'menublue', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'menuslate', name: 'Menu window: slate glass', preset: 'menuslate', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'menuround', name: 'Menu window: silver tube', preset: 'menuround', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'menubluefull', name: 'Menu screen: blue bevel', preset: 'menubluefull', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'menuslatefull', name: 'Menu screen: slate glass', preset: 'menuslatefull', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'menuroundfull', name: 'Menu screen: blue stone', preset: 'menuroundfull', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'rpgitem', name: 'RPG item screen', preset: 'rpgitem', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'boardgame', name: 'Board game card', preset: 'boardgame', f: { layout: 'custom', border: '#f3f1ec', pipStyle: 'outline', pipColor: '#151515' } },
  { id: 'album', name: 'Fantasy album', preset: 'album', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff', wear: 'light' } },
  { id: 'sports', name: 'Vintage sports card', preset: 'sports', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff', wear: 'worn' } },
  { id: 'altered', name: 'Altered (paint pen)', preset: 'altered', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'linocut', name: 'Linocut print', preset: 'linocut', f: { layout: 'custom', border: 'none', pipStyle: 'glyph', pipColor: '#ffffff', artFx: 'lino', fxAmt: '0.5' } },
  { id: 'handdrawn', name: 'Hand-drawn', preset: 'handdrawn', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#2a2a2c' } },
  { id: 'collector', name: 'Creature collector', preset: 'collector', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'monster', name: 'Monster card', preset: 'monster', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'monsterbw', name: 'Monster (manga)', preset: 'monster', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#26262c', artFx: 'bw', fxAmt: '0.85' } },
  { id: 'kanji', name: 'Kanji landscape', preset: 'kanji', f: { layout: 'custom', border: 'none', pipStyle: 'glyph', pipColor: '#f6f2e8' } },
  { id: 'neon', name: 'Neon street', preset: 'neon', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'glass', name: 'Stained glass', preset: 'glass', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'classic', pipColor: '#ffffff', artFx: 'glass', fxAmt: '0.45' } },
  { id: 'tarot', name: 'Tarot card', preset: 'tarot', f: { layout: 'custom', border: '#efeadc', pipStyle: 'outline', pipColor: '#2a1d12', wear: 'light' } },
  { id: 'manuscript', name: 'Illuminated', preset: 'manuscript', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'edict', name: 'Gilded Edict', preset: 'edict', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'vignette', name: 'Storybook vignette', preset: 'vignette', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'kintsugi', name: 'Kintsugi', preset: 'kintsugi', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'yakisugi', name: 'Yakisugi (burnt wood)', preset: 'yakisugi', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'irezumi', name: 'Irezumi tattoo', preset: 'irezumi', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'woodblock', name: 'Woodblock print', preset: 'woodblock', f: { layout: 'custom', border: '#efeadc', pipStyle: 'outline', pipColor: '#1a1410', artFx: 'woodcut', fxAmt: '0.5' } },
  { id: 'blueprint', name: 'Blueprint', preset: 'blueprint', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#ffffff', artFx: 'blueprint', fxAmt: '0.5' } },
  { id: 'synth', name: 'Neon synthwave', preset: 'synth', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#29e3ff', artFx: 'duotone', fxDark: '#2b0a4a', fxLight: '#ff7ad9', fxAmt: '0.45' } },
  { id: 'sketch', name: 'Pencil sketch', preset: 'sketch', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#2f2f33', artFx: 'pencil', fxAmt: '0.5' } },
  { id: 'atlas', name: 'Atlas map', preset: 'atlas', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff', artFx: 'sepia', fxAmt: '0.45', wear: 'light' } },
  { id: 'polaroid', name: 'Polaroid', preset: 'polaroid', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#1f2a44' } },
  { id: 'token', name: 'Token', preset: 'token', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'bronze', name: 'Comic cover', preset: 'bronze', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff', wear: 'light' } },
  { id: 'fantasypb', name: 'Fantasy paperback', preset: 'fantasypb', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#f2efe6', artFx: 'cardtone', fxAmt: '0.4', wear: 'light' } },
  { id: 'titlecard', name: 'Title card', preset: 'titlecard', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'monitor', name: 'Monitor', preset: 'monitor', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'alert', name: 'Alert', preset: 'alert', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'arena', name: 'Arena', preset: 'arena', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'scales', name: 'Scales & scroll', preset: 'scales', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'pixel', name: 'Pixel hero', preset: 'pixel', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'pixel', pipColor: '#ffffff', artFx: 'pixel', fxAmt: '0.1' } },
  { id: 'storybook', name: 'Storybook gold', preset: 'storybook', f: { layout: 'custom', border: 'gilt', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'pack', name: 'Vintage pack', preset: 'pack', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#1d1d1d' } },
  { id: 'playtest', name: 'Playtest', preset: 'playtest', f: { layout: 'custom', border: '#efeadc', pipStyle: 'glyph', pipColor: '#1b1d26', artFx: 'copy', fxAmt: '0.5', misprint: 'light' } },
  { id: 'misprint', name: 'Playtest misprint', preset: 'playtest', f: { layout: 'custom', border: '#efeadc', pipStyle: 'glyph', pipColor: '#1b1d26', artFx: 'copy', fxAmt: '0.5', misprint: 'off' } },
  { id: 'wrist', name: 'Wrist computer', f: { layout: 'wrist', border: '#0b0b0c', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'console', name: 'Starship console', f: { layout: 'console', border: '#0b0b0c', pipStyle: 'flat', pipColor: '#ffffff' } },
  { id: 'oil', name: 'Oil painting', f: { layout: 'framed', border: '#0b0b0c', titleFont: 'Cormorant SC', shade: '0.78', pipStyle: 'classic', pipColor: '#ffffff', artFx: 'paint', fxAmt: '0.45' } },
  { id: 'paperback', name: 'Worn paperback', preset: 'paperback', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'glyph', pipColor: '#ece6da', wear: 'worn' } },
  { id: 'pulp', name: 'Pulp comic', preset: 'pulp', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#ffffff', wear: 'worn' } },
  { id: 'minimal', name: 'Minimal', preset: 'clean', f: { layout: 'custom', border: 'none', pipStyle: 'glyph', pipColor: '#ffffff' } },
  { id: 'comic', name: 'Comic', preset: 'shehulk', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'poster', name: 'Poster', preset: 'poster', f: { layout: 'custom', border: '#0b0b0c', pipStyle: 'solid', pipColor: '#f2c14e' } },
  { id: 'risoposter', name: 'Riso poster', preset: 'risoposter', f: { layout: 'custom', border: 'none', pipStyle: 'glyph', pipColor: '#9a0d12', artFx: 'risotone', fxAmt: '1', wear: 'light' } },
  { id: 'pxconsole', name: 'Pixel console', preset: 'pxconsole', f: { layout: 'custom', border: 'none', pipStyle: 'pixel', pipColor: '#ffffff', artFx: 'pixel', fxAmt: '0.1' } },
  { id: 'showdown', name: 'Showdown', preset: 'showdown', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'strips', name: 'Torn strips', preset: 'strips', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#111111' } },
  { id: 'manga', name: 'Vertical', preset: 'vertical', f: { layout: 'custom', border: 'none', pipStyle: 'glyph', pipColor: '#ffffff' } },
  { id: 'zine', name: 'Handwritten', preset: 'scrawl', f: { layout: 'custom', border: '#f3f1ec', pipStyle: 'outline', pipColor: '#111111' } },
  { id: 'vicecity', name: 'Vice City (GTA VI)', preset: 'vicecity', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'vicecity-wide', name: 'Vice City Widescreen', preset: 'vicecity-wide', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'vicecity-postcard', name: 'Visit Leonida Postcard', preset: 'vicecity-postcard', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'vicecity-fullart', name: 'Vice City Full Art', preset: 'vicecity-fullart', f: { layout: 'custom', border: 'none', pipStyle: 'outline', pipColor: '#ff2a85' } },
  { id: 'sailormoon-ccg', name: 'Sailor Moon CCG', preset: 'sailormoon-ccg', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'sailormoon-prism', name: 'Sailor Moon Prism', preset: 'sailormoon-prism', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'tactical-fullart', name: 'Tactical Noir Full Art', preset: 'tactical-fullart', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'tactical-framed', name: 'Tactical Noir Framed', preset: 'tactical-framed', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'tactical-dossier', name: 'Tactical Noir Dossier', preset: 'tactical-dossier', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'lcars', name: 'Star Trek LCARS', preset: 'lcars', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'hyrule-fullart', name: 'Hyrule Full Art', preset: 'hyrule-fullart', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'hyrule-uncommon', name: 'Hyrule Ornate', preset: 'hyrule-uncommon', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'hyrule-common', name: 'Hyrule Dungeon', preset: 'hyrule-common', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'hyrule-land', name: 'Hyrule Atlas Land', preset: 'hyrule-land', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'hyrule-basic', name: 'Hyrule Basic Land', preset: 'hyrule-basic', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
  { id: 'hyrule-token', name: 'Hyrule Token', preset: 'hyrule-token', f: { layout: 'custom', border: 'none', pipStyle: 'classic', pipColor: '#ffffff' } },
];
const STYLE_CAT = {
  classic: 'classic', retro: 'classic', gilded: 'classic', fullart: 'classic', borderless: 'classic', showcase: 'classic', noir: 'classic', oil: 'classic', minimal: 'classic',
  kanji: 'fantasy', storybook: 'fantasy', scales: 'fantasy', fantasypb: 'fantasy', glass: 'fantasy', tarot: 'fantasy', manuscript: 'fantasy', edict: 'fantasy', atlas: 'fantasy', 'hyrule-fullart': 'fantasy', 'hyrule-uncommon': 'fantasy', 'hyrule-common': 'fantasy', 'hyrule-land': 'fantasy', 'hyrule-basic': 'fantasy', 'hyrule-token': 'fantasy', token: 'classic',
  arena: 'games', retrogame: 'games', pixglow: 'games', collector: 'games', desktop: 'games', menublue: 'games', menuslate: 'games', menuround: 'games', menubluefull: 'games', menuslatefull: 'games', menuroundfull: 'games', rpgitem: 'games', boardgame: 'games', sports: 'games', monster: 'games', monsterbw: 'games', modern: 'games', vhs: 'games', pixel: 'games', pack: 'games', vicecity: 'games', 'vicecity-wide': 'games', 'vicecity-postcard': 'games', 'vicecity-fullart': 'games', 'sailormoon-ccg': 'games', 'sailormoon-prism': 'games',
  pxconsole: 'scifi', risoposter: 'print', showdown: 'comics', popart: 'comics', bronze: 'comics', pulp: 'comics', comic: 'comics', poster: 'comics', strips: 'comics', manga: 'comics', zine: 'comics',
  titlecard: 'comics', monitor: 'scifi', alert: 'scifi', console: 'scifi', wrist: 'scifi', neon: 'scifi', 'tactical-fullart': 'comics', 'tactical-framed': 'comics', 'tactical-dossier': 'comics', lcars: 'scifi', macro: 'memes', demotiv: 'memes', fried: 'memes', blueprint: 'scifi', synth: 'scifi',
  riso: 'print', splatter: 'print', glowline: 'print', retroposter: 'print', xray: 'print', album: 'print', altered: 'print', linocut: 'print', handdrawn: 'print', paperback: 'print', playtest: 'print', misprint: 'print', irezumi: 'print', yakisugi: 'print', kintsugi: 'print', woodblock: 'print', vignette: 'print', sketch: 'print', polaroid: 'print',
};
const STYLE_TABS = [['all', 'All'], ['classic', 'Classic'], ['fantasy', 'Fantasy'], ['games', 'Retro & games'], ['comics', 'Comics & pulp'], ['scifi', 'Sci-fi'], ['print', 'Print & paper'], ['memes', 'Memes'], ['mine', 'My styles']];
const styleLayers = sty => sty.preset ? PRESETS[sty.preset]().map((l, i) => ({ ...LDEF, ...l, id: 'p' + i }))
  : sty.layers ? sty.layers.map((l, i) => ({ ...LDEF, ...l, id: 'u' + i })) : [];
let activeStyle = null;
function buildStyles() {
  const box = $('styles'); box.textContent = '';
  for (const sty of STYLES) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.style = sty.id; b.setAttribute('aria-pressed', 'false');
    b.dataset.cat = sty.user ? 'mine' : STYLE_CAT[sty.id] || 'classic';
    const c = document.createElement('canvas'); c.width = Math.round(W * 0.24); c.height = Math.round(H * 0.24); c.setAttribute('aria-hidden', 'true');
    const t = document.createElement('span'); t.textContent = sty.name;
    b.append(c, t); b.onclick = () => applyStyle(sty); box.append(b);
  }
}
// Your own pictures (uploads, your library, your folder) start with no filter, and styles don't add one;
// pick a filter under Art filter whenever you like. Searched and official art take the style's filter.
const FX_KEYS = ['artFx', 'fxAmt', 'fxDark', 'fxLight'];
function useOwnArt(own) {
  st.ownArt = own;
  if (own && $('artFx').value !== 'none') { $('artFx').value = 'none'; updateFxUI(); saveDraft(); }
}
function styleLook(sty) {
  const f = { artFx: 'none', wear: 'none', gloss: false, misprint: 'none', ...sty.f };
  if (st.ownArt) for (const k of FX_KEYS) delete f[k];
  return f;
}
function applyStyle(sty) {
  writeForm(styleLook(sty));
  if (sty.preset) { applyPreset(sty.preset, true); updateLook(); }
  else if (sty.layers) { st.layers = sty.layers.map(l => ({ ...LDEF, ...l, id: newLid() })); st.sel = st.layers.find(l => l.src === 'name')?.id || st.layers[0]?.id || null; updateLook(); }
  activeStyle = sty.id; markStyle();
  $('randomNote').hidden = true;
  $('status').textContent = `${sty.name} style. Your text and art are unchanged.` + (st.ownArt && sty.f.artFx && sty.f.artFx !== 'none' ? ' Your own picture stays unfiltered; choose a filter under Art if you want one.' : '');
  renderLayerList(); saveDraft(); draw();
}
function markStyle() { for (const b of $('styles').children) b.setAttribute('aria-pressed', b.dataset.style === activeStyle); }
let styleTimer = 0, styleFontsAsked = false;
// Previews show the card you're editing in each style. They redraw shortly after the card changes.
function refreshStyles() {
  clearTimeout(styleTimer);
  styleTimer = setTimeout(() => {
    const o = readForm();
    if (!styleFontsAsked) { styleFontsAsked = true; Promise.all(STYLES.map(sty => fontsReadyFor({ ...o, ...sty.f, layers: sty.preset || sty.layers ? styleLayers(sty) : o.layers }))).then(refreshStyles); }
    STYLES.forEach((sty, i) => {
      const btn = $('styles').children[i]; if (!btn || btn.hidden) return; // styles in other tabs redraw when their tab opens
      const c = btn.querySelector('canvas'); if (!c) return;
      const g = c.getContext('2d'); g.setTransform(0.24, 0, 0, 0.24, 0, 0);
      try { render(g, { ...o, ...styleLook(sty), round: true, bleed: false, layers: sty.preset || sty.layers ? styleLayers(sty) : o.layers }, false); } catch (e) {}
    });
  }, styleFontsAsked ? 600 : 0);
}
// ---------- style groups and your own styles ----------
let styleTab = 'all';
try { styleTab = localStorage.getItem('proxyforge.styleTab') || 'all'; } catch (e) {}
function showStyleTab(id) {
  styleTab = STYLE_TABS.some(t => t[0] === id) ? id : 'all';
  try { localStorage.setItem('proxyforge.styleTab', styleTab); } catch (e) {}
  for (const b of $('styleTabs').children) b.setAttribute('aria-selected', b.dataset.tab === styleTab);
  let shown = 0;
  for (const b of $('styles').querySelectorAll('button[data-style]')) { b.hidden = styleTab !== 'all' && b.dataset.cat !== styleTab; if (!b.hidden) shown++; }
  let note = $('styles').querySelector('.empty');
  if (!shown) {
    if (!note) { note = document.createElement('span'); note.className = 'empty'; $('styles').append(note); }
    note.textContent = 'No styles of your own yet. Make a card look the way you like, name it below and press Save style.';
  } else if (note) note.remove();
  $('styles').scrollLeft = 0;
  refreshStyles();
}
for (const [id, name] of STYLE_TABS) {
  const b = document.createElement('button'); b.type = 'button'; b.dataset.tab = id; b.setAttribute('role', 'tab'); b.textContent = name;
  b.onclick = () => showStyleTab(id); $('styleTabs').append(b);
}
// Your styles: the look fields and the custom layers, saved in this browser.
const LOOK_KEYS = FIELDS.filter(k => !TEXT_KEYS.includes(k) && k !== 'rarity');
const LAYER_KEYS = new Set([...Object.keys(LDEF), 'vmid', 'tintBg', 'tintInk', 'tintBd', 'tintKw', 'tintPip']);
function cleanStyle(x) { // only plain, known settings: anything else in an imported file is dropped
  if (!x || typeof x !== 'object' || typeof x.name !== 'string' || !x.name.trim()) return null;
  const prim = v => ['string', 'number', 'boolean'].includes(typeof v);
  const f = {};
  for (const k of LOOK_KEYS) if (x.f && prim(x.f[k])) f[k] = typeof x.f[k] === 'string' ? x.f[k].slice(0, 200) : x.f[k];
  if (!Object.keys(f).length) return null;
  let layers = null;
  if (Array.isArray(x.layers)) layers = x.layers.slice(0, 60).filter(l => l && typeof l === 'object').map(l => {
    const o = {}; for (const k of Object.keys(l)) if (LAYER_KEYS.has(k) && prim(l[k])) o[k] = typeof l[k] === 'string' ? l[k].slice(0, 2000) : l[k];
    return o;
  });
  return { id: 'my-' + (typeof x.id === 'string' ? x.id.replace(/[^\w-]/g, '').slice(-24) : '') + Math.random().toString(36).slice(2, 6), name: x.name.trim().slice(0, 40), f, layers: f.layout === 'custom' ? layers : null, user: true };
}
function loadMyStyles() { try { return (JSON.parse(localStorage.getItem('proxyforge.mystyles') || '[]') || []).map(cleanStyle).filter(Boolean); } catch (e) { return []; } }
function saveMyStyles() {
  const mine = STYLES.filter(s => s.user).map(({ id, name, f, layers }) => ({ id, name, f, layers }));
  try { localStorage.setItem('proxyforge.mystyles', JSON.stringify(mine)); return true; } catch (e) { $('status').textContent = 'Couldn’t save your styles: this browser’s storage is full or blocked.'; return false; }
}
function rebuildStyles() {
  buildStyles(); showStyleTab(styleTab); markStyle(); styleFontsAsked = false; refreshStyles(); renderMyStyleList();
}
function renderMyStyleList() {
  const box = $('myStyleList'); box.textContent = '';
  for (const sty of STYLES.filter(s => s.user)) {
    const tag = document.createElement('span'), del = document.createElement('button');
    tag.append(sty.name); del.type = 'button'; del.textContent = '×'; del.title = `Delete “${sty.name}”`; del.setAttribute('aria-label', `Delete style ${sty.name}`);
    del.onclick = () => {
      if (!confirm(`Delete your style “${sty.name}”? This can’t be undone.`)) return;
      STYLES.splice(STYLES.indexOf(sty), 1); saveMyStyles(); if (activeStyle === sty.id) activeStyle = null; rebuildStyles();
      $('status').textContent = `Deleted “${sty.name}”.`;
    };
    tag.append(del); box.append(tag);
  }
}
$('saveStyle').onclick = () => {
  const name = $('myStyleName').value.trim();
  if (!name) { $('myStyleName').focus(); $('status').textContent = 'Give your style a name first.'; return; }
  const o = readForm(), f = {};
  for (const k of LOOK_KEYS) f[k] = o[k];
  const sty = cleanStyle({ name, f, layers: o.layout === 'custom' ? st.layers.map(({ id, ...l }) => l) : null });
  const same = STYLES.findIndex(s => s.user && s.name.toLowerCase() === name.toLowerCase());
  if (same >= 0) STYLES.splice(same, 1, sty); else STYLES.push(sty);
  if (!saveMyStyles()) return;
  $('myStyleName').value = ''; activeStyle = sty.id; rebuildStyles(); showStyleTab('mine');
  $('status').textContent = same >= 0 ? `Updated your style “${sty.name}”.` : `Saved “${sty.name}” under My styles.`;
};
$('myStyleName').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('saveStyle').click(); } });
$('exportStyles').onclick = () => {
  const mine = STYLES.filter(s => s.user).map(({ name, f, layers }) => ({ name, f, layers }));
  if (!mine.length) { $('status').textContent = 'You have no styles of your own to export yet.'; return; }
  const blob = new Blob([JSON.stringify({ app: 'proxy-forge', kind: 'styles', version: 1, styles: mine }, null, 1)], { type: 'application/json' });
  saveBlob(blob, 'proxy-forge-styles.json', $('status'));
};
$('importStyles').onclick = () => $('importStylesFile').click();
$('importStylesFile').onchange = async e => {
  const file = e.target.files[0]; e.target.value = ''; if (!file) return;
  try {
    if (file.size > 2e6) throw 0;
    const data = JSON.parse(await file.text()), list = Array.isArray(data) ? data : data.styles;
    const got = (Array.isArray(list) ? list : []).map(cleanStyle).filter(Boolean);
    if (!got.length) throw 0;
    for (const sty of got) {
      let name = sty.name, n = 2;
      while (STYLES.some(s => s.user && s.name.toLowerCase() === name.toLowerCase())) name = `${sty.name} (${n++})`;
      STYLES.push({ ...sty, name });
    }
    saveMyStyles(); rebuildStyles(); showStyleTab('mine');
    $('status').textContent = `Imported ${got.length} style${got.length > 1 ? 's' : ''} into My styles.`;
  } catch (err) { $('status').textContent = 'That file doesn’t contain any Proxy Forge styles.'; }
};
STYLES.push(...loadMyStyles());

buildStyles();
showStyleTab(styleTab);
renderMyStyleList();

// ---------- your art library ----------
// Every image you add is kept in this browser (IndexedDB), with a small thumbnail, so you can reuse it later.
const LIB_MAX = 200;
const libUrls = new Map();
const userArtItems = items => items.filter(x => x.blob && !String(x.id).startsWith('__'));
async function libRender() {
  let items = [];
  try { items = await idb.artAll(); } catch (e) { $('libHint').textContent = 'Your browser blocked saving images here (private window?). You can still use images normally.'; }
  items = userArtItems(items).sort((a, b) => b.added - a.added);
  $('libCount').textContent = items.length;
  const grid = $('libGrid'); grid.textContent = '';
  for (const it of items) {
    let url = libUrls.get(it.id); if (!url) { url = URL.createObjectURL(it.thumb || it.blob); libUrls.set(it.id, url); }
    const wrap = document.createElement('div'), use = document.createElement('button'), im = document.createElement('img'), del = document.createElement('button');
    wrap.className = 'item'; wrap.setAttribute('role', 'listitem');
    use.type = 'button'; use.className = 'use'; use.title = it.name || 'Saved image'; im.src = url; im.alt = it.name || 'Saved image'; im.loading = 'lazy'; use.append(im);
    use.onclick = () => libUse(it);
    del.type = 'button'; del.className = 'del'; del.textContent = '×'; del.setAttribute('aria-label', `Remove ${it.name || 'this image'} from your library`);
    del.onclick = async () => {
      if (!confirm('Remove this image from your library? It will be deleted from this browser.')) return;
      await idb.artDel(it.id).catch(() => {}); URL.revokeObjectURL(libUrls.get(it.id)); libUrls.delete(it.id); libRender();
    };
    wrap.append(use, del); grid.append(wrap);
  }
}
async function libThumb(img) {
  const k = Math.min(1, 240 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(r, 'image/jpeg', .8));
}
async function libPrune(limit = LIB_MAX) {
  const items = userArtItems(await idb.artAll()).sort((a, b) => (a.added || 0) - (b.added || 0));
  for (const old of items.slice(0, Math.max(0, items.length - limit))) {
    await idb.artDel(old.id).catch(() => {});
    if (libUrls.has(old.id)) { URL.revokeObjectURL(libUrls.get(old.id)); libUrls.delete(old.id); }
  }
}
async function libAdd(blob, name, artist) {
  if (!blob || !blob.size) return false;
  try {
    const id = 'a' + blob.size + '-' + String(name || '').replace(/[^\w.-]/g, '').slice(0, 40);
    const img = await loadBlobImage(blob);
    await idb.artPut({ id, blob, thumb: await libThumb(img), name: String(name || '').slice(0, 80), artist: String(artist || '').slice(0, 80), added: Date.now() });
    await libPrune();
    libRender(); return true;
  } catch (e) { return false; }
}
async function libUse(it) {
  try {
    const img = await loadBlobImage(it.blob);
    idb.artPut({ ...it, added: Date.now() }).catch(() => {});
    st.img = img; st.blob = it.blob; st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1; st.sample = false; st.edits++; useOwnArt(true);
    if (it.artist) $('artist').value = it.artist;
    setCredit(null); $('cardNotice').hidden = true; saveDraft(); draw();
    $('libHint').textContent = `Using ${it.name ? '“' + it.name + '”' : 'your saved image'}.`;
  } catch (e) { $('libHint').textContent = 'That image couldn’t be opened.'; }
}
$('libSave').onclick = async () => {
  if (!st.blob || st.sample) { $('libHint').textContent = 'Add or pick some art first, then save it here.'; return; }
  const ok = await libAdd(st.blob, st.blob.name || ($('name').value ? $('name').value + ' art' : 'Saved art'), $('artist').value);
  $('libHint').textContent = ok ? 'Saved to your library.' : 'Couldn’t save that image here.';
  $('artLib').open = true;
};
libRender();

// ---------- your own folder ----------
// Where browsers allow it (Chrome, Edge), the folder is remembered between visits and read again when needed;
// elsewhere the pictures are read once and kept until the page is closed.
const IMG_EXT = /\.(jpe?g|png|webp|gif|avif|bmp)$/i;
const folder = { handle: null, name: '', files: [], bag: [] };
let randSrc = 'commons';
try { randSrc = localStorage.getItem('proxyforge.randSrc') || 'commons'; } catch (e) {}
function showRandSrc() {
  $('randSrc').value = randSrc; $('folderRow').hidden = randSrc !== 'folder';
  $('roll-art').title = randSrc === 'folder' ? 'A random picture from your folder' : randSrc === 'library' ? 'A random picture from your art library' : 'Public-domain art from Wikimedia Commons, picked to match the card';
}
$('randSrc').addEventListener('change', e => { randSrc = e.target.value; try { localStorage.setItem('proxyforge.randSrc', randSrc); } catch (er) {} showRandSrc(); });
async function scanHandle(dir, out, depth = 0) {
  for await (const h of dir.values()) {
    if (out.length >= 5000) return;
    if (h.kind === 'file' && IMG_EXT.test(h.name)) out.push(h);
    else if (h.kind === 'directory' && depth < 3) await scanHandle(h, out, depth + 1);
  }
}
async function folderReady(ask) {
  if (folder.files.length) return true;
  if (!folder.handle) return false;
  let perm = await folder.handle.queryPermission?.({ mode: 'read' });
  if (perm !== 'granted' && ask) perm = await folder.handle.requestPermission?.({ mode: 'read' });
  if (perm !== 'granted') { $('folderHint').textContent = `“${folder.name}” needs your OK again: press Choose a folder… or Remix's Art button.`; return false; }
  const out = []; await scanHandle(folder.handle, out); folder.files = out; folder.bag = [];
  $('folderHint').textContent = `${out.length} picture${out.length === 1 ? '' : 's'} in “${folder.name}”.`;
  return out.length > 0;
}
$('folderPick').onclick = async () => {
  if (window.showDirectoryPicker) {
    try {
      const h = await showDirectoryPicker({ id: 'proxyforge-art', mode: 'read' });
      folder.handle = h; folder.name = h.name; folder.files = [];
      idb.artPut({ id: '__folder', handle: h, name: h.name, added: 0 }).catch(() => {});
      $('folderHint').textContent = 'Reading the folder…';
      if (!(await folderReady(true))) $('folderHint').textContent = `No pictures found in “${h.name}”.`;
    } catch (e) { if (e.name !== 'AbortError') $('folderInput').click(); }
  } else $('folderInput').click();
};
$('folderInput').onchange = e => {
  const files = [...e.target.files].filter(f => IMG_EXT.test(f.name) || f.type.startsWith('image/'));
  folder.handle = null; folder.files = files; folder.bag = [];
  folder.name = (files[0]?.webkitRelativePath || '').split('/')[0] || 'your folder';
  $('folderHint').textContent = files.length ? `${files.length} picture${files.length === 1 ? '' : 's'} in “${folder.name}” (until you close this page).` : 'No pictures found in that folder.';
  e.target.value = '';
};
// a shuffled bag, so every picture comes up once before any repeats
function drawFromBag(list, bag) {
  if (!bag.length) bag.push(...list.map((_, i) => i).sort(() => Math.random() - .5));
  return list[bag.pop()];
}
const libBag = { list: [], bag: [] };
async function ownArt(ask = true) {
  if (randSrc === 'folder' || (randSrc !== 'library' && (folder.files.length || folder.handle))) {
    if (await folderReady(ask)) {
      const f = drawFromBag(folder.files, folder.bag), file = f.getFile ? await f.getFile() : f;
      return { img: await loadBlobImage(file), blob: file, artist: '', name: file.name };
    }
    if (randSrc === 'folder') throw new Error('Choose a folder of pictures first (under Art).');
  }
  const items = userArtItems(await idb.artAll());
  if (!items.length) throw new Error('Your art library is empty. Add some pictures first.');
  if (items.length !== libBag.list.length) { libBag.list = items; libBag.bag = []; }
  const it = drawFromBag(libBag.list, libBag.bag);
  return { img: await loadBlobImage(it.blob), blob: it.blob, artist: it.artist || '', name: it.name };
}
idb.artAll().then(items => {
  const f = items.find(x => x.id === '__folder');
  if (f && f.handle) { folder.handle = f.handle; folder.name = f.name; $('folderHint').textContent = `Using “${f.name}”. It's read when you first need a picture.`; }
}).catch(() => {});
showRandSrc();
for (const k of FIELDS) $(k).addEventListener('input', () => { if (activeStyle) { activeStyle = null; markStyle(); } });

// ---------- art search ----------
// Search public-domain art by your own words in one of three open collections and pick from the results.
// Each source returns items { key, thumb, full, title, artist, license, page }; only the words you type are sent.
const cleanArtist = html => { let a = plain(html); if (!a || /unknown/i.test(a)) a = 'Unknown artist'; return a.length > 48 ? a.slice(0, 46).trim() + '…' : a; };
const cleanTitle = t => t.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '').replace(/\s*-\s*Google Art Project.*$/i, '').replace(/_/g, ' ');
const shorten = (t, n = 90) => (t || 'Untitled').length > n ? t.slice(0, n - 1).trim() + '…' : (t || 'Untitled');
const ldGet = async u => { const r = await fetch(u, { headers: { Accept: 'application/ld+json' } }); if (!r.ok) throw new Error('lookup'); return r.json(); };
const ART_SOURCES = {
  commons: {
    name: 'Wikimedia Commons',
    about: 'Searches <a href="https://commons.wikimedia.org/wiki/Category:Google_Art_Project_works" target="_blank" rel="noopener">Wikimedia Commons</a> (commons.wikimedia.org) for museum paintings scanned by the Google Art Project, and shows only images Commons marks as public domain. Remix’s <b>Art</b> button searches here too.',
    async more(S) {
      const out = [];
      for (let pass = 0; pass < 2 && out.length < 8 && S.offset >= 0; pass++) {
        // first artworks with the words in their title, then anywhere in their description
        const words = S.q.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim();
        const query = S.plain ? `${words} "Google Art Project" filetype:bitmap` : `${words.split(/\s+/).map(w => 'intitle:' + w).join(' ')} "Google Art Project" filetype:bitmap`;
        const j = await (await fetch(`${COMMONS}&generator=search&gsrnamespace=6&gsrlimit=24&gsroffset=${S.offset}&gsrsearch=${encodeURIComponent(query)}` +
          '&prop=imageinfo&iiprop=url|size|extmetadata&iiextmetadatafilter=LicenseShortName|Artist&iiurlwidth=320')).json();
        for (const p of Object.values(j.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0))) {
          const i = p.imageinfo?.[0]; if (!i) continue;
          const lic = i.extmetadata?.LicenseShortName?.value || '';
          if (!/public domain|cc0|pd/i.test(lic) || Math.min(i.width, i.height) < 700) continue;
          const w = [1920, 1280].find(x => i.width > x); // Commons only serves certain widths
          out.push({ key: p.title, thumb: i.thumburl, full: w ? i.thumburl.replace(/\/\d+px-/, `/${w}px-`) : i.url, title: cleanTitle(p.title),
            artist: cleanArtist(i.extmetadata?.Artist?.value), license: 'public domain', page: i.descriptionurl });
        }
        if (j.continue) S.offset = j.continue.gsroffset;
        else if (!S.plain) { S.plain = true; S.offset = 0; }
        else S.offset = -1;
      }
      return out;
    },
  },
  wellcome: {
    name: 'Wellcome Collection',
    about: 'Searches the <a href="https://wellcomecollection.org/search/images" target="_blank" rel="noopener">Wellcome Collection</a> (wellcomecollection.org), a London museum and library: old prints, drawings and paintings of medicine, alchemy, magic, monsters and more. Only images marked public domain or CC0 are shown.',
    async more(S) {
      S.page = (S.page || 0) + 1;
      const j = await (await fetch(`https://api.wellcomecollection.org/catalogue/v2/images?query=${encodeURIComponent(S.q)}&pageSize=24&page=${S.page}` +
        '&locations.license=pdm,cc-0&include=source.contributors')).json();
      if (!j.totalPages || S.page >= j.totalPages) S.offset = -1;
      return (j.results || []).map(x => {
        const base = (x.thumbnail?.url || x.locations?.[0]?.url || '').replace(/\/info\.json$/, '');
        const lic = x.locations?.[0]?.license?.id;
        return { key: x.id, thumb: base + '/full/320,/0/default.jpg', full: base + '/full/!1600,1600/0/default.jpg', title: shorten(x.source?.title),
          artist: x.source?.contributors?.[0]?.agent?.label || 'Unknown artist', license: lic === 'cc-0' ? 'CC0' : 'public domain',
          page: `https://wellcomecollection.org/works/${x.source?.id}` };
      }).filter(x => x.thumb.startsWith('https://'));
    },
  },
  photos: {
    name: 'Wikimedia Commons photos',
    about: 'Searches photographs on <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikimedia Commons</a> (commons.wikimedia.org) that are marked CC0 or public domain: landscapes, nature, cities, animals and old archive photos. Only those two licenses are shown.',
    async more(S) {
      const out = [];
      // CC0 photos first, then ones marked public domain
      const passes = ['haswbstatement:P275=Q6938433', 'haswbstatement:P6216=Q19652'];
      for (let tries = 0; tries < 2 && out.length < 8 && S.offset >= 0; tries++) {
        S.pass = S.pass || 0;
        const words = S.q.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim();
        const j = await (await fetch(`${COMMONS}&generator=search&gsrnamespace=6&gsrlimit=24&gsroffset=${S.offset}&gsrsearch=${encodeURIComponent(`${words} filetype:bitmap -"Google Art Project" ${passes[S.pass]}`)}` +
          '&prop=imageinfo&iiprop=url|size|extmetadata&iiextmetadatafilter=LicenseShortName|Artist&iiurlwidth=320')).json();
        for (const p of Object.values(j.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0))) {
          const i = p.imageinfo?.[0]; if (!i) continue;
          const lic = i.extmetadata?.LicenseShortName?.value || '';
          if (!/public domain|cc0|pd/i.test(lic) || Math.min(i.width, i.height) < 700) continue;
          const w = [1920, 1280].find(x => i.width > x);
          out.push({ key: p.title, thumb: i.thumburl, full: w ? i.thumburl.replace(/\/\d+px-/, `/${w}px-`) : i.url, title: cleanTitle(p.title),
            artist: cleanArtist(i.extmetadata?.Artist?.value), license: /cc0/i.test(lic) ? 'CC0' : 'public domain', page: i.descriptionurl });
        }
        if (j.continue) S.offset = j.continue.gsroffset;
        else if (S.pass < passes.length - 1) { S.pass++; S.offset = 0; }
        else S.offset = -1;
      }
      return out;
    },
  },
  nasa: {
    name: 'NASA Image Library',
    about: 'Searches the <a href="https://images.nasa.gov" target="_blank" rel="noopener">NASA Image and Video Library</a> (images.nasa.gov): space, planets, nebulae, Earth from orbit, rockets and aircraft. NASA images are generally not copyrighted; check the credit for the rare exception.',
    async more(S) {
      S.page = (S.page || 0) + 1;
      const j = await (await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(S.q)}&media_type=image&page_size=24&page=${S.page}`)).json();
      const items = j.collection?.items || [];
      if (!items.length || !(j.collection?.links || []).some(l => l.rel === 'next')) S.offset = -1;
      return items.map(x => {
        const d = x.data?.[0] || {}, id = d.nasa_id, thumb = x.links?.find(l => l.render === 'image')?.href || x.links?.[0]?.href;
        if (!id || !thumb) return null;
        return { key: id, thumb, full: thumb, title: shorten(d.title || id), artist: d.photographer || d.secondary_creator || ('NASA' + (d.center ? ' / ' + d.center : '')),
          license: 'public domain (NASA)', page: `https://images.nasa.gov/details/${encodeURIComponent(id)}`,
          resolve: async () => { // the search only gives a thumbnail; the asset list has the bigger sizes
            const a = await (await fetch(`https://images-api.nasa.gov/asset/${encodeURIComponent(id)}`)).json();
            const hrefs = (a.collection?.items || []).map(i => i.href.replace(/^http:/, 'https:').replace(/ /g, '%20'));
            return hrefs.find(h => /~large\.(jpe?g|png)$/i.test(h)) || hrefs.find(h => /~medium\.(jpe?g|png)$/i.test(h)) || hrefs.find(h => /~orig\.(jpe?g|png)$/i.test(h)) || thumb;
          } };
      }).filter(Boolean);
    },
  },
  rijks: {
    name: 'Rijksmuseum',
    about: 'Searches the <a href="https://www.rijksmuseum.nl/en/rijksstudio" target="_blank" rel="noopener">Rijksmuseum</a> in Amsterdam (rijksmuseum.nl): Dutch paintings, prints and objects, all free to use (CC0). It matches object descriptions; Dutch words often find more (draak = dragon, schip = ship).',
    async more(S) {
      if (!S.ids) { // the search returns object ids; each needs three small lookups to reach its image
        let j = await (await fetch(`https://data.rijksmuseum.nl/search/collection?description=${encodeURIComponent(S.q)}&imageAvailable=true`)).json();
        if (!j.orderedItems?.length) j = await (await fetch(`https://data.rijksmuseum.nl/search/collection?title=${encodeURIComponent(S.q)}&imageAvailable=true`)).json();
        S.ids = (j.orderedItems || []).map(x => x.id); S.next = j.next?.id || null;
      }
      if (!S.ids.length && S.next) { const j = await (await fetch(S.next)).json(); S.ids = (j.orderedItems || []).map(x => x.id); S.next = j.next?.id || null; }
      const batch = S.ids.splice(0, 12);
      if (!S.ids.length && !S.next) S.offset = -1;
      const got = await Promise.allSettled(batch.map(async id => {
        const o = await ldGet(id), vi = await ldGet(o.shows[0].id), d = await ldGet(vi.digitally_shown_by[0].id);
        const base = d.access_point[0].id.replace(/\/full\/.*$/, '');
        const names = (o.identified_by || []).filter(x => x.type === 'Name');
        const en = names.find(x => (x.language || []).some(l => /english|300388277/i.test(JSON.stringify(l))));
        const maker = o.produced_by?.part?.[0]?.carried_out_by?.[0]?.id || o.produced_by?.carried_out_by?.[0]?.id || null;
        return { key: id, thumb: base + '/full/320,/0/default.jpg', full: base + '/full/1600,/0/default.jpg', title: shorten((en || names[0])?.content),
          artist: null, makerUrl: maker, license: 'CC0', page: id };
      }));
      return got.filter(x => x.status === 'fulfilled').map(x => x.value);
    },
  },
};
let artSearch = { seen: new Set() };
function showArtAbout() {
  const src = ART_SOURCES[$('artSrc').value];
  $('artAbout').innerHTML = src.about + ' Only the words you type are sent.';
}
$('artSrc').addEventListener('change', () => { showArtAbout(); if ($('artQ').value.trim()) searchArt(false); });
showArtAbout();
async function searchArt(more) {
  const q = $('artQ').value.trim(), srcKey = $('artSrc').value, src = ART_SOURCES[srcKey];
  if (!q) { $('artQ').focus(); $('artHint').textContent = 'Type what you’re looking for, like “dragon” or “ship in a storm”.'; return; }
  if (!more) { artSearch = { q, src: srcKey, offset: 0, plain: false, seen: new Set() }; $('artGrid').textContent = ''; }
  if (artSearch.offset < 0) return;
  $('artGo').disabled = $('artMore').disabled = true; $('artHint').textContent = `Searching ${src.name} for “${q}”…`;
  try {
    const items = await src.more(artSearch);
    for (const it of items) {
      if (artSearch.seen.has(it.key)) continue;
      artSearch.seen.add(it.key);
      const b = document.createElement('button'), im = document.createElement('img');
      b.type = 'button'; b.setAttribute('role', 'listitem'); b.title = `${it.title} · ${it.artist || src.name} · ${it.license} · ${src.name}`;
      im.src = it.thumb; im.alt = it.title; im.loading = 'lazy'; b.append(im);
      b.onclick = () => useSearchArt(it, src, q, b);
      $('artGrid').append(b);
    }
    const total = $('artGrid').children.length;
    $('artMore').hidden = artSearch.offset < 0;
    $('artHint').textContent = total ? `${total} result${total > 1 ? 's' : ''} from ${src.name} for “${q}”. Pick one to use it.`
      : `${src.name} had nothing free to use for “${q}”. Try a simpler word, or another source.`;
  } catch (e) { $('artHint').textContent = `Couldn’t reach ${src.name}. Check your connection, or try another source.`; }
  $('artGo').disabled = $('artMore').disabled = false;
}
async function useSearchArt(it, src, q, btn) {
  btn.disabled = true; st.edits++; $('artHint').textContent = `Loading that artwork from ${src.name}…`;
  try {
    const r = await fetch(it.resolve ? await it.resolve() : it.full); if (!r.ok) throw 0;
    const blob = await r.blob(), img = await loadBlobImage(blob);
    let artist = it.artist;
    if (!artist && it.makerUrl) { try { const per = await ldGet(it.makerUrl); artist = (per.identified_by || []).find(x => x.type === 'Name')?.content; } catch (e) {} }
    if (/^(anoniem|anonymous|onbekend)$/i.test(artist || '')) artist = '';
    const art = { img, blob, artist: artist || 'Unknown artist', title: it.title, url: it.page, word: q, source: src.name, license: it.license };
    st.img = img; st.blob = blob; st.zoom = 1; st.ox = 0; st.oy = 0; $('zoom').value = 1; st.sample = false; st.edits++; useOwnArt(false);
    $('artist').value = art.artist; $('cardNotice').hidden = true; setCredit(art);
    $('randomNote').hidden = true; saveDraft(); draw();
    $('artHint').textContent = `Using “${art.title}” from ${src.name}.`;
  } catch (e) { $('artHint').textContent = 'That artwork couldn’t be loaded. Try another.'; }
  btn.disabled = false;
}
$('artGo').onclick = () => searchArt(false);
$('artMore').onclick = () => searchArt(true);
$('artQ').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); searchArt(false); } });

// ---------- design colors ----------
// One place to recolor a whole custom design: every box/strip background, and the text that sits on them
// (or that shares their text color). Stickers and starbursts keep their own colors.
const DS_PAIRS = [['#b0281e', '#efe6d2', 'Red & cream'], ['#111111', '#f2f2f2', 'Black & white'], ['#e2b33c', '#151515', 'Mustard & black'],
  ['#1f6f78', '#f4efe2', 'Teal & cream'], ['#5b2a86', '#f7d9ff', 'Purple & pink'], ['#f1ead8', '#1a1a1a', 'Newsprint'], ['#2e5e2a', '#e9f2c9', 'Moss'], ['#0b2545', '#8ee3ef', 'Deep sea']];
function plainBg(L) { return L.bg === 'box' || L.bg === 'strips'; }
function designColors() { // the current colors, read from the first layer with a box or strip
  const L = st.layers.find(plainBg);
  return L ? { bg: L.bgColor, ink: L.color } : null;
}
function syncDesignColors() {
  const c = designColors(); if (!c) return;
  if (document.activeElement !== $('dsBg')) $('dsBg').value = c.bg;
  if (document.activeElement !== $('dsInk')) $('dsInk').value = c.ink;
}
function recolorDesign(bg, ink) {
  const old = designColors(); if (!old) { $('status').textContent = 'This design has no boxes or strips to recolor.'; return; }
  for (const L of st.layers) {
    if (/sticker|barcode|price|burst/.test(L.bg)) continue;
    if (bg && (plainBg(L) || /^(bands|ribbon|pinstripe|parchment)$/.test(L.bg))) { L.bgColor = bg; delete L.tintBg; } // a chosen colour replaces the card-colour tint
    if (ink && (plainBg(L) || L.color === old.ink)) {
      delete L.tintInk;
      if (L.pip !== 'inherit' && L.pipColor === L.color) L.pipColor = ink;
      L.color = ink;
    }
  }
  layersChanged();
}
for (const [a, b, name] of DS_PAIRS) {
  const btn = document.createElement('button'); btn.type = 'button'; btn.title = name; btn.setAttribute('aria-label', name);
  btn.style.background = `linear-gradient(135deg, ${a} 50%, ${b} 50%)`;
  btn.onclick = () => { $('dsBg').value = a; $('dsInk').value = b; recolorDesign(a, b); };
  $('dsPal').append(btn);
}
$('dsBg').addEventListener('input', e => recolorDesign(e.target.value, null));
$('dsInk').addEventListener('input', e => recolorDesign(null, e.target.value));

// ---------- symbols panel ----------
const SLOTS = [['SET', 'Set symbol (all rarities)'], ['SET:C', 'Common only'], ['SET:U', 'Uncommon only'], ['SET:R', 'Rare only'], ['SET:M', 'Mythic only']];
let pendingSym = null;
const removeSymbol = code => { symLib.delete(code); symVersion++; saveSymbols(); renderSymbols(); draw(); };
function renderSymbols() {
  const list = $('symList'); list.textContent = '';
  for (const [code, v] of symLib) {
    if (code.startsWith('SET')) continue;
    const d = document.createElement('div'); d.className = 'sym';
    const im = document.createElement('img'); im.src = v.src; im.alt = '';
    const c = document.createElement('code'); c.textContent = '{' + code + '}';
    const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.title = 'Remove';
    x.setAttribute('aria-label', 'Remove symbol ' + code); x.onclick = () => removeSymbol(code);
    d.append(im, c, x); list.append(d);
  }
  const slots = $('setSlots'); slots.textContent = '';
  for (const [code, label] of SLOTS) {
    const v = symLib.get(code);
    const d = document.createElement('div'); d.className = 'slot';
    const im = document.createElement('img'); im.alt = '';
    const r = code === 'SET' ? null : code.slice(4);
    const prev = v ? null : r ? null : rarityImage('R', true);
    if (v) im.src = v.src; else if (prev) im.src = prev.toDataURL ? prev.toDataURL() : prev.src; else im.style.visibility = 'hidden';
    const t = document.createElement('span'); t.className = 't';
    t.textContent = label + (v ? '' : code === 'SET' ? ' · built-in gem' : ' · uses set symbol');
    const b = document.createElement('div'); b.className = 'b';
    const up = document.createElement('button'); up.type = 'button'; up.textContent = v ? 'Replace…' : 'Choose image…';
    up.setAttribute('aria-label', (v ? 'Replace ' : 'Choose ') + label.toLowerCase());
    up.onclick = () => { pendingSym = code; $('symFile').click(); };
    b.append(up);
    if (v) { const x = document.createElement('button'); x.type = 'button'; x.textContent = 'Remove'; x.onclick = () => removeSymbol(code); b.append(x); }
    d.append(im, t, b); slots.append(d);
  }
}
$('symAdd').onclick = () => {
  const code = $('symCode').value.trim().replace(/^\{|\}$/g, '').toUpperCase().replace(/\s/g, '');
  if (!/^[A-Z0-9/+\-½∞]{1,12}$/.test(code)) { $('status').textContent = 'Type a symbol code first: letters or numbers, like B, 2 or HEART.'; $('symCode').focus(); return; }
  pendingSym = code; $('symFile').click();
};
$('symFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f || !pendingSym) return;
  const code = pendingSym; pendingSym = null;
  try {
    const ok = putSymbol(code, await shrinkImage(f));
    $('status').textContent = !ok ? 'Added for now, but this browser is out of storage space, so it will be gone after a reload. Try a smaller image.'
      : code.startsWith('SET') ? 'Set symbol updated.' : `Added {${code}}. Type it in any text box.`;
    if (!code.startsWith('SET')) $('symCode').value = '';
  } catch (err) { $('status').textContent = 'Couldn’t read that image.'; }
  renderSymbols(); draw();
};
renderSymbols();

// ---------- phone preview size ----------
// On phones the card stays pinned above the fields; "Bigger" shows it at full width instead (not pinned).
function setBig(on) {
  $('mat').classList.toggle('big', on);
  $('matSize').textContent = on ? 'Smaller' : 'Bigger'; $('matSize').setAttribute('aria-pressed', on);
  try { localStorage.setItem('proxyforge.bigPreview', on ? '1' : ''); } catch (e) {}
}
$('matSize').onclick = () => { const on = !$('mat').classList.contains('big'); setBig(on); if (on) $('mat').scrollIntoView({ block: 'start', behavior: 'smooth' }); };
try { if (localStorage.getItem('proxyforge.bigPreview')) setBig(true); } catch (e) {}

