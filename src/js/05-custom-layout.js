// ---------- custom layout ----------
const FONTS = {
  spectral: { label: 'Spectral (classic serif)', f: '"Spectral", Georgia, serif', wt: 700, g: 'Classic' },
  cinzel: { label: 'Cinzel (engraved caps)', f: '"Cinzel", Georgia, serif', wt: 700, g: 'Classic' },
  cormorant: { label: 'Cormorant SC', f: '"Cormorant SC", Georgia, serif', wt: 700, g: 'Classic' },
  fell: { label: 'IM Fell (old print)', f: '"IM Fell English SC", Georgia, serif', wt: 400, g: 'Classic' },
  crimson: { label: 'Crimson Text (rules text)', f: '"Crimson Text", Georgia, serif', wt: 400, g: 'Classic' },
  plex: { label: 'IBM Plex Sans', f: '"IBM Plex Sans", system-ui, sans-serif', wt: 600, g: 'Display' },
  rubik: { label: 'Rubik Heavy', f: '"Rubik", system-ui, sans-serif', wt: 800, g: 'Display' },
  anton: { label: 'Anton (tall poster)', f: '"Anton", Impact, sans-serif', wt: 400, g: 'Display' },
  bebas: { label: 'Bebas Neue (poster caps)', f: '"Bebas Neue", Impact, sans-serif', wt: 400, g: 'Display' },
  oswald: { label: 'Oswald (condensed)', f: '"Oswald", "Arial Narrow", sans-serif', wt: 600, g: 'Display' },
  bungee: { label: 'Bungee (signage)', f: '"Bungee", Impact, sans-serif', wt: 400, g: 'Display' },
  bangers: { label: 'Bangers (comic title)', f: '"Bangers", Impact, sans-serif', wt: 400, g: 'Comic' },
  comic: { label: 'Comic Neue (comic lettering)', f: '"Comic Neue", "Comic Sans MS", sans-serif', wt: 700, g: 'Comic' },
  pirata: { label: 'Pirata One (blackletter)', f: '"Pirata One", serif', wt: 400, g: 'Fantasy' },
  typewriter: { label: 'Special Elite (typewriter)', f: '"Special Elite", "Courier New", monospace', wt: 400, g: 'Sci-fi & retro' },
  marker: { label: 'Permanent Marker', f: '"Permanent Marker", cursive', wt: 400, g: 'Handwritten' },
  caveat: { label: 'Caveat (handwriting)', f: '"Caveat", cursive', wt: 700, g: 'Handwritten' },
  pacifico: { label: 'Pacifico (retro script)', f: '"Pacifico", cursive', wt: 400, g: 'Handwritten' },
  signature: { label: 'Yellowtail (signature)', f: '"Yellowtail", cursive', wt: 400, g: 'Handwritten' },
  uncial: { label: 'Uncial Antiqua (Celtic)', f: '"Uncial Antiqua", Georgia, serif', wt: 400, g: 'Fantasy' },
  medieval: { label: 'MedievalSharp', f: '"MedievalSharp", Georgia, serif', wt: 400, g: 'Fantasy' },
  almendra: { label: 'Almendra (storybook)', f: '"Almendra", Georgia, serif', wt: 700, g: 'Fantasy' },
  cinzeldeco: { label: 'Cinzel Decorative', f: '"Cinzel Decorative", Georgia, serif', wt: 700, g: 'Fantasy' },
  eagle: { label: 'Eagle Lake (calligraphy)', f: '"Eagle Lake", Georgia, serif', wt: 400, g: 'Fantasy' },
  fraktur: { label: 'UnifrakturMaguntia (Gothic)', f: '"UnifrakturMaguntia", Georgia, serif', wt: 400, g: 'Fantasy' },
  grenze: { label: 'Grenze Gotisch', f: '"Grenze Gotisch", Georgia, serif', wt: 700, g: 'Fantasy' },
  rocker: { label: 'New Rocker (metal)', f: '"New Rocker", Georgia, serif', wt: 400, g: 'Fantasy' },
  metal: { label: 'Metal Mania (spiky metal)', f: '"Metal Mania", Impact, serif', wt: 400, g: 'Fantasy' },
  creepster: { label: 'Creepster (horror)', f: '"Creepster", Georgia, serif', wt: 400, g: 'Horror' },
  nosifer: { label: 'Nosifer (dripping)', f: '"Nosifer", Georgia, serif', wt: 400, g: 'Horror' },
  orbitron: { label: 'Orbitron (sci-fi)', f: '"Orbitron", Georgia, serif', wt: 800, g: 'Sci-fi & retro' },
  audiowide: { label: 'Audiowide', f: '"Audiowide", Georgia, serif', wt: 400, g: 'Sci-fi & retro' },
  russo: { label: 'Russo One', f: '"Russo One", Georgia, serif', wt: 400, g: 'Sci-fi & retro' },
  monoton: { label: 'Monoton (neon lines)', f: '"Monoton", Georgia, serif', wt: 400, g: 'Sci-fi & retro' },
  pixel: { label: 'Press Start 2P (pixel)', f: '"Press Start 2P", Georgia, serif', wt: 400, g: 'Sci-fi & retro' },
  terminal: { label: 'VT323 (terminal)', f: '"VT323", Georgia, serif', wt: 400, g: 'Sci-fi & retro' },
  oranienbaum: { label: 'Oranienbaum (condensed serif)', f: '"Oranienbaum", "Times New Roman", serif', wt: 400, g: 'Display' },
  playfair: { label: 'Playfair Display (fashion)', f: '"Playfair Display", Georgia, serif', wt: 800, g: 'Display' },
  abril: { label: 'Abril Fatface', f: '"Abril Fatface", Georgia, serif', wt: 400, g: 'Display' },
  righteous: { label: 'Righteous (70s)', f: '"Righteous", Georgia, serif', wt: 400, g: 'Display' },
  dela: { label: 'Dela Gothic One (bold JP)', f: '"Dela Gothic One", Georgia, serif', wt: 400, g: 'Display' },
  rocksalt: { label: 'Rock Salt (scrawl)', f: '"Rock Salt", Georgia, serif', wt: 400, g: 'Handwritten' },
  shadows: { label: 'Shadows Into Light (pen)', f: '"Shadows Into Light", Georgia, serif', wt: 400, g: 'Handwritten' },
  antonio: { label: 'Antonio (console caps)', f: '"Antonio", "Arial Narrow", sans-serif', wt: 600, g: 'Sci-fi & retro' },
  notojp: { label: 'Noto Sans JP (Japanese)', f: '"Noto Sans JP", system-ui, sans-serif', wt: 700, g: 'Display' },
  nunito: { label: 'Nunito (rounded menu)', f: '"Nunito", system-ui, sans-serif', wt: 700, g: 'Sci-fi & retro' },
  barlowsc: { label: 'Barlow Semi Condensed (slim menu)', f: '"Barlow Semi Condensed", "Arial Narrow", sans-serif', wt: 500, g: 'Sci-fi & retro' },
  mrounded: { label: 'M PLUS Rounded (soft menu)', f: '"M PLUS Rounded 1c", system-ui, sans-serif', wt: 700, g: 'Sci-fi & retro' },
  win95: { label: 'Tahoma (Windows 95 look; uses your system font)', f: 'Tahoma, Verdana, "DejaVu Sans", sans-serif', wt: 400, g: 'Sci-fi & retro' },
};
const FOOT_SRC = ['credit', 'illus', 'note'];
// Average brightness (0-255) and how much it varies, for the pixels already drawn in a box (card units).
function statsBehind(g, x, y, w, h) {
  try {
    const t = g.getTransform(), px = Math.max(0, Math.round(t.a * x + t.e)), py = Math.max(0, Math.round(t.d * y + t.f));
    const pw = Math.min(g.canvas.width - px, Math.round(t.a * w)), ph = Math.min(g.canvas.height - py, Math.round(t.d * h));
    if (pw < 2 || ph < 2) return null;
    const d = g.getImageData(px, py, pw, ph).data; let sum = 0, sq = 0, n = 0;
    for (let i = 0; i < d.length; i += 12) { if (d[i + 3] < 128) continue; const v = .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]; sum += v; sq += v * v; n++; }
    if (!n) return null;
    const mean = sum / n; return { mean, dev: Math.sqrt(Math.max(0, sq / n - mean * mean)) };
  } catch (e) { return null; }
}
const TEXT_FLOOR = { rules: 24, rulesflavor: 24, rulesx: 24, dialog: 22, flavor: 22, type: 20, maintype: 20, subtype: 20, typeleft: 20, credit: 20, illus: 20, artist: 20, note: 18, name: 26, loyalty: 26, ptline: 20 };
// `name` and `loyalty` are the two entries nothing reads. A title is placed by safeTitleBase and shrunk by
// fitText against the band's own width, and the shield draws the number in its own geometry; neither path
// consults this table, so the 26s were a promise the code did not make. Kept as the record of the intended
// floor.
const SRC_LABEL = {
  name: 'Name', realname: 'Real name (when renamed)', cost: 'Mana cost', type: 'Type line', rules: 'Rules text', flavor: 'Flavor text',
  rulesflavor: 'Rules + flavor', art: 'Art window', artist: 'Artist name', monogram: 'First letter of the name', kanji: 'Name in Japanese (basic lands)', stars: 'Level stars (mana value)', mv: 'Mana value (number)', subtype: 'Subtypes (after the dash)', typeleft: 'Card type (before the dash)', rulesx: 'Rules + flavor (blank for basics)', paymv: '“PAY” and the mana value', maintype: 'Main card type (BASIC LAND, CREATURE…)', illus: '“Illustrated by” the artist', dialog: 'Rules, or “Tap for 1 mana?” for basics', atkdef: 'Power / toughness as ATK / DEF', landmana: 'Card color as one mana symbol', pt: 'The number (power/toughness, loyalty or defense)', loyalty: 'Loyalty or defense, and nothing for a creature', ptline: 'The number, whichever it is', credit: 'Artist & collector line', note: 'Bottom-right note', rarity: 'Set symbol (rarity)', custom: 'Your own text'
};
const LDEF = {
  src: 'custom', text: '', x: 60, y: 60, w: 630, h: 0, rot: 0, font: 'spectral', size: 40, color: '#ffffff', align: 'left',
  ls: 0, lh: 1.15, upper: false, vert: false, fit: false, italic: false,
  effect: 'shadow', effColor: '#000000', effSize: 1,
  bg: 'none', bgColor: '#000000', bgOp: 0.75, pad: 12, rad: 10, bdW: 0, bdColor: '#ffffff',
  pip: 'inherit', pipColor: '#ffffff', kw: 'none', kwColor: '#f5e663'
};
// Starting designs, in card units (750 × 1050). Later layers draw on top.
const PRESETS = {
  classic: () => [
    { src: 'custom', text: '\u00a0', x: 28, y: 28, w: 694, h: 994, bg: 'classic-frame', bgOp: 1, pad: 0, rad: 4, effect: 'none' },
    { src: 'name', x: 64, y: 40, w: 438, size: 42, font: 'spectral', color: '#f3f1ea', tintInk: 'classicInk', align: 'left', fit: true, effect: 'shadow', effColor: '#000000', tintEff: 'classicEff', effSize: 1.5 },
    { src: 'cost', x: 486, y: 44, w: 200, size: 36, align: 'right', pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 1.1 },
    { src: 'art', x: 70, y: 98, w: 610, h: 468, rad: 1, bg: 'classic-artbevel', effect: 'none' },
    { src: 'type', x: 64, y: 580, w: 540, size: 32, font: 'spectral', color: '#f3f1ea', tintInk: 'classicInk', align: 'left', fit: true, effect: 'shadow', effColor: '#000000', tintEff: 'classicEff', effSize: 1.5 },
    { src: 'rarity', x: 614, y: 580, w: 70, size: 34, align: 'right', effect: 'shadow', effColor: '#000000', effSize: 1.0 },
    { src: 'rulesflavor', x: 74, y: 628, w: 602, h: 302, size: 30, font: 'crimson', color: '#161310', lh: 1.15, pad: 24, bg: 'classic-textbox', bgOp: 1, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 556, y: 938, w: 130, size: 42, font: 'spectral', color: '#f3f1ea', tintInk: 'classicInk', align: 'right', effect: 'shadow', effColor: '#000000', tintEff: 'classicEff', effSize: 1.6 },
    { src: 'credit', x: 64, y: 946, w: 472, size: 18, font: 'spectral', color: '#ebe7de', tintInk: 'classicCredit', align: 'left', effect: 'shadow', effColor: '#000000', tintEff: 'classicEff', effSize: 1.4 },
  ],
  oldschool: () => PRESETS.classic().map(l => (l.src === 'name' || l.src === 'type' || l.src === 'pt') ? { ...l, font: 'fell' } : { ...l }),
  gilded: () => [
    { src: 'custom', text: '\u00a0', x: 28, y: 28, w: 694, h: 994, bg: 'gilded-frame', bgOp: 1, pad: 0, rad: 8, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 52, y: 42, w: 646, h: 58, bg: 'gilded-bar', bgOp: 1, pad: 0, rad: 6, effect: 'none' },
    { src: 'name', x: 68, y: 48, w: 430, size: 36, font: 'cinzel', color: '#f7e7b8', align: 'left', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'cost', x: 488, y: 53, w: 198, size: 34, align: 'right', pip: 'flat', effect: 'none' },
    { src: 'art', x: 64, y: 110, w: 622, h: 454, rad: 1, bg: 'gilded-artframe', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 52, y: 574, w: 646, h: 52, bg: 'gilded-bar', bgOp: 1, pad: 0, rad: 6, effect: 'none' },
    { src: 'type', x: 68, y: 583, w: 520, size: 28, font: 'cinzel', color: '#f7e7b8', align: 'left', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'rarity', x: 610, y: 583, w: 74, size: 32, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 64, y: 636, w: 622, h: 294, size: 29, font: 'crimson', color: '#17130f', lh: 1.15, pad: 22, bg: 'gilded-textbox', bgOp: 1, pip: 'flat', effect: 'none' },
    { src: 'pt', x: 560, y: 938, w: 132, h: 52, size: 34, font: 'cinzel', color: '#f7e7b8', align: 'center', vmid: true, bg: 'gilded-pt', bgOp: 1, pad: 6, effect: 'none' },
    { src: 'credit', x: 58, y: 952, w: 484, size: 18, font: 'spectral', color: '#f2e8cc', tintInk: 'classicCredit', align: 'left', effect: 'shadow', effColor: '#000000', tintEff: 'classicEff', effSize: 1.2 },
  ],
  borderless: () => [
    { src: 'custom', text: '\u00a0', x: 42, y: 42, w: 666, h: 62, bg: 'bless-bar', bgOp: 1, pad: 0, rad: 10, effect: 'none' },
    { src: 'name', x: 58, y: 47, w: 420, size: 40, font: 'cormorant', color: '#f7f4ec', align: 'left', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'cost', x: 482, y: 54, w: 210, size: 36, align: 'right', pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 1.1 },
    { src: 'custom', text: '\u00a0', x: 42, y: 632, w: 666, h: 50, bg: 'bless-type', bgOp: 1, pad: 0, rad: 10, effect: 'none' },
    { src: 'type', x: 58, y: 639, w: 540, size: 30, font: 'cormorant', color: '#f7f4ec', align: 'left', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'rarity', x: 614, y: 641, w: 78, size: 32, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 42, y: 690, w: 666, h: 254, size: 30, font: 'crimson', color: '#f4f1ea', lh: 1.15, pad: 20, bg: 'bless-rules', bgOp: 1, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 1.0 },
    { src: 'pt', x: 576, y: 944, w: 124, h: 48, size: 36, font: 'cormorant', color: '#f7f4ec', align: 'center', vmid: true, bg: 'bless-pt', bgOp: 1, pad: 4, effect: 'none' },
    { src: 'credit', x: 48, y: 992, w: 460, size: 18, font: 'plex', color: '#f2efe8', align: 'left', effect: 'shadow', effColor: '#000000', effSize: 1.4 },
  ],
  riso: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'riso-paper', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 56, y: 42, w: 446, size: 52, font: 'anton', upper: true, color: '#16377d', align: 'left', fit: true, effect: 'shadow', effColor: '#ff4fa3', effSize: 1.0 },
    { src: 'cost', x: 500, y: 50, w: 196, size: 36, align: 'right', pip: 'outline', pipColor: '#16377d', effect: 'none' },
    { src: 'art', x: 64, y: 124, w: 622, h: 438, rad: 1, bg: 'riso-artframe', effect: 'none' },
    { src: 'type', x: 56, y: 576, w: 540, size: 30, font: 'anton', upper: true, color: '#16377d', align: 'left', fit: true, bg: 'riso-type', bgOp: 1, pad: 8, effect: 'none' },
    { src: 'rarity', x: 616, y: 583, w: 76, size: 32, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 56, y: 636, w: 638, h: 292, size: 28, font: 'plex', color: '#142b5e', lh: 1.16, pad: 22, bg: 'riso-textbox', bgOp: 1, pip: 'outline', pipColor: '#142b5e', effect: 'none' },
    { src: 'pt', x: 566, y: 936, w: 128, h: 52, size: 38, font: 'anton', color: '#142b5e', align: 'center', vmid: true, bg: 'riso-pt', bgColor: '#f6f0df', bgOp: 1, pad: 4, effect: 'none' },
    { src: 'credit', x: 56, y: 952, w: 486, size: 18, font: 'plex', color: '#16377d', align: 'left', effect: 'none' },
  ],
  modern: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 98, bg: 'modern-hdr', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: 'PLAYTEST  ✦  CARD EDITION', x: 56, y: 44, w: 420, size: 24, font: 'oswald', upper: true, color: '#11141c', ls: 3, effect: 'none' },
    { src: 'cost', x: 472, y: 41, w: 234, size: 36, align: 'right', pip: 'flat', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 470, w: 750, h: 580, bg: 'shade', bgColor: '#070a12', bgOp: .86, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 42, y: 544, w: 666, size: 102, font: 'bebas', upper: true, color: '#ffffff', align: 'center', fit: true, lh: .9, ls: 2, effect: 'shadow', effColor: '#000000', effSize: 1.6 },
    { src: 'type', x: 54, y: 660, w: 642, size: 24, font: 'oswald', upper: true, color: '#dbe7ff', align: 'center', fit: true, ls: 4, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'rulesflavor', x: 42, y: 716, w: 666, h: 204, size: 24, font: 'plex', color: '#f2f4f8', bg: 'box', bgColor: '#0b0f1a', bgOp: .78, pad: 18, rad: 12, bdW: 1.5, bdColor: '#3b82f6', effect: 'none' },
    { src: 'ptline', x: 42, y: 936, w: 116, size: 34, font: 'oswald', color: '#111111', align: 'center', bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 8, rad: 4, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'credit', x: 176, y: 960, w: 530, size: 16, font: 'plex', color: '#e6ecff', align: 'right', effect: 'shadow', effColor: '#000000', effSize: 1.2 },
  ],
  vhs: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'vhs-sleeve', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 46, y: 72, w: 464, size: 54, font: 'rubik', upper: true, color: '#ffffff', tintInk: 'vhsInk', align: 'left', fit: true, effect: 'none' },
    { src: 'cost', x: 514, y: 78, w: 190, size: 36, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'art', x: 46, y: 146, w: 618, h: 428, rad: 1, bg: 'vhs-artframe', effect: 'none' },
    { src: 'realname', x: 404, y: 492, w: 248, size: 30, font: 'caveat', color: '#1a1a1c', align: 'center', fit: true, rot: -6, bg: 'sticker', bgColor: '#ffdc4a', bgOp: 1, pad: 12, rad: 3, effect: 'none' },
    { src: 'type', x: 46, y: 586, w: 540, size: 28, font: 'oswald', upper: true, color: '#ffffff', tintInk: 'vhsInk', align: 'left', fit: true, effect: 'none' },
    { src: 'rarity', x: 604, y: 586, w: 60, size: 30, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 46, y: 632, w: 622, h: 292, size: 27, font: 'plex', color: '#161618', lh: 1.15, pad: 20, bg: 'vhs-label', bgOp: 1, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 562, y: 932, w: 136, h: 50, size: 34, font: 'oswald', color: '#141418', align: 'center', vmid: true, bg: 'vhs-pt', bgColor: '#ffffff', bgOp: 1, pad: 4, effect: 'none' },
    { src: 'credit', x: 142, y: 960, w: 404, size: 17, font: 'plex', color: '#ffffff', tintInk: 'vhsInk', align: 'left', effect: 'none' },
  ],
  saga: () => [
    { src: 'name', x: 40, y: 40, w: 670, size: 40, fit: true, bg: 'box', bgOp: .85, pad: 12, rad: 10, effect: 'none' },
    { src: 'cost', x: 440, y: 50, w: 260, size: 34, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 40, y: 116, w: 330, h: 790, size: 31, font: 'crimson', color: '#1b1813', bg: 'box', bgColor: '#efe7d6', bgOp: .93, pad: 18, rad: 10, effect: 'none' },
    { src: 'type', x: 40, y: 922, w: 670, size: 28, fit: true, bg: 'box', bgOp: .85, pad: 12, rad: 10, effect: 'none' },
    { src: 'rarity', x: 600, y: 934, w: 98, size: 32, align: 'right', effect: 'none' },
    { src: 'pt', x: 560, y: 850, w: 140, size: 38, align: 'right', bg: 'box', bgOp: .85, pad: 10, rad: 10, effect: 'none' },
    { src: 'credit', x: 50, y: 990, w: 650, size: 14, font: 'plex', color: '#e8e4de', effect: 'none' },
  ],
  retro: () => [
    { src: 'custom', text: 'PLAYTEST  ✦  16-BIT  ✦  CARD SYSTEM', x: -425, y: 480, w: 1000, h: 90, size: 50, font: 'russo', upper: true, color: '#ffffff', align: 'center', ls: 4, lh: 1, rot: -90, bg: 'box', bgColor: '#c8161d', bgOp: 1, pad: 18, rad: 0, fit: true, effect: 'none' },
    { src: 'name', x: 138, y: 46, w: 574, size: 92, font: 'russo', upper: true, color: '#8fb6e0', align: 'center', fit: true, lh: .95, rot: -2, effect: 'chrome', effColor: '#141b33' },
    { src: 'cost', x: 406, y: 178, w: 300, size: 34, align: 'right', bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 8, rad: 30, bdW: 3, bdColor: '#111111', pip: 'classic', effect: 'none' },
    { src: 'custom', text: 'ALL NEW!', x: 168, y: 650, w: 136, size: 30, font: 'bangers', color: '#c8161d', align: 'center', rot: -12, bg: 'burst', bgColor: '#ffd93b', bgOp: 1, pad: 8, bdW: 2, bdColor: '#111111', effect: 'none' },
    { src: 'type', x: 138, y: 772, w: 456, size: 32, font: 'anton', upper: true, color: '#c8161d', fit: true, bg: 'box', bgColor: '#ffe14d', bgOp: 1, pad: 10, rad: 0, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'rulesflavor', x: 138, y: 830, w: 456, h: 150, size: 20, font: 'oswald', upper: true, color: '#111111', bg: 'box', bgColor: '#ffe14d', bgOp: 1, pad: 12, rad: 0, bdW: 3, bdColor: '#111111', effect: 'none', pip: 'classic' },
    { src: 'pt', x: 610, y: 872, w: 100, size: 40, font: 'russo', color: '#111111', align: 'center', bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 12, rad: 4, bdW: 4, bdColor: '#111111', effect: 'none' },
    { src: 'credit', x: 140, y: 992, w: 570, size: 13, font: 'plex', color: '#ffffff', upper: true, ls: 1, effect: 'none' },
  ],
  paperback: () => [
    { src: 'custom', text: ' ', x: 30, y: 30, w: 690, h: 72, size: 20, bg: 'box', bgColor: '#141414', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 40, y: 100, w: 670, h: 150, size: 108, font: 'anton', upper: true, color: '#ece6da', align: 'center', fit: true, lh: .9, bg: 'box', bgColor: '#141414', bgOp: 1, pad: 22, rad: 0, effect: 'outline', effColor: '#111111' },
    { src: 'rulesflavor', x: 40, y: 790, w: 670, h: 196, size: 30, font: 'oswald', color: '#ece6da', align: 'center', bg: 'box', bgColor: '#141414', bgOp: 1, pad: 24, rad: 0, effect: 'none', pip: 'glyph', pipColor: '#ece6da' },
    { src: 'type', x: 104, y: 44, w: 190, size: 20, font: 'plex', color: '#151515', bg: 'barcode', bgColor: '#efe9dc', bgOp: 1, pad: 8, rad: 3, rot: -1.5, fit: true, effect: 'none' },
    { src: 'cost', x: 300, y: 42, w: 130, size: 26, align: 'center', bg: 'sticker', bgColor: '#efe9dc', bgOp: 1, pad: 8, rad: 3, rot: -1.5, pip: 'outline', pipColor: '#151515', effect: 'none' },
    { src: 'pt', x: 606, y: 712, w: 100, size: 36, font: 'oswald', color: '#151515', align: 'center', bg: 'sticker', bgColor: '#efe9dc', bgOp: 1, pad: 10, rad: 6, rot: 3, effect: 'none' },
    { src: 'credit', x: 40, y: 992, w: 670, size: 14, font: 'plex', color: '#b9b2a6', align: 'center', effect: 'none' },
  ],
  pulp: () => {
    const L = PRESETS.comic(), i = L.findIndex(l => l.src === 'cost'), [cost] = L.splice(i, 1);
    Object.assign(cost, { x: 520, y: 236, w: 170, bg: 'price', bgColor: '#f6c64a', rot: 5, rad: 2, pad: 10, bdW: 0 });
    Object.assign(L.find(l => l.src === 'pt'), { bg: 'sticker', bdW: 0 });
    L.push(cost, { src: 'custom', text: 'PROXY\nCOMICS', x: 44, y: 44, w: 170, size: 30, font: 'bungee', color: '#151515', align: 'center', lh: 1, bg: 'sticker', bgColor: '#f4f1e8', bgOp: 1, pad: 10, rad: 2, effect: 'none' });
    return L;
  },
  playtest: () => [
    { src: 'art', x: 46, y: 200, w: 658, h: 540, effect: 'none' },
    { src: 'name', x: 44, y: 40, w: 500, size: 84, font: 'spectral', color: '#1b1d26', fit: true, lh: .95, effect: 'none' },
    { src: 'cost', x: 520, y: 40, w: 190, size: 72, font: 'spectral', color: '#1b1d26', align: 'right', pip: 'letters', effect: 'none' },
    { src: 'type', x: 46, y: 140, w: 640, size: 38, font: 'crimson', color: '#1b1d26', fit: true, effect: 'none' },
    { src: 'rulesflavor', x: 46, y: 762, w: 520, h: 200, size: 36, font: 'crimson', color: '#1b1d26', lh: 1.1, pip: 'letters', effect: 'none' },
    { src: 'pt', x: 560, y: 878, w: 150, size: 80, font: 'spectral', color: '#1b1d26', align: 'right', effect: 'none' },
    { src: 'credit', x: 46, y: 990, w: 660, size: 15, font: 'plex', color: '#1b1d26', effect: 'none' },
  ],
  storybook: () => [
    { src: 'art', x: 70, y: 196, w: 610, h: 560, bdW: 8, bdColor: '#3b260c', effect: 'none' },
    { src: 'name', x: 70, y: 46, w: 470, size: 70, font: 'almendra', color: '#2a1a08', fit: true, lh: 1, rot: -3, bg: 'ribbon', tintBg: 'pale', bgColor: '#ecd9a0', bgOp: 1, pad: 14, bdW: 3, bdColor: '#3b260c', effect: 'none' },
    { src: 'cost', x: 470, y: 128, w: 230, size: 40, align: 'right', rot: 2, bg: 'ribbon', tintBg: 'pale', bgColor: '#ecd9a0', bgOp: 1, pad: 10, bdW: 3, bdColor: '#3b260c', pip: 'classic', effect: 'none' },
    { src: 'type', x: 80, y: 778, w: 590, size: 32, font: 'medieval', upper: true, color: '#2a1a08', align: 'center', fit: true, bg: 'ribbon', tintBg: 'pale', bgColor: '#ecd9a0', bgOp: 1, pad: 12, bdW: 3, bdColor: '#3b260c', effect: 'none' },
    { src: 'rulesflavor', x: 70, y: 852, w: 516, h: 146, size: 26, font: 'crimson', color: '#2a1a08', bg: 'box', bgColor: '#f1e4bd', bgOp: .95, pad: 14, rad: 8, bdW: 3, bdColor: '#3b260c', effect: 'none' },
    { src: 'pt', x: 600, y: 900, w: 100, size: 42, font: 'almendra', color: '#2a1a08', align: 'center', bg: 'box', bgColor: '#f1e4bd', bgOp: 1, pad: 10, rad: 6, bdW: 4, bdColor: '#3b260c', effect: 'none' },
    { src: 'credit', x: 60, y: 1008, w: 630, size: 13, font: 'plex', color: '#2a1a08', align: 'center', effect: 'none' },
  ],
  pack: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 480, bg: 'box', bgColor: '#f4efe2', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 480, w: 750, h: 570, bg: 'pinstripe', tintBg: 'main', bgColor: '#2f6b5a', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 466, w: 750, h: 14, bg: 'box', bgColor: '#b8956a', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 215, y: 540, w: 320, h: 300, bdW: 8, bdColor: '#f4efe2', effect: 'none' },
    { src: 'custom', text: 'FINE QUALITY  ·  EST. 1993', x: 60, y: 44, w: 630, size: 20, font: 'oswald', color: '#8a6a3a', align: 'center', ls: 6, effect: 'none' },
    { src: 'name', x: 40, y: 104, w: 670, size: 160, font: 'anton', upper: true, color: '#1d1d1d', align: 'center', fit: true, lh: .92, effect: 'none' },
    { src: 'type', x: 60, y: 318, w: 630, size: 30, font: 'oswald', upper: true, tintInk: 'deep', color: '#2f6b5a', align: 'center', fit: true, ls: 8, effect: 'none' },
    { src: 'cost', x: 40, y: 384, w: 670, size: 40, align: 'center', effect: 'none' },
    { src: 'rulesflavor', x: 60, y: 868, w: 630, h: 110, size: 24, font: 'oswald', color: '#f4efe2', align: 'center', bg: 'box', tintBg: 'deep', bgColor: '#2f6b5a', bgOp: .9, pad: 12, rad: 4, pip: 'outline', pipColor: '#f4efe2', effect: 'none' },
    { src: 'pt', x: 610, y: 960, w: 100, size: 34, font: 'anton', color: '#1d1d1d', align: 'center', bg: 'box', bgColor: '#f4efe2', bgOp: 1, pad: 8, rad: 4, effect: 'none' },
    { src: 'credit', x: 40, y: 1004, w: 560, size: 13, font: 'plex', color: '#f4efe2', effect: 'none' },
  ],
  fantasypb: () => [
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 380, rot: 180, bg: 'shade', bgColor: '#0a0806', bgOp: .82, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: 0, y: 600, w: 750, h: 450, bg: 'shade', bgColor: '#0a0806', bgOp: .88, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: 'PROXY\nFANTASY\nCLASSIC', x: 38, y: 38, w: 66, h: 98, size: 13, font: 'oswald', color: '#151515', align: 'center', lh: 1.05, bg: 'box', bgColor: '#e9e3d0', bgOp: 1, pad: 6, rad: 4, effect: 'none' },
    { src: 'custom', text: '75¢', x: 38, y: 144, w: 66, size: 22, font: 'oswald', color: '#e9e3d0', align: 'center', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'cost', x: 48, y: 184, w: 46, size: 36, vert: true, pip: 'outline', pipColor: '#e9e3d0', effect: 'none' },
    { src: 'type', x: 120, y: 40, w: 588, size: 22, font: 'cinzel', upper: true, color: '#ff7b5c', align: 'center', fit: true, ls: 1, effect: 'outline', effColor: '#1a0c06', effSize: .8 },
    { src: 'artist', x: 120, y: 74, w: 588, size: 48, font: 'spectral', upper: true, color: '#f5f0de', align: 'center', fit: true, ls: 2, effect: 'outline', effColor: '#120c06', effSize: 1 },
    { src: 'name', x: 120, y: 134, w: 588, size: 84, font: 'fraktur', color: '#ffe44d', align: 'center', fit: true, lh: .95, effect: 'extrude', effColor: '#2a1206', effSize: 1 },
    { src: 'rulesflavor', x: 40, y: 690, w: 540, h: 270, size: 28, font: 'crimson', color: '#fbf7ec', effect: 'outline', effColor: '#0a0806', effSize: .6, pip: 'classic' },
    { src: 'pt', x: 598, y: 908, w: 110, size: 42, font: 'spectral', color: '#ffe44d', align: 'right', effect: 'outline', effColor: '#0a0806', effSize: 1 },
    { src: 'credit', x: 40, y: 990, w: 668, size: 13, font: 'plex', color: '#f2efe6', effect: 'shadow' },
  ],
  titlecard: () => [ // Title card: black, a towering condensed serif title, thin white rules, the art in the middle
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'box', bgColor: '#000000', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: -40, y: 120, w: 830, h: 970, bg: 'box', effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 520, bg: 'shadetop', bgColor: '#000000', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: 560, w: 830, h: 530, bg: 'shade', bgColor: '#000000', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'name', x: 46, y: 40, w: 500, size: 118, font: 'oranienbaum', upper: true, color: '#ffffff', lh: .86, effect: 'none' },
    { src: 'realname', x: 48, y: 642, w: 520, size: 24, font: 'oswald', upper: true, ls: 3, color: '#ffffff', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.4 }, // the real card's name: other players read this, so white and shadowed over any art
    { src: 'cost', x: 520, y: 46, w: 184, size: 38, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'custom', text: ' ', x: 46, y: 680, w: 658, h: 2, bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'type', x: 46, y: 688, w: 658, size: 26, font: 'oranienbaum', upper: true, ls: 1, color: '#ffffff', fit: true, effect: 'none' },
    { src: 'custom', text: ' ', x: 46, y: 728, w: 658, h: 1, bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'rulesflavor', x: 46, y: 742, w: 658, h: 200, size: 30, font: 'spectral', color: '#ffffff', lh: 1.2, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 560, y: 936, w: 144, size: 50, font: 'oranienbaum', color: '#ffffff', align: 'right', effect: 'none' },
    { src: 'credit', x: 48, y: 966, w: 480, size: 14, font: 'oswald', upper: true, ls: 2, color: '#a8a8a8', effect: 'none' },
  ],
  monitor: () => [ // Monitor: a command-room screen; amber readouts, octagon rings, a blue-edged readout panel
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'box', bgColor: '#081428', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'consolegrid', bgColor: '#2a5a8a', pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: -60, y: 40, w: 870, h: 870, bg: 'octrings', bgColor: '#ff9b2f', bgOp: .55, pad: 0, effect: 'none' },
    { src: 'art', x: 40, y: 140, w: 670, h: 560, bg: 'box', effect: 'none' },
    { src: 'custom', text: ' ', x: 30, y: 30, w: 690, h: 96, bg: 'chamfer', bgColor: '#050a16', bgOp: .9, pad: 0, rad: 22, bdW: 2.5, bdColor: '#ff9b2f', effect: 'none' },
    { src: 'mv', x: 44, y: 40, w: 70, size: 58, font: 'antonio', color: '#ff9b2f', align: 'center', effect: 'none' },
    { src: 'name', x: 124, y: 38, w: 400, size: 44, font: 'antonio', upper: true, ls: 2, color: '#ffd08a', fit: true, effect: 'none' },
    { src: 'realname', x: 126, y: 88, w: 400, size: 20, font: 'plex', upper: true, ls: 1, color: '#ffc06a', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'cost', x: 520, y: 52, w: 186, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'custom', text: ' ', x: 520, y: 156, w: 188, h: 200, bg: 'gauges', bgColor: '#ffc06a', pad: 0, effect: 'none' },
    { src: 'type', x: 40, y: 704, w: 670, size: 26, font: 'antonio', upper: true, ls: 1, color: '#9ad4ff', fit: true, bg: 'box', bgColor: '#050a16', bgOp: .92, pad: 10, rad: 0, bdW: 2, bdColor: '#3fa7ff', effect: 'none' },
    { src: 'rulesflavor', x: 40, y: 756, w: 670, h: 180, size: 28, font: 'plex', color: '#e8f1ff', lh: 1.2, bg: 'box', bgColor: '#050a16', bgOp: .92, pad: 16, rad: 0, bdW: 2, bdColor: '#3fa7ff', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 582, y: 948, w: 128, size: 40, font: 'antonio', color: '#ff9b2f', align: 'center', bg: 'chamfer', bgColor: '#050a16', bgOp: 1, pad: 8, rad: 12, bdW: 2.5, bdColor: '#ff9b2f', effect: 'none' },
    { src: 'credit', x: 44, y: 962, w: 520, size: 20, font: 'plex', upper: true, color: '#9ad4ff', effect: 'shadow', effColor: '#000000', effSize: 1 },
  ],
  alert: () => [ // Alert: hazard stripes, a red warning banner, an orange octagon field behind the art
    { src: 'art', x: -40, y: -40, w: 830, h: 1130, bg: 'box', effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'box', bgColor: '#000000', bgOp: .25, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: 110, w: 830, h: 830, bg: 'octrings', bgColor: '#ff6a00', bgOp: .7, pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'hazard', bgColor: '#141414', bdColor: '#ffb000', pad: 66, effect: 'none' },
    { src: 'custom', text: ' ', x: 40, y: 44, w: 670, h: 86, bg: 'box', bgColor: '#c8121a', bgOp: 1, pad: 0, rad: 0, bdW: 4, bdColor: '#ffffff', effect: 'none' },
    { src: 'name', x: 56, y: 54, w: 454, size: 50, font: 'oswald', upper: true, ls: 1, color: '#ffffff', fit: true, effect: 'none' },
    { src: 'cost', x: 518, y: 66, w: 176, size: 36, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'realname', x: 46, y: 140, w: 600, size: 20, font: 'oswald', color: '#ffd36a', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'type', x: 46, y: 712, w: 658, size: 26, font: 'oswald', upper: true, ls: 1, color: '#ffb000', fit: true, bg: 'box', bgColor: '#0c0c0c', bgOp: .92, pad: 10, rad: 0, bdW: 3, bdColor: '#ffb000', effect: 'none' },
    { src: 'rulesflavor', x: 46, y: 766, w: 658, h: 172, size: 28, font: 'plex', color: '#f3f3f3', lh: 1.18, bg: 'box', bgColor: '#0c0c0c', bgOp: .92, pad: 16, rad: 0, bdW: 3, bdColor: '#ffb000', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 586, y: 948, w: 118, size: 42, font: 'oswald', color: '#ffffff', align: 'center', bg: 'box', bgColor: '#c8121a', bgOp: 1, pad: 6, rad: 0, bdW: 3, bdColor: '#ffffff', effect: 'none' },
    { src: 'credit', x: 48, y: 960, w: 500, size: 15, font: 'oswald', upper: true, color: '#111111', bg: 'box', bgColor: '#ffb000', bgOp: 1, pad: 4, rad: 0, effect: 'none' },
  ],
  arena: () => [ // Arena: an anime trading-card frame in the card's colour, full art, white outlined text over a dark fade
    { src: 'art', x: 26, y: 26, w: 698, h: 998, bg: 'box', effect: 'none' },
    { src: 'custom', text: ' ', x: 26, y: 470, w: 698, h: 555, bg: 'shade', bgColor: '#000000', bgOp: .78, pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'arenaframe', pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: 42, y: 40, w: 104, h: 116, bg: 'arenahex', pad: 0, effect: 'none' },
    { src: 'cost', x: 44, y: 162, w: 180, size: 30, align: 'left', pip: 'classic', effect: 'none' },
    { src: 'name', x: 160, y: 40, w: 500, size: 58, font: 'rubik', color: '#ffd84a', align: 'center', fit: true, effect: 'outline', effColor: '#140a00', effSize: 1.5 },
    { src: 'type', x: 50, y: 590, w: 560, size: 26, font: 'plex', color: '#ffffff', fit: true, bg: 'arenapill', bgOp: 1, pad: 10, effect: 'none' },
    { src: 'rulesflavor', x: 50, y: 640, w: 650, h: 216, size: 30, font: 'plex', color: '#ffffff', lh: 1.18, pip: 'classic', kw: 'chip', kwColor: '#2a9be0', effect: 'outline', effColor: '#000000', effSize: .9 },
    { src: 'realname', x: 158, y: 852, w: 540, size: 24, font: 'plex', color: '#111111', fit: true, bg: 'box', bgColor: '#f4f4f4', bgOp: 1, pad: 10, rad: 6, bdW: 2, bdColor: '#555555', effect: 'none' },
    { src: 'maintype', x: 290, y: 902, w: 170, size: 21, font: 'rubik', upper: true, color: '#ffffff', align: 'center', fit: true, bg: 'arenatab', pad: 5, effect: 'none' },
    { src: 'custom', text: ' ', x: 466, y: 926, w: 236, h: 84, bg: 'arenaorbs', pad: 0, effect: 'none' },
    { src: 'pt', x: 52, y: 930, w: 220, size: 54, font: 'rubik', color: '#ffffff', align: 'left', effect: 'outline', effColor: '#000000', effSize: 1.1 },
    { src: 'credit', x: 54, y: 1008, w: 400, size: 13, font: 'plex', color: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: 1 },
  ],
  scales: () => [ // a dragon-scale showcase frame: pale fire for the name, scaled bodies down both sides, parchment for the rules
    { src: 'art', x: 20, y: 96, w: 710, h: 530, bg: 'box', effect: 'none' }, // the art sits in the opening between the fire banner, the two bodies and the type line
    { src: 'custom', text: ' ', x: -40, y: 540, w: 830, h: 550, bg: 'mist', bgColor: '#ece2c8', bgOp: 1, pad: 0, vig: 1, effect: 'none' },
    { src: 'custom', text: ' ', x: 35, y: 620, w: 680, h: 440, bg: 'textvig', pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'dragonframe', tintBg: 'pale', bgColor: '#d6d0c0', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: -40, y: 930, w: 830, h: 160, bg: 'shade', bgColor: '#0e0904', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: 1, y: 1, w: 748, h: 190, bg: 'dragonfire', tintBg: 'pale', bgColor: '#ebe6da', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 84, y: 40, w: 420, size: 44, font: 'spectral', color: '#2a2118', fit: true, effect: 'none' },
    { src: 'cost', x: 480, y: 40, w: 214, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'rulesflavor', x: 104, y: 662, w: 542, h: 266, size: 31, font: 'crimson', color: '#2a2118', vmid: true, pad: 14, effect: 'none', pip: 'classic' },
    { src: 'type', x: 50, y: 588, w: 650, size: 30, font: 'spectral', color: '#f3ead6', align: 'center', fit: true, bg: 'regalplaque', bgColor: '#3a2f25', bgOp: 1, pad: 12, bdColor: '#d8c9a2', effect: 'none' },
    { src: 'pt', x: 608, y: 962, w: 104, size: 32, font: 'spectral', color: '#f3ead6', align: 'center', bg: 'regalplaque', bgColor: '#3a2f25', bgOp: 1, pad: 8, bdColor: '#d8c9a2', effect: 'none' },
    { src: 'credit', x: 86, y: 988, w: 380, size: 13, font: 'plex', color: '#f5efe0', effect: 'outline', effColor: '#120c06', effSize: 1 },
  ],
  pixel: () => [
    { src: 'custom', text: ' ', x: 26, y: 26, w: 698, h: 92, bg: 'pixel', bgColor: '#000000', bgOp: .92, pad: 0, bdW: 4, bdColor: '#2e9bd6', effect: 'none' },
    { src: 'name', x: 52, y: 54, w: 400, size: 26, font: 'pixel', upper: true, color: '#ffffff', fit: true, lh: 1.2, effect: 'none' },
    { src: 'cost', x: 452, y: 50, w: 250, size: 38, align: 'right', pip: 'pixel', effect: 'none' },
    { src: 'art', x: 30, y: 122, w: 690, h: 500, bg: 'box', effect: 'none' },
    { src: 'type', x: 40, y: 620, w: 670, size: 20, font: 'pixel', upper: true, color: '#ffffff', fit: true, bg: 'pixel', bgColor: '#000000', bgOp: .92, pad: 24, bdW: 4, bdColor: '#2e9bd6', effect: 'none' },
    { src: 'rulesflavor', x: 40, y: 692, w: 670, h: 252, size: 34, font: 'terminal', color: '#ffffff', lh: 1.05, bg: 'pixel', bgColor: '#000000', bgOp: .92, pad: 26, bdW: 4, bdColor: '#2e9bd6', pip: 'pixel', effect: 'none' },
    { src: 'pt', x: 570, y: 950, w: 140, size: 26, font: 'pixel', color: '#ffffff', align: 'center', bg: 'pixel', bgColor: '#000000', bgOp: 1, pad: 18, bdW: 4, bdColor: '#2e9bd6', effect: 'none' },
    { src: 'credit', x: 40, y: 964, w: 520, size: 20, font: 'plex', color: '#ffffff', effect: 'shadow' },
  ],
  bronze: () => [
    { src: 'custom', text: '25¢\nNo. 20', x: 40, y: 40, w: 96, h: 92, size: 28, font: 'bangers', color: '#111111', align: 'center', lh: 1, bg: 'box', bgColor: '#f6d32a', bgOp: 1, pad: 6, rad: 0, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'custom', text: 'PROXY\nCOMICS\nGROUP', x: 40, y: 148, w: 96, h: 86, size: 20, font: 'bangers', color: '#c8161d', align: 'center', lh: 1, bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 6, rad: 0, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'custom', text: 'PROXY SUPER-TALES PRESENTS:', x: 156, y: 40, w: 552, size: 30, font: 'bangers', color: '#111111', fit: true, ls: 1, bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 6, rad: 0, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'cost', x: 40, y: 252, w: 96, size: 38, vert: true, align: 'center', bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 8, rad: 0, bdW: 3, bdColor: '#111111', rot: -2, pip: 'classic', effect: 'none' },
    { src: 'name', x: 156, y: 98, w: 552, size: 108, font: 'bangers', upper: true, color: '#f6d32a', align: 'center', fit: true, lh: .88, ls: 2, effect: 'extrude', effColor: '#c8161d', effSize: 1.2 },
    { src: 'flavor', x: 468, y: 330, w: 240, size: 24, font: 'comic', upper: true, color: '#111111', align: 'center', lh: 1.05, bg: 'balloon', bgColor: '#ffffff', bgOp: 1, pad: 18, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'type', x: 40, y: 700, w: 420, size: 24, font: 'comic', upper: true, italic: true, color: '#c8161d', fit: true, rot: -1, bg: 'box', bgColor: '#fff7d6', bgOp: 1, pad: 10, rad: 0, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'rules', x: 40, y: 758, w: 520, h: 214, size: 22, font: 'comic', upper: true, color: '#111111', lh: 1.1, bg: 'box', bgColor: '#f6d32a', bgOp: 1, pad: 14, rad: 0, bdW: 3, bdColor: '#111111', pip: 'classic', kw: 'color', kwColor: '#c8161d', effect: 'none' },
    { src: 'pt', x: 580, y: 868, w: 128, size: 70, font: 'bangers', color: '#f6d32a', align: 'center', rot: -6, effect: 'extrude', effColor: '#111111', effSize: 1 },
    { src: 'credit', x: 40, y: 992, w: 668, size: 13, font: 'plex', color: '#ffffff', effect: 'shadow' },
  ],
  glass: () => [
    { src: 'art', x: 34, y: 34, w: 682, h: 680, bg: 'arch', bdW: 10, bdColor: '#171512', effect: 'none' },
    { src: 'name', x: 70, y: 40, w: 470, size: 46, font: 'cinzel', color: '#f0d58a', fit: true, bg: 'box', bgColor: '#171512', bgOp: .92, pad: 14, rad: 30, bdW: 3, bdColor: '#c9a54e', effect: 'none' },
    { src: 'cost', x: 500, y: 44, w: 200, size: 36, align: 'right', bg: 'box', bgColor: '#171512', bgOp: .92, pad: 10, rad: 30, bdW: 3, bdColor: '#c9a54e', pip: 'classic', effect: 'none' },
    { src: 'type', x: 40, y: 724, w: 670, size: 30, font: 'cinzel', color: '#f0d58a', align: 'center', fit: true, bg: 'box', bgColor: '#171512', bgOp: 1, pad: 12, rad: 0, bdW: 3, bdColor: '#c9a54e', effect: 'none' },
    { src: 'rulesflavor', x: 40, y: 786, w: 670, h: 196, size: 27, font: 'crimson', color: '#1d1a14', align: 'center', vmid: true, bg: 'box', bgColor: '#efe4c8', bgOp: 1, pad: 22, rad: 0, bdW: 8, bdColor: '#171512', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 598, y: 950, w: 112, size: 34, font: 'cinzel', color: '#f0d58a', align: 'center', bg: 'box', bgColor: '#171512', bgOp: 1, pad: 8, rad: 22, bdW: 3, bdColor: '#c9a54e', effect: 'none' },
    { src: 'credit', x: 40, y: 1004, w: 540, size: 13, font: 'plex', color: '#d9cfb8', effect: 'none' },
  ],
  tarot: () => [
    { src: 'custom', text: '\u00a0', x: 24, y: 24, w: 702, h: 1002, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 18, bdW: 3, bdColor: '#2a1d12', effect: 'none' },
    { src: 'custom', text: 'XVII', x: 225, y: 42, w: 300, size: 34, font: 'cinzel', color: '#2a1d12', align: 'center', ls: 4, effect: 'none' },
    { src: 'cost', x: 516, y: 42, w: 190, size: 30, align: 'right', pip: 'outline', pipColor: '#2a1d12', effect: 'none' },
    { src: 'art', x: 66, y: 96, w: 618, h: 668, bg: 'arch', bdW: 6, bdColor: '#2a1d12', effect: 'none' },
    { src: 'name', x: 90, y: 786, w: 570, size: 40, font: 'cinzel', upper: true, color: '#2a1d12', align: 'center', fit: true, ls: 3, bg: 'ribbon', tintBg: 'pale', bgColor: '#e8d9b0', bgOp: 1, pad: 12, bdW: 3, bdColor: '#2a1d12', effect: 'none' },
    { src: 'type', x: 66, y: 860, w: 618, size: 22, font: 'cinzel', color: '#5a4426', align: 'center', fit: true, effect: 'none' },
    { src: 'rulesflavor', x: 66, y: 892, w: 520, h: 100, size: 22, font: 'crimson', italic: false, color: '#2a1d12', align: 'center', vmid: true, pip: 'outline', pipColor: '#2a1d12', effect: 'none' },
    { src: 'pt', x: 596, y: 926, w: 100, size: 30, font: 'cinzel', color: '#2a1d12', align: 'center', effect: 'none' },
    { src: 'credit', x: 42, y: 992, w: 666, size: 12, font: 'plex', color: '#5a4426', align: 'center', effect: 'none' },
  ],
  edict: () => [ // Gilded Edict: Art Deco tribunal. Mostly pale stone, so it prints cleanly on home inkjets.
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#f5f1e8', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 44, y: 44, w: 662, h: 962, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 14, bdW: 5, bdColor: '#b8913f', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 56, y: 56, w: 638, h: 938, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 8, bdW: 2, bdColor: '#c9a54e', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 70, y: 124, w: 610, h: 500, bg: 'rays', bgColor: '#f5f1e8', bgOp: 1, bdColor: '#e6d3a0', pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 100, y: 136, w: 550, h: 480, bg: 'arch', bdW: 6, bdColor: '#b8913f', effect: 'none' },
    { src: 'name', x: 66, y: 60, w: 446, size: 38, font: 'cinzeldeco', color: '#d9b44a', align: 'center', fit: true, bg: 'plaque', bgColor: '#1f3f66', bgOp: 1, pad: 22, bdW: 4, bdColor: '#c9a54e', effect: 'chrome', effColor: '#3a2a0c', effSize: .8 },
    { src: 'cost', x: 500, y: 70, w: 180, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'realname', x: 96, y: 138, w: 380, size: 21, font: 'cinzel', color: '#e6c66a', fit: true, bg: 'box', bgColor: '#1f3f66', bgOp: .85, pad: 7, rad: 3, bdW: 2, bdColor: '#c9a54e', effect: 'none' },
    { src: 'type', x: 70, y: 626, w: 610, size: 26, font: 'cinzel', color: '#f3ead6', align: 'center', fit: true, bg: 'plaque', bgColor: '#1f3f66', bgOp: 1, pad: 12, bdW: 4, bdColor: '#c9a54e', effect: 'none' },
    { src: 'rulesflavor', x: 82, y: 690, w: 586, h: 240, size: 40, font: 'crimson', color: '#1d2230', vmid: true, bg: 'box', bgColor: '#fffdf7', bgOp: 1, pad: 18, rad: 4, bdW: 2, bdColor: '#b8913f', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 580, y: 934, w: 108, size: 32, font: 'cinzel', color: '#f3ead6', align: 'center', bg: 'plaque', bgColor: '#1f3f66', bgOp: 1, pad: 8, bdW: 3, bdColor: '#c9a54e', effect: 'none' },
    { src: 'credit', x: 72, y: 950, w: 490, size: 14, font: 'plex', color: '#6e5828', effect: 'none' },
  ],
  vignette: () => [ // Storybook vignette: the art fills the card and the text sits in its open paper, like a book plate.
    { src: 'custom', text: ' ', x: 44, y: 44, w: 662, h: 78, bg: 'capsule', tintBg: 'pale', bgColor: '#dfe6ee', bgOp: 1, pad: 0, rad: 9, bdW: 6, tintBd: 'main', bdColor: '#1f5f9e', effect: 'none' },
    { src: 'name', x: 70, y: 48, w: 450, size: 42, font: 'spectral', color: '#151515', fit: true, effect: 'none' },
    { src: 'cost', x: 520, y: 50, w: 170, size: 40, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'custom', text: ' ', x: 336, y: 408, w: 374, h: 504, bg: 'box', bgColor: '#f6f2ea', bgOp: .82, pad: 0, rad: 12, effect: 'none' },
    { src: 'type', x: 352, y: 424, w: 344, size: 22, font: 'crimson', italic: true, color: '#3a3a3a', fit: true, effect: 'outline', effColor: '#f6f2ea', effSize: .45 },
    { src: 'rulesflavor', x: 352, y: 462, w: 344, h: 432, size: 26, font: 'crimson', color: '#161616', lh: 1.22, pip: 'classic', effect: 'outline', effColor: '#f6f2ea', effSize: .45 },
    { src: 'pt', x: 586, y: 930, w: 120, size: 36, font: 'spectral', color: '#151515', align: 'center', bg: 'capsule', tintBg: 'pale', bgColor: '#dfe6ee', bgOp: 1, pad: 8, rad: 6, bdW: 4, tintBd: 'main', bdColor: '#1f5f9e', effect: 'none' },
    { src: 'credit', x: 44, y: 990, w: 520, size: 13, font: 'plex', color: '#2a2a2a', effect: 'outline', effColor: '#f6f2ea', effSize: .4 },
  ],
  // Three console RPG menu screens over full-bleed art. Each uses one of the drawMenuWin window kinds.
  menublue: () => [ // diagonal blue windows in a thin silver bevel, white text with a hard shadow, keywords in cyan
    { src: 'custom', text: ' ', x: 74, y: 40, w: 636, h: 88, bg: 'menublue', bgColor: '#2b3f9e', bgOp: 1, pad: 0, rad: 8, bdW: 5, bdColor: '#d9dde6', effect: 'none' },
    { src: 'custom', text: ' ', x: 44, y: 57, w: 72, h: 50, bg: 'glove', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'name', x: 126, y: 50, w: 370, size: 40, font: 'nunito', color: '#ffffff', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'cost', x: 496, y: 52, w: 190, size: 38, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 40, y: 600, w: 670, size: 26, font: 'nunito', color: '#ffffff', fit: true, bg: 'menublue', bgColor: '#2b3f9e', bgOp: 1, pad: 18, rad: 8, bdW: 5, bdColor: '#d9dde6', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'rulesflavor', x: 40, y: 676, w: 670, h: 260, size: 32, font: 'nunito', color: '#ffffff', lh: 1.15, bg: 'menublue', bgColor: '#2b3f9e', bgOp: 1, pad: 26, rad: 8, bdW: 5, bdColor: '#d9dde6', pip: 'classic', kw: 'color', kwColor: '#62d4f0', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'pt', x: 560, y: 944, w: 150, size: 32, font: 'nunito', color: '#ffffff', align: 'center', bg: 'menublue', bgColor: '#2b3f9e', bgOp: 1, pad: 12, rad: 8, bdW: 5, bdColor: '#d9dde6', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'credit', x: 44, y: 986, w: 500, size: 13, font: 'nunito', color: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: 1 },
  ],
  menuslate: () => [ // square grey-blue glass: a long header bar with the cost in its own tab, a label tab over the text
    { src: 'custom', text: ' ', x: 74, y: 40, w: 452, h: 84, bg: 'menuslate', bgColor: '#3b4252', bgOp: .9, pad: 0, rad: 2, bdW: 2.5, bdColor: '#a7afbc', effect: 'none' },
    { src: 'custom', text: ' ', x: 44, y: 55, w: 72, h: 50, bg: 'glove', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'name', x: 126, y: 48, w: 384, size: 42, font: 'barlowsc', color: '#eef1f5', fit: true, effect: 'shadow', effColor: '#000000', effSize: .8 },
    { src: 'custom', text: ' ', x: 534, y: 40, w: 176, h: 84, bg: 'menuslate', bgColor: '#3b4252', bgOp: .9, pad: 0, rad: 2, bdW: 2.5, bdColor: '#a7afbc', effect: 'none' },
    { src: 'cost', x: 540, y: 50, w: 156, size: 36, align: 'center', pip: 'classic', effect: 'none' },
    { src: 'custom', text: 'Ability', x: 520, y: 616, w: 190, size: 24, font: 'barlowsc', color: '#c9ced6', align: 'center', bg: 'menuslate', bgColor: '#3b4252', bgOp: .92, pad: 10, rad: 2, bdW: 2.5, bdColor: '#a7afbc', effect: 'shadow', effColor: '#000000', effSize: .8 },
    { src: 'type', x: 40, y: 616, w: 470, size: 24, font: 'barlowsc', color: '#c9ced6', fit: true, bg: 'menuslate', bgColor: '#3b4252', bgOp: .92, pad: 10, rad: 2, bdW: 2.5, bdColor: '#a7afbc', effect: 'shadow', effColor: '#000000', effSize: .8 },
    { src: 'rulesflavor', x: 40, y: 680, w: 670, h: 256, size: 32, font: 'barlowsc', color: '#eef1f5', lh: 1.18, bg: 'menuslate', bgColor: '#3b4252', bgOp: .9, pad: 26, rad: 2, bdW: 2.5, bdColor: '#a7afbc', pip: 'classic', kw: 'color', kwColor: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: .8 },
    { src: 'pt', x: 560, y: 944, w: 150, size: 32, font: 'barlowsc', color: '#eef1f5', align: 'center', bg: 'menuslate', bgColor: '#3b4252', bgOp: .92, pad: 10, rad: 2, bdW: 2.5, bdColor: '#a7afbc', effect: 'shadow', effColor: '#000000', effSize: .8 },
    { src: 'credit', x: 44, y: 986, w: 500, size: 13, font: 'plex', color: '#eef1f5', effect: 'shadow', effColor: '#000000', effSize: 1 },
  ],
  menuround: () => [ // rounded blue panels in a silver rim on blue stone, small caps labels sitting on the rims
    { src: 'custom', text: ' ', x: 74, y: 40, w: 636, h: 92, bg: 'menuround', bgColor: '#2f4a90', bgOp: 1, pad: 0, rad: 12, bdW: 5, bdColor: '#d3d7df', effect: 'none' },
    { src: 'custom', text: ' ', x: 44, y: 59, w: 72, h: 50, bg: 'glove', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'name', x: 126, y: 54, w: 364, size: 40, font: 'mrounded', color: '#ffffff', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'cost', x: 494, y: 56, w: 190, size: 38, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 40, y: 588, w: 670, size: 26, font: 'mrounded', color: '#ffffff', fit: true, bg: 'menuround', bgColor: '#2f4a90', bgOp: 1, pad: 20, rad: 12, bdW: 5, bdColor: '#d3d7df', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'rulesflavor', x: 40, y: 692, w: 670, h: 244, size: 31, font: 'mrounded', color: '#ffffff', lh: 1.15, bg: 'menuround', bgColor: '#2f4a90', bgOp: 1, pad: 28, rad: 12, bdW: 5, bdColor: '#d3d7df', pip: 'classic', kw: 'color', kwColor: '#f3d36b', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'custom', text: 'ABILITY', x: 72, y: 676, w: 120, size: 20, font: 'mrounded', color: '#ffffff', align: 'center', bg: 'box', bgColor: '#1f3170', bgOp: 1, pad: 5, rad: 5, bdW: 2, bdColor: '#d3d7df', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'pt', x: 552, y: 944, w: 158, size: 32, font: 'mrounded', color: '#ffffff', align: 'center', bg: 'menuround', bgColor: '#2f4a90', bgOp: 1, pad: 14, rad: 10, bdW: 5, bdColor: '#d3d7df', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'credit', x: 44, y: 986, w: 490, size: 13, font: 'plex', color: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: 1 },
  ],
  // The same three windows as full menu screens: the whole card is the menu's backdrop (its rim lies out in
  // the bleed, so the cut never has to follow it) and the art sits in its own framed window, like a portrait.
  kintsugi: () => [ // gold-mended ceramic: a crackle glaze in the card's colour broken by gold seams, porcelain panels with gold rims
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'kintsugi', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: 34, y: 36, w: 682, h: 84, bg: 'box', bgColor: '#f5f1e8', bgOp: .96, pad: 0, rad: 12, bdW: 5, bdColor: '#d4a637', effect: 'none' },
    { src: 'name', x: 56, y: 46, w: 456, size: 44, font: 'spectral', color: '#1d2230', fit: true, effect: 'none' },
    { src: 'cost', x: 516, y: 52, w: 180, size: 40, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'art', x: 44, y: 136, w: 662, h: 456, bg: 'box', rad: 18, bdW: 6, bdColor: '#d4a637', effect: 'none' },
    { src: 'custom', text: ' ', x: 44, y: 136, w: 662, h: 456, bg: 'kintsugicross', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'type', x: 40, y: 608, w: 670, size: 26, font: 'spectral', color: '#1d2230', fit: true, bg: 'box', bgColor: '#f5f1e8', bgOp: .96, pad: 12, rad: 10, bdW: 4, bdColor: '#d4a637', effect: 'none' },
    { src: 'rulesflavor', x: 40, y: 678, w: 670, h: 244, size: 31, font: 'crimson', color: '#1a1c22', lh: 1.18, bg: 'box', bgColor: '#f5f1e8', bgOp: .96, pad: 24, rad: 12, bdW: 4, bdColor: '#d4a637', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 574, y: 932, w: 136, size: 34, font: 'spectral', color: '#1d2230', align: 'center', bg: 'box', bgColor: '#f5f1e8', bgOp: .96, pad: 10, rad: 10, bdW: 4, bdColor: '#d4a637', effect: 'none' },
    { src: 'credit', x: 44, y: 990, w: 520, size: 13, font: 'plex', color: '#f5f1e8', effect: 'shadow', effColor: '#000000', effSize: 1 },
  ],
  yakisugi: () => [ // Japanese charred wood: alligator-cracked black boards, with brushed burnt planks stained in the card's colour
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'charwood', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: 30, y: 34, w: 690, h: 86, bg: 'burntplank', tintBg: 'main', bgColor: '#7a4a2a', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'name', x: 56, y: 46, w: 456, size: 44, font: 'notojp', color: '#f4e6c8', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'cost', x: 516, y: 52, w: 180, size: 40, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'art', x: 44, y: 136, w: 662, h: 456, bg: 'box', rad: 2, bdW: 6, bdColor: '#060607', effect: 'none' },
    { src: 'type', x: 40, y: 608, w: 670, size: 26, font: 'notojp', color: '#f4e6c8', fit: true, bg: 'burntplank', tintBg: 'main', bgColor: '#7a4a2a', bgOp: 1, pad: 14, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'rulesflavor', x: 44, y: 682, w: 662, h: 238, size: 31, font: 'crimson', color: '#140d07', lh: 1.18, bg: 'burntplank', bgColor: '#e6d2ab', grain: .2, bgOp: 1, pad: 24, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 580, y: 932, w: 130, size: 34, font: 'notojp', color: '#f4e6c8', align: 'center', bg: 'burntplank', tintBg: 'main', bgColor: '#7a4a2a', bgOp: 1, pad: 12, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'credit', x: 44, y: 990, w: 520, size: 13, font: 'plex', color: '#f4e6c8', effect: 'shadow', effColor: '#000000', effSize: 1 },
  ],
  irezumi: () => [ // Japanese tattoo: black wind and water bands with cream lines over the whole card, blossoms in the card's colour, a red seal
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, bg: 'irezumi', bgColor: '#1d1d21', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: 40, y: 36, w: 670, h: 84, bg: 'box', bgColor: '#111114', bgOp: .92, pad: 0, rad: 14, bdW: 3, bdColor: '#efe4cc', effect: 'none' },
    { src: 'name', x: 60, y: 46, w: 450, size: 44, font: 'dela', color: '#f3e7cf', fit: true, effect: 'none' },
    { src: 'cost', x: 516, y: 52, w: 176, size: 40, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'art', x: 70, y: 142, w: 610, h: 436, bg: 'box', rad: 110, bdW: 6, bdColor: '#efe4cc', effect: 'none' },
    { src: 'custom', text: ' ', x: 70, y: 142, w: 610, h: 436, bg: 'sakura', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'type', x: 40, y: 608, w: 670, size: 26, font: 'notojp', color: '#f3e7cf', fit: true, bg: 'box', bgColor: '#111114', bgOp: .92, pad: 12, rad: 12, bdW: 3, bdColor: '#efe4cc', effect: 'none' },
    { src: 'rulesflavor', x: 40, y: 680, w: 670, h: 242, size: 31, font: 'crimson', color: '#17171a', lh: 1.18, bg: 'box', bgColor: '#efe6d2', bgOp: 1, pad: 22, rad: 16, bdW: 4, bdColor: '#111114', pip: 'classic', kw: 'color', kwColor: '#c8281e', effect: 'none' },
    { src: 'pt', x: 594, y: 932, w: 116, size: 34, font: 'dela', color: '#f3e7cf', align: 'center', bg: 'hanko', bgColor: '#c8281e', bgOp: 1, pad: 14, bdW: 3, effect: 'none' },
    { src: 'credit', x: 44, y: 990, w: 520, size: 13, font: 'plex', color: '#f3e7cf', effect: 'shadow', effColor: '#000000', effSize: 1 },
  ],
  menubluefull: () => menuScreen('menublue', { bgColor: '#16205a' }, { bgColor: '#2b3f9e', rad: 8, bdW: 5, bdColor: '#d9dde6' }, 'nunito', '#62d4f0'),
  menuslatefull: () => menuScreen('menuslate', { bgColor: '#2a2f3a' }, { bgColor: '#3b4252', bgOp: .96, rad: 2, bdW: 2.5, bdColor: '#a7afbc' }, 'barlowsc', '#ffffff', 'Ability'),
  menuroundfull: () => menuScreen('menuround', { bgColor: '#3b4459' }, { bgColor: '#2f4a90', rad: 12, bdW: 5, bdColor: '#d3d7df' }, 'mrounded', '#f3d36b', 'ABILITY'),
  manuscript: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'parchment', bgColor: '#efe3c4', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 22, y: 22, w: 706, h: 1006, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 6, bdW: 9, bdColor: '#b8903a', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 38, y: 38, w: 674, h: 974, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 4, bdW: 2, tintBd: 'main', bdColor: '#8b1e1e', effect: 'none' },
    { src: 'name', x: 60, y: 54, w: 470, size: 54, font: 'fraktur', color: '#8b1e1e', fit: true, effect: 'none' },
    { src: 'cost', x: 520, y: 60, w: 170, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'art', x: 60, y: 130, w: 630, h: 520, rad: 6, bdW: 7, bdColor: '#b8903a', effect: 'none' },
    { src: 'type', x: 60, y: 668, w: 630, size: 28, font: 'fell', color: '#2a1d12', align: 'center', fit: true, effect: 'none' },
    { src: 'monogram', x: 60, y: 716, w: 112, h: 112, size: 84, font: 'fraktur', color: '#f6e7b4', align: 'center', lh: 1, bg: 'box', tintBg: 'main', bgColor: '#8b1e1e', bgOp: 1, pad: 10, rad: 4, bdW: 5, bdColor: '#b8903a', effect: 'none' },
    { src: 'rulesflavor', x: 186, y: 716, w: 504, h: 250, size: 27, font: 'crimson', color: '#2a1d12', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 600, y: 948, w: 94, size: 32, font: 'fell', color: '#8b1e1e', align: 'center', bg: 'box', bgColor: '#f6ebcc', bgOp: 1, pad: 8, rad: 4, bdW: 3, bdColor: '#b8903a', effect: 'none' },
    { src: 'credit', x: 60, y: 990, w: 520, size: 13, font: 'plex', color: '#5a4426', effect: 'none' },
  ],
  woodblock: () => [
    { src: 'art', x: 44, y: 44, w: 548, h: 650, bdW: 4, bdColor: '#1a1410', effect: 'none' },
    { src: 'name', x: 608, y: 44, w: 98, h: 520, size: 52, font: 'dela', color: '#f6efe0', align: 'center', vert: true, fit: true, bg: 'box', tintBg: 'main', bgColor: '#b3261e', bgOp: 1, pad: 14, rad: 0, bdW: 3, bdColor: '#1a1410', effect: 'none' },
    { src: 'cost', x: 628, y: 580, w: 60, size: 40, vert: true, pip: 'outline', pipColor: '#1a1410', effect: 'none' },
    { src: 'custom', text: '試作', x: 486, y: 600, w: 92, size: 24, font: 'dela', color: '#f6efe0', align: 'center', lh: 1, rot: -4, bg: 'box', bgColor: '#b3261e', bgOp: .92, pad: 10, rad: 4, effect: 'none' },
    { src: 'type', x: 44, y: 712, w: 662, size: 28, font: 'plex', upper: true, color: '#1a1410', fit: true, ls: 3, effect: 'none' },
    { src: 'rulesflavor', x: 44, y: 756, w: 662, h: 236, size: 27, font: 'crimson', color: '#1a1410', vmid: true, bg: 'box', bgColor: '#f3ead6', bgOp: 1, pad: 20, rad: 0, bdW: 3, bdColor: '#1a1410', pip: 'outline', pipColor: '#1a1410', effect: 'none' },
    { src: 'pt', x: 608, y: 946, w: 98, size: 32, font: 'dela', color: '#f6efe0', align: 'center', bg: 'box', tintBg: 'deep', bgColor: '#b3261e', bgOp: 1, pad: 8, rad: 0, effect: 'none' },
    { src: 'credit', x: 44, y: 1006, w: 540, size: 13, font: 'plex', color: '#3a2f25', effect: 'none' },
  ],
  blueprint: () => [
    { src: 'custom', text: '\u00a0', x: 26, y: 26, w: 698, h: 998, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 0, bdW: 2, bdColor: '#e8f2ff', effect: 'none' },
    { src: 'name', x: 44, y: 44, w: 470, size: 40, font: 'plex', upper: true, color: '#ffffff', fit: true, ls: 3, bg: 'box', bgColor: '#1a4a87', bgOp: .85, pad: 12, rad: 0, bdW: 2, bdColor: '#e8f2ff', effect: 'none' },
    { src: 'cost', x: 520, y: 48, w: 186, size: 34, align: 'right', pip: 'outline', pipColor: '#ffffff', effect: 'none' },
    { src: 'type', x: 44, y: 690, w: 662, size: 24, font: 'plex', upper: true, color: '#ffffff', ls: 3, fit: true, bg: 'box', bgColor: '#1a4a87', bgOp: .9, pad: 10, rad: 0, bdW: 2, bdColor: '#e8f2ff', effect: 'none' },
    { src: 'rulesflavor', x: 44, y: 744, w: 470, h: 236, size: 24, font: 'plex', color: '#ffffff', bg: 'box', bgColor: '#1a4a87', bgOp: .9, pad: 16, rad: 0, bdW: 2, bdColor: '#e8f2ff', pip: 'outline', pipColor: '#ffffff', effect: 'none' },
    { src: 'custom', text: 'DWG. NO.  0042\nSCALE  1 : 1\nREV.  B', x: 528, y: 744, w: 178, h: 150, size: 18, font: 'plex', upper: true, color: '#e8f2ff', lh: 1.5, bg: 'box', bgColor: '#1a4a87', bgOp: .9, pad: 14, rad: 0, bdW: 2, bdColor: '#e8f2ff', effect: 'none' },
    { src: 'pt', x: 528, y: 906, w: 178, size: 40, font: 'plex', color: '#ffffff', align: 'center', bg: 'box', bgColor: '#1a4a87', bgOp: .9, pad: 12, rad: 0, bdW: 2, bdColor: '#e8f2ff', effect: 'none' },
    { src: 'credit', x: 44, y: 996, w: 600, size: 13, font: 'plex', color: '#e8f2ff', noteBottom: 1012, effect: 'none' },
  ],
  synth: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'synth', bgColor: '#000000', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 70, y: 184, w: 610, h: 436, rad: 10, bdW: 4, bdColor: '#29e3ff', effect: 'none' },
    { src: 'name', x: 40, y: 40, w: 670, size: 64, font: 'audiowide', upper: true, color: '#ffffff', align: 'center', fit: true, effect: 'shadow', effColor: '#ff3fd2', effSize: 3 },
    { src: 'cost', x: 40, y: 112, w: 670, size: 30, align: 'center', pip: 'outline', pipColor: '#29e3ff', effect: 'none' },
    { src: 'type', x: 70, y: 640, w: 610, size: 26, font: 'audiowide', upper: true, color: '#29e3ff', align: 'center', fit: true, effect: 'shadow', effColor: '#29e3ff', effSize: 1.6 },
    { src: 'rulesflavor', x: 70, y: 690, w: 610, h: 250, size: 26, font: 'plex', color: '#ffffff', vmid: true, bg: 'box', bgColor: '#12002b', bgOp: .75, pad: 20, rad: 10, bdW: 2, bdColor: '#ff3fd2', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 590, y: 950, w: 120, size: 36, font: 'audiowide', color: '#ffffff', align: 'center', effect: 'shadow', effColor: '#ff3fd2', effSize: 2.5 },
    { src: 'credit', x: 40, y: 1004, w: 540, size: 13, font: 'plex', color: '#f7c6ff', effect: 'none' },
  ],
  sketch: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'parchment', bgColor: '#f4f1ea', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 50, y: 130, w: 650, h: 560, effect: 'none' },
    { src: 'name', x: 50, y: 40, w: 470, size: 74, font: 'caveat', color: '#2f2f33', fit: true, effect: 'none' },
    { src: 'cost', x: 500, y: 52, w: 200, size: 36, align: 'right', pip: 'outline', pipColor: '#2f2f33', effect: 'none' },
    { src: 'type', x: 50, y: 704, w: 650, size: 34, font: 'shadows', color: '#3b3b40', fit: true, effect: 'none' },
    { src: 'rulesflavor', x: 50, y: 760, w: 540, h: 220, size: 30, font: 'shadows', color: '#2f2f33', lh: 1.1, pip: 'outline', pipColor: '#2f2f33', effect: 'none' },
    { src: 'pt', x: 600, y: 900, w: 110, size: 46, font: 'caveat', color: '#2f2f33', align: 'center', bg: 'box', bgColor: '#000000', bgOp: 0, pad: 8, rad: 50, bdW: 3, bdColor: '#2f2f33', effect: 'none' },
    { src: 'credit', x: 50, y: 1004, w: 540, size: 13, font: 'plex', color: '#6b6b70', effect: 'none' },
  ],
  atlas: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'parchment', bgColor: '#e9d8ad', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 30, y: 30, w: 690, h: 990, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 0, bdW: 4, bdColor: '#6b4a22', effect: 'none' },
    { src: 'art', x: 54, y: 126, w: 642, h: 560, bdW: 3, bdColor: '#6b4a22', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 560, y: 560, w: 150, h: 150, bg: 'compass', bgColor: '#f3e6c4', bgOp: 1, pad: 0, bdColor: '#5a3c1a', effect: 'none' },
    { src: 'name', x: 54, y: 44, w: 470, size: 52, font: 'eagle', color: '#3d2810', fit: true, effect: 'none' },
    { src: 'cost', x: 520, y: 52, w: 176, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 70, y: 702, w: 610, size: 28, font: 'cinzel', color: '#3d2810', align: 'center', fit: true, bg: 'ribbon', tintBg: 'pale', bgColor: '#e3cc97', bgOp: 1, pad: 10, bdW: 2, bdColor: '#6b4a22', effect: 'none' },
    { src: 'rulesflavor', x: 54, y: 770, w: 530, h: 220, size: 27, font: 'crimson', color: '#3d2810', vmid: true, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 600, y: 940, w: 100, size: 34, font: 'cinzel', color: '#3d2810', align: 'center', bg: 'box', bgColor: '#f3e6c4', bgOp: 1, pad: 8, rad: 4, bdW: 3, bdColor: '#6b4a22', effect: 'none' },
    { src: 'credit', x: 54, y: 998, w: 540, size: 13, font: 'plex', color: '#5a3c1a', effect: 'none' },
  ],
  polaroid: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#f4f1ea', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 16, y: 16, w: 718, h: 1018, bg: 'box', bgColor: '#fbfaf6', bgOp: 1, pad: 0, rad: 4, bdW: 2, bdColor: '#ddd8cc', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 42, y: 40, w: 666, h: 642, bg: 'box', bgColor: '#1a1917', bgOp: 1, pad: 0, rad: 2, bdW: 3, bdColor: '#c9c4b8', effect: 'none' },
    { src: 'art', x: 48, y: 46, w: 654, h: 630, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 48, y: 684, w: 654, h: 2, bg: 'box', bgColor: '#e2ddd1', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 300, y: 20, w: 150, h: 46, rot: -3, bg: 'box', bgColor: '#efe6b8', bgOp: .7, pad: 0, rad: 2, effect: 'none' },
    { src: 'cost', x: 520, y: 70, w: 170, size: 34, align: 'right', rot: 4, bg: 'sticker', bgColor: '#fffaf0', bgOp: 1, pad: 8, rad: 4, pip: 'classic', effect: 'none' },
    { src: 'name', x: 52, y: 700, w: 646, size: 58, font: 'marker', color: '#1f2a44', align: 'center', fit: true, rot: -1.5, effect: 'none' },
    { src: 'type', x: 52, y: 774, w: 646, size: 24, font: 'shadows', color: '#3a3f55', align: 'center', fit: true, effect: 'none' },
    { src: 'rulesflavor', x: 52, y: 808, w: 540, h: 158, size: 25, font: 'shadows', color: '#1f2a44', lh: 1.05, pip: 'outline', pipColor: '#1f2a44', effect: 'none' },
    { src: 'pt', x: 604, y: 916, w: 100, size: 46, font: 'marker', color: '#1f2a44', align: 'center', rot: -6, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 48, y: 974, w: 654, h: 1, bg: 'box', bgColor: '#e5e1d6', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'credit', x: 52, y: 986, w: 540, size: 12, font: 'plex', color: '#6b6b6b', effect: 'none' },
  ],
  token: () => [
    { src: 'name', x: 40, y: 40, w: 470, size: 52, font: 'cinzel', upper: true, color: '#1b1b1b', align: 'center', fit: true, bg: 'box', bgColor: '#f3efe4', bgOp: .95, pad: 14, rad: 40, bdW: 3, bdColor: '#1b1b1b', effect: 'none' },
    // A cost row in the top-right, where a printed card puts it. The name plate gave up 40 units of width
    // to make room for it.
    { src: 'cost', x: 520, y: 46, w: 190, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 40, y: 836, w: 670, size: 30, font: 'spectral', color: '#1b1b1b', align: 'center', fit: true, bg: 'box', bgColor: '#f3efe4', bgOp: .95, pad: 12, rad: 8, bdW: 3, bdColor: '#1b1b1b', effect: 'none' },
    { src: 'rulesflavor', x: 70, y: 900, w: 500, h: 100, size: 24, font: 'crimson', color: '#1b1b1b', align: 'center', vmid: true, bg: 'box', bgColor: '#f3efe4', bgOp: .85, pad: 12, rad: 8, pip: 'classic', effect: 'none' },
    { src: 'ptline', x: 580, y: 920, w: 130, size: 38, font: 'spectral', color: '#1b1b1b', align: 'center', bg: 'box', bgColor: '#f3efe4', bgOp: 1, pad: 10, rad: 8, bdW: 3, bdColor: '#1b1b1b', effect: 'none' },
    { src: 'credit', x: 40, y: 1010, w: 540, size: 13, font: 'plex', color: '#ffffff', effect: 'shadow' },
  ],
  neon: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 540, w: 750, h: 510, bg: 'shade', bgColor: '#05060a', bgOp: .94, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 14, y: 14, w: 722, h: 1022, bg: 'chamfer', bgColor: '#000000', bgOp: 0, pad: 0, rad: 34, bdW: 3, tintBd: 'neon', bdColor: '#29c6ff', effect: 'none' },
    { src: 'cost', x: 40, y: 40, w: 300, size: 40, align: 'left', bg: 'chamfer', bgColor: '#0a0d14', bgOp: .92, pad: 16, rad: 18, bdW: 3, tintBd: 'neon', bdColor: '#29c6ff', pip: 'classic', effect: 'none' },
    { src: 'custom', text: 'PLAYTEST', x: 540, y: 40, w: 170, size: 22, font: 'oswald', upper: true, color: '#05060a', align: 'center', ls: 3, bg: 'chamfer', tintBg: 'neon', bgColor: '#29c6ff', bgOp: 1, pad: 8, rad: 12, effect: 'none' },
    { src: 'name', x: 40, y: 676, w: 660, size: 84, font: 'antonio', upper: true, color: '#ffffff', fit: true, lh: .95, effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    { src: 'type', x: 42, y: 768, w: 640, size: 26, font: 'plex', upper: true, color: '#d5dbe6', fit: true, ls: 2, effect: 'shadow' },
    { src: 'rulesflavor', x: 40, y: 816, w: 540, h: 180, size: 25, font: 'plex', color: '#ffffff', lh: 1.22, pip: 'classic', kw: 'chip', tintKw: 'neon', kwColor: '#f5e663', effect: 'shadow', effColor: '#000000', effSize: .8 },
    { src: 'pt', x: 588, y: 916, w: 122, size: 54, font: 'antonio', color: '#ffffff', align: 'center', bg: 'chamfer', bgColor: '#0a0d14', bgOp: .92, pad: 8, rad: 16, bdW: 3, tintBd: 'neon', bdColor: '#29c6ff', effect: 'none' },
    { src: 'credit', x: 452, y: 470, w: 500, size: 15, font: 'plex', upper: true, color: '#f5e663', ls: 1, rot: 90, effect: 'shadow' },
    { src: 'custom', text: 'NC·077', x: 34, y: 1000, w: 110, size: 15, font: 'oswald', color: '#05060a', align: 'center', ls: 2, bg: 'chamfer', bgColor: '#f5e663', bgOp: 1, pad: 5, rad: 8, effect: 'none' },
  ],
  macro: () => [
    { src: 'name', x: 42, y: 42, w: 666, size: 92, font: 'anton', upper: true, color: '#ffffff', align: 'center', fit: true, lh: .95, effect: 'outline', effColor: '#000000', effSize: 1.5 },
    { src: 'cost', x: 518, y: 148, w: 190, size: 36, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 42, y: 744, w: 666, size: 28, font: 'anton', upper: true, color: '#ffffff', align: 'center', fit: true, effect: 'outline', effColor: '#000000', effSize: 1 },
    { src: 'rulesflavor', x: 42, y: 780, w: 666, h: 174, size: 38, font: 'anton', upper: true, color: '#ffffff', align: 'center', vmid: true, lh: 1.02, pip: 'classic', effect: 'outline', effColor: '#000000', effSize: 1.3 },
    { src: 'pt', x: 568, y: 956, w: 140, size: 44, font: 'anton', color: '#ffffff', align: 'right', effect: 'outline', effColor: '#000000', effSize: 1.3 },
    { src: 'credit', x: 42, y: 990, w: 510, size: 12, font: 'plex', color: '#ffffff', align: 'left', effect: 'shadow' },
  ],
  demotiv: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#000000', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 84, y: 84, w: 582, h: 522, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 0, bdW: 3, bdColor: '#ffffff', effect: 'none' },
    { src: 'art', x: 96, y: 96, w: 558, h: 498, effect: 'none' },
    { src: 'cost', x: 508, y: 40, w: 200, size: 32, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'name', x: 40, y: 636, w: 670, size: 74, font: 'spectral', upper: true, color: '#ffffff', align: 'center', fit: true, ls: 8, effect: 'none' },
    { src: 'type', x: 40, y: 732, w: 670, size: 20, font: 'plex', upper: true, color: '#9a9a9a', align: 'center', fit: true, ls: 4, effect: 'none' },
    { src: 'rulesflavor', x: 70, y: 774, w: 610, h: 180, size: 27, font: 'crimson', color: '#ffffff', align: 'center', vmid: true, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 598, y: 952, w: 110, size: 32, font: 'spectral', color: '#ffffff', align: 'center', effect: 'none' },
    { src: 'credit', x: 42, y: 990, w: 540, size: 12, font: 'plex', color: '#8a8a8a', effect: 'none' },
  ],
  kanji: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 780, w: 750, h: 270, bg: 'shade', bgColor: '#000000', bgOp: .84, pad: 0, rad: 0, effect: 'none' },
    { src: 'kanji', x: 46, y: 44, w: 112, h: 380, size: 72, font: 'notojp', color: '#f6f2e8', align: 'center', vert: true, fit: true, lh: 1.08, bg: 'box', tintBg: 'deep', bgColor: '#4a443c', bgOp: .95, pad: 14, rad: 56, bdW: 5, bdColor: '#e8e2d2', effect: 'none' },
    { src: 'landmana', x: 46, y: 438, w: 112, h: 112, size: 80, align: 'center', vmid: true, bg: 'box', tintBg: 'deep', bgColor: '#4a443c', bgOp: .95, pad: 10, rad: 26, bdW: 5, bdColor: '#e8e2d2', pip: 'glyph', pipColor: '#f6f2e8', effect: 'none' },
    // The card's own name and cost, down the right edge in the vertical band the design leaves free.
    { src: 'name', x: 468, y: 48, w: 238, size: 28, font: 'notojp', color: '#f6f2e8', align: 'right', fit: true, bg: 'box', tintBg: 'deep', bgColor: '#2a2622', bgOp: .86, pad: 8, rad: 8, effect: 'none' },
    { src: 'cost', x: 496, y: 102, w: 210, size: 32, align: 'right', bg: 'box', tintBg: 'deep', bgColor: '#2a2622', bgOp: .82, pad: 6, rad: 8, pip: 'glyph', pipColor: '#f6f2e8', effect: 'none' },
    { src: 'rulesflavor', x: 186, y: 836, w: 520, h: 132, size: 24, font: 'crimson', color: '#ffffff', align: 'right', vmid: true, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'pt', x: 46, y: 904, w: 120, size: 40, font: 'spectral', color: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'credit', x: 46, y: 990, w: 660, size: 14, font: 'plex', color: '#f2eee4', effect: 'shadow' },
  ],
  monster: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#e9e9ee', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 6, y: 6, w: 738, h: 1038, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 30, bdW: 12, bdColor: '#24242c', effect: 'none' },
    { src: 'name', x: 52, y: 44, w: 470, size: 52, font: 'notojp', color: '#26262c', fit: true, effect: 'none' },
    { src: 'cost', x: 520, y: 46, w: 180, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'stars', x: 250, y: 118, w: 450, size: 40, font: 'notojp', color: '#26262c', align: 'right', fit: true, ls: 2, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 112, y: 172, w: 526, h: 526, bg: 'bevel', bgColor: '#d4d4da', bgOp: 1, pad: 24, bdColor: '#1a1a1e', effect: 'none' },
    { src: 'art', x: 136, y: 196, w: 478, h: 478, bg: 'box', effect: 'none' },
    { src: 'type', x: 56, y: 712, w: 638, size: 30, font: 'notojp', color: '#26262c', align: 'center', fit: true, effect: 'none' },
    { src: 'rulesflavor', x: 56, y: 760, w: 440, h: 236, size: 26, font: 'plex', color: '#26262c', lh: 1.12, pip: 'classic', effect: 'none' },
    { src: 'atkdef', x: 506, y: 770, w: 192, size: 44, font: 'notojp', color: '#26262c', align: 'right', lh: 1.25, effect: 'none' },
    { src: 'credit', x: 56, y: 1004, w: 640, size: 20, font: 'plex', color: '#55555c', align: 'right', effect: 'none' },
  ],
  collector: () => [
    { src: 'custom', text: ' ', x: 0, y: 640, w: 750, h: 410, bg: 'shade', bgColor: '#f3f4f6', bgOp: .9, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: 24, y: 24, w: 702, h: 96, bg: 'box', bgColor: '#eef0f3', bgOp: .9, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: ' ', x: 12, y: 12, w: 726, h: 1026, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 40, bdW: 26, tintBd: 'bright', bdColor: '#f4cf3c', effect: 'none' },
    { src: 'typeleft', x: 40, y: 44, w: 160, size: 22, font: 'plex', upper: true, italic: true, color: '#26282c', fit: true, align: 'center', bg: 'box', bgColor: '#c9ccd2', bgOp: 1, pad: 8, rad: 18, bdW: 2, bdColor: '#8d939b', effect: 'none' },
    { src: 'name', x: 214, y: 38, w: 330, size: 46, font: 'rubik', color: '#16171a', fit: true, effect: 'none' },
    { src: 'subtype', x: 52, y: 934, w: 470, size: 24, font: 'plex', italic: true, color: '#3a3d42', fit: true, effect: 'none' },
    { src: 'cost', x: 534, y: 44, w: 176, size: 40, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'rulesflavor', x: 52, y: 720, w: 646, h: 190, size: 27, font: 'plex', color: '#16171a', lh: 1.15, vmid: true, pip: 'classic', kw: 'color', kwColor: '#16171a', effect: 'none' },
    { src: 'pt', x: 530, y: 922, w: 180, size: 34, font: 'rubik', color: '#16171a', align: 'center', bg: 'box', bgColor: '#d9dce1', bgOp: 1, pad: 8, rad: 22, bdW: 2, bdColor: '#8d939b', effect: 'none' },
    { src: 'credit', x: 44, y: 984, w: 470, size: 20, font: 'plex', italic: true, color: '#3a3d42', effect: 'none' },
  ],
  desktop: () => [
    // A Windows 95 dialog on a teal desktop. Everything sits on a 3-unit grid, the way the real thing did:
    // the window is raised, the art well and the status bar are sunken, and the buttons are the `winbtn`
    // kind so they get the black outline a Win95 push button has. The type line and the P/T share the
    // status bar's inner well, and the number sits on its own sunken field at the right of it \u2014 the two used
    // to be drawn straight onto the bar, so they collided with its bevel and each other.
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#008080', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 36, y: 42, w: 678, h: 918, bg: 'raised', bgColor: '#c0c0c0', bgOp: 1, bdW: 3, pad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 48, y: 54, w: 654, h: 54, bg: 'titlebar', noBtns: true, bgColor: '#000080', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'name', x: 90, y: 62, w: 306, size: 30, font: 'win95', color: '#ffffff', fit: true, effect: 'none' },
    // The mana cost IS the window's buttons: each symbol sits on its own title-bar button where minimise,
    // maximise and close would be, lined up from the right edge of the bar.
    { src: 'cost', x: 400, y: 61, w: 296, size: 40, align: 'right', bg: 'winbtns', pad: 0, pip: 'classic', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 66, y: 126, w: 618, h: 444, bg: 'sunken', bgColor: '#c0c0c0', bgOp: 1, bdW: 3, pad: 0, effect: 'none' },
    { src: 'art', x: 78, y: 138, w: 594, h: 420, bg: 'box', effect: 'none' },
    { src: 'landmana', x: 84, y: 612, w: 120, h: 120, size: 100, align: 'center', vmid: true, pip: 'pixel', effect: 'none' },
    { src: 'dialog', x: 240, y: 606, w: 444, h: 216, size: 30, font: 'win95', color: '#111111', align: 'left', vmid: true, lh: 1.14, pip: 'pixel', effect: 'none' },
    { src: 'custom', text: 'OK', x: 288, y: 834, w: 174, size: 30, font: 'win95', color: '#111111', align: 'center', bg: 'winbtn', bgColor: '#c0c0c0', bgOp: 1, bdW: 3, pad: 14, effect: 'none' },
    { src: 'custom', text: 'Cancel', x: 480, y: 834, w: 204, size: 30, font: 'win95', color: '#111111', align: 'center', bg: 'winbtn', bgColor: '#c0c0c0', bgOp: 1, bdW: 3, pad: 14, effect: 'none' },
    // A taller status bar, so the P/T (or a loyalty / defense shield) is printed at a readable size.
    { src: 'custom', text: '\u00a0', x: 54, y: 900, w: 642, h: 58, bg: 'sunken', bgColor: '#c0c0c0', bgOp: 1, bdW: 3, pad: 0, effect: 'none' },
    { src: 'type', x: 72, y: 906, w: 420, h: 46, size: 26, font: 'win95', color: '#111111', fit: true, vmid: true, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 516, y: 906, w: 174, h: 46, bg: 'sunken', bgColor: '#c0c0c0', bgOp: 1, bdW: 3, pad: 0, effect: 'none' },
    { src: 'pt', x: 524, y: 906, w: 158, h: 46, size: 40, font: 'win95', color: '#111111', align: 'center', vmid: true, pad: 0, effect: 'none' },
    { src: 'credit', x: 48, y: 978, w: 654, size: 20, font: 'win95', color: '#ffffff', effect: 'none' },
  ],
  rpgitem: () => [
    // Every layer that carries the card s words sits inside the panel s inner border (x36-714, y484-928),
    // because that is the only part of the panel the corner knots and the border lines do not cross. The
    // panel is first so the name plate is drawn on top of it.
    { src: "custom", text: " ", x: 14, y: 462, w: 722, h: 488, bg: "knotpanel", bgColor: "#2a2c30", bgOp: .86, pad: 0, bdColor: "#c9ccd0", effect: "none" },
    { src: "name", x: 56, y: 484, w: 638, size: 52, font: "antonio", upper: true, color: "#ffffff", align: "center", fit: true, bg: "box", bgColor: "#3a3d42", bgOp: .95, pad: 12, rad: 8, bdW: 3, bdColor: "#c9ccd0", effect: "shadow", effColor: "#000000", effSize: 1 },
    { src: "type", x: 56, y: 588, w: 638, size: 26, font: "antonio", color: "#c9ccd0", align: "center", fit: true, effect: "shadow", effColor: "#000000", effSize: .8 },
    { src: "custom", text: " ", x: 66, y: 638, w: 618, h: 3, bg: "box", bgColor: "#c9ccd0", bgOp: 1, pad: 0, rad: 0, effect: "none" },
    { src: "custom", text: "MANA", x: 66, y: 648, w: 110, size: 32, font: "antonio", color: "#bfc2c6", effect: "shadow" },
    // The card s cost, left-aligned after the MANA label. This is the design s only cost row: a second one
    // in the top-right corner read as a duplicate, so there is none up there.
    { src: "cost", x: 172, y: 642, w: 396, size: 42, align: "left", pip: "classic", effect: "none" },
    { src: "custom", text: "MANA VALUE", x: 568, y: 648, w: 100, size: 24, font: "antonio", color: "#bfc2c6", align: "right", effect: "shadow" },
    { src: "mv", x: 674, y: 638, w: 40, size: 46, font: "antonio", color: "#ffffff", align: "right", effect: "shadow", effColor: "#000000", effSize: 1 },
    { src: "rulesflavor", x: 66, y: 700, w: 618, h: 148, size: 32, font: "antonio", color: "#e6e8ea", align: "center", vmid: true, lh: 1.12, pip: "classic", kw: "color", kwColor: "#ffffff", effect: "shadow", effColor: "#000000", effSize: .8 },
    // The stat line. It used to be a bare pt at x590-700, which put it under the panel s bottom-right
    // knot (x686-736, y900-950) and printed a planeswalker s loyalty as a lone unlabelled number. The plate
    // stops at x672, clear of the knot, and ptline names the number when it needs a name.
    { src: "custom", text: " ", x: 416, y: 876, w: 256, h: 48, bg: "box", bgColor: "#15161a", bgOp: .92, pad: 0, rad: 8, bdW: 2, bdColor: "#c9ccd0", effect: "none" },
    { src: "ptline", x: 428, y: 870, w: 232, size: 32, font: "antonio", color: "#ffffff", align: "right", fit: true, effect: "shadow", effColor: "#000000", effSize: .8 },
    { src: "custom", text: " ", x: 0, y: 962, w: 750, h: 88, bg: "box", bgColor: "#000000", bgOp: 1, pad: 0, rad: 0, effect: "none" },
    { src: "credit", x: 40, y: 986, w: 560, size: 20, font: "plex", color: "#f2f2f2", effect: "none" },
  ],
  boardgame: () => [
    { src: 'custom', text: '\u00a0', x: 30, y: 30, w: 690, h: 990, bg: 'box', tintBg: 'pastel', bgColor: '#cfe3dc', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'cost', x: 40, y: 62, w: 670, size: 46, align: 'center', pip: 'outline', pipColor: '#151515', effect: 'none' },
    { src: 'name', x: 50, y: 124, w: 650, size: 84, font: 'plex', upper: true, color: '#151515', align: 'center', fit: true, ls: 3, effect: 'none' },
    { src: 'art', x: 120, y: 236, w: 510, h: 420, bg: 'box', effect: 'none' },
    { src: 'type', x: 60, y: 676, w: 630, size: 30, font: 'plex', upper: true, color: '#151515', align: 'center', fit: true, ls: 2, effect: 'none' },
    { src: 'rulesflavor', x: 60, y: 726, w: 630, h: 236, size: 32, font: 'plex', upper: true, color: '#151515', align: 'center', vmid: true, ls: 1, pip: 'outline', pipColor: '#151515', effect: 'none' },
    { src: 'pt', x: 590, y: 958, w: 116, size: 36, font: 'plex', color: '#151515', align: 'right', effect: 'none' },
    { src: 'credit', x: 50, y: 968, w: 520, size: 20, font: 'plex', color: '#555555', effect: 'none' },
  ],
  album: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', tintBg: 'pastel', bgColor: '#bdeeee', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    // The art ends above the P/T, so the numbers never cover the picture. When long rules push up, the
    // P/T moves up with them and the art shrinks to stay above it.
    { src: 'art', x: 100, y: 250, w: 570, h: 410, bdW: 3, bdColor: '#333338', effect: 'none' },
    { src: 'pt', x: 584, y: 672, w: 86, h: 52, size: 28, font: 'plex', color: '#333338', align: 'center', bg: 'box', bgColor: '#bdeeee', bgOp: 1, pad: 6, rad: 10, bdW: 2, bdColor: '#333338', effect: 'none' },
    { src: 'maintype', x: 100, y: 40, w: 510, size: 118, font: 'antonio', upper: true, color: '#3c3c40', fit: true, lh: .88, effect: 'extrude', effColor: '#a8a8ac', effSize: 1.2 },
    { src: 'illus', x: 100, y: 206, w: 340, size: 22, font: 'plex', upper: true, color: '#333338', align: 'left', fit: true, effect: 'none' },
    { src: 'landmana', x: 540, y: 50, w: 210, h: 210, size: 200, align: 'center', vmid: true, pip: 'glyph', tintPip: 'main', pipColor: '#3a7bd5', effect: 'none' },
    // The big symbol above says what colour the card is; this says what it costs. Without it a gold card
    // printed no cost at all, because the colour symbol for a multicolour card is empty.
    { src: 'cost', x: 430, y: 198, w: 280, size: 36, align: 'right', pip: 'glyph', tintPip: 'main', pipColor: '#3a7bd5', effect: 'none' },
    { src: 'rulesflavor', x: 100, y: 734, w: 570, h: 146, size: 26, font: 'plex', color: '#333338', align: 'center', vmid: true, pad: 6, pip: 'classic', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 100, y: 890, w: 570, h: 8, bg: 'box', tintBg: 'main', bgColor: '#3a7bd5', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 100, y: 902, w: 570, size: 76, font: 'plex', upper: true, tintInk: 'deep', color: '#2a3a6a', align: 'center', fit: true, ls: 18, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 100, y: 982, w: 570, h: 8, bg: 'box', tintBg: 'main', bgColor: '#3a7bd5', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    // Left, not centred: the playtest note takes the right end of this line. Centred, it left the note no
    // room and it landed on the divider above.
    { src: 'custom', text: '& OTHER FANTASY STORIES', x: 100, y: 998, w: 330, size: 20, font: 'plex', upper: true, color: '#333338', align: 'left', effect: 'none' },
    { src: 'credit', x: -190, y: 330, w: 480, size: 20, font: 'plex', upper: true, color: '#333338', rot: 90, fit: true, effect: 'none' },
  ],
  sports: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#efe4c6', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 40, y: 40, w: 670, h: 740, rad: 34, bdW: 4, bdColor: '#141414', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 40, y: 750, w: 670, h: 252, bg: 'box', bgColor: '#f5d33a', bgOp: 1, pad: 0, rad: 30, bdW: 4, bdColor: '#141414', effect: 'none' },
    { src: 'name', x: 60, y: 770, w: 230, h: 150, size: 64, font: 'anton', upper: true, color: '#141414', lh: .95, vmid: true, effect: 'none' },
    { src: 'custom', text: '/', x: 280, y: 790, w: 60, size: 150, font: 'antonio', color: '#141414', align: 'center', effect: 'none' },
    { src: 'type', x: 340, y: 768, w: 352, size: 30, font: 'oswald', upper: true, color: '#141414', fit: true, effect: 'none' },
    { src: 'rulesflavor', x: 340, y: 810, w: 356, h: 182, size: 24, font: 'oswald', upper: true, color: '#141414', lh: 1.05, pip: 'classic', effect: 'none' },
    // The stat line sits in the yellow panel under the name, like the stats on a printed sports card, not on
    // the photo: dark type over the art was unreadable and looked like part of the picture.
    { src: 'custom', text: ' ', x: 60, y: 928, w: 214, h: 3, bg: 'box', bgColor: '#141414', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'pt', x: 60, y: 934, w: 214, size: 46, font: 'anton', color: '#141414', align: 'left', effect: 'none' },
    { src: 'cost', x: 540, y: 64, w: 150, size: 80, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'credit', x: 40, y: 1012, w: 670, size: 20, font: 'plex', color: '#5a4a2a', align: 'center', effect: 'none' },
  ],
  altered: () => [
    { src: 'custom', text: '\u00a0', x: 26, y: 26, w: 698, h: 998, bg: 'box', bgColor: '#4a4b50', bgOp: 1, pad: 0, rad: 10, bdW: 3, bdColor: '#1a1a1c', effect: 'none' },
    { src: 'art', x: 66, y: 76, w: 618, h: 540, bdW: 6, bdColor: '#141416', effect: 'none' },
    { src: 'cost', x: 500, y: 40, w: 200, size: 46, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'name', x: 60, y: 82, w: 630, size: 104, font: 'fraktur', color: '#f490b8', align: 'center', fit: true, lh: .92, effect: 'outline', effColor: '#26101c', effSize: 1.4 },
    { src: 'custom', text: '\u00a0', x: 66, y: 638, w: 618, h: 342, bg: 'box', bgColor: '#141416', bgOp: 1, pad: 0, rad: 12, bdW: 5, bdColor: '#66676c', effect: 'none' },
    { src: 'rules', x: 90, y: 654, w: 570, h: 236, size: 30, font: 'marker', upper: true, color: '#f6f6f2', lh: 1.12, vmid: true, pip: 'classic', effect: 'none' },
    { src: 'type', x: 90, y: 900, w: 420, size: 42, font: 'caveat', color: '#f6f6f2', fit: true, effect: 'none' },
    { src: 'pt', x: 540, y: 904, w: 130, size: 42, font: 'marker', color: '#f490b8', align: 'right', effect: 'none' },
    { src: 'credit', x: 50, y: 990, w: 650, size: 20, font: 'plex', color: '#c4c4ca', effect: 'none' },
  ],
  linocut: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#2b2b6e', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 22, y: 22, w: 706, h: 1006, bg: 'linofill', tintBg: 'main', bgColor: '#2f9fc2', bgOp: 1, pad: 0, rad: 8, effect: 'none' },
    { src: 'name', x: 56, y: 46, w: 442, size: 52, font: 'medieval', tintInk: 'deep', color: '#2f9fc2', fit: true, bg: 'box', bgColor: '#fbfbf7', bgOp: 1, pad: 14, rad: 34, bdW: 5, tintBd: 'main', bdColor: '#2f9fc2', effect: 'none' },
    // The cost row shares the name's plaque row, on its own white plate to the right of it.
    { src: 'cost', x: 514, y: 50, w: 180, size: 46, align: 'right', bg: 'box', bgColor: '#fbfbf7', bgOp: 1, pad: 10, rad: 34, bdW: 5, tintBd: 'main', bdColor: '#2f9fc2', pip: 'outline', tintPip: 'deep', pipColor: '#2f9fc2', effect: 'none' },
    { src: 'art', x: 56, y: 142, w: 638, h: 450, rad: 18, bdW: 5, bdColor: '#fbfbf7', effect: 'none' },
    { src: 'type', x: 56, y: 610, w: 638, size: 34, font: 'medieval', tintInk: 'deep', color: '#2f9fc2', fit: true, bg: 'box', bgColor: '#fbfbf7', bgOp: 1, pad: 12, rad: 34, bdW: 5, tintBd: 'main', bdColor: '#2f9fc2', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 56, y: 686, w: 638, h: 294, bg: 'rays', bgColor: '#fbfbf7', bgOp: 1, pad: 0, rad: 18, bdW: 5, tintBd: 'main', bdColor: '#2f9fc2', effect: 'none' },
    { src: 'rulesflavor', x: 74, y: 702, w: 470, h: 262, size: 26, font: 'medieval', tintInk: 'deep', color: '#2f9fc2', vmid: true, pip: 'outline', tintPip: 'deep', pipColor: '#2f9fc2', bg: 'box', bgColor: '#fbfbf7', bgOp: .94, pad: 12, rad: 12, effect: 'none' },
    { src: 'landmana', x: 562, y: 716, w: 116, h: 116, size: 84, align: 'center', vmid: true, bg: 'box', bgColor: '#fbfbf7', bgOp: 1, pad: 0, rad: 58, bdW: 4, tintBd: 'main', bdColor: '#2f9fc2', pip: 'glyph', tintPip: 'deep', pipColor: '#2f9fc2', effect: 'none' },
    { src: 'pt', x: 560, y: 916, w: 120, size: 34, font: 'medieval', tintInk: 'deep', color: '#2f9fc2', align: 'center', bg: 'box', bgColor: '#fbfbf7', bgOp: 1, pad: 8, rad: 20, effect: 'none' },
    { src: 'credit', x: 56, y: 990, w: 420, size: 16, font: 'plex', color: '#fbfbf7', align: 'left', effect: 'shadow' },
  ],
  handdrawn: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#f6f5f0', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    // the frame, rules and P/T circle are drawn in the card's colour (a marker per colour); the words stay graphite
    { src: 'custom', text: '\u00a0', x: 10, y: 10, w: 730, h: 1030, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 46, bdW: 10, tintBd: 'main', bdColor: '#151515', effect: 'none' },
    { src: 'name', x: 40, y: 40, w: 540, size: 64, font: 'shadows', upper: true, color: '#3a3a3c', align: 'center', fit: true, effect: 'none' },
    { src: 'cost', x: 538, y: 40, w: 172, size: 42, align: 'right', pip: 'inked', pipColor: '#3a3a3c', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 26, y: 128, w: 698, h: 3, bg: 'box', tintBg: 'main', bgColor: '#2a2a2c', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 26, y: 132, w: 698, h: 560, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 26, y: 692, w: 698, h: 3, bg: 'box', tintBg: 'main', bgColor: '#2a2a2c', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'rulesflavor', x: 60, y: 712, w: 630, h: 160, size: 44, font: 'shadows', upper: true, color: '#2a2a2c', align: 'center', vmid: true, pip: 'inked', pipColor: '#2a2a2c', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 26, y: 890, w: 698, h: 3, bg: 'box', tintBg: 'main', bgColor: '#2a2a2c', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'type', x: 50, y: 902, w: 470, h: 84, size: 32, font: 'shadows', upper: true, color: '#2a2a2c', lh: 1.2, vmid: true, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 540, y: 870, w: 260, h: 260, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 130, bdW: 3, tintBd: 'main', bdColor: '#2a2a2c', effect: 'none' },
    { src: 'pt', x: 572, y: 928, w: 136, size: 56, font: 'shadows', color: '#2a2a2c', align: 'center', effect: 'none' },
    { src: 'credit', x: 50, y: 984, w: 480, size: 20, font: 'plex', color: '#55555a', effect: 'none' },
  ],
  splatter: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#0e0e12', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 110, y: 0, w: 640, h: 1050, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 150, h: 1050, bg: 'drip', bgColor: '#c8161d', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'cost', x: 42, y: 42, w: 72, size: 42, vert: true, pip: 'solid', pipColor: '#141418', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 160, y: 30, w: 560, h: 200, bg: 'box', bgColor: '#0e0e12', bgOp: .72, pad: 0, rad: 6, effect: 'none' },
    { src: 'type', x: 180, y: 40, w: 520, size: 32, font: 'pirata', color: '#f4f4f0', align: 'center', fit: true, effect: 'none' },
    { src: 'name', x: 180, y: 80, w: 520, size: 86, font: 'pirata', upper: true, color: '#e01b24', align: 'center', fit: true, lh: .95, effect: 'outline', effColor: '#000000', effSize: 1 },
    { src: 'custom', text: '\u00a0', x: 200, y: 182, w: 480, h: 4, bg: 'box', bgColor: '#f4f4f0', bgOp: 1, pad: 0, rad: 2, effect: 'none' },
    { src: 'rulesflavor', x: 180, y: 740, w: 530, h: 210, size: 26, font: 'crimson', color: '#f4f4f0', align: 'center', vmid: true, bg: 'box', bgColor: '#0e0e12', bgOp: .8, pad: 16, rad: 6, pip: 'solid', pipColor: '#e9e9e9', kw: 'color', kwColor: '#e01b24', effect: 'none' },
    { src: 'pt', x: 580, y: 942, w: 128, size: 48, font: 'pirata', color: '#e01b24', align: 'right', effect: 'outline', effColor: '#000000', effSize: 1 },
    { src: 'credit', x: 180, y: 984, w: 380, size: 12, font: 'plex', color: '#f4f4f0', bg: 'box', bgColor: '#0e0e12', bgOp: .84, pad: 5, rad: 4, effect: 'none' },
  ],
  pixglow: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#1e1a24', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 40, y: 40, w: 670, h: 970, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 6, bdW: 6, tintBd: 'neon', bdColor: '#29c6ff', effect: 'none' },
    { src: 'cost', x: 500, y: 62, w: 190, size: 34, align: 'right', pip: 'pixel', effect: 'none' },
    { src: 'art', x: 90, y: 116, w: 570, h: 470, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 245, y: 610, w: 260, h: 8, bg: 'box', tintBg: 'neon', bgColor: '#29c6ff', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 60, y: 632, w: 630, size: 52, font: 'pixel', color: '#f6c9a4', align: 'center', fit: true, effect: 'none' },
    { src: 'type', x: 60, y: 704, w: 630, size: 24, font: 'pixel', color: '#9d8fb0', align: 'center', fit: true, effect: 'none' },
    { src: 'rulesx', x: 70, y: 746, w: 610, h: 186, size: 28, font: 'terminal', color: '#d8cfe6', align: 'center', vmid: true, lh: 1.05, pip: 'pixel', effect: 'none' },
    { src: 'pt', x: 560, y: 946, w: 130, size: 30, font: 'pixel', color: '#f6c9a4', align: 'right', effect: 'none' },
    { src: 'credit', x: 56, y: 982, w: 460, size: 15, font: 'plex', color: '#a89ec0', align: 'left', effect: 'none' },
  ],
  glowline: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: '#050506', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 0, y: 190, w: 750, h: 640, bg: 'box', effect: 'none' },
    { src: 'name', x: 70, y: 40, w: 520, size: 104, font: 'caveat', color: '#ffb52e', fit: true, effect: 'none' },
    { src: 'cost', x: 560, y: 70, w: 150, size: 40, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 66, y: 836, w: 620, size: 66, font: 'caveat', color: '#ffb52e', fit: true, effect: 'none' },
    { src: 'rulesflavor', x: 66, y: 910, w: 520, h: 96, size: 46, font: 'caveat', color: '#ffffff', lh: 1, vmid: true, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 590, y: 920, w: 120, size: 60, font: 'caveat', color: '#ffffff', align: 'right', effect: 'none' },
    { src: 'credit', x: 66, y: 1012, w: 620, size: 13, font: 'plex', upper: true, color: '#ffb52e', effect: 'none' },
  ],
  retroposter: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'box', tintBg: 'pastel', bgColor: '#a6d6ae', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'art', x: 52, y: 174, w: 646, h: 682, rad: 34, bdW: 16, tintBd: 'main', bdColor: '#2f6b5a', keep: true, effect: 'none' },
    { src: 'name', x: 42, y: 40, w: 666, size: 86, font: 'righteous', upper: true, tintInk: 'deep', color: '#2f6b5a', align: 'center', fit: true, lh: .9, effect: 'outline', effColor: '#fff6dc', effSize: 2.2 },
    // Under the big title, right-aligned in the gutter the poster leaves above the art window.
    { src: 'cost', x: 42, y: 116, w: 666, size: 42, align: 'right', pip: 'glyph', tintPip: 'deep', pipColor: '#2f6b5a', effect: 'outline', effColor: '#fff6dc', effSize: 1.6 },
    { src: 'landmana', x: 300, y: 806, w: 150, h: 150, size: 96, align: 'center', vmid: true, bg: 'box', tintBg: 'pale', bgColor: '#e3eccb', bgOp: 1, pad: 0, rad: 75, bdW: 12, tintBd: 'main', bdColor: '#2f6b5a', pip: 'glyph', tintPip: 'deep', pipColor: '#2f6b5a', effect: 'none' },
    { src: 'typeleft', x: 60, y: 900, w: 240, size: 34, font: 'righteous', tintInk: 'deep', color: '#2f6b5a', fit: true, effect: 'none' },
    { src: 'subtype', x: 450, y: 900, w: 240, size: 34, font: 'righteous', tintInk: 'deep', color: '#2f6b5a', align: 'right', fit: true, effect: 'none' },
    { src: 'rulesx', x: 90, y: 680, w: 570, h: 146, size: 24, font: 'crimson', color: '#2a2a2a', align: 'center', vmid: true, bg: 'box', bgColor: '#fffaf0', bgOp: .92, pad: 14, rad: 18, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 590, y: 948, w: 116, size: 38, font: 'righteous', tintInk: 'deep', color: '#2f6b5a', align: 'right', effect: 'none' },
    { src: 'credit', x: 200, y: 976, w: 350, size: 15, font: 'crimson', color: '#fffaf0', align: 'center', bg: 'box', tintBg: 'deep', bgColor: '#2f6b5a', bgOp: 1, pad: 10, rad: 16, effect: 'none' },
  ],
  xray: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 360, rot: 180, bg: 'shade', bgColor: '#08080c', bgOp: .74, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 760, w: 750, h: 290, bg: 'shade', bgColor: '#08080c', bgOp: .82, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 46, y: 38, w: 660, size: 82, font: 'antonio', upper: true, color: '#e8e6f2', fit: true, ls: 5, effect: 'none' },
    { src: 'type', x: 48, y: 104, w: 500, size: 28, font: 'typewriter', upper: true, color: '#f2f0fa', fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'cost', x: 48, y: 146, w: 300, size: 32, align: 'left', pip: 'solid', pipColor: '#e8e5f5', effect: 'none' },
    { src: 'rules', x: 300, y: 204, w: 408, h: 420, size: 28, font: 'typewriter', color: '#f4f2fc', lh: 1.24, bg: 'box', bgColor: '#080812', bgOp: .76, pad: 14, rad: 6, pip: 'solid', pipColor: '#e8e5f5', effect: 'shadow', effColor: '#000000', effSize: .6 },
    { src: 'flavor', x: 300, y: 800, w: 408, h: 152, size: 24, font: 'typewriter', upper: true, color: '#e8e6f2', align: 'right', vmid: true, lh: 1.25, bg: 'box', bgColor: '#080812', bgOp: .74, pad: 12, rad: 6, effect: 'shadow', effColor: '#000000', effSize: .6 },
    { src: 'pt', x: 46, y: 936, w: 120, size: 54, font: 'antonio', color: '#e8e6f2', effect: 'none' },
    { src: 'credit', x: 176, y: 966, w: 320, size: 13, font: 'typewriter', upper: true, color: '#e4e0f4', align: 'left', effect: 'shadow', effColor: '#000000', effSize: .8 },
  ],
  clean: () => [
    { src: 'name', x: 50, y: 50, w: 420, size: 42, fit: true, effect: 'outline', effColor: '#111111', effSize: 1 },
    { src: 'cost', x: 430, y: 56, w: 272, size: 38, align: 'right' },
    { src: 'type', x: 44, y: 646, w: 662, size: 30, fit: true, bg: 'box', bgOp: .78, pad: 14, rad: 12, effect: 'none' },
    { src: 'rarity', x: 600, y: 660, w: 92, size: 34, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 44, y: 716, w: 662, h: 236, size: 28, font: 'crimson', bg: 'box', bgOp: .78, pad: 18, rad: 12, effect: 'none' },
    { src: 'pt', x: 560, y: 905, w: 130, size: 38, align: 'right', effect: 'none' },
    { src: 'credit', x: 50, y: 978, w: 650, size: 15, font: 'plex', color: '#e8e4de', effect: 'none' },
  ],
  comic: () => [
    { src: 'custom', text: 'HORROR!  SUSPENSE!', x: 250, y: 50, w: 450, size: 42, font: 'bangers', color: '#f2c230', align: 'right', ls: 2, effect: 'outline', effColor: '#111111', effSize: 1.2 },
    { src: 'cost', x: 56, y: 52, w: 160, size: 34, align: 'center', bg: 'box', bgColor: '#f2c230', bgOp: 1, pad: 8, rad: 3, rot: -4, pip: 'outline', pipColor: '#111111', effect: 'none' },
    { src: 'name', x: 50, y: 120, w: 650, size: 104, font: 'bangers', upper: true, color: '#f4f1e8', align: 'center', lh: .92, rot: -3, effect: 'extrude', effColor: '#2f63b8' },
    { src: 'type', x: 60, y: 716, w: 630, size: 30, font: 'bangers', upper: true, color: '#1a1a1a', ls: 1, fit: true, bg: 'box', bgColor: '#f2c230', bgOp: 1, pad: 8, rad: 0, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'rulesflavor', x: 60, y: 768, w: 630, h: 176, size: 26, font: 'comic', upper: true, color: '#111111', bg: 'box', bgColor: '#bfe3f2', bgOp: 1, pad: 14, rad: 0, bdW: 3, bdColor: '#111111', effect: 'none', pip: 'outline', pipColor: '#111111' },
    { src: 'pt', x: 614, y: 924, w: 96, size: 38, font: 'bangers', color: '#1a1a1a', align: 'center', bg: 'box', bgColor: '#f08a2c', bgOp: 1, pad: 18, rad: 60, bdW: 3, bdColor: '#111111', effect: 'none' },
    { src: 'credit', x: 60, y: 980, w: 560, size: 15, font: 'plex', color: '#f2c230', align: 'center', ls: 1.5, upper: true, effect: 'none' },
  ],
  strips: () => [
    { src: 'name', x: 42, y: 44, w: 80, h: 900, size: 60, font: 'pirata', color: '#efe6d2', tintInk: 'paperInk', vert: true, lh: .86, bg: 'strips', tintBg: 'paper', bgColor: '#b0281e', bgOp: 1, pad: 12, rad: 0, effect: 'none' },
    { src: 'cost', x: 470, y: 50, w: 236, size: 38, align: 'right', pip: 'flat', effect: 'none' },
    { src: 'type', x: 150, y: 56, w: 300, size: 28, font: 'pirata', color: '#efe6d2', tintInk: 'paperInk', bg: 'strips', tintBg: 'paper', bgColor: '#b0281e', bgOp: 1, pad: 10, rad: 0, effect: 'none' },
    { src: 'rulesflavor', x: 150, y: 590, w: 540, h: 320, size: 40, font: 'pirata', color: '#efe6d2', tintInk: 'paperInk', align: 'right', lh: 1.5, rot: -2, bg: 'strips', tintBg: 'paper', bgColor: '#b0281e', bgOp: .95, pad: 12, rad: 0, effect: 'none', pip: 'flat' },
    { src: 'pt', x: 560, y: 905, w: 140, size: 52, font: 'pirata', color: '#efe6d2', tintInk: 'paperInk', align: 'right', bg: 'strips', tintBg: 'paper', bgColor: '#b0281e', bgOp: 1, pad: 12, rad: 0, effect: 'none' },
    { src: 'credit', x: 150, y: 980, w: 400, size: 15, font: 'plex', color: '#efe6d2', effect: 'shadow' },
  ],
  poster: () => [
    { src: 'cost', x: 646, y: 52, w: 60, size: 46, vert: true, ls: 8, pip: 'outline', pipColor: '#ffffff', effect: 'none' },
    { src: 'rulesflavor', x: 440, y: 150, w: 210, h: 330, size: 22, font: 'oswald', upper: true, color: '#ffffff', align: 'center', effect: 'outline', effColor: '#111111', effSize: 1.2 },
    { src: 'name', x: 40, y: 560, w: 670, size: 118, font: 'anton', upper: true, color: '#9129ad', align: 'center', lh: .9, effect: 'extrude', effColor: '#ffffff' },
    { src: 'type', x: 40, y: 806, w: 500, size: 40, font: 'bebas', color: '#ffffff', ls: 2, fit: true, effect: 'outline', effColor: '#111111', effSize: 1.2 },
    { src: 'pt', x: 560, y: 880, w: 150, size: 64, font: 'anton', color: '#ffffff', align: 'center', bg: 'box', bgOp: 0, pad: 8, rad: 4, bdW: 3, bdColor: '#2a0e36', effect: 'outline', effColor: '#2a0e36', effSize: 1.4 },
    { src: 'credit', x: 50, y: 980, w: 500, size: 15, font: 'plex', color: '#ffffff', upper: true, effect: 'outline', effColor: '#111111', effSize: 1 },
  ],
  // Showdown: full art in a white frame, a two-tier outlined name (the part before the comma huge, the rest
  // under it), the type on two lines in a black plate, rules over a dark fade, and the P/T large and centred,
  // set into the dip of a black band along the bottom.
  // Pixel console: an 8-bit take on a starship computer screen. Black, with chunky orange brackets that have
  // stepped pixel corners, coloured pill blocks on the side bars, pixel lettering and pixelated art.
  pxconsole: () => {
    const K = '#000000', O = '#f7963a', B = '#4f8ff7', C = '#3fb6f0', Y = '#f0be3c', P = '#f47cb6', N = '\u00a0';
    const box = (x, y, w, h, c) => ({ src: 'custom', text: N, x, y, w, h, bg: 'box', bgColor: c, bgOp: 1, pad: 0, rad: 0, effect: 'none' });
    const pill = (x, y, w, h, c) => ({ src: 'custom', text: N, x, y, w, h, bg: 'pxpill', bgColor: c, bgOp: 1, px: 4, pad: 0, effect: 'none' });
    return [
      box(0, 0, 750, 1050, K),
      // the picture frame: a "[" bracket whose bars are broken into segments, with a pill cap on each bar's end
      { src: 'custom', text: N, x: 40, y: 62, w: 600, h: 520, bg: 'pxelbow', bgColor: O, bgOp: 1, sideW: 34, barH: 18, rad: 44, pad: 0, effect: 'none' },
      pill(652, 62, 58, 18, O), pill(652, 564, 58, 18, B),
      box(280, 564, 10, 18, K), box(440, 564, 10, 18, K),
      box(40, 190, 34, 10, K), box(40, 200, 34, 96, C), box(40, 296, 34, 10, K), box(40, 306, 34, 40, Y), box(40, 346, 34, 10, K),
      box(40, 470, 34, 10, K), box(40, 480, 34, 52, P), box(40, 532, 34, 10, K),
      { src: 'art', x: 90, y: 104, w: 620, h: 446, bg: 'box', effect: 'none' },
      // the name is the frame's header: its black box cuts a gap in the top bar
      { src: 'name', x: 98, y: 46, w: 380, size: 28, font: 'pixel', upper: true, color: B, fit: true, bg: 'box', bgColor: K, bgOp: 1, pad: 12, rad: 0, effect: 'none' },
      { src: 'cost', x: 486, y: 50, w: 154, size: 32, align: 'right', pip: 'pixel', bg: 'box', bgColor: K, bgOp: 1, pad: 6, rad: 0, effect: 'none' },
      // the text frame: the type line is its header, set into a gap in the top bar like a menu title
      { src: 'custom', text: N, x: 40, y: 622, w: 600, h: 342, bg: 'pxelbow', bgColor: O, bgOp: 1, sideW: 30, barH: 14, rad: 38, pad: 0, effect: 'none' },
      pill(652, 622, 58, 14, Y), pill(652, 950, 58, 14, O),
      box(230, 950, 10, 14, K),
      box(40, 714, 30, 10, K), box(40, 724, 30, 56, C), box(40, 780, 30, 10, K), box(40, 790, 30, 30, B), box(40, 820, 30, 10, K),
      box(40, 880, 30, 10, K), box(40, 890, 30, 24, P), box(40, 914, 30, 10, K),
      { src: 'type', x: 96, y: 603, w: 480, size: 24, font: 'pixel', upper: true, color: B, fit: true, bg: 'box', bgColor: K, bgOp: 1, pad: 12, rad: 0, effect: 'none' },
      { src: 'rulesflavor', x: 92, y: 662, w: 600, h: 272, size: 28, fill: 46, font: 'terminal', color: P, lh: 1.02, vmid: true, pip: 'pixel', effect: 'none' },
      { src: 'pt', x: 500, y: 930, w: 140, size: 26, font: 'pixel', color: K, align: 'center', bg: 'pxpill', bgColor: B, bgOp: 1, px: 4, pad: 14, effect: 'none' },
      { src: 'credit', x: 50, y: 986, w: 440, size: 16, font: 'plex', color: O, effect: 'none' },
    ];
  },
  // Riso poster: a two-colour anime print. Pink paper, a header strip with the credit and the mana cost, a huge heavy title,
  // and the art in a red duotone filling the rest of the card, with the rules as a caption box over it.
  risoposter: () => {
    const R = '#9a0d12', PAPER = '#f3c6c4', N = '\u00a0';
    return [
      { src: 'custom', text: N, x: 0, y: 0, w: 750, h: 1050, bg: 'box', bgColor: PAPER, tintBg: 'risoPaper', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
      { src: 'custom', text: N, x: 40, y: 40, w: 670, h: 52, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 16, bdW: 2, bdColor: R, tintBd: 'riso', effect: 'none' },
      // the artist credit (with the set line) sits top left in the header strip, as on a poster
      { src: 'credit', x: 56, y: 53, w: 344, size: 20, font: 'plex', upper: true, color: R, tintInk: 'deep', fit: true, bg: 'box', bgColor: PAPER, tintBg: 'risoPaper', bgOp: .6, pad: 2, rad: 0, effect: 'none' },
      { src: 'cost', x: 400, y: 43, w: 292, size: 28, align: 'right', pip: 'glyph', pipColor: R, tintPip: 'deep', effect: 'none' },
      { src: 'name', x: 40, y: 98, w: 670, h: 140, size: 124, font: 'dela', upper: true, color: R, tintInk: 'deep', lh: .86, vmid: true, effect: 'none' },
      { src: 'type', x: 40, y: 242, w: 670, size: 24, font: 'plex', upper: true, color: R, tintInk: 'deep', fit: true, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 8, rad: 14, bdW: 2, bdColor: R, tintBd: 'riso', effect: 'none' },
      { src: 'custom', text: N, x: 40, y: 296, w: 670, h: 3, bg: 'box', bgColor: R, tintBg: 'riso', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
      // the art keeps its full size: a long rules caption grows up over it instead of squeezing it
      { src: 'art', x: 40, y: 312, w: 670, h: 676, bdW: 3, bdColor: R, tintBd: 'riso', keep: true, effect: 'none' },
      { src: 'subtype', part: 'head', x: 58, y: 332, w: 96, h: 290, size: 46, fit: true, font: 'dela', upper: true, vert: true, color: '#f9dcda', tintInk: 'risoPaper', effect: 'outline', effColor: R, tintEff: 'deep', effSize: 1.4 },
      // no caption box: the rules sit on a paper-coloured fade over the bottom of the art, which shows through
      { src: 'custom', text: N, x: 42, y: 690, w: 666, h: 296, bg: 'shade', bgColor: PAPER, tintBg: 'risoPaper', bgOp: .9, pad: 0, rad: 0, effect: 'none' },
      { src: 'rulesflavor', x: 66, y: 830, w: 514, h: 144, size: 24, fill: 30, font: 'plex', color: R, tintInk: 'deep', lh: 1.1, vmid: true, pip: 'glyph', pipColor: R, tintPip: 'deep', effect: 'outline', effColor: PAPER, tintEff: 'risoPaper', effSize: 1.2 },
      { src: 'pt', x: 594, y: 890, w: 96, h: 78, size: 44, font: 'dela', color: R, tintInk: 'deep', align: 'center', vmid: true, bg: 'box', bgColor: PAPER, tintBg: 'risoPaper', bgOp: .9, pad: 0, rad: 0, bdW: 2, bdColor: R, tintBd: 'riso', effect: 'none' },
    ];
  },
  showdown: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 600, w: 750, h: 450, bg: 'shade', bgColor: '#000000', bgOp: .4, pad: 0, rad: 0, effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 16, y: 16, w: 718, h: 1000, bg: 'box', bgColor: '#000000', bgOp: 0, pad: 0, rad: 30, bdW: 10, bdColor: '#f4f4f4', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 890, w: 750, h: 160, bg: 'smile', bgColor: '#0a0a0a', bgOp: 1, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', part: 'head', arc: 34, x: 70, y: 112, w: 610, size: 140, font: 'metal', upper: true, color: '#ffffff', align: 'center', fit: true, lh: .9, ls: 3, effect: 'rim', effColor: '#111111', effSize: 1 },
    { src: 'name', part: 'tail', arc: 22, x: 100, y: 232, w: 550, size: 58, font: 'metal', upper: true, color: '#ffffff', align: 'center', fit: true, ls: 2, effect: 'rim', effColor: '#111111', effSize: 1 },
    { src: 'cost', x: 225, y: 42, w: 300, size: 38, align: 'center', pip: 'classic', effect: 'none' },
    { src: 'type', part: 'stack', arc: 26, x: 60, y: 580, w: 630, size: 42, font: 'metal', upper: true, color: '#ffffff', align: 'center', lh: 1.12, ls: 2, effect: 'rim', effColor: '#111111', effSize: 1.1 },
    { src: 'rulesflavor', x: 60, y: 716, w: 630, h: 132, size: 29, font: 'oswald', color: '#ffffff', align: 'center', vmid: true, pip: 'classic', effect: 'outline', effColor: '#000000', effSize: 2.2 },
    // The credit stays left of the P/T's numbers, so the footer pass never lifts the P/T into the rules.
    { src: 'pt', x: 265, y: 898, w: 220, size: 84, font: 'metal', color: '#ffffff', align: 'center', ls: 2, effect: 'rim', effColor: '#111111', effSize: 1 },
    { src: 'credit', x: 40, y: 986, w: 210, size: 16, font: 'plex', color: '#f2f2f2', effect: 'none' },
  ],
  vertical: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 900, w: 750, h: 150, bg: 'shade', bgColor: '#000000', bgOp: .78, pad: 0, rad: 0, effect: 'none' },
    { src: 'name', x: 52, y: 48, w: 104, h: 630, size: 38, font: 'notojp', color: '#ffffff', vert: true, fit: true, lh: 1.05, bg: 'box', bgColor: '#1d2a1d', bgOp: .95, pad: 18, rad: 28, bdW: 6, bdColor: '#2e6b3a', effect: 'none' },
    { src: 'cost', x: 450, y: 52, w: 256, size: 38, align: 'right', bg: 'box', bgColor: '#1d2a1d', bgOp: .82, pad: 8, rad: 18, pip: 'glyph', pipColor: '#ffffff', effect: 'none' },
    { src: 'type', x: 44, y: 734, w: 380, size: 30, font: 'notojp', color: '#1a1a1a', fit: true, bg: 'box', bgColor: '#d9d9d6', bgOp: .96, pad: 12, rad: 26, bdW: 3, bdColor: '#222222', effect: 'none' },
    { src: 'rulesflavor', x: 48, y: 802, w: 654, h: 150, size: 26, font: 'notojp', color: '#1a1a1a', bg: 'box', bgColor: '#ecebe6', bgOp: .92, pad: 18, rad: 0, bdW: 4, bdColor: '#2e6b3a', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 586, y: 902, w: 112, size: 36, font: 'notojp', color: '#ffffff', align: 'center', bg: 'box', bgColor: '#1d2a1d', bgOp: .95, pad: 8, rad: 14, bdW: 3, bdColor: '#2e6b3a', effect: 'none' },
    { src: 'credit', x: 48, y: 984, w: 500, size: 15, font: 'plex', color: '#ffffff', effect: 'shadow' },
  ],
  scrawl: () => [
    { src: 'name', x: 40, y: 40, w: 670, size: 74, font: 'pacifico', color: '#3fb6ff', tintInk: 'bright', align: 'center', fit: true, effect: 'outline', effColor: '#10141c', effSize: 1.4 },
    { src: 'type', x: 460, y: 156, w: 248, size: 32, font: 'marker', color: '#ffffff', align: 'center', effect: 'outline', effColor: '#10141c', effSize: 1.4 },
    // Right-aligned from x450: at x40 the row ran from x52 leftward for any cost past a couple of symbols,
    // which put the first pip off the card.
    { src: 'cost', x: 230, y: 166, w: 220, size: 40, align: 'right', pip: 'flat', effect: 'shadow' },
    { src: 'rules', x: 40, y: 270, w: 268, h: 420, size: 30, font: 'caveat', color: '#ffffff', pip: 'classic', effect: 'outline', effColor: '#10141c', effSize: 1.4 },
    { src: 'flavor', x: 454, y: 500, w: 254, h: 240, size: 28, font: 'caveat', color: '#ffffff', effect: 'outline', effColor: '#10141c', effSize: 1.4 },
    { src: 'pt', x: 584, y: 880, w: 124, size: 58, font: 'marker', color: '#ffffff', align: 'center', effect: 'outline', effColor: '#10141c', effSize: 1.4 },
    { src: 'credit', x: 42, y: 984, w: 500, size: 16, font: 'caveat', color: '#ffffff', effect: 'outline', effColor: '#10141c', effSize: 1.2 },
  ],
  vicecity: () => [
    // 1. Full-bleed art (drawn by renderCustom before layers)
    // 2. Vice City frame (outer dark frame + crossed double borders + VI / GTA / R* logos)
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-frame', effect: 'none' },
    // 3. Rules box (semi-transparent, neon gradient border, side cyber accents)
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-rules', effect: 'none' },
    // 4. Type line bar (horizontal with slanted ends, neon gradient border)
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-type', effect: 'none' },
    // 5. Wanted star (right side of type line)
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-star', effect: 'none' },
    // 6. Title and conditional nickname bars (-8.0° slant)
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-title', effect: 'none' },
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-nick', effect: 'none' },
    { src: 'name', x: 56, y: 128, w: 468, size: 36, font: 'oswald', upper: true, italic: false, color: '#ffe8be', align: 'left', rot: -8.0, fit: true, ls: 1, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    // 7. Nickname text (-8.0° slant)
    { src: 'realname', x: 58, y: 204, w: 222, size: 22, font: 'plex', upper: false, italic: true, color: '#ffffff', align: 'left', rot: -8.0, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    // 8. Mana cost (top-right, classic pips)
    { src: 'cost', x: 540, y: 58, w: 158, size: 36, align: 'right', pip: 'classic', effect: 'none' },
    // 9. P/T box (bottom-right 6-sided hexagon, conditional on pt)
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-pt', effect: 'none' },
    { src: 'pt', x: 582, y: 941, w: 126, h: 60, size: 36, font: 'plex', color: '#ffffff', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    // 10. Gold badge (nameplate, bottom-center)
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-gold', effect: 'none' },
    // 11. Rules text (transparent, directly inside rules box)
    { src: 'rulesflavor', x: 68, y: 692, w: 616, h: 264, size: 24, font: 'plex', color: '#ffffff', lh: 1.12, bg: 'none', pad: 2, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
    // 12. Type text (on type bar, clear of 5-star Wanted meter, pinned with keep: true)
    { src: 'type', x: 68, y: 615, w: 516, h: 57, pad: 0, keep: true, size: 28, font: 'oswald', upper: true, color: '#ffffff', align: 'left', vmid: true, fit: true, ls: 1.5, effect: 'shadow', effColor: '#000000', effSize: 1 },
    // 13. Credit line (bottom-left)
    { src: 'credit', x: 56, y: 986, w: 235, size: 13, font: 'plex', color: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'vicecity-fullart': () => [
    // Full-bleed character art — the art IS the card (character select screen style)
    // Subtle vignette to ground text (drawn by renderCustom before layers)
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-vignette', effect: 'none' },
    // Character name — top center, large, clean white with strong outline
    { src: 'name', x: 60, y: 60, w: 630, size: 56, font: 'anton', upper: true, color: '#ffffff', align: 'center', fit: true, ls: 1.5, effect: 'outline', effColor: '#0a0612', effSize: 1.5 },
    // Mana cost — top right, small, neon pink outline
    { src: 'cost', x: 570, y: 40, w: 140, size: 30, align: 'right', pip: 'outline', pipColor: '#ff2a85', effect: 'shadow', effColor: '#000000', effSize: 1.2 },
    // Subtype / role — bottom left, smaller, cyan glow
    { src: 'subtype', x: 60, y: 930, w: 350, size: 28, font: 'oswald', upper: true, color: '#00f0ff', align: 'left', fit: true, ls: 2, effect: 'outline', effColor: '#0a0612', effSize: 1.4 },
    // Type (before dash) — bottom left above subtype, orange
    { src: 'typeleft', x: 60, y: 886, w: 400, size: 22, font: 'oswald', upper: true, color: '#ffb84d', align: 'left', fit: true, ls: 1.5, effect: 'outline', effColor: '#0a0612', effSize: 1.4 },
    // P/T — bottom right, compact, neon gradient box
    { src: 'custom', text: ' ', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-pt-fullart', effect: 'none' },
    { src: 'pt', x: 590, y: 890, w: 120, h: 60, size: 42, font: 'anton', color: '#ffffff', align: 'center', vmid: true, fit: true, effect: 'outline', effColor: '#0a0612', effSize: 1.4 },
    // Credit — bottom left, tiny, gold
    { src: 'credit', x: 40, y: 990, w: 500, size: 12, font: 'plex', color: '#ffd84a', effect: 'outline', effColor: '#0a0612', effSize: 1.2 },
  ],
  'vicecity-wide': () => [
    // 1. Matte backdrop + chamfered outer border + title & conditional nickname bars
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-wide-bg', effect: 'none' },
    // 2. 16:9 widescreen art window (670x377) + neon pinstripe frame
    { src: 'art', x: 40, y: 146, w: 670, h: 377, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-wide-artframe', effect: 'none' },
    // 3. Title, conditional nickname, and mana cost
    { src: 'name', x: 58, y: 42, w: 484, h: 62, pad: 0, size: 36, font: 'oswald', upper: true, color: '#ffe8be', align: 'left', vmid: true, fit: true, ls: 1, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'realname', x: 60, y: 104, w: 320, h: 32, pad: 0, size: 18, font: 'plex', upper: false, italic: true, color: '#ffffff', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'cost', x: 546, y: 56, w: 150, pad: 0, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    // 4. Type bar + 5-star Wanted meter
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-wide-type', effect: 'none' },
    { src: 'type', x: 58, y: 540, w: 516, h: 54, pad: 0, keep: true, size: 27, font: 'oswald', upper: true, color: '#ffffff', align: 'left', vmid: true, fit: true, ls: 1.5, effect: 'shadow', effColor: '#000000', effSize: 1 },
    // 5. Rules box + text
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-wide-rules', effect: 'none' },
    { src: 'rulesflavor', x: 64, y: 620, w: 622, h: 314, size: 25, font: 'plex', color: '#ffffff', lh: 1.25, bg: 'none', pad: 8, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
    // 6. Conditional P/T hexagon + text
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-wide-pt', effect: 'none' },
    { src: 'pt', x: 578, y: 922, w: 126, h: 60, pad: 0, size: 36, font: 'plex', color: '#ffffff', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    // 7. Credit line
    { src: 'credit', x: 48, y: 978, w: 480, size: 13, font: 'plex', color: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'vicecity-postcard': () => [
    // 1. Twilight backdrop + VISIT LEONIDA eyebrow + postage stamp + white postcard mat
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-post-bg', effect: 'none' },
    // 2. Photo inside white postcard mat (50, 170, 650, 470) + hairline & airmail stripes
    { src: 'art', x: 50, y: 170, w: 650, h: 470, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-post-artframe', effect: 'none' },
    // 3. Script title, conditional nickname pill, and mana cost
    { src: 'name', x: 50, y: 52, w: 510, h: 72, pad: 0, size: 50, font: 'pacifico', upper: false, color: '#fff8e8', align: 'left', vmid: true, fit: true, effect: 'outline', effColor: '#1a0c2e', effSize: 1.6 },
    { src: 'realname', x: 56, y: 126, w: 280, h: 26, pad: 0, size: 15, font: 'oswald', upper: true, color: '#f2dc9b', align: 'left', vmid: true, fit: true, ls: 1, effect: 'none' },
    { src: 'cost', x: 546, y: 66, w: 150, pad: 0, size: 32, align: 'right', pip: 'classic', effect: 'none' },
    // 4. Type bar + 5-star Wanted meter
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-post-type', effect: 'none' },
    { src: 'type', x: 56, y: 664, w: 518, h: 50, pad: 0, keep: true, size: 25, font: 'oswald', upper: true, color: '#ffffff', align: 'left', vmid: true, fit: true, ls: 1.5, effect: 'shadow', effColor: '#000000', effSize: 1 },
    // 5. Rules box + text
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-post-rules', effect: 'none' },
    { src: 'rulesflavor', x: 62, y: 736, w: 626, h: 202, size: 30, font: 'plex', color: '#ffffff', lh: 1.25, bg: 'none', pad: 8, vmid: true, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
    // 6. Conditional P/T hexagon + text
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'vice-post-pt', effect: 'none' },
    { src: 'pt', x: 578, y: 922, w: 126, h: 60, pad: 0, size: 36, font: 'plex', color: '#ffffff', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    // 7. Credit line
    { src: 'credit', x: 48, y: 978, w: 480, size: 13, font: 'plex', color: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'sailormoon-ccg': () => [
    // 1. White outer margin + saturated color-responsive frame + pastel vertical-sheen body
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'sailor-ccg-bg', effect: 'none' },
    // 2. Art window with crisp black frame
    { src: 'art', x: 56, y: 152, w: 638, h: 422, bg: 'box', bdW: 3, bdColor: '#141018', effect: 'none' },
    // 3. Header Title + Type line + Mana cost
    { src: 'name', x: 58, y: 48, w: 432, h: 64, pad: 0, size: 46, font: 'uncial', color: '#141018', align: 'left', vmid: true, fit: true, effect: 'none' },
    { src: 'type', x: 60, y: 110, w: 460, h: 32, pad: 0, keep: true, size: 22, font: 'plex', upper: true, color: '#141018', align: 'left', vmid: true, fit: true, ls: 0.8, effect: 'none' },
    { src: 'cost', x: 496, y: 62, w: 196, pad: 0, size: 36, align: 'right', pip: 'classic', effect: 'none' },
    // 4. Rules table panel + optional realname + rarity + rules text + conditional P/T
    { src: 'custom', text: '\u00a0', x: 56, y: 588, w: 638, h: 280, size: 20, bg: 'sailor-ccg-rules', effect: 'none' },
    { src: 'realname', x: 68, y: 588, w: 490, h: 36, pad: 0, size: 19, font: 'plex', italic: true, color: '#2a1c30', align: 'left', vmid: true, fit: true, effect: 'none' },
    { src: 'rarity', x: 642, y: 594, w: 42, pad: 0, size: 24, align: 'right', effect: 'none' },
    { src: 'rules', x: 86, y: 630, w: 594, h: 230, size: 25, font: 'plex', color: '#141018', lh: 1.2, bg: 'none', pad: 4, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 584, y: 810, w: 108, h: 56, pad: 0, size: 34, font: 'plex', color: '#141018', align: 'center', vmid: true, fit: true, effect: 'none' },
    // 5. Dedicated Flavor / Quote box (only drawn when flavor text is non-empty)
    { src: 'flavor', x: 56, y: 880, w: 638, h: 74, size: 22, font: 'plex', italic: true, color: '#1a1220', align: 'center', vmid: true, bg: 'sailor-ccg-flavor', pad: 10, effect: 'none' },
    // 6. Credit line on white bottom margin
    { src: 'credit', x: 56, y: 978, w: 460, size: 16, font: 'plex', color: '#262028', effect: 'none' },
  ],
  'sailormoon-prism': () => [
    // 1. Full-bleed prism holo sheen + ornate sweeping Art Nouveau frame + crescent medallion + sparkles
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'sailor-prism-bg', effect: 'none' },
    // 2. Title + optional nickname + glossy mana pill
    { src: 'name', x: 118, y: 42, w: 416, h: 62, pad: 0, size: 42, font: 'playfair', color: '#ffffff', align: 'left', vmid: true, fit: true, effect: 'outline', effColor: '#2d0c3a', effSize: 1.5 },
    { src: 'realname', x: 120, y: 102, w: 340, h: 26, pad: 0, size: 18, font: 'plex', italic: true, color: '#fff3d6', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#1a0624', effSize: 1.2 },
    { src: 'cost', x: 538, y: 54, w: 166, pad: 6, size: 34, align: 'right', pip: 'classic', bg: 'sailor-prism-pill', effect: 'none' },
    // 3. Glossy Type Ribbon bar + type text + set symbol
    { src: 'custom', text: '\u00a0', x: 46, y: 644, w: 658, h: 50, size: 20, bg: 'sailor-prism-type', effect: 'none' },
    { src: 'type', x: 68, y: 641, w: 556, h: 48, pad: 0, keep: true, size: 25, font: 'plex', upper: true, color: '#ffffff', align: 'left', vmid: true, fit: true, ls: 1.2, effect: 'shadow', effColor: '#1a0624', effSize: 1.2 },
    { src: 'rarity', x: 642, y: 655, w: 44, pad: 0, size: 28, align: 'right', effect: 'none' },
    // 4. Translucent frosted prism rules box + rules & flavor text
    { src: 'custom', text: '\u00a0', x: 48, y: 702, w: 654, h: 238, size: 20, bg: 'sailor-prism-rules', effect: 'none' },
    { src: 'rulesflavor', x: 68, y: 714, w: 614, h: 214, size: 25, font: 'plex', color: '#ffffff', lh: 1.2, bg: 'none', pad: 6, pip: 'classic', effect: 'shadow', effColor: '#12051c', effSize: 0.9 },
    // 5. Conditional P/T faceted prism crest + P/T text
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'sailor-prism-pt', effect: 'none' },
    { src: 'pt', x: 580, y: 911, w: 120, h: 58, pad: 0, size: 36, font: 'playfair', color: '#ffffff', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#1a0624', effSize: 1.4 },
    // 6. Credit line
    { src: 'credit', x: 52, y: 974, w: 490, size: 15, noteBottom: 1014, font: 'plex', color: '#fff8fb', effect: 'shadow', effColor: '#1a0624', effSize: 1 },
  ],
};
const newLid = () => 'l' + Math.random().toString(36).slice(2, 9);
const hexA = (hex, a) => { const n = parseInt((hex || '#000000').slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
const upper = s => s.replace(/\{[^}]*\}|[^{]+/g, m => m[0] === '{' ? m : m.toUpperCase());
function layerText(L, o) {
  switch (L.src) {
    case 'rulesflavor': return [o.rules, o.flavor].filter(Boolean).join('\n');
    case 'credit': return [o.info, o.artist && '✎ ' + o.artist].filter(Boolean).join('   ');
    case 'custom': return swapLabel(L.text || '', o.label);
    case 'realname': return (o.realName || '').trim();
    case 'monogram': return (o.name || '').trim().charAt(0).toUpperCase();
    case 'mv': return String(manaValue(o));
    case 'subtype': { // with part: 'head', only the first subtype word
      const st = ((o.type || '').split(/[—-]/)[1] || '').trim();
      return L.part === 'head' ? st.split(/\s+/)[0] : st;
    }
    case 'typeleft': return (o.type || '').split(/[—-]/)[0].trim();
    case 'rulesx': { // rules and flavor, but nothing for a basic land's plain mana reminder
      const r = /^\s*\(?\{T\}: Add \{[WUBRGC]\}\.\)?\s*$/.test(o.rules || '') && /basic/i.test(o.type || '') ? '' : o.rules;
      return [r, o.flavor].filter(Boolean).join('\n');
    }
    case 'paymv': return (o.cost || '').trim() ? 'PAY ' + manaValue(o) : '';
    case 'maintype': { // the card type before the dash; basic lands read BASIC LAND
      const t = (o.type || '').split(/[—-]/)[0].trim();
      return /basic/i.test(t) && /land/i.test(t) ? 'BASIC LAND' : t.replace(/^Legendary /i, '').toUpperCase();
    }
    case 'illus': return o.artist ? 'ILLUSTRATED BY ' + o.artist.toUpperCase() : 'A PROXY COLLECTION';
    case 'dialog': return /basic/i.test(o.type || '') && /land/i.test(o.type || '') ? 'Tap for 1 mana?' : [o.rules, o.flavor].filter(Boolean).join('\n');
    case 'stars': { // one star per point of mana value
      const mv = [...(o.cost || '').matchAll(/\{([^}]+)\}/g)].reduce((t, m) => { const c = m[1].split('/')[0]; return t + (/^\d+$/.test(c) ? +c : /^[XYZ]$/i.test(c) ? 0 : 1); }, 0);
      return '★'.repeat(Math.min(12, mv));
    }
    case 'atkdef': {
      const [pw, tg] = String(o.pt || '').split('/').map(x => x.trim());
      return pw && tg ? `ATK  ${pw}\nDEF  ${tg}` : o.pt || '';
    }
    // A planeswalker's or a battle's number, bare — the same number the `pt` layer draws, so a custom
    // layout that wants the shield shape can ask for it by name. No word goes with it: the shield says
    // which number this is the way a pip says what a mana cost costs.
    case 'loyalty': {
      return numberKind(o) === 'pt' ? '' : o.pt || '';
    }
    // One layer that always prints the right number: a creature's power/toughness, or a planeswalker's or a
    // battle's single number. `pt` prints the number whatever it means, which in a design with its own stat
    // panel reads as a creature's power with half of it missing.
    case 'ptline':
      return o.pt || '';
    case 'kanji': { // the land's name in Japanese; any other card keeps its own name
      const KANJI = { plains: '平地', island: '島', swamp: '沼', mountain: '山', forest: '森', wastes: '荒地' };
      const n = (o.name || '').toLowerCase().replace(/^snow-covered\s+/, '');
      return KANJI[n] || o.name || '';
    }
    case 'landmana': { // the mana the card makes (lands) or its color, as one big symbol
      const c = cardColor(o);
      return /^[WUBRG]$/.test(c) ? `{${c}}` : c === 'L' || c === 'C' || c === 'A' ? '{C}' : '';
    }
    // A name or type line can be split for a two-tier title: `part: 'head'` prints what comes before the
    // comma (name) or the dash (type), `part: 'tail'` what comes after. With nothing to split, the head
    // gets it all and the tail prints nothing.
    case 'name': case 'type': {
      const s = o[L.src] || '';
      if (!L.part) return s;
      if (L.part === 'stack') return s.replace(L.src === 'name' ? /,\s+/ : /\s*[—-]\s*/, '\n'); // both, on two lines
      const m = L.src === 'name' ? s.match(/^(.+?),\s+(.+)$/) : s.match(/^(.+?)\s*[—-]\s*(.+)$/);
      return L.part === 'head' ? (m ? m[1] : s) : (m ? m[2] : '');
    }
    default: return o[L.src] || '';
  }
}
// Web fonts load on first use; the preview redraws when they arrive. Exports wait for them.
const fontTried = new Set();
function fontSpec(fam) { return `${fam.wt} 40px ${fam.f}`; }
// Title font for the fade, panel and classic layouts. The setting stores the family name.
const famEntry = name => Object.values(FONTS).find(f => f.f.startsWith('"' + name + '"'));
// Where a title baseline has to go for the *top* of the glyphs to sit on or below the safety line.
// A fixed offset from the line assumes a nominal cap height, which is true of the default serif but not
// of tall display faces or accented capitals (È, Ñ, Å) — those rise higher and would poke past the
// margin the title band exists to respect. So the real ascent of the string actually drawn is measured.
// `cap` bounds how far the line may drop, which keeps the name clear of the art window below it; if a
// face is so tall that both cannot hold, clearing the trim wins and the name is allowed to reach `cap`.
function safeTitleBase(g, drawn, minBase, cap) {
  const asc = g.measureText(drawn).actualBoundingBoxAscent;
  return Math.min(Math.max(minBase, SAFE + (asc > 0 ? asc : 30)), cap);
}
function titleFont(o, px) {
  const fam = famEntry(o.titleFont);
  if (fam) { ensureFont(fam, o.name + o.type); return `${fam.wt} ${px}px ${fam.f}`; }
  return `700 ${px}px "${o.titleFont}", Georgia, serif`;
}
function ensureFont(fam, text) {
  if (!document.fonts) return;
  const spec = fontSpec(fam), sample = (text || 'A').slice(0, 160);
  if (document.fonts.check(spec, sample)) return;
  const key = spec + '|' + sample;
  if (fontTried.has(key)) return;
  fontTried.add(key);
  document.fonts.load(spec, sample).then(() => draw(), () => {});
}
async function fontsReadyFor(o) {
  if (!document.fonts || !o) return;
  if (o.layout !== 'custom') {
    const fam = famEntry(o.titleFont);
    if (fam) await document.fonts.load(fontSpec(fam), (o.name || '') + (o.type || '') || 'A').catch(() => {});
    return;
  }
  await Promise.all((o.layers || []).map(L => {
    const fam = FONTS[L.font]; if (!fam) return null;
    const t = (layerText(L, o) || 'A').slice(0, 200), spec = fontSpec(fam);
    return Promise.all([document.fonts.load(spec, t), document.fonts.load('italic ' + spec, t)]).catch(() => {});
  }));
}
// Text bent along a circular arc: `arc` is how far the middle of a line spanning `span` rises above its
// ends (negative bends it the other way). Each letter keeps its place along the line and is turned to the
// curve. `mid` is the x the arc is centred on.
function arcPaint(g, fx, mid, arc, span) {
  const s = Math.abs(arc), sg = Math.sign(arc), R = (span * span / 4 + s * s) / (2 * s);
  const passes = fx.passes || [fx];
  return (t, x, y) => {
    g.save(); g.textAlign = 'left';
    let pre = '';
    const glyphs = [...t].map(ch => { const x0 = x + g.measureText(pre).width; pre += ch; return { ch, x0, w: g.measureText(ch).width }; });
    for (const p of passes) for (const c of glyphs) {
      const th = (c.x0 + c.w / 2 - mid) / R;
      g.save(); g.translate(mid + R * Math.sin(th), y + sg * R * (1 - Math.cos(th))); g.rotate(sg * th);
      p(c.ch, -c.w / 2, 0); g.restore();
    }
    g.restore();
  };
}
// Fills a shape with hard, stepped edges, like 8-bit graphics: the path is drawn on a canvas `px` card
// units to the pixel, its edge pixels are snapped fully on or off, and the result is scaled back up
// without smoothing. path(q, w, h) traces the shape in a w×h box.
function pixelShape(g, bx, by, bw, bh, color, px, path) {
  const cw = Math.max(1, Math.round(bw / px)), ch = Math.max(1, Math.round(bh / px));
  const c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const q = c.getContext('2d');
  q.scale(cw / bw, ch / bh); q.beginPath(); path(q, bw, bh); q.fillStyle = color; q.fill();
  const d = q.getImageData(0, 0, cw, ch);
  for (let i = 3; i < d.data.length; i += 4) if (d.data[i]) d.data[i] = d.data[i] >= 96 ? 255 : 0;
  q.putImageData(d, 0, 0);
  g.save(); g.imageSmoothingEnabled = false; g.drawImage(c, bx, by, bw, bh); g.restore();
}
function makePaint(g, L, size) {
  const k = +L.effSize || 1, ec = L.effColor, col = L.color;
  if (L.effect === 'outline') return (t, x, y) => {
    g.save(); g.lineJoin = 'round'; g.miterLimit = 2; g.strokeStyle = ec; g.lineWidth = size * .14 * k;
    g.strokeText(t, x, y); g.restore(); g.fillStyle = col; g.fillText(t, x, y);
  };
  if (L.effect === 'punch') return (t, x, y) => { // comic-title lettering: a thick outline sitting on a solid 3D drop
    const lw = size * .14 * k, n = Math.max(2, Math.round(size * .08 * k));
    g.save(); g.lineJoin = 'round'; g.miterLimit = 2; g.strokeStyle = ec; g.fillStyle = ec; g.lineWidth = lw;
    for (let i = n; i >= 1; i--) { g.strokeText(t, x + i * .6, y + i); g.fillText(t, x + i * .6, y + i); }
    g.strokeText(t, x, y); g.restore(); g.fillStyle = col; g.fillText(t, x, y);
  };
  if (L.effect === 'rim') { // metal-logo lettering: a heavy outline that merges the letters, edged in a thin rim
    const lw = size * .22 * k, rim = Math.max(3, size * .05);
    const stroke = (c, w) => (t, x, y) => { g.save(); g.lineJoin = 'miter'; g.miterLimit = 3; g.strokeStyle = c; g.lineWidth = w; g.strokeText(t, x, y); g.restore(); };
    // Drawn in passes (every letter's rim, then every outline, then the faces) so that letters set one by
    // one, as on a curve, still merge into one shape.
    const passes = [stroke(L.rimColor || '#ffffff', lw + 2 * rim), stroke(ec, lw), (t, x, y) => { g.fillStyle = col; g.fillText(t, x, y); }];
    return Object.assign((t, x, y) => passes.forEach(p => p(t, x, y)), { passes });
  }
  if (L.effect === 'extrude') return (t, x, y) => {
    const n = Math.max(2, Math.round(size * .07 * k));
    g.fillStyle = ec; for (let i = n; i >= 1; i--) g.fillText(t, x + i * .7, y + i);
    g.fillStyle = col; g.fillText(t, x, y);
  };
  if (L.effect === 'chrome') return (t, x, y) => { // 90s metal lettering: dark 3D depth, metallic gradient, thin outline
    const n = Math.max(2, Math.round(size * .06 * k));
    g.fillStyle = ec; for (let i = n; i >= 1; i--) g.fillText(t, x + i * .6, y + i);
    const gr = g.createLinearGradient(0, y - size * .82, 0, y + size * .05);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(.42, mixHex(col, '#ffffff', .45)); gr.addColorStop(.5, mixHex(col, '#000000', .45));
    gr.addColorStop(.62, col); gr.addColorStop(.9, mixHex(col, '#ffffff', .6)); gr.addColorStop(1, mixHex(col, '#000000', .2));
    g.fillStyle = gr; g.fillText(t, x, y);
    g.save(); g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(.8, size * .02); g.strokeText(t, x, y); g.restore();
  };
  return (t, x, y) => { g.fillStyle = col; g.fillText(t, x, y); };
}
function hueShift(hexc, deg) {
  const [r, g2, b] = hex(/^#[0-9a-f]{6}$/i.test(hexc) ? hexc : '#ff7a1a').map(v => v / 255);
  const mx = Math.max(r, g2, b), mn = Math.min(r, g2, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, sat = 0;
  if (d) { sat = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g2 - b) / d) % 6 : mx === g2 ? (b - r) / d + 2 : (r - g2) / d + 4; h *= 60; }
  h = (h + deg + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * sat, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  const [r1, g1, b1] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return `rgb(${Math.round((r1 + m) * 255)},${Math.round((g1 + m) * 255)},${Math.round((b1 + m) * 255)})`;
}
function mixHex(a, b, t) {
  const [r1, g1, b1] = hex(/^#[0-9a-f]{6}$/i.test(a) ? a : '#888888'), [r2, g2, b2] = hex(b);
  return `rgb(${Math.round(r1 + (r2 - r1) * t)},${Math.round(g1 + (g2 - g1) * t)},${Math.round(b1 + (b2 - b1) * t)})`;
}
// Draws one layer and returns its box (for selecting and dragging), or null when it has no text.
function crtGlass(g, x, y, w, h) { // scanlines, a dark edge and a soft glare, over whatever is on the screen
  g.save();
  g.fillStyle = 'rgba(0,0,0,.22)'; for (let yy = y; yy < y + h; yy += 4) g.fillRect(x, yy, w, 1.6);
  const vg = g.createRadialGradient(x + w / 2, y + h / 2, Math.min(w, h) * .35, x + w / 2, y + h / 2, Math.max(w, h) * .68);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = vg; g.fillRect(x, y, w, h);
  const gl = g.createLinearGradient(x, y, x + w * .55, y + h * .7);
  gl.addColorStop(0, 'rgba(255,255,255,.16)'); gl.addColorStop(.5, 'rgba(255,255,255,.04)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gl; g.fillRect(x, y, w, h);
  g.restore();
}
function artShape(g, x, y, w, h, arch, rad, crt) {
  g.beginPath();
  if (crt) { // a picture tube: big rounded corners and slightly bowed edges
    const r = Math.min(w, h) * .09, b = Math.min(w, h) * .025;
    g.moveTo(x + r, y); g.quadraticCurveTo(x + w / 2, y - b, x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.quadraticCurveTo(x + w + b, y + h / 2, x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.quadraticCurveTo(x + w / 2, y + h + b, x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.quadraticCurveTo(x - b, y + h / 2, x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); return;
  }
  if (arch) { const r = Math.min(w / 2, h / 2); g.moveTo(x, y + h); g.lineTo(x, y + r); g.arc(x + w / 2, y + r, w / 2, Math.PI, 0); g.lineTo(x + w, y + h); g.closePath(); }
  else g.roundRect(x, y, w, h, Math.min(rad, w / 2, h / 2));
}
// Card-color tints for layers marked tintBg / tintInk: 'main' is a strong color, 'pale' a light one, 'deep' a dark one.
const NEON = { W: '#fff3c4', U: '#29c6ff', B: '#b45cff', R: '#ff3b47', G: '#2bff88', M: '#ffd21f', A: '#c9d3de', L: '#ffb547', C: '#9aa6b2' };
const PASTEL = { W: '#e2e690', U: '#bdeeee', B: '#e0c8e6', R: '#e8a892', G: '#a6d6ae', M: '#f1d98e', A: '#d4d8dc', L: '#e2cfae', C: '#dcd9cf' };
// Coloured paper for torn strips: strong enough to read as the card's colour at a glance (white is cream, black is black)
const STRIP_PAPER = { W: '#ece4cc', U: '#1f5196', B: '#1a181c', R: '#b0281e', G: '#2b6b3a', M: '#d9a72e', A: '#555d68', L: '#7a5a36', C: '#5f5a52' };
const BRIGHT = { W: '#efe3b8', U: '#6fb2ea', B: '#9b86bd', R: '#ef8455', G: '#86c867', M: '#f4cf3c', A: '#c4cad2', L: '#c9a473', C: '#d6d8db' };
// Riso poster ink and paper for each colour: [ink, paper]
const RISO = { W: ['#8a6414', '#f4ead0'], U: ['#1c4f9c', '#d3e0f3'], B: ['#3a2e48', '#ddd6e2'], R: ['#9a0d12', '#f3c6c4'], G: ['#1e6b3c', '#d2ead2'], M: ['#a5740e', '#f3e3bf'], A: ['#4d5560', '#e0e3e7'], L: ['#6b4a26', '#eadfcc'], C: ['#55504a', '#e6e2da'] };
const TINT = { W: '#b8963a', U: '#2f5f9e', B: '#4a3d57', R: '#a8392c', G: '#2f6b5a', M: '#b08a2e', A: '#6f7780', L: '#7a6446', C: '#6f6a60' };
// The card's frame color as real cards work it out: its mana cost's colors (two or more = gold), else lands by the
// mana they make, artifacts silver, other colorless cards gray. Without a cost, the frame-color setting is used.
function cardColor(o) {
  const cols = new Set([...(o.cost || '').matchAll(/\{([^}]+)\}/g)].flatMap(m => m[1].toUpperCase().split('/')).filter(x => /^[WUBRG]$/.test(x)));
  const type = o.type || '';
  if (cols.size > 1) return 'M';
  if (cols.size === 1) return [...cols][0];
  if (/(^|[^a-z])land([^a-z]|$)/i.test(type)) {
    const BASIC = { Plains: 'W', Island: 'U', Swamp: 'B', Mountain: 'R', Forest: 'G' }, made = new Set();
    for (const [t, c] of Object.entries(BASIC)) if (type.split(/[^A-Za-z]+/).includes(t)) made.add(c);
    for (const m of (o.rules || '').matchAll(/\{([WUBRG])\}/g)) made.add(m[1]);
    if (/any color/i.test(o.rules || '')) return 'M';
    return made.size > 1 ? 'M' : made.size ? [...made][0] : 'L';
  }
  if (/(^|[^a-z])artifact([^a-z]|$)/i.test(type)) return 'A';
  if ((o.cost || '').trim()) return 'C';
  return /^[WUBRGMALC]$/.test(o.color) ? o.color : 'C';
}
function tintOf(o, kind) {
  const col = cardColor(o), c = TINT[col] || TINT.C, [r, g2, b] = hex(c), mix = (t, [r2, g3, b3]) => '#' + [r + (r2 - r) * t, g2 + (g3 - g2) * t, b + (b3 - b) * t].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
  if (kind === 'riso' || kind === 'risoPaper') return (RISO[col] || RISO.C)[kind === 'riso' ? 0 : 1];
  if (kind === 'neon') return NEON[col] || NEON.C;
  if (kind === 'bright') return BRIGHT[col] || BRIGHT.C;
  if (kind === 'pastel') return PASTEL[col] || PASTEL.C;
  if (kind === 'paper') return STRIP_PAPER[col] || STRIP_PAPER.C;
  if (kind === 'paperInk') return lum(STRIP_PAPER[col] || STRIP_PAPER.C) > .55 ? '#1b1714' : '#efe6d2'; // dark words on a pale strip, cream on a dark one
  if (kind === 'classicInk') return col === 'W' ? '#1b1814' : '#f3f1ea';
  if (kind === 'classicCredit') return col === 'W' ? '#26211b' : '#ebe7de';
  if (kind === 'classicEff') return col === 'W' ? '#f5f0e2' : '#000000';
  if (kind === 'vhsInk') return col === 'W' ? '#141418' : '#ffffff';
  return kind === 'pale' ? mix(.62, [232, 228, 218]) : kind === 'deep' ? mix(.45, [16, 14, 12]) : c;
}

const SAILOR_CCG_PALETTES = {
  W: { border: '#d82d7e', body: ['#f7d0e2', '#fcecf4'], table: '#fae8f1', header: '#f2c6dc', flavor: '#f2bdd6', accent: '#e8a838' },
  U: { border: '#1b75bc', body: ['#cfe9fa', '#ebf6fe'], table: '#e3f2fc', header: '#bddff7', flavor: '#b8dcf5', accent: '#4ac0f0' },
  B: { border: '#4d194d', body: ['#d9c7e2', '#efe7f4'], table: '#e5d8ec', header: '#cbb3d8', flavor: '#c6add4', accent: '#8c4aa8' },
  R: { border: '#c81d45', body: ['#f9ced8', '#fdebf0'], table: '#fce3e9', header: '#f4bac8', flavor: '#f2b4c4', accent: '#f0a030' },
  G: { border: '#1c7c54', body: ['#ccecd9', '#eaf8f0'], table: '#e0f4e8', header: '#b7e2c8', flavor: '#b4e0c6', accent: '#e8b838' },
  M: { border: ['#ff3b9a', '#ffaa2b', '#4ce0a0', '#38b6ff', '#a855f7'], body: ['#f5d6e8', '#eef1fb'], table: '#f5e8f4', header: '#ebd0ea', flavor: '#ecc6df', accent: '#f0b830' },
  A: { border: '#6d7a94', body: ['#e1e6f0', '#f3f5fa'], table: '#ebeff6', header: '#d2dae8', flavor: '#cfd7e6', accent: '#a8b8d8' },
  L: { border: '#b88628', body: ['#f5e8cc', '#fbf6e9'], table: '#f8f0dc', header: '#ecdbb2', flavor: '#ebd7ad', accent: '#d49a2a' },
};
SAILOR_CCG_PALETTES.C = SAILOR_CCG_PALETTES.A;

const SAILOR_PRISM_PALETTES = {
  W: { frame: ['#ff4da6', '#ff85c2', '#ffd26a'], ribbon: ['#e0247a', '#ff66b2'], accent: '#ffe47a', glow: '#ff66b2', glass: 'rgba(54, 14, 48, 0.72)' },
  U: { frame: ['#1d4ed8', '#22b8cf', '#a5f3fc'], ribbon: ['#1e40af', '#06b6d4'], accent: '#bae6fd', glow: '#38bdf8', glass: 'rgba(12, 24, 58, 0.74)' },
  B: { frame: ['#581c87', '#a21caf', '#f472b6'], ribbon: ['#4c1d95', '#be185d'], accent: '#f0abfc', glow: '#d946ef', glass: 'rgba(24, 8, 38, 0.78)' },
  R: { frame: ['#be123c', '#f43f5e', '#fbbf24'], ribbon: ['#9f1239', '#e11d48'], accent: '#fde047', glow: '#fb7185', glass: 'rgba(46, 10, 22, 0.74)' },
  G: { frame: ['#047857', '#10b981', '#f472b6'], ribbon: ['#065f46', '#10b981'], accent: '#fbcfe8', glow: '#34d399', glass: 'rgba(10, 38, 28, 0.74)' },
  M: { frame: ['#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#a855f7'], ribbon: ['#db2777', '#7c3aed', '#0ea5e9'], accent: '#fef08a', glow: '#f472b6', glass: 'rgba(28, 12, 48, 0.75)' },
  A: { frame: ['#64748b', '#94a3b8', '#e2e8f0'], ribbon: ['#475569', '#64748b'], accent: '#f8fafc', glow: '#cbd5e1', glass: 'rgba(24, 30, 42, 0.75)' },
  L: { frame: ['#b45309', '#f59e0b', '#fde68a'], ribbon: ['#92400e', '#d97706'], accent: '#fef3c7', glow: '#fbbf24', glass: 'rgba(42, 26, 12, 0.74)' },
};
SAILOR_PRISM_PALETTES.C = SAILOR_PRISM_PALETTES.A;

function drawCrescent(g, cx, cy, r, fill, stroke) {
  g.save();
  g.beginPath();
  g.arc(cx, cy, r, 0.45 * Math.PI, 1.55 * Math.PI, false);
  g.arc(cx + r * 0.42, cy, r * 0.8, 1.42 * Math.PI, 0.58 * Math.PI, true);
  g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = Math.max(1.5, r * 0.12); g.stroke(); }
  g.restore();
}

function drawSparkle4(g, cx, cy, r, fill) {
  g.save();
  g.beginPath();
  const ri = r * 0.24;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : ri;
    if (i === 0) g.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    else g.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
  }
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.restore();
}

function drawSailorMoonTemplate(g, kind, L, o, bx, by, bw, bh) {
  const col = o ? cardColor(o) : 'W';
  const ccg = SAILOR_CCG_PALETTES[col] || SAILOR_CCG_PALETTES.W;
  const prism = SAILOR_PRISM_PALETTES[col] || SAILOR_PRISM_PALETTES.W;
  const makeGrad = (x0, y0, x1, y1, stops) => {
    const gr = g.createLinearGradient(x0, y0, x1, y1);
    const arr = Array.isArray(stops) ? stops : [stops, stops];
    arr.forEach((c, i) => gr.addColorStop(i / Math.max(1, arr.length - 1), c));
    return gr;
  };

  g.save();
  if (kind === 'ccg-bg') {
    // Crisp white outer card stock extending into bleed
    g.fillStyle = '#ffffff';
    g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);

    // Outer saturated colored border (top, left, right, down to footer margin)
    const fx = 28, fy = 26, fw = W - 56, fh = 942;
    g.fillStyle = Array.isArray(ccg.border) ? makeGrad(fx, fy, fx + fw, fy + fh, ccg.border) : ccg.border;
    g.fillRect(fx, fy, fw, fh);

    // Inner pastel body with subtle vertical foil sheen
    const ix = 44, iy = 42, iw = W - 88, ih = 918;
    const bodyGrad = g.createLinearGradient(ix, iy, ix + iw, iy + ih);
    bodyGrad.addColorStop(0, ccg.body[0]);
    bodyGrad.addColorStop(0.5, ccg.body[1]);
    bodyGrad.addColorStop(1, ccg.body[0]);
    g.fillStyle = bodyGrad;
    g.fillRect(ix, iy, iw, ih);

    // Soft glossy diagonal sheen across the card face (reminiscent of the CCG foil/card stock)
    const sheen = g.createLinearGradient(ix, iy, ix + iw, iy + ih * 0.7);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.42, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.34)');
    sheen.addColorStop(0.58, 'rgba(255,255,255,0)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = sheen;
    g.fillRect(ix, iy, iw, ih);

    // Subtle hairline inner rule separating header from art
    g.strokeStyle = 'rgba(20,16,24,0.22)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(56, 146);
    g.lineTo(W - 56, 146);
    g.stroke();

    // Small decorative crescent & sparkle right-aligned under the mana cost, clear of the type line
    drawCrescent(g, W - 76, 126, 9, ccg.accent, '#141018');
    drawSparkle4(g, W - 60, 120, 6, '#ffffff');
  } else if (kind === 'ccg-rules') {
    const x = bx ?? 56, y = by ?? 588, w = bw ?? 638, h = bh ?? 280;
    // Table fill with vertical highlight sheen
    const tg = g.createLinearGradient(x, y, x + w, y);
    tg.addColorStop(0, ccg.table);
    tg.addColorStop(0.62, '#ffffff');
    tg.addColorStop(1, ccg.table);
    g.fillStyle = tg;
    g.fillRect(x, y, w, h);

    // Top header strip of the ability table
    const hh = 36;
    g.fillStyle = ccg.header;
    g.fillRect(x, y, w, hh);

    // Subtle left vertical column rule (classic CCG cost/icon column)
    g.strokeStyle = '#141018';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(x + 24, y + hh);
    g.lineTo(x + 24, y + h);
    g.stroke();

    // Tiny crescent emblem in the left column
    drawCrescent(g, x + 12, y + hh + 18, 6.5, ccg.accent, '#141018');

    // Horizontal divider under the header strip
    g.beginPath();
    g.moveTo(x, y + hh);
    g.lineTo(x + w, y + hh);
    g.stroke();

    // Conditional P/T tabular cell at bottom-right
    if (o && String(o.pt || '').trim() && numberKind(o) === 'pt') {
      const pw = 114, ph = 56;
      const px = x + w - pw, py = y + h - ph;
      g.fillStyle = ccg.header;
      g.fillRect(px, py, pw, ph);
      g.strokeStyle = '#141018';
      g.lineWidth = 2;
      g.strokeRect(px, py, pw, ph);
    }

    // Crisp outer 2.5px black table border
    g.strokeStyle = '#141018';
    g.lineWidth = 2.5;
    g.strokeRect(x, y, w, h);
  } else if (kind === 'ccg-flavor') {
    const x = bx ?? 56, y = by ?? 880, w = bw ?? 638, h = bh ?? 74;
    const fg = g.createLinearGradient(x, y, x + w, y);
    fg.addColorStop(0, ccg.flavor);
    fg.addColorStop(0.55, mixHex(ccg.flavor, '#ffffff', 0.35));
    fg.addColorStop(1, ccg.flavor);
    g.fillStyle = fg;
    g.fillRect(x, y, w, h);
    g.strokeStyle = '#141018';
    g.lineWidth = 2.5;
    g.strokeRect(x, y, w, h);
  } else if (kind === 'prism-bg') {
    // Subtle iridescent prism wash around the edges over full-bleed art
    const holo = g.createLinearGradient(0, 0, W, H);
    holo.addColorStop(0, 'rgba(255, 110, 199, 0.16)');
    holo.addColorStop(0.28, 'rgba(120, 220, 255, 0.12)');
    holo.addColorStop(0.55, 'rgba(255, 240, 140, 0.10)');
    holo.addColorStop(0.82, 'rgba(168, 85, 247, 0.16)');
    holo.addColorStop(1, 'rgba(255, 110, 199, 0.18)');
    g.fillStyle = holo;
    g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);

    // Bottom dark gradient for credit & lower UI legibility
    const bot = g.createLinearGradient(0, H * 0.62, 0, H);
    bot.addColorStop(0, 'rgba(18, 6, 32, 0)');
    bot.addColorStop(1, 'rgba(18, 6, 32, 0.58)');
    g.fillStyle = bot;
    g.fillRect(0, H * 0.62, W, H * 0.38);

    // Sweeping Art Nouveau outer border frame
    const r = 34;
    g.beginPath();
    g.roundRect(18, 18, W - 36, H - 36, r);
    g.strokeStyle = makeGrad(18, 18, W - 18, H - 18, prism.frame);
    g.lineWidth = 10;
    g.stroke();

    // Inner white pearl pinstripe
    g.beginPath();
    g.roundRect(28, 28, W - 56, H - 56, r - 6);
    g.strokeStyle = 'rgba(255, 255, 255, 0.82)';
    g.lineWidth = 2;
    g.stroke();

    // Top header curved banner behind title (taller when realName subtitle is present)
    const hasNick = !!(o && (o.realName || '').trim());
    const hdrBot = hasNick ? 132 : 116;
    const hdrCtrl = hasNick ? 144 : 134;
    g.save();
    g.beginPath();
    g.moveTo(28, 36);
    g.lineTo(W - 28, 36);
    g.lineTo(W - 28, hdrBot);
    g.quadraticCurveTo(W * 0.55, hdrCtrl, 28, hdrBot + 2);
    g.closePath();
    const hdr = g.createLinearGradient(28, 36, W - 28, hdrBot + 2);
    hdr.addColorStop(0, 'rgba(30, 10, 48, 0.68)');
    hdr.addColorStop(0.6, 'rgba(30, 10, 48, 0.36)');
    hdr.addColorStop(1, 'rgba(30, 10, 48, 0.14)');
    g.fillStyle = hdr;
    g.fill();
    g.restore();

    // Top-left Crescent Moon & Star medallion
    g.save();
    g.shadowColor = prism.glow;
    g.shadowBlur = 14;
    g.beginPath();
    g.arc(70, 78, 32, 0, Math.PI * 2);
    g.fillStyle = makeGrad(38, 46, 102, 110, prism.ribbon);
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#ffffff';
    g.stroke();
    g.restore();
    drawCrescent(g, 68, 78, 18, prism.accent, '#ffffff');
    drawSparkle4(g, 83, 66, 7, '#ffffff');

    // Decorative 4-point anime sparkles
    drawSparkle4(g, W - 56, 148, 12, '#ffffff');
    drawSparkle4(g, 52, 588, 10, prism.accent);
    drawSparkle4(g, W - 48, 560, 8, '#ffffff');
  } else if (kind === 'prism-pill') {
    const x = bx ?? 538, y = by ?? 54, w = bw ?? 166, h = bh ?? 46;
    g.save();
    g.shadowColor = 'rgba(0,0,0,0.45)';
    g.shadowBlur = 8;
    g.beginPath();
    g.roundRect(x, y, w, h, h / 2);
    g.fillStyle = 'rgba(20, 8, 36, 0.72)';
    g.fill();
    g.lineWidth = 2.5;
    g.strokeStyle = makeGrad(x, y, x + w, y + h, prism.frame);
    g.stroke();
    g.restore();
  } else if (kind === 'prism-type') {
    const x = bx ?? 46, y = by ?? 644, w = bw ?? 658, h = bh ?? 50;
    g.save();
    g.shadowColor = 'rgba(0, 0, 0, 0.45)';
    g.shadowBlur = 10;
    g.shadowOffsetY = 3;
    g.beginPath();
    g.roundRect(x, y, w, h, 25);
    g.fillStyle = makeGrad(x, y, x + w, y, prism.ribbon);
    g.fill();
    g.restore();

    // Glossy top highlight & white border
    g.save();
    g.beginPath();
    g.roundRect(x + 2, y + 2, w - 4, h * 0.48, 22);
    g.fillStyle = 'rgba(255, 255, 255, 0.22)';
    g.fill();
    g.beginPath();
    g.roundRect(x, y, w, h, 25);
    g.lineWidth = 2.5;
    g.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    g.stroke();
    g.restore();
  } else if (kind === 'prism-rules') {
    const x = bx ?? 48, y = by ?? 702, w = bw ?? 654, h = bh ?? 238;
    g.save();
    g.shadowColor = 'rgba(0, 0, 0, 0.5)';
    g.shadowBlur = 14;
    g.beginPath();
    g.roundRect(x, y, w, h, 18);
    g.fillStyle = prism.glass;
    g.fill();
    g.restore();

    g.beginPath();
    g.roundRect(x, y, w, h, 18);
    g.lineWidth = 3;
    g.strokeStyle = makeGrad(x, y, x + w, y + h, prism.frame);
    g.stroke();

    // Inner hairline accent
    g.beginPath();
    g.roundRect(x + 5, y + 5, w - 10, h - 10, 14);
    g.lineWidth = 1;
    g.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    g.stroke();
  } else if (kind === 'prism-pt') {
    if (!o || !String(o.pt || '').trim() || numberKind(o) !== 'pt') {
      g.restore();
      return;
    }
    const cx = 640, cy = 945, pw = 128, ph = 58;
    const pts = [
      [cx - pw * 0.42, cy - ph / 2],
      [cx + pw * 0.42, cy - ph / 2],
      [cx + pw * 0.5, cy],
      [cx + pw * 0.42, cy + ph / 2],
      [cx - pw * 0.42, cy + ph / 2],
      [cx - pw * 0.5, cy],
    ];
    g.save();
    g.shadowColor = prism.glow;
    g.shadowBlur = 12;
    g.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? g.moveTo(px, py) : g.lineTo(px, py)));
    g.closePath();
    g.fillStyle = makeGrad(cx - pw / 2, cy - ph / 2, cx + pw / 2, cy + ph / 2, prism.ribbon);
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#ffffff';
    g.stroke();
    g.restore();
  }
  g.restore();
}

const VICE_CITY = {
  // Normalized to 750x1050 matching 001_Lucia_Caminos_Laurine_GTA6.jpg
  frame: { points: [[38, 148], [722, 24], [690, 615], [46, 615]], glow: '#ff3e8a', color: '#160e26' },
  artWindow: { points: [[178, 28], [690, 130], [646, 616], [108, 616]] },
  artCutout: { points: [[178, 28], [690, 130], [646, 800], [100, 780]] },
  title: { points: [[46, 159], [544, 89], [532, 152], [34, 222]], grad: ['#ff3e8a', '#e8488a'], bd: 5, fill: '#160a24' },
  nick: { points: [[46, 222], [292, 187], [282, 222], [44, 256]], grad: ['#d14b8f', '#d14b8f'], bd: 3, fill: '#1a0d2b' },
  type: { points: [[54, 615], [714, 615], [696, 672], [36, 672]], grad: ['#ff3b9a', '#8b3dff', '#35e0ff'], bd: 5, fill: '#140922' },
  rules: { points: [[52, 672], [696, 672], [690, 942], [590, 942], [578, 971], [52, 971]], grad: ['#ff3b9a', '#a838ff', '#35e0ff'], bd: 4.5, fill: '#140b24', op: 0.86 },
  pt: { points: [[590, 942], [700, 942], [712, 971], [700, 1000], [590, 1000], [578, 971]], grad: ['#ff3b9a', '#35e0ff'], bd: 4.5, fill: '#160a24' },
  gold: { points: [[322, 954], [444, 954], [431, 998], [309, 998]], grad: ['#f8df7c', '#d8a63c', '#b88222'], bd: 3.5, stroke: '#120820' },
  star: {
    points: (() => {
      const cx = 668, cy = 643, ro = 17, ri = 7, pts = [];
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 === 0 ? ro : ri;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      return pts;
    })(),
    grad: ['#ff3b9a', '#35e0ff'], bd: 3, fill: '#140922',
  },
};

const VICE_PALETTES = {
  R: {
    frameFill: ['#a83b74', '#713270', '#3b2d62', '#2b1e4a'],
    frameStroke: ['#ff3e8a', '#d9387e'],
    artStroke: '#f2dc9b',
    titleStroke: ['#ff3e8a', '#e8488a'],
    nickStroke: '#d14b8f',
    typeStroke: ['#ff3b9a', '#8b3dff', '#35e0ff'],
    rulesStroke: ['#ff3b9a', '#a838ff', '#35e0ff'],
    leftAccent: '#ff3b9a',
    rightAccent: '#35e0ff',
    ptStroke: ['#ff3b9a', '#35e0ff'],
  },
  B: {
    frameFill: ['#7a3366', '#3d285c', '#22385c', '#182442'],
    frameStroke: ['#ff8c42', '#e8488a', '#35e0ff'],
    artStroke: ['#7be8dc', '#f2dc9b'],
    titleStroke: ['#35e0ff', '#ff8c42'],
    nickStroke: '#35e0ff',
    typeStroke: ['#35e0ff', '#7b5cff', '#ff8c42'],
    rulesStroke: ['#35e0ff', '#a838ff', '#ff8c42'],
    leftAccent: '#35e0ff',
    rightAccent: '#ff8c42',
    ptStroke: ['#35e0ff', '#ff8c42'],
  },
  M: {
    frameFill: ['#324a78', '#5c2d78', '#8c2e6b', '#4d1f47'],
    frameStroke: ['#ff3e8a', '#ff9e3b', '#35e0ff'],
    artStroke: ['#ffd27d', '#7be8dc'],
    titleStroke: ['#ff3e8a', '#ff9e3b', '#35e0ff'],
    nickStroke: '#ff9e3b',
    typeStroke: ['#ff3e8a', '#ff9e3b', '#35e0ff'],
    rulesStroke: ['#ff3e8a', '#ff9e3b', '#35e0ff'],
    leftAccent: '#ff3e8a',
    rightAccent: '#35e0ff',
    ptStroke: ['#ff9e3b', '#35e0ff'],
  },
  A: {
    frameFill: ['#8f5b28', '#5e3c2c', '#293e4c', '#1b2638'],
    frameStroke: ['#ffd25a', '#f59e3b', '#2ee6d6'],
    artStroke: '#f8df7c',
    titleStroke: ['#ffd25a', '#f59e3b'],
    nickStroke: '#e8b84a',
    typeStroke: ['#ffd25a', '#f59e3b', '#2ee6d6'],
    rulesStroke: ['#ffd25a', '#e88b35', '#2ee6d6'],
    leftAccent: '#ffd25a',
    rightAccent: '#2ee6d6',
    ptStroke: ['#ffd25a', '#2ee6d6'],
  },
  W: {
    frameFill: ['#b8875a', '#8c5a7a', '#523c6e', '#32244a'],
    frameStroke: ['#fff0b3', '#ff7eb6', '#66e6ff'],
    artStroke: '#fff3c4',
    titleStroke: ['#fff0b3', '#ff7eb6'],
    nickStroke: '#f5d487',
    typeStroke: ['#fff0b3', '#ff7eb6', '#66e6ff'],
    rulesStroke: ['#fff0b3', '#ff7eb6', '#66e6ff'],
    leftAccent: '#fff0b3',
    rightAccent: '#66e6ff',
    ptStroke: ['#fff0b3', '#66e6ff'],
  },
  U: {
    frameFill: ['#2563a8', '#1e4280', '#1c2b66', '#141c47'],
    frameStroke: ['#00e5ff', '#3b82f6', '#a855f7'],
    artStroke: '#9beeff',
    titleStroke: ['#00e5ff', '#60a5fa'],
    nickStroke: '#38bdf8',
    typeStroke: ['#00e5ff', '#3b82f6', '#a855f7'],
    rulesStroke: ['#00e5ff', '#3b82f6', '#a855f7'],
    leftAccent: '#00e5ff',
    rightAccent: '#a855f7',
    ptStroke: ['#00e5ff', '#a855f7'],
  },
  G: {
    frameFill: ['#1e6b5a', '#1d4f54', '#1a384c', '#132638'],
    frameStroke: ['#2bff88', '#00e5c3', '#ffb84d'],
    artStroke: '#b7f7c9',
    titleStroke: ['#2bff88', '#ffb84d'],
    nickStroke: '#2bff88',
    typeStroke: ['#2bff88', '#00e5c3', '#ffb84d'],
    rulesStroke: ['#2bff88', '#00e5c3', '#ffb84d'],
    leftAccent: '#2bff88',
    rightAccent: '#ffb84d',
    ptStroke: ['#2bff88', '#ffb84d'],
  },
};
VICE_PALETTES.L = VICE_PALETTES.A;
VICE_PALETTES.C = VICE_PALETTES.A;
const vicePalette = o => VICE_PALETTES[o ? cardColor(o) : 'R'] || VICE_PALETTES.R;

function drawViceWantedStars(g, o, cy) {
  const r = String((o && o.rarity) || '').toUpperCase();
  const litCount = r === 'M' ? 5 : r === 'R' ? 3 : r === 'U' ? 2 : r === 'C' ? 1 : 0;
  const xs = [602, 622, 642, 662, 682];
  const ro = 9.5, ri = 4.2;
  const starPath = (cx) => {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 === 0 ? ro : ri;
      if (i === 0) g.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      else g.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    }
    g.closePath();
  };
  const litGrad = g.createLinearGradient(0, cy - ro, 0, cy + ro);
  litGrad.addColorStop(0, '#fff099');
  litGrad.addColorStop(0.5, '#f5b727');
  litGrad.addColorStop(1, '#d98218');
  const glowColor = r === 'M' ? '#ff3b9a' : '#35e0ff';

  xs.forEach((cx, idx) => {
    const lit = idx < litCount;
    if (lit) {
      g.save();
      g.shadowColor = glowColor;
      g.shadowBlur = 7;
      starPath(cx);
      g.fillStyle = litGrad;
      g.fill();
      g.restore();
      starPath(cx);
      g.strokeStyle = '#140922';
      g.lineWidth = 1.8;
      g.lineJoin = 'round';
      g.stroke();
    } else {
      starPath(cx);
      g.fillStyle = 'rgba(20, 9, 34, 0.65)';
      g.fill();
      g.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      g.lineWidth = 1.4;
      g.lineJoin = 'round';
      g.stroke();
    }
  });
}

function drawViceCityTemplate(g, kind, L, o) {
  const d = VICE_CITY[kind]; if (!d && !kind.startsWith('wide-') && !kind.startsWith('post-')) return;
  const pal = vicePalette(o);
  const poly = (pts) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); };
  const applyGrad = (pts, colors, stops) => {
    const xmin = Math.min(...pts.map(p => p[0])), ymin = Math.min(...pts.map(p => p[1]));
    const xmax = Math.max(...pts.map(p => p[0])), ymax = Math.max(...pts.map(p => p[1]));
    const gr = g.createLinearGradient(xmin, ymin, xmax, ymax);
    const offsets = stops ?? colors.map((_, i) => i / (colors.length - 1));
    colors.forEach((c, i) => gr.addColorStop(offsets[i], c));
    return gr;
  };
  const hGrad = (x0, x1, colors, stops) => {
    const gr = g.createLinearGradient(x0, 0, x1, 0);
    const offsets = stops ?? colors.map((_, i) => i / (colors.length - 1));
    colors.forEach((c, i) => gr.addColorStop(offsets[i], c));
    return gr;
  };

  g.save();
  if (kind === 'vignette') {
    const grad = g.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W, H)*0.7);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.45)');
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    const bot = g.createLinearGradient(0, H*0.7, 0, H);
    bot.addColorStop(0, 'rgba(0,0,0,0)');
    bot.addColorStop(1, 'rgba(0,0,0,0.35)');
    g.fillStyle = bot; g.fillRect(0, H*0.7, W, H*0.3);
  } else if (kind === 'frame-minimal') {
    g.strokeStyle = applyGrad(d.points, ['#ff2a85', '#ff6b4a', '#ffb84d', '#00f0ff']);
    g.lineWidth = 4; g.shadowColor = d.glow; g.shadowBlur = 16;
    poly(d.points); g.stroke();
    g.globalAlpha = 0.6; g.lineWidth = 2; g.shadowBlur = 0;
    g.strokeStyle = '#ff2a85'; g.beginPath(); g.moveTo(20, 20); g.lineTo(60, 20); g.moveTo(20, 20); g.lineTo(20, 60); g.stroke();
    g.strokeStyle = '#00f0ff'; g.beginPath(); g.moveTo(730, 20); g.lineTo(690, 20); g.moveTo(730, 20); g.lineTo(730, 60); g.stroke();
    g.strokeStyle = '#ffb84d'; g.beginPath(); g.moveTo(20, 1030); g.lineTo(60, 1030); g.moveTo(20, 1030); g.lineTo(20, 990); g.stroke();
    g.strokeStyle = '#ff6b4a'; g.beginPath(); g.moveTo(730, 1030); g.lineTo(690, 1030); g.moveTo(730, 1030); g.lineTo(730, 990); g.stroke();
    g.globalAlpha = 1;
  } else if (kind === 'frame') {
    // 1. Full-bleed dark outer frame with central art cutout (extends into top of translucent rules box)
    g.fillStyle = '#160e26';
    g.beginPath();
    g.rect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);
    const cut = VICE_CITY.artCutout.points;
    g.moveTo(cut[0][0], cut[0][1]);
    for (let i = 1; i < cut.length; i++) g.lineTo(cut[i][0], cut[i][1]);
    g.closePath();
    g.fill('evenodd');

    // 2. Full outer-frame twilight purple-to-magenta gradient (left wedge, top-right header, right strip)
    const aw = VICE_CITY.artWindow.points;
    g.beginPath();
    g.moveTo(d.points[0][0], d.points[0][1]);
    for (let i = 1; i < d.points.length; i++) g.lineTo(d.points[i][0], d.points[i][1]);
    g.closePath();
    g.moveTo(aw[0][0], aw[0][1]);
    for (let i = 1; i < aw.length; i++) g.lineTo(aw[i][0], aw[i][1]);
    g.closePath();
    const frameFillGrad = g.createLinearGradient(722, 24, 46, 615);
    [0, 0.38, 0.70, 1].forEach((stop, i) => frameFillGrad.addColorStop(stop, pal.frameFill[i]));
    g.fillStyle = frameFillGrad;
    g.fill('evenodd');

    // 3. Outer up-right neon frame polygon
    poly(d.points);
    g.strokeStyle = applyGrad(d.points, pal.frameStroke);
    g.lineWidth = 5;
    g.lineJoin = 'miter';
    g.stroke();

    // 4. Inner down-right art-window border + faint lower continuation behind rules box
    const artStroke = Array.isArray(pal.artStroke) ? hGrad(108, 690, pal.artStroke) : pal.artStroke;
    g.save();
    g.globalAlpha = 0.25;
    g.strokeStyle = artStroke;
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(aw[2][0], aw[2][1]);
    g.lineTo(634, 792);
    g.lineTo(96, 772);
    g.lineTo(aw[3][0], aw[3][1]);
    g.stroke();
    g.restore();

    poly(aw);
    g.strokeStyle = artStroke;
    g.lineWidth = 5;
    g.lineJoin = 'miter';
    g.stroke();

    // 5. Top-left VI emblem (x: 38..140, y: 34..108)
    g.save();
    const viGrad = g.createLinearGradient(0, 34, 0, 108);
    viGrad.addColorStop(0, '#c837ab');
    viGrad.addColorStop(0.5, '#ff5e7e');
    viGrad.addColorStop(1, '#ffb347');
    g.fillStyle = viGrad;
    g.strokeStyle = '#f3d9a4';
    g.lineWidth = 1.6;
    g.lineJoin = 'round';
    // Geometric V
    g.beginPath();
    g.moveTo(38, 34); g.lineTo(64, 34); g.lineTo(80, 80); g.lineTo(96, 34); g.lineTo(122, 34);
    g.lineTo(91, 108); g.lineTo(69, 108); g.closePath();
    g.fill(); g.stroke();
    // Geometric I
    g.beginPath();
    g.moveTo(124, 34); g.lineTo(142, 34); g.lineTo(142, 108); g.lineTo(124, 108); g.closePath();
    g.fill(); g.stroke();
    g.restore();

  } else if (kind === 'title') {
    g.save();
    g.shadowColor = 'rgba(0, 0, 0, 0.55)';
    g.shadowBlur = 12;
    g.shadowOffsetY = 4;
    poly(d.points); g.fillStyle = d.fill; g.fill();
    g.restore();
    poly(d.points);
    g.strokeStyle = applyGrad(d.points, pal.titleStroke);
    g.lineWidth = d.bd;
    g.stroke();

  } else if (kind === 'nick') {
    if (!o || !(o.realName || '').trim()) { g.restore(); return; }
    poly(d.points); g.fillStyle = d.fill; g.fill();
    g.strokeStyle = pal.nickStroke; g.lineWidth = d.bd; g.stroke();

  } else if (kind === 'type') {
    poly(d.points); g.fillStyle = d.fill; g.fill();
    g.strokeStyle = hGrad(36, 714, pal.typeStroke, [0, 0.55, 1]);
    g.lineWidth = d.bd; g.stroke();

  } else if (kind === 'rules') {
    // Main semi-transparent rules box (notched for P/T hexagon only when pt is present)
    const hasPt = !!(o && String(o.pt || '').trim());
    const rulesPts = hasPt ? d.points : [[52, 672], [696, 672], [690, 971], [52, 971]];
    poly(rulesPts);
    g.fillStyle = 'rgba(20, 11, 36, 0.86)';
    g.fill();
    g.strokeStyle = hGrad(52, 696, pal.rulesStroke, [0, 0.5, 1]);
    g.lineWidth = d.bd;
    g.stroke();

    // Left outside accent fin + two diagonal slash bars
    g.fillStyle = pal.leftAccent;
    poly([[36, 706], [50, 686], [50, 766], [36, 746]]);
    g.fill();
    poly([[36, 776], [50, 782], [50, 796], [36, 790]]);
    g.fill();
    poly([[36, 800], [50, 806], [50, 820], [36, 814]]);
    g.fill();

    // Right outside speed-louvers (4 stacked angled bars)
    g.fillStyle = pal.rightAccent;
    for (let i = 0; i < 4; i++) {
      const y0 = 812 + i * 32;
      poly([[696, y0], [712, y0 - 8], [712, y0 + 10], [696, y0 + 18]]);
      g.fill();
    }

  } else if (kind === 'pt') {
    if (!o || !String(o.pt || '').trim() || numberKind(o) !== 'pt') { g.restore(); return; }
    poly(d.points); g.fillStyle = d.fill; g.fill();
    g.strokeStyle = hGrad(578, 712, pal.ptStroke);
    g.lineWidth = d.bd; g.stroke();

  } else if (kind === 'gold') {
    poly(d.points);
    g.fillStyle = applyGrad(d.points, d.grad, [0, 0.5, 1]);
    g.fill();
    g.strokeStyle = d.stroke;
    g.lineWidth = d.bd;
    g.stroke();

    // Thin white inner top bevel
    g.save();
    g.globalAlpha = 0.45;
    g.strokeStyle = '#ffffff';
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(324, 958);
    g.lineTo(439, 958);
    g.stroke();
    g.restore();

    // Short uppercase character name centered inside the gold nameplate
    const plateName = ((o && o.name) || '').trim().split(/[\s,]+/)[0].toUpperCase();
    if (plateName) {
      g.save();
      const plateFam = (FONTS.oswald && FONTS.oswald.f) || (FONTS.anton && FONTS.anton.f) || 'sans-serif';
      ensureFont(FONTS.oswald || { f: plateFam, wt: 600 }, plateName);
      let fs = 24;
      g.font = `italic 700 ${fs}px ${plateFam}`;
      while (fs > 12 && g.measureText(plateName).width > 104) {
        fs -= 1;
        g.font = `italic 700 ${fs}px ${plateFam}`;
      }
      g.fillStyle = '#1a0d26';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(plateName, 376, 976);
      g.restore();
    }

  } else if (kind === 'star') {
    drawViceWantedStars(g, o, 643);

  } else if (kind === 'wide-bg') {
    // Full-bleed dark gradient backdrop
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#1a0f2e');
    bg.addColorStop(0.5, '#120920');
    bg.addColorStop(1, '#170c29');
    g.fillStyle = bg;
    g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);

    // Subtle diagonal twilight panel fill + faint synthwave scanlines
    g.save();
    g.globalAlpha = 0.28;
    const pan = g.createLinearGradient(726, 24, 24, 1026);
    [0, 0.38, 0.70, 1].forEach((stop, i) => pan.addColorStop(stop, pal.frameFill[i]));
    g.fillStyle = pan;
    g.fillRect(24, 24, 702, 1002);
    g.restore();

    g.save();
    g.fillStyle = 'rgba(255, 255, 255, 0.03)';
    for (let y = 26; y < 1026; y += 6) g.fillRect(24, y, 702, 1);
    g.restore();

    // Sleek chamfered outer border
    const outer = [[40, 24], [710, 24], [726, 40], [726, 1010], [710, 1026], [40, 1026], [24, 1010], [24, 40]];
    poly(outer);
    g.strokeStyle = applyGrad(outer, pal.frameStroke);
    g.lineWidth = 3;
    g.stroke();

    // Header title bar
    const hdr = [[48, 42], [710, 42], [702, 104], [40, 104]];
    poly(hdr);
    g.fillStyle = '#140922';
    g.fill();
    g.strokeStyle = hGrad(40, 710, pal.titleStroke);
    g.lineWidth = 3.5;
    g.stroke();

    // Conditional nickname bar directly underneath
    if (o && (o.realName || '').trim()) {
      const nbar = [[52, 104], [396, 104], [388, 136], [46, 136]];
      poly(nbar);
      g.fillStyle = '#1a0d2b';
      g.fill();
      g.strokeStyle = pal.nickStroke;
      g.lineWidth = 2.5;
      g.stroke();
    }

  } else if (kind === 'wide-artframe') {
    // 16:9 widescreen art frame (40, 146, 670, 377)
    g.save();
    g.shadowColor = pal.leftAccent;
    g.shadowBlur = 10;
    g.strokeStyle = hGrad(40, 710, pal.frameStroke);
    g.lineWidth = 4;
    g.strokeRect(40, 146, 670, 377);
    g.restore();

    // Thin inner pinstripe
    const artStroke = Array.isArray(pal.artStroke) ? hGrad(44, 706, pal.artStroke) : pal.artStroke;
    g.strokeStyle = artStroke;
    g.lineWidth = 1.5;
    g.strokeRect(44, 150, 662, 369);

    // Corner accent ticks
    const tick = 16;
    g.lineWidth = 3;
    g.strokeStyle = pal.leftAccent;
    g.beginPath();
    g.moveTo(35, 141 + tick); g.lineTo(35, 141); g.lineTo(35 + tick, 141);
    g.moveTo(35, 528 - tick); g.lineTo(35, 528); g.lineTo(35 + tick, 528);
    g.stroke();
    g.strokeStyle = pal.rightAccent;
    g.beginPath();
    g.moveTo(715 - tick, 141); g.lineTo(715, 141); g.lineTo(715, 141 + tick);
    g.moveTo(715 - tick, 528); g.lineTo(715, 528); g.lineTo(715, 528 - tick);
    g.stroke();

  } else if (kind === 'wide-type') {
    const tbar = [[48, 540], [710, 540], [702, 594], [40, 594]];
    poly(tbar);
    g.fillStyle = '#140922';
    g.fill();
    g.strokeStyle = hGrad(40, 710, pal.typeStroke, [0, 0.55, 1]);
    g.lineWidth = 4;
    g.stroke();
    drawViceWantedStars(g, o, 567);

  } else if (kind === 'wide-rules') {
    const hasPt = !!(o && String(o.pt || '').trim());
    const rpts = hasPt
      ? [[46, 602], [704, 602], [704, 922], [586, 922], [574, 954], [46, 954]]
      : [[46, 602], [704, 602], [704, 954], [46, 954]];
    poly(rpts);
    g.fillStyle = 'rgba(20, 11, 36, 0.90)';
    g.fill();
    g.strokeStyle = hGrad(46, 704, pal.rulesStroke, [0, 0.5, 1]);
    g.lineWidth = 3.5;
    g.stroke();

    // Left & right speed-slash accents
    g.fillStyle = pal.leftAccent;
    for (let i = 0; i < 3; i++) {
      const y0 = 640 + i * 26;
      poly([[34, y0], [44, y0 - 6], [44, y0 + 10], [34, y0 + 16]]);
      g.fill();
    }
    g.fillStyle = pal.rightAccent;
    for (let i = 0; i < 3; i++) {
      const y0 = 810 + i * 26;
      poly([[706, y0], [716, y0 - 6], [716, y0 + 10], [706, y0 + 16]]);
      g.fill();
    }

  } else if (kind === 'wide-pt' || kind === 'post-pt') {
    if (!o || !String(o.pt || '').trim() || numberKind(o) !== 'pt') { g.restore(); return; }
    const ppts = [[586, 922], [696, 922], [708, 952], [696, 982], [586, 982], [574, 952]];
    poly(ppts);
    g.fillStyle = '#160a24';
    g.fill();
    g.strokeStyle = hGrad(574, 708, pal.ptStroke);
    g.lineWidth = 4;
    g.stroke();

  } else if (kind === 'post-bg') {
    // Twilight / sunset backdrop
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#1c1030');
    bg.addColorStop(0.55, '#140b24');
    bg.addColorStop(1, '#190e2b');
    g.fillStyle = bg;
    g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);

    g.save();
    g.globalAlpha = 0.42;
    const wash = g.createLinearGradient(726, 24, 24, 1026);
    [0, 0.38, 0.70, 1].forEach((stop, i) => wash.addColorStop(stop, pal.frameFill[i]));
    g.fillStyle = wash;
    g.fillRect(24, 24, 702, 1002);
    g.restore();

    // Outer neon border
    g.beginPath();
    g.roundRect(24, 24, 702, 1002, 12);
    g.strokeStyle = hGrad(24, 726, pal.frameStroke);
    g.lineWidth = 3;
    g.stroke();

    // Top-left "VISIT LEONIDA" eyebrow + 8-ray sunburst
    g.save();
    g.strokeStyle = '#f2dc9b';
    g.fillStyle = '#f2dc9b';
    g.lineWidth = 1.6;
    const sx = 54, sy = 44;
    g.beginPath(); g.arc(sx, sy, 3.2, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      g.beginPath();
      g.moveTo(sx + Math.cos(a) * 5, sy + Math.sin(a) * 5);
      g.lineTo(sx + Math.cos(a) * 8.2, sy + Math.sin(a) * 8.2);
      g.stroke();
    }
    const ebFam = (FONTS.oswald && FONTS.oswald.f) || 'sans-serif';
    ensureFont(FONTS.oswald || { f: ebFam, wt: 600 }, 'VISIT LEONIDA');
    g.font = `700 13px ${ebFam}`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('VISIT  LEONIDA', 68, 44);
    g.restore();

    // Top-right vintage perforated postage stamp + wavy postmark (only when mana cost is empty)
    if (!o || !(o.cost || '').trim()) {
      g.save();
      const stX = 626, stY = 36, stW = 78, stH = 82;
      // Wavy postmark cancellation lines extending left
      g.strokeStyle = 'rgba(242, 220, 155, 0.45)';
      g.lineWidth = 1.6;
      for (let i = 0; i < 3; i++) {
        const wy = 56 + i * 16;
        g.beginPath();
        g.moveTo(564, wy);
        g.bezierCurveTo(582, wy - 6, 598, wy + 6, 622, wy);
        g.stroke();
      }
      // Stamp cream body + scalloped/perforated edge dots
      g.fillStyle = '#faf5ea';
      g.fillRect(stX, stY, stW, stH);
      g.fillStyle = '#1c1030';
      for (let x = stX + 4; x < stX + stW; x += 8) {
        g.beginPath(); g.arc(x, stY, 2.2, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(x, stY + stH, 2.2, 0, Math.PI * 2); g.fill();
      }
      for (let y = stY + 4; y < stY + stH; y += 8) {
        g.beginPath(); g.arc(stX, y, 2.2, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(stX + stW, y, 2.2, 0, Math.PI * 2); g.fill();
      }
      // Inner stamp fill colored by card color identity (gradient for 2+ colors)
      const STAMP_COL = { W: '#f3e5c0', U: '#1e88e5', B: '#4a2566', R: '#e53935', G: '#2e9e5b', C: '#8b95a8' };
      const idSet = new Set();
      if (o) {
        for (const m of (o.cost || '').matchAll(/\{([^}]+)\}/g)) {
          for (const p of m[1].toUpperCase().split('/')) if (/^[WUBRG]$/.test(p)) idSet.add(p);
        }
        const BASIC = { Plains: 'W', Island: 'U', Swamp: 'B', Mountain: 'R', Forest: 'G' };
        for (const [t, c] of Object.entries(BASIC)) if ((o.type || '').split(/[^A-Za-z]+/).includes(t)) idSet.add(c);
        for (const m of (o.rules || '').matchAll(/\{([^}]+)\}/g)) {
          for (const p of m[1].toUpperCase().split('/')) if (/^[WUBRG]$/.test(p)) idSet.add(p);
        }
      }
      let cols = ['W', 'U', 'B', 'R', 'G'].filter(c => idSet.has(c));
      if (!cols.length && o && /any color/i.test(o.rules || '')) cols = ['W', 'U', 'B', 'R', 'G'];
      if (!cols.length && o && /^[WUBRG]$/.test(o.color || '')) cols = [o.color];
      if (!cols.length && o && (o.color || '') === 'M') cols = ['W', 'U', 'B', 'R', 'G'];
      if (cols.length >= 2) {
        const sg = g.createLinearGradient(stX + 7, stY + 7, stX + stW - 7, stY + stH - 7);
        cols.forEach((c, i) => sg.addColorStop(i / (cols.length - 1), STAMP_COL[c]));
        g.fillStyle = sg;
      } else {
        g.fillStyle = STAMP_COL[cols[0] || 'C'];
      }
      g.fillRect(stX + 7, stY + 7, stW - 14, stH - 14);
      // Bold centered "VI" inside stamp
      const sFam = (FONTS.oswald && FONTS.oswald.f) || 'sans-serif';
      ensureFont(FONTS.oswald || { f: sFam, wt: 700 }, 'VI');
      g.font = `700 36px ${sFam}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineJoin = 'round';
      g.lineWidth = 4.5;
      g.strokeStyle = '#1a0c2e';
      g.strokeText('VI', stX + stW / 2, stY + stH / 2 + 1);
      g.fillStyle = '#fff8e8';
      g.fillText('VI', stX + stW / 2, stY + stH / 2 + 1);
      g.restore();
    }

    // Conditional Godzilla nickname pill
    if (o && (o.realName || '').trim()) {
      const nbar = [[52, 126], [344, 126], [338, 152], [46, 152]];
      poly(nbar);
      g.fillStyle = '#1a0d2b';
      g.fill();
      g.strokeStyle = pal.nickStroke;
      g.lineWidth = 2;
      g.stroke();
    }

    // Crisp white vintage postcard mat
    g.save();
    g.shadowColor = 'rgba(0, 0, 0, 0.45)';
    g.shadowBlur = 14;
    g.shadowOffsetY = 5;
    g.fillStyle = '#faf5ea';
    g.fillRect(38, 158, 674, 494);
    g.restore();

  } else if (kind === 'post-artframe') {
    g.strokeStyle = 'rgba(20, 11, 36, 0.25)';
    g.lineWidth = 1.5;
    g.strokeRect(50, 170, 650, 470);

    // Vintage airmail stripe accents along bottom-right corner of white mat
    for (let i = 0; i < 6; i++) {
      const sx = 564 + i * 22;
      g.fillStyle = i % 2 === 0 ? pal.leftAccent : pal.rightAccent;
      poly([[sx, 643], [sx + 12, 643], [sx + 7, 649], [sx - 5, 649]]);
      g.fill();
    }

  } else if (kind === 'post-type') {
    const tbar = [[46, 664], [708, 664], [700, 714], [38, 714]];
    poly(tbar);
    g.fillStyle = '#140922';
    g.fill();
    g.strokeStyle = hGrad(38, 708, pal.typeStroke, [0, 0.55, 1]);
    g.lineWidth = 3.5;
    g.stroke();
    drawViceWantedStars(g, o, 689);

  } else if (kind === 'post-rules') {
    const hasPt = !!(o && String(o.pt || '').trim());
    const rpts = hasPt
      ? [[46, 722], [704, 722], [704, 922], [586, 922], [574, 954], [46, 954]]
      : [[46, 722], [704, 722], [704, 954], [46, 954]];
    poly(rpts);
    g.fillStyle = 'rgba(20, 11, 36, 0.88)';
    g.fill();
    g.strokeStyle = hGrad(46, 704, pal.rulesStroke, [0, 0.5, 1]);
    g.lineWidth = 3;
    g.stroke();

  } else if (kind === 'star-minimal') {
    g.strokeStyle = applyGrad(d.points, ['#00f0ff', '#ff2a85', '#ffb84d'], [0, 0.5, 1]);
    g.lineWidth = d.bd; g.lineJoin = 'round'; g.shadowColor = '#ff2a85'; g.shadowBlur = 8;
    poly(d.points); g.stroke();

  } else if (kind === 'pt-fullart') {
    poly(d.points); g.fillStyle = applyGrad(d.points, ['#00f0ff', '#ff2a85']); g.fill();
    g.strokeStyle = '#ff2a85'; g.lineWidth = d.bd; g.stroke();
    g.globalAlpha = 0.3; g.strokeStyle = '#ffffff'; g.lineWidth = 1;
    const inner = d.points.map(([x, y]) => [x + 2, y + 2]);
    poly(inner); g.stroke();
    g.globalAlpha = 1;
  }

  g.restore();
}
// ---------- 1993-97 old-border Classic frame ----------
const CLASSIC_PAL = {
  B: { base: '#1a201f', mid: '#26302e', hi: '#4a5a57', lo: '#0b0e0e', kind: 'swamp', paper: ['#dfc096', '#cfb084', '#b48a5b'] },
  W: { base: '#cfc4ae', mid: '#dfd6c4', hi: '#f2ece0', lo: '#9b8e76', kind: 'marble', paper: ['#efe6d2', '#e4d8be', '#cbb999'] },
  U: { base: '#1b558a', mid: '#276da8', hi: '#6ca9db', lo: '#0d2e4d', kind: 'water', paper: ['#d5e0e6', '#c1d1dc', '#9fb6c7'] },
  R: { base: '#9e3b2a', mid: '#b94e3b', hi: '#d97a5e', lo: '#571c12', kind: 'clay', paper: ['#e7ccb8', '#d8b49b', '#b88b6e'] },
  G: { base: '#215432', mid: '#2e6c42', hi: '#5a9967', lo: '#112e1b', kind: 'bark', paper: ['#d7e0c8', '#c3d0b0', '#9fb089'] },
  M: { base: '#976f22', mid: '#b08632', hi: '#e6c56e', lo: '#54390b', kind: 'gold', paper: ['#ebd8ac', '#dcc38c', '#ba9b5c'] },
  A: { base: '#76573f', mid: '#8c694d', hi: '#b59172', lo: '#422e1f', kind: 'bronze', paper: ['#dfd4c4', '#cbbda8', '#a6967f'] },
  L: { base: '#82694f', mid: '#9a7e60', hi: '#bfa484', lo: '#4a3927', kind: 'stone', paper: ['#e3d4bc', '#d1bea0', '#ae9775'] },
  C: { base: '#63686f', mid: '#787e86', hi: '#a9b0b8', lo: '#363a40', kind: 'stone', paper: ['#dcdde0', '#c7c9ce', '#a2a5ad'] },
};
const classicFrameCache = new Map();
function classicFrameCanvas(colKey) {
  const key = CLASSIC_PAL[colKey] ? colKey : 'B';
  if (classicFrameCache.has(key)) return classicFrameCache.get(key);
  const p = CLASSIC_PAL[key], w = 694, h = 994;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), R = rng(1995 + key.charCodeAt(0) * 131);
  g.fillStyle = p.base; g.fillRect(0, 0, w, h);

  // Soft mottled base clouds
  for (let i = 0; i < 160; i++) {
    const x = R() * w, y = R() * h, rad = 32 + R() * 95;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const tone = R() < .5 ? p.mid : p.lo;
    gr.addColorStop(0, hexA(tone, .28 + R() * .25));
    gr.addColorStop(1, hexA(tone, 0));
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  if (p.kind === 'swamp') {
    // Pitted/bubbly dark tar-stone craters (like Ihsan's Shade)
    for (let i = 0; i < 380; i++) {
      const x = R() * w, y = R() * h, r = 2 + R() * R() * 14;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
      g.fillStyle = hexA(p.lo, .38 + R() * .35); g.fill();
      if (r > 3.5) {
        g.beginPath(); g.arc(x - r * .16, y - r * .16, r * .88, Math.PI * .9, Math.PI * 1.65);
        g.strokeStyle = hexA(p.hi, .22 + R() * .22); g.lineWidth = Math.max(.8, r * .22); g.stroke();
      }
    }
  } else if (p.kind === 'water') {
    // Layered wavy ocean ripples
    for (let k = 0; k < 110; k++) {
      const y0 = R() * h, amp = 4 + R() * 10, fr = .012 + R() * .02, ph = R() * 6;
      g.beginPath();
      for (let x = 0; x <= w; x += 14) {
        const y = y0 + Math.sin(x * fr + ph) * amp + Math.sin(x * fr * 2.3 + ph) * amp * .4;
        x === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.strokeStyle = hexA(R() < .45 ? p.hi : p.lo, .18 + R() * .2);
      g.lineWidth = 1.5 + R() * 4.5; g.stroke();
    }
  } else if (p.kind === 'marble') {
    // Soft stone veins
    for (let k = 0; k < 34; k++) {
      let x = R() * w, y = R() * h, ang = R() * Math.PI * 2;
      g.beginPath(); g.moveTo(x, y);
      for (let s = 0; s < 16; s++) {
        ang += (R() - .5) * .9; x += Math.cos(ang) * (10 + R() * 18); y += Math.sin(ang) * (10 + R() * 18);
        g.lineTo(x, y);
      }
      g.strokeStyle = hexA(R() < .5 ? p.hi : p.lo, .16 + R() * .18);
      g.lineWidth = 1 + R() * 2.6; g.stroke();
    }
  } else if (p.kind === 'bronze') {
    // Classic 93-97 brown artifact horizontal grain
    for (let k = 0; k < 220; k++) {
      const y = R() * h, x = R() * w, len = 30 + R() * 180;
      g.strokeStyle = hexA(R() < .4 ? p.hi : p.lo, .14 + R() * .18);
      g.lineWidth = .8 + R() * 2;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y + (R() - .5) * 4); g.stroke();
    }
  } else if (p.kind === 'gold') {
    const sh = g.createLinearGradient(0, 0, w, h);
    sh.addColorStop(0, hexA(p.hi, .3)); sh.addColorStop(.4, hexA(p.mid, 0));
    sh.addColorStop(.7, hexA(p.lo, .25)); sh.addColorStop(1, hexA(p.hi, .22));
    g.fillStyle = sh; g.fillRect(0, 0, w, h);
  } else {
    // Clay / bark / stone organic flecks & fissures
    for (let i = 0; i < 220; i++) {
      const x = R() * w, y = R() * h, rx = 3 + R() * 14, ry = 2 + R() * 8;
      g.beginPath(); g.ellipse(x, y, rx, ry, R() * Math.PI, 0, Math.PI * 2);
      g.fillStyle = hexA(R() < .45 ? p.hi : p.lo, .16 + R() * .2); g.fill();
    }
  }

  // Fine mineral grain across all colors
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = R() < .5 ? hexA(p.hi, .12) : hexA(p.lo, .18);
    g.fillRect(R() * w, R() * h, 1.4, 1.4);
  }

  // Subtle dark edge vignette around the frame so white text has strong contrast (especially on White)
  const edge = g.createRadialGradient(w / 2, h / 2, w * .34, w / 2, h / 2, h * .68);
  edge.addColorStop(0, 'rgba(0,0,0,0)');
  edge.addColorStop(1, key === 'W' ? 'rgba(65,52,32,.36)' : 'rgba(0,0,0,.32)');
  g.fillStyle = edge; g.fillRect(0, 0, w, h);

  classicFrameCache.set(key, c);
  return c;
}

function drawClassicArtBevel(g, bx, by, bw, bh, col = 'B') {
  const k = 5;
  const x1 = bx + bw, y1 = by + bh;
  const warm = /^[WMARL]$/.test(col);
  const hiL = warm ? 'rgba(242,232,210,.30)' : 'rgba(218,225,222,.30)';
  const hiB = warm ? 'rgba(242,232,210,.38)' : 'rgba(218,225,222,.38)';
  const face = (pts, color) => {
    g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
    g.closePath(); g.fillStyle = color; g.fill();
  };
  g.save();
  // Recessed picture-frame bevel outside the art window
  face([[bx - k, by - k], [x1 + k, by - k], [x1, by], [bx, by]], 'rgba(0,0,0,.62)');
  face([[x1 + k, by - k], [x1 + k, y1 + k], [x1, y1], [x1, by]], 'rgba(0,0,0,.48)');
  face([[bx - k, by - k], [bx, by], [bx, y1], [bx - k, y1 + k]], hiL);
  face([[bx - k, y1 + k], [bx, y1], [x1, y1], [x1 + k, y1 + k]], hiB);
  g.lineWidth = 1.6; g.strokeStyle = 'rgba(0,0,0,.85)';
  g.strokeRect(bx, by, bw, bh);
  g.lineWidth = 1.2; g.strokeStyle = 'rgba(0,0,0,.55)';
  g.strokeRect(bx - k, by - k, bw + k * 2, bh + k * 2);
  g.restore();
}

function drawClassicTemplate(g, kind, L, o, bx, by, bw, bh) {
  const col = cardColor(o), p = CLASSIC_PAL[col] || CLASSIC_PAL.B;
  if (kind === 'frame') {
    const tex = classicFrameCanvas(col);
    g.save();
    g.beginPath(); g.roundRect(bx, by, bw, bh, +L.rad || 4); g.clip();
    g.drawImage(tex, bx, by, bw, bh);
    // Raised 3D outer frame bevel
    g.lineWidth = 5;
    g.strokeStyle = 'rgba(255,255,255,.2)';
    g.beginPath(); g.moveTo(bx, by + bh); g.lineTo(bx, by); g.lineTo(bx + bw, by); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.6)';
    g.beginPath(); g.moveTo(bx + bw, by); g.lineTo(bx + bw, by + bh); g.lineTo(bx, by + bh); g.stroke();
    g.restore();
    // Crisp hairline around frame
    g.save();
    g.beginPath(); g.roundRect(bx, by, bw, bh, +L.rad || 4);
    g.lineWidth = 1.5; g.strokeStyle = 'rgba(0,0,0,.7)'; g.stroke();
    g.restore();
  } else if (kind === 'textbox') {
    const [pLight, pMid, pEdge] = p.paper;
    const x0 = bx + 4, y0 = by + 4, w0 = bw - 8, h0 = bh - 8;
    const R = rng(Math.round(bx * 7 + by * 13 + bw * 3 + bh));
    const trace = () => {
      const pts = [], step = 22;
      const jit = () => (R() - .5) * 4.5;
      for (let x = x0 + 8; x <= x0 + w0 - 8; x += step) pts.push([x, y0 + jit()]);
      for (let y = y0 + 8; y <= y0 + h0 - 8; y += step) pts.push([x0 + w0 + jit(), y]);
      for (let x = x0 + w0 - 8; x >= x0 + 8; x -= step) pts.push([x, y0 + h0 + jit()]);
      for (let y = y0 + h0 - 8; y >= y0 + 8; y -= step) pts.push([x0 + jit(), y]);
      g.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const cur = pts[i], nxt = pts[(i + 1) % pts.length];
        const mx = (cur[0] + nxt[0]) / 2, my = (cur[1] + nxt[1]) / 2;
        if (i === 0) g.moveTo(mx, my);
        else g.quadraticCurveTo(cur[0], cur[1], mx, my);
      }
      g.closePath();
    };
    g.save();
    // Softly feathered dark recess into the textured frame
    g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 16;
    trace();
    const fill = g.createRadialGradient(x0 + w0 / 2, y0 + h0 / 2, w0 * .15, x0 + w0 / 2, y0 + h0 / 2, Math.max(w0, h0) * .68);
    fill.addColorStop(0, pLight); fill.addColorStop(.65, pMid); fill.addColorStop(1, pEdge);
    g.fillStyle = fill; g.fill();
    g.shadowBlur = 0;
    // Parchment mottling & paper grain inside the box
    g.save(); g.clip();
    for (let i = 0; i < 42; i++) {
      const px = x0 + R() * w0, py = y0 + R() * h0, rad = 28 + R() * 80;
      const gr = g.createRadialGradient(px, py, 0, px, py, rad);
      gr.addColorStop(0, hexA(R() < .5 ? pLight : pEdge, .22 + R() * .2));
      gr.addColorStop(1, hexA(pMid, 0));
      g.fillStyle = gr; g.fillRect(px - rad, py - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 900; i++) {
      g.fillStyle = R() < .5 ? 'rgba(255,250,240,.14)' : 'rgba(60,38,16,.09)';
      g.fillRect(x0 + R() * w0, y0 + R() * h0, 1.3, 1.3);
    }
    // Soft inward aged-edge darkening
    trace();
    g.lineWidth = 18; g.strokeStyle = 'rgba(38,22,8,.28)'; g.stroke();
    g.lineWidth = 8; g.strokeStyle = 'rgba(24,14,4,.36)'; g.stroke();
    g.restore();
    g.restore();
  }
}

// ---------- Ornate Gilded frame ----------
const GILDED_PAL = {
  W: { hi: '#e6decb', mid: '#d2c5aa', lo: '#a69676' },
  U: { hi: '#1b477e', mid: '#123159', lo: '#091930' },
  B: { hi: '#271e2d', mid: '#1a131f', lo: '#0b080e' },
  R: { hi: '#731d1d', mid: '#521212', lo: '#290707' },
  G: { hi: '#1a4f32', mid: '#113823', lo: '#071c11' },
  M: { hi: '#5e4316', mid: '#45300e', lo: '#221706' },
  A: { hi: '#41444a', mid: '#2f3237', lo: '#17191c' },
  L: { hi: '#4d3b26', mid: '#382a1b', lo: '#1c140c' },
  C: { hi: '#3a3f47', mid: '#2a2e34', lo: '#15171b' },
};
function goldGrad(g, x0, y0, x1, y1) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  gr.addColorStop(0, '#fff2bc'); gr.addColorStop(.28, '#e3bd5e'); gr.addColorStop(.55, '#9c7222');
  gr.addColorStop(.78, '#f0d178'); gr.addColorStop(1, '#8c6419');
  return gr;
}
function goldDiamond(g, cx, cy, r, fill) {
  g.save(); g.beginPath();
  g.moveTo(cx, cy - r); g.lineTo(cx + r, cy); g.lineTo(cx, cy + r); g.lineTo(cx - r, cy);
  g.closePath(); g.fillStyle = fill; g.fill();
  g.lineWidth = 1.2; g.strokeStyle = 'rgba(20,14,4,.85)'; g.stroke();
  g.restore();
}
function drawGildedArtFrame(g, bx, by, bw, bh) {
  g.save();
  const gg = goldGrad(g, bx, by, bx + bw, by + bh);
  g.strokeStyle = '#120d05'; g.lineWidth = 7; g.strokeRect(bx - 1, by - 1, bw + 2, bh + 2);
  g.strokeStyle = gg; g.lineWidth = 3.5; g.strokeRect(bx - 1, by - 1, bw + 2, bh + 2);
  g.strokeStyle = 'rgba(255,244,200,.45)'; g.lineWidth = 1.2; g.strokeRect(bx - 6, by - 6, bw + 12, bh + 12);
  for (const [cx, cy] of [[bx - 1, by - 1], [bx + bw + 1, by - 1], [bx - 1, by + bh + 1], [bx + bw + 1, by + bh + 1]]) {
    goldDiamond(g, cx, cy, 5.5, gg);
  }
  g.restore();
}
function drawGildedTemplate(g, kind, L, o, bx, by, bw, bh) {
  const col = cardColor(o), p = GILDED_PAL[col] || GILDED_PAL.M;
  const gg = goldGrad(g, bx, by, bx + bw, by + bh);
  if (kind === 'frame') {
    g.save();
    g.beginPath(); g.roundRect(bx, by, bw, bh, +L.rad || 8); g.clip();
    const bg = g.createRadialGradient(bx + bw / 2, by + bh * .35, bw * .1, bx + bw / 2, by + bh / 2, bh * .72);
    bg.addColorStop(0, p.hi); bg.addColorStop(.55, p.mid); bg.addColorStop(1, p.lo);
    g.fillStyle = bg; g.fillRect(bx, by, bw, bh);
    // Subtle engraved filigree lattice
    g.strokeStyle = 'rgba(240,210,130,.07)'; g.lineWidth = 1.2;
    for (let y = by - 20; y < by + bh + 40; y += 36) {
      g.beginPath(); g.moveTo(bx, y); g.lineTo(bx + bw, y + 60); g.stroke();
      g.beginPath(); g.moveTo(bx + bw, y); g.lineTo(bx, y + 60); g.stroke();
    }
    g.restore();
    // Double gold perimeter trim + corner diamonds
    g.save();
    g.beginPath(); g.roundRect(bx + 2, by + 2, bw - 4, bh - 4, Math.max(2, (+L.rad || 8) - 2));
    g.lineWidth = 3.5; g.strokeStyle = gg; g.stroke();
    g.beginPath(); g.roundRect(bx + 8, by + 8, bw - 16, bh - 16, Math.max(2, (+L.rad || 8) - 5));
    g.lineWidth = 1.2; g.strokeStyle = 'rgba(248,225,150,.55)'; g.stroke();
    for (const [cx, cy] of [[bx + 12, by + 12], [bx + bw - 12, by + 12], [bx + 12, by + bh - 12], [bx + bw - 12, by + bh - 12]]) {
      goldDiamond(g, cx, cy, 5, gg);
    }
    g.restore();
  } else if (kind === 'bar' || kind === 'pt') {
    const r = kind === 'pt' ? 8 : 6;
    g.save();
    g.shadowColor = 'rgba(0,0,0,.65)'; g.shadowBlur = 8; g.shadowOffsetY = 3;
    g.beginPath(); g.roundRect(bx, by, bw, bh, r);
    g.fillStyle = '#15110d'; g.fill();
    g.shadowBlur = 0; g.shadowOffsetY = 0;
    g.lineWidth = 2.6; g.strokeStyle = gg; g.stroke();
    g.beginPath(); g.roundRect(bx + 4, by + 4, bw - 8, bh - 8, Math.max(2, r - 3));
    g.lineWidth = 1; g.strokeStyle = 'rgba(248,225,150,.4)'; g.stroke();
    if (kind === 'bar') {
      goldDiamond(g, bx + 2, by + bh / 2, 4.5, gg);
      goldDiamond(g, bx + bw - 2, by + bh / 2, 4.5, gg);
    }
    g.restore();
  } else if (kind === 'textbox') {
    g.save();
    g.shadowColor = 'rgba(0,0,0,.65)'; g.shadowBlur = 10; g.shadowOffsetY = 3;
    g.beginPath(); g.roundRect(bx, by, bw, bh, 6);
    const fill = g.createLinearGradient(bx, by, bx, by + bh);
    fill.addColorStop(0, '#f7f0df'); fill.addColorStop(.6, '#efe3c8'); fill.addColorStop(1, '#dfd0ae');
    g.fillStyle = fill; g.fill();
    g.shadowBlur = 0; g.shadowOffsetY = 0;
    g.save(); g.clip();
    const R = rng(1999);
    for (let i = 0; i < 650; i++) {
      g.fillStyle = R() < .5 ? 'rgba(255,255,245,.18)' : 'rgba(90,65,25,.06)';
      g.fillRect(bx + R() * bw, by + R() * bh, 1.4, 1.4);
    }
    g.restore();
    g.lineWidth = 3; g.strokeStyle = gg; g.stroke();
    g.beginPath(); g.roundRect(bx + 5, by + 5, bw - 10, bh - 10, 3);
    g.lineWidth = 1.1; g.strokeStyle = 'rgba(140,100,28,.55)'; g.stroke();
    for (const [cx, cy] of [[bx + 4, by + 4], [bx + bw - 4, by + 4], [bx + 4, by + bh - 4], [bx + bw - 4, by + bh - 4]]) {
      goldDiamond(g, cx, cy, 4.5, gg);
    }
    g.restore();
  }
}

// ---------- Borderless smoked-glass + pinline panels ----------
const BLESS_PIN = {
  W: ['#f5eedb', '#cbbda0'], U: ['#66b2ff', '#2864a8'], B: ['#9b7ec4', '#4d3b66'],
  R: ['#ff7b5c', '#a83420'], G: ['#64c481', '#226639'], M: ['#f0c869', '#997220'],
  A: ['#c9d2db', '#6e7882'], L: ['#d4b28a', '#7a5c3c'], C: ['#b8bec7', '#5f656e'],
};
function drawBorderlessPanel(g, kind, L, o, bx, by, bw, bh) {
  const col = cardColor(o), [hi, lo] = BLESS_PIN[col] || BLESS_PIN.C;
  const r = kind === 'rules' ? 12 : 10;
  const pin = g.createLinearGradient(bx, by, bx + bw, by + bh);
  pin.addColorStop(0, hi); pin.addColorStop(.5, lo); pin.addColorStop(1, hi);
  g.save();
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 10; g.shadowOffsetY = 3;
  g.beginPath(); g.roundRect(bx, by, bw, bh, r);
  g.fillStyle = kind === 'rules' ? 'rgba(12,11,14,.78)' : 'rgba(12,11,14,.72)';
  g.fill();
  g.shadowBlur = 0; g.shadowOffsetY = 0;
  g.lineWidth = 2.2; g.strokeStyle = pin; g.stroke();
  g.beginPath(); g.roundRect(bx + 3.5, by + 3.5, bw - 7, bh - 7, Math.max(2, r - 3));
  g.lineWidth = 0.8; g.strokeStyle = 'rgba(255,255,255,.14)'; g.stroke();
  g.restore();
}

// ---------- 2-ink Risograph print ----------
function drawRisoArtFrame(g, bx, by, bw, bh) {
  g.save();
  g.globalCompositeOperation = 'multiply';
  g.strokeStyle = 'rgba(255,79,163,.78)'; g.lineWidth = 4;
  g.strokeRect(bx + 4, by + 4, bw, bh);
  g.strokeStyle = '#1f4ca6'; g.lineWidth = 3.5;
  g.strokeRect(bx, by, bw, bh);
  g.restore();
}
function drawRisoTemplate(g, kind, L, o, bx, by, bw, bh) {
  const R = rng(1986);
  if (kind === 'paper') {
    g.save();
    g.fillStyle = '#f4eedb';
    g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);
    g.globalCompositeOperation = 'multiply';
    const strips = [
      [34, -20, 175, 590, -0.025, 0.55],
      [535, 190, 185, 840, 0.02, 0.58],
      [255, 620, 190, 440, -0.015, 0.38],
    ];
    for (const [sx, sy, sw, sh, rot, op] of strips) {
      g.save();
      g.translate(sx + sw / 2, sy + sh / 2); g.rotate(rot);
      const gr = g.createLinearGradient(-sw / 2, -sh / 2, sw / 2, sh / 2);
      gr.addColorStop(0, 'rgba(255,79,163,' + op + ')');
      gr.addColorStop(.55, 'rgba(255,95,172,' + (op * .82) + ')');
      gr.addColorStop(1, 'rgba(255,79,163,' + (op * .95) + ')');
      g.fillStyle = gr;
      g.fillRect(-sw / 2, -sh / 2, sw, sh);
      for (let i = 0; i < 650; i++) {
        g.fillStyle = R() < .55 ? 'rgba(255,255,255,.22)' : 'rgba(235,30,130,.14)';
        g.fillRect(-sw / 2 + R() * sw, -sh / 2 + R() * sh, 1.5 + R() * 1.5, 1.5);
      }
      g.restore();
    }
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 2200; i++) {
      g.fillStyle = R() < .5 ? 'rgba(30,65,140,.05)' : 'rgba(255,252,240,.22)';
      g.fillRect(R() * W, R() * H, 1.4, 1.4);
    }
    g.strokeStyle = 'rgba(31,76,166,.45)'; g.lineWidth = 1.2;
    for (const [cx, cy] of [[22, 22], [W - 22, 22], [22, H - 22], [W - 22, H - 22]]) {
      g.beginPath(); g.arc(cx, cy, 5, 0, Math.PI * 2);
      g.moveTo(cx - 8, cy); g.lineTo(cx + 8, cy);
      g.moveTo(cx, cy - 8); g.lineTo(cx, cy + 8);
      g.stroke();
    }
    g.restore();
  } else if (kind === 'type' || kind === 'textbox' || kind === 'pt') {
    const r = kind === 'textbox' ? 4 : 3;
    g.save();
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = 'rgba(255,79,163,.68)';
    g.beginPath(); g.roundRect(bx + 4, by + 4, bw, bh, r); g.fill();
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#f6f0df';
    g.beginPath(); g.roundRect(bx, by, bw, bh, r); g.fill();
    g.save(); g.clip();
    for (let i = 0; i < (kind === 'textbox' ? 500 : 120); i++) {
      g.fillStyle = R() < .5 ? 'rgba(30,65,140,.05)' : 'rgba(255,250,238,.25)';
      g.fillRect(bx + R() * bw, by + R() * bh, 1.4, 1.4);
    }
    g.restore();
    g.lineWidth = kind === 'textbox' ? 3 : 2.5;
    g.strokeStyle = '#1f4ca6';
    g.beginPath(); g.roundRect(bx, by, bw, bh, r); g.stroke();
    g.restore();
  }
}

function drawModernHeader(g, bx, by, bw, bh) {
  const x0 = bx <= .5 ? -BLEED : bx, y0 = by <= .5 ? -BLEED : by;
  const x1 = bx + bw >= W - .5 ? W + BLEED : bx + bw, y1 = by + bh;
  g.save();
  g.shadowColor = 'rgba(0,18,64,.45)'; g.shadowBlur = 12; g.shadowOffsetY = 4;
  g.fillStyle = '#f6f7fa';
  g.fillRect(x0, y0, x1 - x0, y1 - y0 - 10);
  g.shadowBlur = 0; g.shadowOffsetY = 0;
  // Iconic blue console stripe along the bottom of the white header
  const blue = g.createLinearGradient(0, y1 - 10, W, y1);
  blue.addColorStop(0, '#003791'); blue.addColorStop(.5, '#0070d1'); blue.addColorStop(1, '#003d9e');
  g.fillStyle = blue;
  g.fillRect(x0, y1 - 10, x1 - x0, 10);
  // Subtle geometric console accent bar at left
  g.fillStyle = '#0057c2';
  g.fillRect(42, 46, 5, 24);
  g.restore();
}

// ---------- Blank VHS Slipcase (Maxell / Polaroid / Sony) ----------
const VHS_PAL = {
  W: { bg: '#ede7d8', bg2: '#ddd4be', ink: '#141418', acc: '#ec2a7b', rainbow: true },
  U: { bg: '#1548a8', bg2: '#0c2c6e', ink: '#ffffff', acc: '#ffd426', waves: true },
  B: { bg: '#141518', bg2: '#09090b', ink: '#ffffff', acc: '#d92128', vmark: true },
  R: { bg: '#b81c22', bg2: '#780e13', ink: '#ffffff', acc: '#f29c24', waves: true },
  G: { bg: '#136236', bg2: '#09381d', ink: '#ffffff', acc: '#ffd426', waves: true },
  M: { bg: '#1d2e8a', bg2: '#101a52', ink: '#ffffff', acc: '#ffd426', rainbow: true },
  A: { bg: '#2e5b78', bg2: '#183345', ink: '#ffffff', acc: '#9be0ff', waves: true },
  L: { bg: '#5e4326', bg2: '#332211', ink: '#ffffff', acc: '#f2c14e', waves: true },
  C: { bg: '#484e56', bg2: '#23272c', ink: '#ffffff', acc: '#d0d7de', waves: true },
};
function drawVhsArtFrame(g, bx, by, bw, bh, col = 'B') {
  const p = VHS_PAL[col] || VHS_PAL.B;
  g.save();
  g.strokeStyle = p.ink === '#141418' ? '#141418' : 'rgba(255,255,255,.88)';
  g.lineWidth = 3; g.strokeRect(bx, by, bw, bh);
  g.strokeStyle = p.acc; g.lineWidth = 1.5;
  g.strokeRect(bx - 5, by - 5, bw + 10, bh + 10);
  g.restore();
}
function drawVhsTemplate(g, kind, L, o, bx, by, bw, bh) {
  const col = cardColor(o), p = VHS_PAL[col] || VHS_PAL.B;
  const lightInk = p.ink === '#ffffff';
  if (kind === 'sleeve') {
    g.save();
    const gr = g.createLinearGradient(0, -BLEED, 0, H + BLEED);
    gr.addColorStop(0, p.bg); gr.addColorStop(1, p.bg2);
    g.fillStyle = gr;
    g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);
    if (p.waves) {
      g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 14;
      for (let k = 0; k < 5; k++) {
        const y0 = 180 + k * 145;
        g.beginPath(); g.moveTo(-40, y0);
        g.bezierCurveTo(220, y0 - 70, 480, y0 + 70, W + 40, y0 - 20);
        g.stroke();
      }
    }
    if (p.rainbow) {
      ['#1ea7e1', '#72bf44', '#f7d417', '#f58220', '#ec2a7b'].forEach((c, i) => {
        g.fillStyle = c; g.fillRect(468 + i * 32, -BLEED, 32, H + BLEED * 2);
      });
      g.fillStyle = p.bg; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, 136 + BLEED);
    }
    if (p.vmark) {
      g.fillStyle = 'rgba(217,33,40,.88)';
      g.beginPath(); g.moveTo(80, 520); g.lineTo(240, 520); g.lineTo(360, 860);
      g.lineTo(480, 520); g.lineTo(640, 520); g.lineTo(400, 960); g.lineTo(320, 960);
      g.closePath(); g.fill();
    }
    // Right-edge thumb-notch cutout revealing the black plastic VHS cassette shell
    const ny0 = 330, ny1 = 540, nx = 682;
    g.save();
    g.beginPath();
    g.moveTo(W + BLEED, ny0 - 24);
    g.lineTo(nx + 28, ny0 + 10);
    g.quadraticCurveTo(nx, ny0 + 24, nx, ny0 + 48);
    g.lineTo(nx, ny1 - 48);
    g.quadraticCurveTo(nx, ny1 - 24, nx + 28, ny1 - 10);
    g.lineTo(W + BLEED, ny1 + 24);
    g.closePath();
    g.fillStyle = '#111215'; g.fill(); g.clip();
    for (let y = ny0; y < ny1; y += 11) {
      g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(nx, y, 110, 3);
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(nx, y + 3, 110, 4);
    }
    g.restore();
    g.strokeStyle = 'rgba(0,0,0,.65)'; g.lineWidth = 3;
    g.beginPath();
    g.moveTo(W + BLEED, ny0 - 24); g.lineTo(nx + 28, ny0 + 10);
    g.quadraticCurveTo(nx, ny0 + 24, nx, ny0 + 48); g.lineTo(nx, ny1 - 48);
    g.quadraticCurveTo(nx, ny1 - 24, nx + 28, ny1 - 10); g.lineTo(W + BLEED, ny1 + 24);
    g.stroke();
    // Top technical eyebrow & hairline rule
    g.fillStyle = lightInk ? 'rgba(255,255,255,.85)' : 'rgba(20,20,24,.82)';
    g.font = '700 14px "Oswald", sans-serif';
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillText('VIDEOCASSETTE  ·  HIGH GRADE  ·  T-120', 46, 54);
    g.fillStyle = p.acc; g.fillRect(46, 62, 658, 3);
    // Bottom-left boxed VHS logo + recording speed specs
    g.strokeStyle = lightInk ? '#ffffff' : '#141418'; g.lineWidth = 2.5;
    g.strokeRect(46, 938, 84, 36);
    g.font = '800 23px "Rubik", sans-serif'; g.fillStyle = lightInk ? '#ffffff' : '#141418';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('VHS', 88, 957);
    g.font = '600 12px "IBM Plex Sans", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.fillStyle = lightInk ? 'rgba(255,255,255,.85)' : 'rgba(20,20,24,.8)';
    g.fillText('HI-FI STEREO · SP/LP/EP', 142, 952);
    g.restore();
  } else if (kind === 'label') {
    // Warm cream ruled index-card label so a yellow realname Post-it pops off it
    g.save();
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8; g.shadowOffsetY = 3;
    g.beginPath(); g.roundRect(bx, by, bw, bh, 4);
    const gr = g.createLinearGradient(bx, by, bx, by + bh);
    gr.addColorStop(0, '#f7f3e6'); gr.addColorStop(1, '#eae3cc');
    g.fillStyle = gr; g.fill();
    g.shadowBlur = 0; g.shadowOffsetY = 0;
    g.save(); g.clip();
    g.strokeStyle = 'rgba(80,90,120,.2)'; g.lineWidth = 1;
    for (let y = by + 34; y < by + bh - 12; y += 30) {
      g.beginPath(); g.moveTo(bx + 14, y); g.lineTo(bx + bw - 14, y); g.stroke();
    }
    g.restore();
    g.lineWidth = 2; g.strokeStyle = '#141418';
    g.beginPath(); g.roundRect(bx, by, bw, bh, 4); g.stroke();
    g.restore();
  } else if (kind === 'pt') {
    g.save();
    g.fillStyle = '#ffffff';
    g.beginPath(); g.roundRect(bx, by, bw, bh, 4); g.fill();
    g.lineWidth = 2.5; g.strokeStyle = '#141418'; g.stroke();
    g.restore();
  }
}

function drawLayer(g, L, o, measure) { // measure: only report how much taller a text box must get
  if (L.tintBg || L.tintInk || L.tintBd || L.tintKw || L.tintPip || L.tintEff) { L = { ...L }; if (L.tintEff) L.effColor = tintOf(o, L.tintEff); if (L.tintPip) { L.pipColor = tintOf(o, L.tintPip); if (L.pip === 'inherit') L.pip = 'glyph'; } if (L.tintBg) L.bgColor = tintOf(o, L.tintBg); if (L.tintInk) L.color = tintOf(o, L.tintInk); if (L.tintBd) L.bdColor = tintOf(o, L.tintBd); if (L.tintKw) L.kwColor = tintOf(o, L.tintKw); }
  // A planeswalker's loyalty and a battle's defense are printed in a shield, never as a bare number. The
  // layer keeps its place, size, colours, shadow and rotation; only the shape changes, so every style that
  // has a P/T layer (pt, ptline or loyalty) gets it without editing its preset. Creatures never reach this block.
  if ((L.src === 'pt' || L.src === 'ptline' || L.src === 'loyalty') && !L.vert && (numberKind(o) === 'loyalty' || numberKind(o) === 'defense')) {
    const text = String(o.pt || '').trim();
    if (!text) return null;
    if (measure) return 0;
    const fam = FONTS[L.font] || FONTS.spectral;
    ensureFont(fam, text);
    const rot = +L.rot || 0, pad = +L.pad || 0;
    // A layer with a set height (a slot in a status bar, say) keeps the shield inside that slot.
    const slot = +L.h > 0 ? Math.max(30, +L.h - 8) : 0; // a little inside the slot, clear of its bevel
    const h = slot ? Math.min(slot, Math.max(48, (+L.size || 30) * 1.3)) : Math.max(48, (+L.size || 30) * 1.3 + Math.min(pad, 12));
    const bw = shieldW(h);
    const ink = /^#[0-9a-f]{6}$/i.test(L.color) ? L.color : '#111111';
    // Every layer carries a bgColor (black by default), so it only counts when the layer draws a background;
    // otherwise the shield's face is chosen to contrast with the ink.
    const hasBg = L.bg && L.bg !== 'none' && +L.bgOp > 0;
    const face = hasBg ? hexA(L.bgColor, Math.max(.85, +L.bgOp)) : (lum(ink) < .5 ? '#f3efe4' : '#141414');
    // Where the layer's box and alignment put it, kept inside the safety line.
    let right = L.align === 'right' ? +L.x + +L.w : L.align === 'center' ? +L.x + (+L.w + bw) / 2 : +L.x + bw;
    right = Math.min(Math.max(right, SAFE + 2 + bw), W - SAFE - 2);
    const top = Math.min(Math.max(+L.y + (slot ? (+L.h - h) / 2 : 0), SAFE + 2), H - SAFE - 2 - h);
    const bx = right - bw, by = top, cx = bx + bw / 2, cy = by + h / 2;
    g.save();
    if (rot) { g.translate(cx, cy); g.rotate(rot * Math.PI / 180); g.translate(-cx, -cy); }
    if (L.effect === 'shadow') {
      const k = +L.effSize || 1;
      g.shadowColor = hexA(L.effColor || '#000000', .85); g.shadowBlur = h * .14 * k; g.shadowOffsetY = h * .04 * k;
    }
    const font = px => `${L.italic ? 'italic ' : ''}700 ${px}px ${fam.f}`;
    drawShield(g, text, right, top, h, face, ink, font);
    g.restore();
    return { id: L.id, x: bx, y: by, w: bw, h, cx, cy, rot, resizeW: false, resizeH: false };
  }
  if (L.src === 'art') { // the art is drawn under every layer by renderCustom; this only adds an optional frame
    const bx = +L.x, by = +L.y, bw = +L.w, bh = +L.h || 400;
    if (L.bg === 'classic-artbevel') drawClassicArtBevel(g, bx, by, bw, bh, cardColor(o));
    else if (L.bg === 'gilded-artframe') drawGildedArtFrame(g, bx, by, bw, bh);
    else if (L.bg === 'riso-artframe') drawRisoArtFrame(g, bx, by, bw, bh);
    else if (L.bg === 'vhs-artframe') drawVhsArtFrame(g, bx, by, bw, bh, cardColor(o));
    else if (+L.bdW > 0) {
      g.save(); g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor;
      if (L.bg === 'arch' || L.bg === 'crt' || +L.rad > 0) { artShape(g, bx, by, bw, bh, L.bg === 'arch', +L.rad || 0, L.bg === 'crt'); g.stroke(); } else g.strokeRect(bx, by, bw, bh);
      g.restore();
    }
    return { id: L.id, x: bx, y: by, w: bw, h: bh, cx: bx + bw / 2, cy: by + bh / 2, rot: 0, resizeW: true, resizeH: true, art: true };
  }
  let text = layerText(L, o);
  // a custom layer with no text but a background and a set height is a plain panel or stripe band
  const panel = L.src === 'custom' && L.bg && L.bg !== 'none' && +L.h > 0;
  // A layer with no text of its own and a height is a shape — a panel, a stripe, a divider rule — and its
  // height is the height that was authored. Letting it fall through to the text path gave it a line box
  // instead, so the rpgitem design's 3-unit divider drew as a 33-unit slab and covered the type line above it.
  const shape = panel && (!text || !String(text).trim());
  if (!text || !String(text).trim()) { if (!panel) return null; text = ' '; }
  const fam = FONTS[L.font] || FONTS.spectral;
  ensureFont(fam, text);
  const pad = +L.pad || 0, rot = +L.rot || 0;
  let size = Math.max(4, +L.size || 30);
  // Smallest readable size for each kind of text (card units: 300 per inch, so 24 is about 6 pt, 20 about 5 pt),
  // like the smallest type on printed cards. Text that won't fit at this size gets a taller box or is narrowed.
  const minSize = TEXT_FLOOR[L.src] || 16;
  size = Math.max(size, minSize);
  let grow = 0, squeeze = 1;
  const prev = { fam: curFam, lh: curLH, pip: curPip };
  curFam = fam; curLH = +L.lh || 1.15;
  if (L.pip && L.pip !== 'inherit') curPip = { kind: L.pip, color: L.pipColor || '#ffffff' };
  const letters = curPip.kind === 'letters';
  const lz = v => letters ? String(v).replace(/\{([^}]+)\}/g, (_, c) => ({ T: 'TAP', Q: 'UNTAP' })[c.toUpperCase()] || c.toUpperCase()) : v;
  text = lz(text);
  g.save();
  if ('letterSpacing' in g) g.letterSpacing = (+L.ls || 0) + 'px';
  const alignOff = (room, used) => L.align === 'center' ? (room - used) / 2 : L.align === 'right' ? room - used : 0;
  let bw, bh, paintAll, kind, lay = null, avail = 0, hugX = 0;
  if (L.src === 'rarity') {
    kind = 'cost';
    const img = rarityImage(o.rarity, o.setTint, o.setCode);
    if (!img) { g.restore(); curFam = prev.fam; curLH = prev.lh; curPip = prev.pip; return null; }
    const ih = size, iw = ih * img.width / img.height;
    bw = Math.max(+L.w, iw + 2 * pad); bh = ih + 2 * pad;
    paintAll = (bx, by) => g.drawImage(img, bx + pad + alignOff(bw - 2 * pad, iw), by + pad, iw, ih);
  } else if (L.src === 'cost' && !letters) {
    kind = 'cost';
    const syms = parseCost(text);
    if (!syms.length) { g.restore(); curFam = prev.fam; curLH = prev.lh; curPip = prev.pip; return null; }
    // A design's cost layer has a box, and the row has to live inside it: without this the row grew left
    // out of its own box and off the card for anything past four or five symbols. A vertical row is
    // measured against the card's height instead, so it cannot run past the bottom either.
    const room = L.vert ? H - SAFE - 2 - +L.y - 2 * pad : Math.max(40, +L.w - 2 * pad);
    if (L.bg === 'winbtns' && !L.vert) {
      // Each symbol on its own Windows 95 title-bar button (black outline around a two-step bevel), lined up
      // from the right like minimise / maximise / close. The buttons shrink, never the gaps, when a long
      // cost has to fit its box.
      const t = Math.max(2, Math.round(size / 13)), gap = 2 * t + 2;
      const b = Math.max(size * .5, Math.min(size, (room - (syms.length - 1) * gap) / syms.length));
      const len = syms.length * b + (syms.length - 1) * gap;
      bw = +L.w; bh = b + 2 * pad;
      paintAll = (bx, by) => {
        let px = bx + bw - pad - len; const py = by + pad;
        for (const sy of syms) {
          g.save(); g.shadowColor = 'transparent';
          g.fillStyle = '#000000'; g.fillRect(px - t, py - t, b + 2 * t, b + 2 * t);
          g.fillStyle = '#c0c0c0'; g.fillRect(px, py, b, b);
          g.fillStyle = '#ffffff'; g.fillRect(px, py, b, t); g.fillRect(px, py, t, b);
          g.fillStyle = '#808080'; g.fillRect(px, py + b - t, b, t); g.fillRect(px + b - t, py, t, b);
          g.restore();
          const d0 = b * .74; drawSym(g, sy, px + (b - d0) / 2, py + (b - d0) / 2, d0, true);
          px += b + gap;
        }
      };
    } else {
    const d = fitCostD(syms.length, size, room);
    const gap = d * .1 + (+L.ls || 0), len = syms.length * d + Math.max(0, syms.length - 1) * gap;
    bw = L.vert ? d + 2 * pad : +L.w; bh = (L.vert ? len : d) + 2 * pad;
    if (!L.vert && L.bg && L.bg !== 'none') {
      const fit = Math.max(len + 2 * pad, L.bg === 'price' ? size * 2.8 : 0);
      hugX = alignOff(bw, fit); bw = fit;
    }
    paintAll = (bx, by) => {
      let px = bx + pad + (L.vert ? 0 : alignOff(bw - 2 * pad, len)), py = by + pad;
      for (const s of syms) { drawSym(g, s, px, py, d, true); if (L.vert) py += d + gap; else px += d + gap; }
    };
    }
  } else if (L.vert) {
    kind = 'vert';
    if (L.upper) text = upper(text);
    const toks = text.match(/\{[^}]+\}|\n|[\s\S]/gu) || [];
    const measure = sz => {
      g.font = bodyFont(sz, !!L.italic);
      let cw = sz * .6, ln = 0;
      for (const t of toks) {
        if (t.length === 1 && t.trim()) cw = Math.max(cw, g.measureText(t).width);
        ln += /^\s$/.test(t) ? sz * curLH * .5 : sz * curLH;
      }
      return { cw, ln };
    };
    let m = measure(size);
    if (+L.h > 0) while (m.ln + 2 * pad > +L.h && size > minSize) { size = Math.max(minSize, size - Math.max(1, size * .04)); m = measure(size); }
    // still taller than its box (or than the card, inside the safety line): end it with an ellipsis
    const room = (+L.h > 0 ? Math.min(+L.h, H - SAFE - 2 - +L.y) : H - SAFE - 2 - +L.y) - 2 * pad;
    if (m.ln > room && toks.length > 2) {
      while (toks.length > 1 && m.ln > room) { toks.splice(-1, 1); while (toks.length && /^\s$/.test(toks[toks.length - 1])) toks.pop(); toks.push('…'); m = measure(size); toks.pop(); }
      toks.push('…'); m = measure(size);
    }
    const fx = makePaint(g, L, size), step = size * curLH, colW = m.cw;
    bw = colW + 2 * pad; bh = (+L.h > 0 ? +L.h - 2 * pad : m.ln) + 2 * pad;
    paintAll = (bx, by) => {
      let y = by + pad; const cx = bx + bw / 2;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const t of toks) {
        if (/^\s$/.test(t)) { y += step * .5; continue; }
        if (t[0] === '{' && t.length > 2) { const d = size * .85; drawSym(g, t.slice(1, -1), cx - d / 2, y + (step - d) / 2, d, true); }
        else if (/[ー―—–\-~〜…ｰ]/.test(t)) { g.font = bodyFont(size, !!L.italic); g.save(); g.translate(cx, y + step / 2); g.rotate(Math.PI / 2); fx(t, 0, 0); g.restore(); }
        else { g.font = bodyFont(size, !!L.italic); fx(t, cx, y + step / 2); }
        y += step;
      }
      g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    };
  } else {
    kind = 'rich';
    curKw = L.kw === 'color' || L.kw === 'chip' ? { mode: L.kw, color: L.kwColor, ink: lum(/^#[0-9a-f]{6}$/i.test(L.kwColor) ? L.kwColor : '#f5e663') > .55 ? '#0a0a0a' : '#ffffff' } : null;
    const up = s => lz(L.upper ? upper(s || '') : (s || ''));
    const paras = L.src === 'rulesflavor'
      ? [...(o.rules ? parseRules(o, up(o.rules), !!L.italic) : []), ...(o.flavor ? parseRich(up(o.flavor), true) : [])]
      : L.src === 'rules' || L.src === 'rulesx' || L.src === 'dialog'
        ? parseRules(o, up(text), !!L.italic)
        : parseRich(up(text), L.src === 'flavor' || !!L.italic);
    avail = Math.max(10, +L.w - 2 * pad);
    const fixedH = +L.h > 0 ? Math.max(4, +L.h - 2 * pad) : 0;
    for (;;) {
      lay = layoutRich(g, paras, size, avail);
      const over = lay.paras.some(p => p.some(line => lineW(line, lay) > avail + .5));
      const wraps = L.fit && lay.paras.some(p => p.length > 1);
      const tall = fixedH && lay.h > fixedH;
      if ((over || wraps || tall) && size > minSize) size = Math.max(minSize, size - Math.max(1, size * .04)); else break;
    }
    // fill: a short text grows (up to L.fill) while it still fits the box, so a vanilla creature isn't a few
    // small lines in an empty panel
    if (+L.fill > size && fixedH && lay.h <= fixedH) {
      for (let s2 = size + 1; s2 <= +L.fill; s2 += 1) {
        const l2 = layoutRich(g, paras, s2, avail);
        if (l2.h > fixedH || l2.paras.some(p => p.some(line => lineW(line, l2) > avail + .5))) break;
        size = s2; lay = l2;
      }
    }
    // still too tall at the smallest readable size: the box grows upward (the bottom stays put)
    if (fixedH && lay.h > fixedH) grow = shape ? 0 : lay.h - fixedH;
    // a one-line layer (fit) that still wraps at the smallest size: keep it on one line and narrow the letters
    if (L.fit && lay.paras.some(p => p.length > 1)) lay = layoutRich(g, paras, size, 1e6);
    // still too wide (a single line that can't wrap): narrow the letters a little instead of shrinking them
    let widest = Math.max(0, ...lay.paras.flatMap(p => p.map(line => lineW(line, lay))));
    // a one-line layer too long even at 60% width: shorten it with an ellipsis rather than run off the card
    if (L.fit && L.src !== 'rulesflavor' && widest * .6 > avail + .5 && text.length > 1) {
      let cut = String(text);
      while (cut.length > 1 && widest * .6 > avail + .5) {
        cut = cut.slice(0, -1).trimEnd();
        lay = layoutRich(g, parseRich(up(cut + '…'), L.src === 'flavor' || !!L.italic), size, 1e6);
        widest = Math.max(0, ...lay.paras.flatMap(p => p.map(line => lineW(line, lay))));
      }
    }
    if (widest > avail + .5) squeeze = Math.max(.6, avail / widest);
    if (measure) { g.restore(); curFam = prev.fam; curLH = prev.lh; curPip = prev.pip; curKw = null; return grow; }
    bw = +L.w; bh = fixedH ? +L.h + grow : lay.h + 2 * pad;
    // The artist / collector line must stay readable whatever is behind it (it's drawn after every effect):
    // contrasting ink, and over busy art or a frame line a soft backing.
    if (FOOT_SRC.includes(L.src) && !rot && !(L.bg && L.bg !== 'none' && +(L.bgOp ?? 1) >= .6)) { // (a credit on its own badge keeps its own colours)
      const lw = widest * squeeze, tx = +L.x + pad + alignOff(avail, lw), ty = +L.y - grow + pad, th = lay.h;
      const behind = statsBehind(g, tx - 6, ty - 3, lw + 12, th + 6);
      if (behind) {
        const ink = /^#[0-9a-f]{6}$/i.test(L.color) ? lum(L.color) * 255 : 128, light = behind.mean > 140;
        if (Math.abs(ink - behind.mean) < 95) L.color = light ? '#1c1a18' : '#f4f1ea';
        if (behind.dev > 18) {
          L.color = light ? '#1c1a18' : '#f4f1ea'; L.effect = 'none';
          g.save(); g.shadowColor = 'transparent'; g.fillStyle = light ? 'rgba(255,255,255,.82)' : 'rgba(0,0,0,.64)';
          g.beginPath(); g.roundRect(tx - 10, ty - 4, lw + 20, th + 8, (th + 8) / 2); g.fill(); g.restore();
        }
      }
    }
    const fx0 = makePaint(g, L, size);
    const fx = (mid, span) => +L.arc ? arcPaint(g, fx0, mid, +L.arc, span) : fx0;
    const edge = L.effect === 'outline' ? { color: L.effColor, w: size * .07 * (+L.effSize || 1) } : null; // loyalty badges match the text's outline
    const vOff = L.vmid && fixedH ? Math.max(0, (fixedH - lay.h) / 2) : 0;
    paintAll = (bx, by) => {
      if (squeeze === 1) return drawRich(g, lay, size, bx + pad, by + pad + vOff, L.color, { align: L.align, w: avail, paint: fx(bx + pad + avail / 2, avail), edge });
      // Narrow the letters about the line's anchor (its left edge, centre or right edge), and lay the line
      // out in a box that, once narrowed, lands exactly on the layer's own box.
      const k = L.align === 'center' ? .5 : L.align === 'right' ? 1 : 0, ax = bx + pad + avail * k, wide = avail / squeeze;
      g.save(); g.translate(ax, 0); g.scale(squeeze, 1); g.translate(-ax, 0);
      drawRich(g, lay, size, ax - wide * k, by + pad + vOff, L.color, { align: L.align, w: wide, paint: fx(ax - wide * k + wide / 2, wide), edge });
      g.restore();
    };
  }
  const bx = +L.x + hugX, by = +L.y - grow, cx = bx + bw / 2, cy = by + bh / 2;
  g.translate(cx, cy); g.rotate(rot * Math.PI / 180); g.translate(-cx, -cy);
  // background
  const fillStroke = () => {
    if (+L.bgOp > 0) { g.fillStyle = hexA(L.bgColor, +L.bgOp); g.fill(); }
    if (+L.bdW > 0) { g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
  };
  if (L.bg === 'strips' && kind === 'rich') {
    const boxes = [];
    drawRich(g, lay, size, bx + pad, by + pad, L.color, { align: L.align, w: avail, boxes, dry: true });
    boxes.forEach((b, i) => {
      const sw = b.w + 2 * pad, sh = size * 1.08 + pad * .9, sx = b.x - pad, sy = b.y + size * .02 - pad * .45;
      g.save(); g.translate(sx + sw / 2, sy + sh / 2); g.rotate((i % 2 ? .6 : -.5) * Math.PI / 180);
      tornStrip(g, L, -sw / 2, -sh / 2, sw, sh, Math.round(b.x * 7 + b.y * 13 + i)); g.restore();
    });
  } else if (L.bg === 'strips') tornStrip(g, L, bx, by, bw, bh, Math.round(bx * 7 + by * 13));
  else if (L.bg === 'box') {
    g.beginPath(); g.roundRect(bx, by, bw, bh, Math.min(+L.rad || 0, bw / 2, bh / 2)); fillStroke();
  } else if (L.bg === 'sticker' || L.bg === 'barcode' || L.bg === 'price') drawSticker(g, L, bx, by, bw, bh, size);
  else if (L.bg === 'ribbon') { // a banner with swallowtail ends folded behind it
    const tail = Math.min(bh * .9, 60), drop = bh * .22, dark = mixHex(L.bgColor, '#000000', .3), fold = mixHex(L.bgColor, '#000000', .55);
    g.save();
    for (const side of [-1, 1]) {
      const ex = side < 0 ? bx : bx + bw, ox = ex - side * tail * .35;
      g.beginPath(); // the tail
      g.moveTo(ox, by + drop); g.lineTo(ex + side * tail, by + drop); g.lineTo(ex + side * tail * .62, by + drop + bh / 2); g.lineTo(ex + side * tail, by + bh + drop); g.lineTo(ox, by + bh + drop); g.closePath();
      g.fillStyle = dark; g.fill(); if (+L.bdW > 0) { g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
      g.beginPath(); g.moveTo(ex, by + bh); g.lineTo(ox, by + bh + drop); g.lineTo(ex, by + bh + drop); g.closePath(); // the fold
      g.fillStyle = fold; g.fill();
    }
    g.beginPath(); g.rect(bx, by, bw, bh);
    const gr = g.createLinearGradient(0, by, 0, by + bh);
    gr.addColorStop(0, mixHex(L.bgColor, '#ffffff', .25)); gr.addColorStop(.5, L.bgColor); gr.addColorStop(1, mixHex(L.bgColor, '#000000', .15));
    g.fillStyle = gr; g.globalAlpha = Math.max(.2, +L.bgOp); g.fill(); g.globalAlpha = 1;
    if (+L.bdW > 0) { g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
    g.restore();
  }
  else if (L.bg === 'pixel') { // a game text box: notched corners, a white rim and a colored inner line
    const st0 = 8, path = (x, y, w, h, k) => {
      g.beginPath(); g.moveTo(x + k, y); g.lineTo(x + w - k, y); g.lineTo(x + w - k, y + k); g.lineTo(x + w, y + k); g.lineTo(x + w, y + h - k); g.lineTo(x + w - k, y + h - k);
      g.lineTo(x + w - k, y + h); g.lineTo(x + k, y + h); g.lineTo(x + k, y + h - k); g.lineTo(x, y + h - k); g.lineTo(x, y + k); g.lineTo(x + k, y + k); g.closePath();
    };
    path(bx, by, bw, bh, st0); g.fillStyle = hexA(L.bgColor, +L.bgOp); g.fill();
    g.lineJoin = 'miter'; g.lineWidth = 6; g.strokeStyle = '#ffffff'; g.stroke();
    path(bx + 7, by + 7, bw - 14, bh - 14, st0 - 3); g.lineWidth = +L.bdW > 0 ? +L.bdW : 3; g.strokeStyle = L.bdColor; g.stroke();
  }
  else if (L.bg === 'scales' || L.bg === 'coil') {
    // scales: a long scaled body that sways side to side, pointed at its top end;
    // coil: a loop of the body that comes in from off the card's nearer side edge and goes back out
    const loop = L.bg === 'coil', left = bx + bw / 2 < W / 2;
    const sway = x => Math.sin(x * Math.PI * 1.6 + .4);
    const ctr = t => loop ? bx + bw * (left ? .3 : .7) + (left ? 1 : -1) * Math.sin(Math.PI * t) * bw * .42 : bx + bw / 2 + sway(t) * bw * .3;
    const half = t => loop ? bw * .26 * (.8 + .2 * Math.sin(Math.PI * t)) : bw * .36 * (.12 + .88 * Math.sin(Math.PI / 2 * Math.min(1, t * 3.2)));
    const pts = 40, L1 = [], R1 = [];
    for (let i = 0; i <= pts; i++) {
      const t = i / pts, y = by + t * bh, cx0 = ctr(t);
      L1.push([cx0 - half(t), y]); R1.push([cx0 + half(t), y]);
    }
    const body = () => { g.beginPath(); g.moveTo(...L1[0]); for (const q of L1) g.lineTo(...q); for (const q of R1.slice().reverse()) g.lineTo(...q); g.closePath(); };
    g.save(); body(); g.clip();
    // overlapping scales: rounded lower edges showing, laid from the tail end up so each row tucks over the next,
    // following the body's curve and shrinking where it narrows
    const hi = mixHex(L.bgColor, '#ffffff', .55), lo = mixHex(L.bgColor, '#000000', .55), mid = mixHex(L.bgColor, '#000000', .18);
    g.fillStyle = mixHex(L.bgColor, '#000000', .7); g.fillRect(bx - 60, by, bw + 120, bh);
    const rows = [];
    for (let y = by - 30; y < by + bh + 30;) {
      const t = Math.max(0, Math.min(1, (y - by) / bh)), hw = half(t), r = Math.max(9, hw / 2.6);
      rows.push({ y, t, hw, r }); y += r * 1.05;
    }
    rows.reverse().forEach((rw, k) => {
      const { y, t, hw, r } = rw, cxr = ctr(t);
      const slope = (ctr(Math.min(1, t + .01)) - cxr) / (bh * .01), ang = -Math.atan(slope) * .6;
      const odd = (rows.length - k) % 2;
      for (let x = cxr - hw - r * 2 + (odd ? r : 0); x < cxr + hw + r * 2; x += r * 2) {
        g.save(); g.translate(x, y); g.rotate(ang);
        g.beginPath(); g.moveTo(-r, -r * 1.3); g.lineTo(-r, 0); g.arc(0, 0, r, Math.PI, 0, true); g.lineTo(r, -r * 1.3); g.closePath();
        const gr = g.createRadialGradient(0, -r * .7, r * .1, 0, -r * .2, r * 1.25);
        gr.addColorStop(0, lo); gr.addColorStop(.45, mid); gr.addColorStop(.8, L.bgColor); gr.addColorStop(1, hi);
        g.fillStyle = gr; g.fill();
        g.beginPath(); g.arc(0, 0, r, Math.PI * .98, Math.PI * .02, true); g.lineWidth = Math.max(1.5, r * .12); g.strokeStyle = 'rgba(12,10,8,.75)'; g.stroke();
        g.beginPath(); g.arc(0, -r * .08, r * .82, Math.PI * .85, Math.PI * .15, true); g.lineWidth = Math.max(1, r * .08); g.strokeStyle = 'rgba(255,255,250,.55)'; g.stroke();
        g.beginPath(); g.moveTo(0, -r * .6); g.lineTo(0, r * .7); g.lineWidth = Math.max(1, r * .06); g.strokeStyle = 'rgba(0,0,0,.18)'; g.stroke();
        g.restore();
      }
    });
    // round the body: shade both flanks
    for (let i = 0; i < pts; i += 1) {
      const [lx, y] = L1[i], [rx] = R1[i], gr = g.createLinearGradient(lx, 0, rx, 0);
      gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(.3, 'rgba(0,0,0,0)'); gr.addColorStop(.7, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.45)');
      g.fillStyle = gr; g.fillRect(lx, y, rx - lx, bh / pts + 1);
    }
    g.restore();
    body(); g.lineWidth = 3; g.strokeStyle = 'rgba(20,16,10,.7)'; g.stroke();
  }
  else if (L.bg === 'drip') { // a band of paint at the top that runs down in drips
    g.save(); g.fillStyle = hexA(L.bgColor, +L.bgOp || 1); const R = rng(Math.round(bx * 13 + bw + bh));
    const top = bh * .3; g.fillRect(bx, by, bw, top);
    for (let x = bx; x < bx + bw;) {
      const dw = 6 + R() * Math.min(40, bw * .3), len = top + R() * (bh - top) * (R() < .35 ? 1 : .45);
      g.beginPath(); g.moveTo(x, by + top - 2); g.lineTo(x, by + len - dw / 2); g.arc(x + dw / 2, by + len - dw / 2, dw / 2, Math.PI, 0, true); g.lineTo(x + dw, by + top - 2); g.closePath(); g.fill();
      x += dw + R() * 6 - 3;
    }
    for (let k = 0; k < 40; k++) { g.beginPath(); g.arc(bx + R() * bw * 1.4 - bw * .2, by + R() * bh, .8 + R() * 4, 0, 7); g.fill(); }
    g.restore();
  }
  else if (L.bg === 'raised' || L.bg === 'sunken') { // classic 3D edges: light top-left, dark bottom-right (or the other way round)
    // The Windows 95 edge is two one-pixel steps, and which colour goes where is not symmetric: raised is
    // hilight then light on the top and left, dkshadow then shadow on the bottom and right; sunken is the
    // same four colours with the shadow pairs moved to the top and left. The old code used #404040 for both
    // kinds of dark, so a sunken panel's outer shadow was nearly black and read as a drawn outline rather
    // than as depth. `bdW` is the step width — it is not used for anything else on these two kinds.
    const up = L.bg === 'raised';
    const a0 = up ? '#ffffff' : '#808080', a1 = up ? '#000000' : '#ffffff';
    const b0 = up ? '#dfdfdf' : '#000000', b1 = up ? '#808080' : '#dfdfdf';
    const w0 = Math.max(1, +L.bdW || 3);
    g.save(); g.fillStyle = hexA(L.bgColor || '#c0c0c0', +L.bgOp || 1); g.fillRect(bx, by, bw, bh);
    const edge = (a, b, t) => { g.fillStyle = a; g.fillRect(bx, by, bw, t); g.fillRect(bx, by, t, bh); g.fillStyle = b; g.fillRect(bx, by + bh - t, bw, t); g.fillRect(bx + bw - t, by, t, bh); };
    edge(a0, a1, w0); g.save(); g.translate(w0, w0); bw -= 2 * w0; bh -= 2 * w0; edge(b0, b1, w0); bw += 2 * w0; bh += 2 * w0; g.restore();
    g.restore();
  } else if (L.bg === 'titlebar') { // a window title bar: system menu box, title, minimise/maximise/close
    g.save(); const gr = g.createLinearGradient(bx, 0, bx + bw, 0); gr.addColorStop(0, '#000080'); gr.addColorStop(1, '#1084d0');
    g.fillStyle = gr; g.fillRect(bx, by, bw, bh);
    const s0 = bh - 14, y0 = by + 7;
    // One button, used for the system menu box at the left and the three window buttons at the right. A
    // Win95 button is a black 1px outline around a two-step bevel: white then the face colour on the top
    // and left, the face colour then near-black on the bottom and right.
    const btn = (x0, t) => {
      g.fillStyle = '#000000'; g.fillRect(x0 - t, y0 - t, s0 + 2 * t, s0 + 2 * t);
      g.fillStyle = '#c0c0c0'; g.fillRect(x0, y0, s0, s0);
      g.fillStyle = '#ffffff'; g.fillRect(x0, y0, s0, t); g.fillRect(x0, y0, t, s0);
      g.fillStyle = '#808080'; g.fillRect(x0, y0 + s0 - t, s0, t); g.fillRect(x0 + s0 - t, y0, t, s0);
    };
    const t = Math.max(2, Math.round(s0 / 12));
    btn(bx + 7, t);
    g.strokeStyle = '#000'; g.lineWidth = Math.max(2, s0 * .07); g.beginPath(); // the system box's bar
    g.moveTo(bx + 7 + s0 * .3, y0 + s0 * .5); g.lineTo(bx + 7 + s0 * .7, y0 + s0 * .5); g.stroke();
    // (noBtns: the card's mana cost is drawn as the window buttons instead, by a `winbtns` cost layer)
    if (!L.noBtns) [['min', bw - 3 * s0 - 18], ['max', bw - 2 * s0 - 14], ['x', bw - s0 - 6]].forEach(([k, xo]) => {
      const x0 = bx + xo; btn(x0, t);
      g.strokeStyle = '#000'; g.lineWidth = Math.max(2, s0 * .07); g.beginPath();
      if (k === 'min') { g.moveTo(x0 + s0 * .25, y0 + s0 * .68); g.lineTo(x0 + s0 * .62, y0 + s0 * .68); }
      else if (k === 'max') { g.rect(x0 + s0 * .22, y0 + s0 * .22, s0 * .56, s0 * .52); g.moveTo(x0 + s0 * .22, y0 + s0 * .3); g.lineTo(x0 + s0 * .78, y0 + s0 * .3); }
      else { g.moveTo(x0 + s0 * .27, y0 + s0 * .27); g.lineTo(x0 + s0 * .73, y0 + s0 * .73); g.moveTo(x0 + s0 * .73, y0 + s0 * .27); g.lineTo(x0 + s0 * .27, y0 + s0 * .73); }
      g.stroke();
    });
    g.restore();
  }
  else if (L.bg && L.bg.startsWith('vice-')) drawViceCityTemplate(g, L.bg.slice(5), L, o);
  else if (L.bg && L.bg.startsWith('sailor-')) drawSailorMoonTemplate(g, L.bg.slice(7), L, o, bx, by, bw, bh);
  else if (L.bg && L.bg.startsWith('classic-')) drawClassicTemplate(g, L.bg.slice(8), L, o, bx, by, bw, bh);
  else if (L.bg && L.bg.startsWith('gilded-')) drawGildedTemplate(g, L.bg.slice(7), L, o, bx, by, bw, bh);
  else if (L.bg && L.bg.startsWith('bless-')) drawBorderlessPanel(g, L.bg.slice(6), L, o, bx, by, bw, bh);
  else if (L.bg && L.bg.startsWith('riso-')) drawRisoTemplate(g, L.bg.slice(5), L, o, bx, by, bw, bh);
  else if (L.bg === 'modern-hdr') drawModernHeader(g, bx, by, bw, bh);
  else if (L.bg && L.bg.startsWith('vhs-')) drawVhsTemplate(g, L.bg.slice(4), L, o, bx, by, bw, bh);
  else if (L.bg === 'winbtn') { // a Windows push button: black outline around the same two-step bevel
    const t = Math.max(2, +L.bdW || 3);

    g.save(); g.fillStyle = '#000000'; g.fillRect(bx, by, bw, bh);
    const x0 = bx + t, y0 = by + t, w0 = bw - 2 * t, h0 = bh - 2 * t;
    g.fillStyle = hexA(L.bgColor || '#c0c0c0', +L.bgOp || 1); g.fillRect(x0, y0, w0, h0);
    g.fillStyle = '#ffffff'; g.fillRect(x0, y0, w0, t); g.fillRect(x0, y0, t, h0);
    g.fillStyle = '#808080'; g.fillRect(x0, y0 + h0 - t, w0, t); g.fillRect(x0 + w0 - t, y0, t, h0);
    g.restore();
  }
  else if (L.bg === 'knotpanel') { // a game menu panel: dark glass, a double line border and knotted corners
    g.save(); g.fillStyle = hexA(L.bgColor || '#2a2c30', +L.bgOp || .8); g.fillRect(bx, by, bw, bh);
    const c = L.bdColor || '#c9ccd0'; g.strokeStyle = c; g.lineWidth = 3; g.strokeRect(bx + 14, by + 14, bw - 28, bh - 28);
    g.lineWidth = 1.5; g.strokeStyle = hexA(c, .55); g.strokeRect(bx + 22, by + 22, bw - 44, bh - 44);
    for (const [cx0, cy0, sx, sy] of [[bx, by, 1, 1], [bx + bw, by, -1, 1], [bx, by + bh, 1, -1], [bx + bw, by + bh, -1, -1]]) {
      g.save(); g.translate(cx0, cy0); g.scale(sx, sy); g.strokeStyle = c; g.lineWidth = 3;
      g.strokeRect(4, 4, 46, 46); g.strokeRect(12, 12, 30, 30);
      g.beginPath(); g.moveTo(4, 27); g.lineTo(27, 27); g.lineTo(27, 4); g.moveTo(12, 34); g.lineTo(34, 34); g.lineTo(34, 12); g.stroke();
      g.fillStyle = hexA(L.bgColor || '#2a2c30', 1); g.fillRect(16, 16, 8, 8); g.restore();
    }
    g.restore();
  }
  else if (L.bg === 'rays') { // a sunburst: lines fanning out from the middle of the box
    g.save(); g.beginPath(); g.roundRect(bx, by, bw, bh, Math.min(+L.rad || 0, bw / 2, bh / 2));
    g.fillStyle = hexA(L.bgColor || '#ffffff', +L.bgOp || 1); g.fill(); g.clip();
    const cx0 = bx + bw / 2, cy0 = by + bh / 2, R0 = Math.hypot(bw, bh); g.strokeStyle = L.bdColor; g.lineWidth = 4;
    for (let k = 0; k < 72; k++) { const a = k / 72 * Math.PI * 2; g.beginPath(); g.moveTo(cx0 + Math.cos(a) * bh * .36, cy0 + Math.sin(a) * bh * .36); g.lineTo(cx0 + Math.cos(a) * R0, cy0 + Math.sin(a) * R0); g.stroke(); }
    g.restore();
    if (+L.bdW > 0) { g.beginPath(); g.roundRect(bx, by, bw, bh, Math.min(+L.rad || 0, bw / 2, bh / 2)); g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
  }
  else if (L.bg === 'linofill') { // a block of printed color with carved white gouges, like a linocut
    g.save(); g.beginPath(); g.roundRect(bx, by, bw, bh, Math.min(+L.rad || 0, bw / 2, bh / 2)); g.fillStyle = L.bgColor; g.fill(); g.clip();
    const R = rng(Math.round(bx + by * 3 + bw)); g.strokeStyle = '#fbfbf7'; g.lineCap = 'round';
    for (let k = 0; k < 90; k++) {
      const x0 = bx + R() * bw, y0 = by + R() * bh, len = 20 + R() * 90, a = R() * Math.PI * 2; g.lineWidth = 2 + R() * 7;
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + Math.cos(a + .6) * len * .6, y0 + Math.sin(a + .6) * len * .6, x0 + Math.cos(a) * len, y0 + Math.sin(a) * len); g.stroke();
    }
    g.globalAlpha = .25; for (let k = 0; k < 600; k++) { g.fillStyle = R() < .5 ? '#ffffff' : '#000000'; g.fillRect(bx + R() * bw, by + R() * bh, 2, 2); }
    g.restore();
  }
  else if (L.bg === 'bevel') { // a picture frame: light top and left, dark bottom and right, thin black lines
    const k = Math.min(+L.pad || 22, bw / 4, bh / 4), base = L.bgColor || '#cfcfd4';
    const face = (pts, col) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = col; g.fill(); };
    const x1 = bx + bw, y1 = by + bh;
    face([[bx, by], [x1, by], [x1 - k, by + k], [bx + k, by + k]], mixHex(base, '#ffffff', .6));
    face([[bx, by], [bx + k, by + k], [bx + k, y1 - k], [bx, y1]], mixHex(base, '#ffffff', .3));
    face([[x1, by], [x1, y1], [x1 - k, y1 - k], [x1 - k, by + k]], mixHex(base, '#000000', .25));
    face([[bx, y1], [bx + k, y1 - k], [x1 - k, y1 - k], [x1, y1]], mixHex(base, '#000000', .4));
    g.save(); g.lineWidth = 2; g.strokeStyle = L.bdColor || '#1a1a1e';
    g.strokeRect(bx, by, bw, bh); g.strokeRect(bx + k, by + k, bw - 2 * k, bh - 2 * k);
    for (const [ax, ay, cx2, cy2] of [[bx, by, bx + k, by + k], [x1, by, x1 - k, by + k], [bx, y1, bx + k, y1 - k], [x1, y1, x1 - k, y1 - k]]) { g.beginPath(); g.moveTo(ax, ay); g.lineTo(cx2, cy2); g.stroke(); }
    g.restore();
  }
  else if (L.bg === 'chamfer') { // cut top-left and bottom-right corners, a glowing edge
    const k = Math.min(+L.rad || 14, bw / 2, bh / 2);
    const path = () => { g.beginPath(); g.moveTo(bx + k, by); g.lineTo(bx + bw, by); g.lineTo(bx + bw, by + bh - k); g.lineTo(bx + bw - k, by + bh); g.lineTo(bx, by + bh); g.lineTo(bx, by + k); g.closePath(); };
    g.save(); path();
    if (+L.bgOp > 0) { g.fillStyle = hexA(L.bgColor, +L.bgOp); g.fill(); }
    if (+L.bdW > 0) {
      g.lineJoin = 'miter'; g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.shadowColor = L.bdColor; g.shadowBlur = 12; g.stroke();
      g.shadowBlur = 0; g.lineWidth = Math.max(1, +L.bdW * .35); g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke();
    }
    g.restore();
  }
  else if (L.bg === 'textvig') { // a dark oval vignette framing a text panel: clear in the middle, near-black at the edges and corners
    const cx = bx + bw / 2, cy = by + bh * .35, rx = bw / 2, ry = bh * .75;
    g.save(); g.beginPath(); g.rect(bx - 100, by, bw + 200, bh + 100); g.clip();
    g.translate(cx, cy); g.scale(1, ry / rx);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx * 1.08);
    gr.addColorStop(0, 'rgba(34,20,8,0)'); gr.addColorStop(.74, 'rgba(34,20,8,0)'); gr.addColorStop(.86, 'rgba(28,16,6,.5)'); gr.addColorStop(.95, 'rgba(18,10,4,.86)'); gr.addColorStop(1, 'rgba(10,6,2,.96)');
    g.fillStyle = gr; g.fillRect(-rx * 2, -rx * 2, rx * 4, rx * 4);
    g.restore();
  }
  else if (L.bg === 'shade') { // a dark fade that rises from the bottom of the box
    const [r0, g0, b0] = hex(L.bgColor), op = +L.bgOp || .9, gr = g.createLinearGradient(0, by, 0, by + bh);
    gr.addColorStop(0, `rgba(${r0},${g0},${b0},0)`); gr.addColorStop(.35, `rgba(${r0},${g0},${b0},${op * .7})`); gr.addColorStop(1, `rgba(${r0},${g0},${b0},${op})`);
    g.fillStyle = gr; g.fillRect(bx, by, bw, bh);
  }
  else if (L.bg === 'pxelbow' || L.bg === 'pxpill') { // 8-bit panel shapes: a bracket of thick bars, or a pill, with stepped pixel edges
    const sw = +L.sideW || 34, t = +L.barH || 16, R = Math.min(+L.rad || 30, bw / 2, bh / 2), r = Math.min(12, t);
    pixelShape(g, bx, by, bw, bh, hexA(L.bgColor || '#f7963a', +L.bgOp || 1), +L.px || 6, (q, w, h) => {
      if (L.flip) { q.translate(w, 0); q.scale(-1, 1); }
      if (L.bg === 'pxpill') { q.roundRect(0, 0, w, h, Math.min(w, h) / 2); return; }
      // "[": bars along the top and bottom, a thick side on the left, round outside corners, tight inside ones
      q.moveTo(R, 0); q.lineTo(w, 0); q.lineTo(w, t); q.lineTo(sw + r, t); q.arcTo(sw, t, sw, t + r, r);
      q.lineTo(sw, h - t - r); q.arcTo(sw, h - t, sw + r, h - t, r); q.lineTo(w, h - t); q.lineTo(w, h);
      q.lineTo(R, h); q.arcTo(0, h, 0, h - R, R); q.lineTo(0, R); q.arcTo(0, 0, R, 0, R); q.closePath();
    });
  }
  else if (L.bg === 'smile') { // a solid band whose top edge dips in the middle, for a P/T set into the dip
    const d = Math.min(bh * .6, 70);
    g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + bw / 2, by + 2 * d, bx + bw, by);
    g.lineTo(bx + bw, by + bh); g.lineTo(bx, by + bh); g.closePath();
    g.fillStyle = hexA(L.bgColor || '#000000', +L.bgOp || 1); g.fill();
  }
  else if (L.bg === 'compass') { // an eight-point compass rose in the box
    const cx0 = bx + bw / 2, cy0 = by + bh / 2, R0 = Math.min(bw, bh) / 2, ink = L.bdColor || '#3a2a14', fill = hexA(L.bgColor, Math.max(.3, +L.bgOp));
    g.save(); g.lineWidth = Math.max(1, R0 * .03); g.strokeStyle = ink;
    for (const rr of [R0 * .92, R0 * .78]) { g.beginPath(); g.arc(cx0, cy0, rr, 0, Math.PI * 2); g.stroke(); }
    for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, r1 = R0 * (i % 4 ? .86 : .82); g.beginPath(); g.moveTo(cx0 + Math.cos(a) * r1, cy0 + Math.sin(a) * r1); g.lineTo(cx0 + Math.cos(a) * R0 * .92, cy0 + Math.sin(a) * R0 * .92); g.stroke(); }
    const point = (a, len, wid, dark) => {
      for (const side of [-1, 1]) {
        g.beginPath(); g.moveTo(cx0, cy0); g.lineTo(cx0 + Math.cos(a) * len, cy0 + Math.sin(a) * len); g.lineTo(cx0 + Math.cos(a + side * Math.PI / 2) * wid, cy0 + Math.sin(a + side * Math.PI / 2) * wid); g.closePath();
        g.fillStyle = (side < 0) === dark ? ink : fill; g.fill(); g.stroke();
      }
    };
    for (let i = 0; i < 4; i++) point(Math.PI / 4 + i * Math.PI / 2, R0 * .55, R0 * .1, true);
    for (let i = 0; i < 4; i++) point(-Math.PI / 2 + i * Math.PI / 2, R0 * .9, R0 * .14, false);
    g.fillStyle = ink; g.font = `700 ${R0 * .2}px ${FONTS.cinzel.f}`; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillText('N', cx0, cy0 - R0 * .92);
    g.restore();
  }
  else if (L.bg === 'synth') { // a retro sunset: banded sun over a glowing grid floor
    g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
    const sky = g.createLinearGradient(0, by, 0, by + bh * .62);
    sky.addColorStop(0, '#12002b'); sky.addColorStop(.55, '#5a0f6e'); sky.addColorStop(1, '#ff4f8b');
    g.fillStyle = sky; g.fillRect(bx, by, bw, bh * .62);
    const hz = by + bh * .62, sr = bw * .3, sun = g.createLinearGradient(0, hz - sr * 1.6, 0, hz);
    sun.addColorStop(0, '#ffe14d'); sun.addColorStop(1, '#ff3f8e');
    g.save(); g.beginPath(); g.arc(bx + bw / 2, hz - sr * .25, sr, Math.PI, 0); g.closePath(); g.clip(); g.fillStyle = sun; g.fillRect(bx, hz - sr * 1.6, bw, sr * 1.6);
    g.fillStyle = '#5a0f6e'; for (let k = 0; k < 6; k++) { const yy = hz - sr * .25 - k * k * 4 - k * 6; g.fillRect(bx, yy - 2 - k, bw, 3 + k * .9); }
    g.restore();
    g.fillStyle = '#16002c'; g.fillRect(bx, hz, bw, bh - (hz - by));
    g.strokeStyle = 'rgba(255,63,210,.85)'; g.lineWidth = 2; g.shadowColor = '#ff3fd2'; g.shadowBlur = 8;
    for (let k = 1; k < 14; k++) { const yy = hz + (bh - (hz - by)) * Math.pow(k / 13, 2.2); g.beginPath(); g.moveTo(bx, yy); g.lineTo(bx + bw, yy); g.stroke(); }
    for (let k = -12; k <= 12; k++) { g.beginPath(); g.moveTo(bx + bw / 2 + k * 18, hz); g.lineTo(bx + bw / 2 + k * bw * .16, by + bh); g.stroke(); }
    g.restore();
  }
  else if (L.bg === 'breath') {
    const P = (u, v) => [bx + u * bw, by + v * bh];
    const shape = () => {
      g.beginPath(); g.moveTo(...P(.07, .52));
      g.bezierCurveTo(...P(.0, .48), ...P(-.01, .2), ...P(.03, .06));          // the flicked curl at the left
      g.bezierCurveTo(...P(.04, .2), ...P(.07, .24), ...P(.11, .2));
      g.bezierCurveTo(...P(.3, .02), ...P(.55, .12), ...P(.78, .03));          // top edge
      g.bezierCurveTo(...P(.92, -.02), ...P(.995, .12), ...P(.99, .42));       // over the shoulder
      g.bezierCurveTo(...P(.985, .7), ...P(.975, .88), ...P(.97, 1));          // the neck going down
      g.lineTo(...P(.885, 1));
      g.bezierCurveTo(...P(.89, .8), ...P(.9, .62), ...P(.84, .54));
      // lower edge: tongues of flame licking down and back
      g.bezierCurveTo(...P(.76, .5), ...P(.72, .58), ...P(.66, .8));
      g.bezierCurveTo(...P(.65, .62), ...P(.6, .56), ...P(.54, .6));
      g.bezierCurveTo(...P(.46, .64), ...P(.42, .74), ...P(.35, .92));
      g.bezierCurveTo(...P(.36, .72), ...P(.32, .64), ...P(.26, .66));
      g.bezierCurveTo(...P(.2, .68), ...P(.16, .74), ...P(.12, .86));
      g.bezierCurveTo(...P(.13, .7), ...P(.11, .58), ...P(.07, .52));
      g.closePath();
    };
    g.save();
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 16; g.shadowOffsetY = 6;
    shape(); g.fillStyle = L.bgColor; g.fill(); g.shadowColor = 'transparent';
    g.save(); shape(); g.clip();
    const gr = g.createLinearGradient(0, by, 0, by + bh * .7);
    gr.addColorStop(0, 'rgba(255,255,255,.45)'); gr.addColorStop(.6, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(80,72,60,.25)');
    g.fillStyle = gr; g.fillRect(bx - 20, by - 20, bw + 40, bh + 40);
    // smoky edges: the shape's own outline, stroked wide and soft inside it
    const edge = mixHex(L.bgColor, '#3a3428', .75);
    for (const [w0, a] of [[34, .12], [20, .16], [9, .22]]) { shape(); g.lineWidth = w0; g.strokeStyle = hexA(edge, a); g.stroke(); }
    // wisps along the flow
    g.strokeStyle = 'rgba(90,82,68,.22)'; g.lineWidth = 2;
    for (const [a1, b1, a2, b2, a3, b3] of [[.14, .3, .4, .2, .7, .16], [.2, .45, .45, .38, .62, .3], [.5, .48, .7, .4, .86, .32]]) {
      g.beginPath(); g.moveTo(...P(a1, b1)); g.quadraticCurveTo(...P(a2, b2), ...P(a3, b3)); g.stroke();
    }
    g.restore();
    shape(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(40,35,28,.55)'; g.stroke();
    g.restore();
  }
  else if (L.bg === 'scroll') { // an unrolling paper scroll: a curl on the left, a wavy lower edge, the end sweeping down on the right
    const P = (u, v) => [bx + u * bw, by + v * bh];
    const sheet = () => {
      g.beginPath(); g.moveTo(...P(.04, .2));
      g.bezierCurveTo(...P(.3, -.02), ...P(.6, .14), ...P(.86, .04));
      g.bezierCurveTo(...P(.95, .01), ...P(1, .2), ...P(.995, .5));
      g.bezierCurveTo(...P(.99, .8), ...P(.97, 1), ...P(.935, 1));
      g.bezierCurveTo(...P(.925, .82), ...P(.905, .64), ...P(.85, .62));
      g.bezierCurveTo(...P(.62, .6), ...P(.46, .86), ...P(.26, .74));
      g.bezierCurveTo(...P(.16, .68), ...P(.09, .82), ...P(.04, .8));
      g.closePath();
    };
    const paper = mixHex(L.bgColor, '#ffffff', .1), shade = mixHex(L.bgColor, '#6b5532', .45);
    g.save();
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14; g.shadowOffsetY = 6;
    sheet(); g.fillStyle = hexA(L.bgColor, Math.max(.6, +L.bgOp)); g.fill(); g.shadowColor = 'transparent';
    g.save(); sheet(); g.clip();
    const gr = g.createLinearGradient(0, by, 0, by + bh);
    gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(.45, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(110,80,40,.35)');
    g.fillStyle = gr; g.fillRect(bx, by, bw, bh);
    const R = rng(Math.round(bx * 13 + bw));
    for (let i = 0; i < 30; i++) { const x = bx + R() * bw, y = by + R() * bh, rad = 15 + R() * 50, rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, `rgba(140,105,55,${.05 + R() * .07})`); rg.addColorStop(1, 'rgba(140,105,55,0)'); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
    // the right end turns over: darker underside
    const ug = g.createLinearGradient(bx + bw * .86, 0, bx + bw, 0); ug.addColorStop(0, 'rgba(90,65,30,0)'); ug.addColorStop(1, 'rgba(90,65,30,.4)');
    g.fillStyle = ug; g.fillRect(bx + bw * .86, by + bh * .3, bw * .14, bh * .7);
    g.restore();
    sheet(); g.lineWidth = 2; g.strokeStyle = 'rgba(70,50,25,.8)'; g.stroke();
    // the rolled-up left end
    const [cx0, cy0] = P(.04, .5), rx = Math.max(14, bw * .035), ry = bh * .32;
    const rg = g.createLinearGradient(cx0 - rx, 0, cx0 + rx, 0); rg.addColorStop(0, shade); rg.addColorStop(.55, paper); rg.addColorStop(1, shade);
    g.beginPath(); g.ellipse(cx0, cy0, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = rg; g.fill(); g.stroke();
    g.beginPath(); g.ellipse(cx0 + rx * .1, cy0 + ry * .1, rx * .55, ry * .55, 0, -1.2, 3.6); g.lineWidth = 1.6; g.stroke();
    g.beginPath(); g.ellipse(cx0 + rx * .15, cy0 + ry * .15, rx * .22, ry * .25, 0, -1.2, 3.8); g.stroke();
    g.restore();
  }
  else if (L.bg === 'capsule') { // a printed-card bar: a shaded rim, a softly lit face, a highlight inside the rim and a shadow under it
    const rw = Math.max(3, +L.bdW || 5), R = Math.min(+L.rad || bh / 2, bh / 2, bw / 2), ri = Math.max(0, R - rw);
    g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 12; g.shadowOffsetY = 5;
    const rim = g.createLinearGradient(0, by, 0, by + bh);
    rim.addColorStop(0, mixHex(L.bdColor, '#ffffff', .3)); rim.addColorStop(.5, L.bdColor); rim.addColorStop(1, mixHex(L.bdColor, '#000000', .35));
    g.beginPath(); g.roundRect(bx, by, bw, bh, R); g.fillStyle = rim; g.fill(); g.restore();
    const fy = by + rw, fh = bh - 2 * rw, face = g.createLinearGradient(0, fy, 0, fy + fh);
    face.addColorStop(0, mixHex(L.bgColor, '#ffffff', .6)); face.addColorStop(.45, mixHex(L.bgColor, '#ffffff', .2));
    face.addColorStop(1, mixHex(L.bgColor, '#000000', .14));
    g.beginPath(); g.roundRect(bx + rw, fy, bw - 2 * rw, fh, ri); g.fillStyle = face; g.fill();
    g.save(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(255,255,255,.75)';
    g.beginPath(); g.roundRect(bx + rw + 1.5, fy + 1.5, bw - 2 * rw - 3, fh - 3, Math.max(0, ri - 1.5)); g.stroke();
    g.lineWidth = 1.2; g.strokeStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.roundRect(bx + rw, fy, bw - 2 * rw, fh, ri); g.stroke(); g.restore();
  }
  else if (L.bg === 'glove') drawGlove(g, bx, by, bw, bh);
  else if (L.bg === 'octrings') drawOctRings(g, L, bx, by, bw, bh);
  else if (L.bg === 'consolegrid') drawConsoleGrid(g, L, bx, by, bw, bh);
  else if (L.bg === 'gauges') drawGauges(g, L, o, bx, by, bw, bh);
  else if (L.bg === 'hazard') drawHazardFrame(g, L, bx, by, bw, bh);
  else if (L.bg === 'shadetop') drawShadeTop(g, L, bx, by, bw, bh);
  else if (L.bg === 'arenaframe') drawArenaFrame(g, o);
  else if (L.bg === 'arenahex') drawArenaHex(g, o, bx, by, bw, bh);
  else if (L.bg === 'arenapill') drawArenaPill(g, L, bx, by, bw, bh);
  else if (L.bg === 'arenatab') drawArenaTab(g, bx, by, bw, bh);
  else if (L.bg === 'arenaorbs') drawArenaOrbs(g, o, bx, by, bw, bh);
  else if (L.bg === 'dragonframe') drawDragonFrame(g, L.bgColor);
  else if (L.bg === 'dragonfire') drawDragonFire(g, bx, by, bw, bh, L.bgColor);
  else if (L.bg === 'regalplaque') drawRegalPlaque(g, L, bx, by, bw, bh);
  else if (L.bg === 'kintsugi') drawKintsugi(g, L, bx, by, bw, bh, GLAZE[cardColor(o)] || GLAZE.C, [...String(o.name || 'card')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7));
  else if (L.bg === 'kintsugicross') drawKintsugiCross(g, bx, by, bw, bh, [...String(o.name || 'card')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7));
  else if (L.bg === 'charwood') drawCharWood(g, L, bx, by, bw, bh);
  else if (L.bg === 'burntplank') drawBurntPlank(g, L, bx, by, bw, bh);
  else if (L.bg === 'irezumi') drawIrezumi(g, L, bx, by, bw, bh, petalTint(o));
  else if (L.bg === 'sakura') drawSakuraRing(g, bx, by, bw, bh, petalTint(o));
  else if (L.bg === 'hanko') drawHanko(g, L, bx, by, bw, bh);
  else if (L.bg === 'menublue' || L.bg === 'menuslate' || L.bg === 'menuround') drawMenuWin(g, L, bx, by, bw, bh);
  else if (L.bg === 'plaque') { // a dark bar with pointed ends and a light double rim
    const k = Math.min(bh / 2, 26), path = (i) => {
      g.beginPath(); g.moveTo(bx + i, by + bh / 2); g.lineTo(bx + k + i, by + i); g.lineTo(bx + bw - k - i, by + i); g.lineTo(bx + bw - i, by + bh / 2);
      g.lineTo(bx + bw - k - i, by + bh - i); g.lineTo(bx + k + i, by + bh - i); g.closePath();
    };
    g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
    path(0); const gr = g.createLinearGradient(0, by, 0, by + bh); gr.addColorStop(0, mixHex(L.bgColor, '#ffffff', .12)); gr.addColorStop(1, mixHex(L.bgColor, '#000000', .3));
    g.fillStyle = gr; g.fill(); g.shadowColor = 'transparent';
    g.lineJoin = 'miter'; g.lineWidth = +L.bdW || 4; g.strokeStyle = L.bdColor; g.stroke();
    path(8); g.lineWidth = 1.5; g.stroke();
    g.restore();
  }
  else if (L.bg === 'balloon') { // a comic speech balloon with its tail down to the left
    const cx0 = bx + bw / 2, cy0 = by + bh / 2, rx = bw / 2 * 1.1, ry = bh / 2 * 1.22;
    const tail = () => { g.beginPath(); g.moveTo(cx0 - rx * .35, cy0 + ry * .75); g.lineTo(cx0 - rx * .75, cy0 + ry * 1.55); g.lineTo(cx0 - rx * .02, cy0 + ry * .9); g.closePath(); };
    g.save(); g.fillStyle = hexA(L.bgColor, Math.max(.6, +L.bgOp)); g.strokeStyle = L.bdColor; g.lineWidth = +L.bdW || 3; g.lineJoin = 'round';
    tail(); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(cx0, cy0, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.save(); g.translate(cx0 - rx * .35, cy0 + ry * .8); g.scale(.82, .82); g.translate(-(cx0 - rx * .35), -(cy0 + ry * .8)); tail(); g.fill(); g.restore();
    g.restore();
  }
  else if (L.bg === 'mist') { // parchment that fades up into the art with a soft, cloudy top edge
    const fade = Math.min(110, bh * .4), [r0, g0, b0] = hex(L.bgColor), op = +L.bgOp || 1;
    const col = a => `rgba(${r0},${g0},${b0},${a})`;
    g.save(); g.beginPath(); g.rect(bx - 40, by - fade, bw + 80, bh + fade + 40); g.clip();
    const gr = g.createLinearGradient(0, by - fade * .4, 0, by + fade * .6);
    gr.addColorStop(0, col(0)); gr.addColorStop(1, col(op));
    g.fillStyle = gr; g.fillRect(bx - 40, by - fade * .4, bw + 80, fade);
    g.fillStyle = col(op); g.fillRect(bx - 40, by + fade * .6 - 1, bw + 80, bh + 40);
    const R = rng(Math.round(bx * 31 + by * 17 + bw));
    for (let i = 0; i < 22; i++) { // cloudy puffs along the edge
      const x = bx + R() * bw, y = by - fade * .2 + R() * fade * .6, rad = 30 + R() * 50, rg = g.createRadialGradient(x, y, 0, x, y, rad);
      rg.addColorStop(0, col(op * .55)); rg.addColorStop(1, col(0)); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 30; i++) { // mottling
      const x = bx + R() * bw, y = by + fade * .5 + R() * bh, rad = 20 + R() * 70, rg = g.createRadialGradient(x, y, 0, x, y, rad);
      rg.addColorStop(0, `rgba(140,110,60,${.04 + R() * .05})`); rg.addColorStop(1, 'rgba(140,110,60,0)'); g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    if (L.vig) { // darker toward the corners and sides, like an old page under a lamp
      const vx = bx + bw / 2, vy = by + bh * .4, rv = g.createRadialGradient(vx, vy, bw * .28, vx, vy, Math.hypot(bw / 2, bh * .62));
      rv.addColorStop(0, 'rgba(60,40,20,0)'); rv.addColorStop(.65, 'rgba(60,40,20,.1)'); rv.addColorStop(1, 'rgba(36,22,10,.62)');
      g.fillStyle = rv; g.fillRect(bx - 40, by + fade * .6 - 1, bw + 80, bh + 40);
    }
    g.restore();
  }
  else if (L.bg === 'parchment') { // old paper: mottled, darker toward the edges
    g.save(); g.beginPath(); g.roundRect(bx, by, bw, bh, Math.min(+L.rad || 0, bw / 2, bh / 2));
    g.fillStyle = hexA(L.bgColor, +L.bgOp); g.fill(); g.clip();
    const R = rng(Math.round(bx * 31 + by * 17 + bw));
    for (let i = 0; i < 40; i++) {
      const x = bx + R() * bw, y = by + R() * bh, rad = 20 + R() * 70, gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, `rgba(140,110,60,${.04 + R() * .06})`); gr.addColorStop(1, 'rgba(140,110,60,0)');
      g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    const eg = g.createRadialGradient(bx + bw / 2, by + bh / 2, Math.min(bw, bh) * .35, bx + bw / 2, by + bh / 2, Math.max(bw, bh) * .75);
    eg.addColorStop(0, 'rgba(120,85,40,0)'); eg.addColorStop(1, 'rgba(120,85,40,.35)'); g.fillStyle = eg; g.fillRect(bx, by, bw, bh);
    g.restore();
    if (+L.bdW > 0) { g.beginPath(); g.roundRect(bx, by, bw, bh, Math.min(+L.rad || 0, bw / 2, bh / 2)); g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
  }
  else if (L.bg === 'pinstripe') { // a solid panel with thin lighter stripes
    g.save(); g.beginPath(); g.roundRect(bx, by, bw, bh, Math.min(+L.rad || 0, bw / 2, bh / 2)); g.clip();
    g.fillStyle = hexA(L.bgColor, +L.bgOp); g.fillRect(bx, by, bw, bh);
    g.fillStyle = mixHex(L.bgColor, '#ffffff', .28);
    for (let y = by + 10; y < by + bh; y += 17) g.fillRect(bx, y, bw, 4);
    g.restore();
    if (+L.bdW > 0) { g.beginPath(); g.roundRect(bx, by, bw, bh, Math.min(+L.rad || 0, bw / 2, bh / 2)); g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
  }
  else if (L.bg === 'bands') { // stacked stripes: the background color and three neighbouring hues
    const n = 4;
    for (let i = 0; i < n; i++) { g.fillStyle = hueShift(L.bgColor, i * 22); g.fillRect(bx, by + (bh / n) * i, bw, bh / n + .6); }
  }
  else if (L.bg === 'burst') {
    const cx0 = bx + bw / 2, cy0 = by + bh / 2, ro = Math.max(bw, bh) / 2 * 1.22, sy = Math.min(1, (bh + 40) / bw * 1.1), spikes = 18;
    g.save(); g.beginPath();
    for (let i = 0; i < spikes * 2; i++) { const a = (i / (spikes * 2)) * Math.PI * 2, r = i % 2 ? ro * .8 : ro; g[i ? 'lineTo' : 'moveTo'](cx0 + Math.cos(a) * r, cy0 + Math.sin(a) * r * Math.max(.6, sy)); }
    g.closePath(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 6; g.shadowOffsetY = 3;
    g.fillStyle = hexA(L.bgColor, Math.max(.6, +L.bgOp)); g.fill(); g.shadowColor = 'transparent';
    if (+L.bdW > 0) { g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
    g.restore();
  }
  if (L.effect === 'shadow') {
    const k = +L.effSize || 1;
    g.shadowColor = hexA(L.effColor, .85); g.shadowBlur = size * .14 * k; g.shadowOffsetY = size * .04 * k;
  }
  paintAll(bx, by);
  g.restore();
  curFam = prev.fam; curLH = prev.lh; curPip = prev.pip; curKw = null;
  return { id: L.id, x: bx, y: by, w: bw, h: bh, cx, cy, rot, resizeW: kind === 'rich', resizeH: kind !== 'cost' };
}
// ---------- Irezumi (Japanese tattoo) pieces ----------
// The black background of a tattoo sheet: a charcoal field with a scalloped edge, filled with grey clouds that
// have a cream halo and a curl, and a few curved wind bars. The art window is drawn over its middle.
function tatCloud(g, cx, cy, s) {
  const bumps = [[-.62, .12, .42], [-.18, -.2, .58], [.42, -.06, .5], [.86, .2, .34], [.08, .26, .5]];
  const each = fn => bumps.forEach(([dx, dy, r]) => { g.beginPath(); g.arc(cx + dx * s, cy + dy * s, r * s, 0, Math.PI * 2); fn(); });
  g.save();
  g.strokeStyle = '#efe4cc'; g.lineWidth = Math.max(4, s * .07); each(() => g.stroke()); // the cream halo
  const body = g.createLinearGradient(0, cy - s * .8, 0, cy + s * .8);
  body.addColorStop(0, '#9a9aa0'); body.addColorStop(.55, '#5b5b62'); body.addColorStop(1, '#232327');
  g.fillStyle = body; each(() => g.fill());
  g.strokeStyle = '#efe4cc'; g.lineWidth = Math.max(2.5, s * .04); g.lineCap = 'round'; // the curl in the biggest bump
  g.beginPath(); g.arc(cx - .18 * s, cy - .2 * s, .32 * s, Math.PI * .9, Math.PI * 2.1); g.stroke();
  g.beginPath(); g.arc(cx - .1 * s, cy - .22 * s, .14 * s, Math.PI * 1.1, Math.PI * 2.3); g.stroke();
  g.restore();
}
// Petal colours by card colour, saturated like tattoo ink: white is pearl, multicolour gold, artifacts silver.
const PETAL = { W: '#c3cad6', U: '#2f7fd6', B: '#8a57c4', R: '#e0452a', G: '#3f9a4a', M: '#e8b631', A: '#a9b3bf', L: '#c98a3c', C: '#9aa3ad' };
const petalTint = o => PETAL[cardColor(o)] || PETAL.C;
// The tattoo's black background over the whole box: sweeping bands of dark wind and water, each with a cream line
// along its outer edge, grey clouds with cream halos, and a few blossoms in the gaps. The art window goes on top.
function drawIrezumi(g, L, bx, by, bw, bh, tip) {
  const ink = L.bgColor || '#1d1d21', band = 40;
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.fillStyle = ink; g.fill(); g.clip();
  g.lineCap = 'round';
  for (const [fx, fy, fr, a0, a1] of [[-.1, .16, .26, -.7, 1.4], [1.1, .42, .3, 2.1, 4], [.22, 1.06, .24, 3.5, 5.7], [.96, .98, .2, 3.2, 4.9], [.52, -.06, .28, .25, 2.9], [-.06, .74, .18, -1.3, 1.2]]) {
    const cx = bx + bw * fx, cy = by + bh * fy;
    for (let k = 0; k < 3; k++) {
      const r = bw * fr + k * band;
      const shade = g.createRadialGradient(cx, cy, r - band / 2, cx, cy, r + band / 2);
      shade.addColorStop(0, '#1d1d21'); shade.addColorStop(.75, '#45454c'); shade.addColorStop(1, '#5a5a62');
      g.strokeStyle = shade; g.lineWidth = band - 8; g.beginPath(); g.arc(cx, cy, r, a0, a1); g.stroke();
      g.strokeStyle = 'rgba(239,228,204,.85)'; g.lineWidth = 3.5; g.beginPath(); g.arc(cx, cy, r + band / 2 - 4, a0, a1); g.stroke();
    }
  }
  for (const [fx, fy, fs] of [[.1, .1, 72], [.9, .07, 64], [.04, .58, 58], [.97, .55, 64], [.1, .93, 70], [.88, .9, 60]]) tatCloud(g, bx + bw * fx, by + bh * fy, fs);
  for (const [fx, fy, r, rot] of [[.07, .33, 34, .3], [.94, .3, 32, 1.1], [.93, .7, 30, .7], [.06, .76, 30, 1.4]]) {
    if (tip === PETAL.B) { if (st.orn) drawOrnament(g, bx + bw * fx, by + bh * fy, r, (rot - .8) * .2); else if (fx > .5) hannya(g, bx + bw * fx, by + bh * fy, r * 1.3, (rot - .8) * .2); continue; }
    tatLeaf(g, bx + bw * fx, by + bh * fy, r * 1.3, rot + 2.4); sakura(g, bx + bw * fx, by + bh * fy, r, rot, tip);
  }
  g.restore();
}
// A cherry blossom in tattoo flash style: five notched petals, the card's colour (tip) at the tips fading to cream at the heart,
// heavy black outline, a yellow centre with stamens.
function sakura(g, cx, cy, r, rot, tip = PETAL.R) {
  g.save(); g.translate(cx, cy); g.rotate(rot); g.lineJoin = 'round';
  g.beginPath();
  for (let k = 0; k < 5; k++) {
    const a = k * Math.PI * 2 / 5 - Math.PI / 2, p = (ang, d) => [Math.cos(ang) * d * r, Math.sin(ang) * d * r];
    g.moveTo(0, 0); g.bezierCurveTo(...p(a - .7, .5), ...p(a - .56, 1.04), ...p(a - .17, 1.02));
    g.lineTo(...p(a, .82)); g.lineTo(...p(a + .17, 1.02)); g.bezierCurveTo(...p(a + .56, 1.04), ...p(a + .7, .5), 0, 0);
  }
  const petal = g.createRadialGradient(0, 0, r * .12, 0, 0, r);
  const heart = tip === PETAL.W ? '#ffffff' : '#f7ecd4';
  petal.addColorStop(0, heart); petal.addColorStop(.42, heart); petal.addColorStop(.62, mixHex(tip, '#ffffff', .15)); petal.addColorStop(1, mixHex(tip, '#000000', .08));
  g.fillStyle = petal; g.fill(); g.strokeStyle = '#141414'; g.lineWidth = Math.max(2, r * .07); g.stroke();
  g.lineWidth = Math.max(1, r * .03); g.lineCap = 'round';
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r * .34, Math.sin(a) * r * .34); g.stroke(); g.beginPath(); g.arc(Math.cos(a) * r * .36, Math.sin(a) * r * .36, r * .035, 0, 7); g.fillStyle = '#141414'; g.fill(); }
  g.beginPath(); g.arc(0, 0, r * .16, 0, 7); g.fillStyle = '#f2b233'; g.fill(); g.lineWidth = Math.max(1.5, r * .045); g.stroke();
  g.restore();
}
// ---------- Dragon frame (Scales & scroll) ----------
// Two scaled bodies that hug the card's sides and run off its edges, as on the dragon-scale showcase frames:
// one rising up the left side and curving back out, one coming down from the name scroll's neck on the right
// and sweeping out at the bottom. Each is listed tail first, in card units, with its half-width at each point.
const DRAGON_BODIES = [
  { pts: [[-70, 1100], [10, 950], [35, 800], [30, 650], [5, 500], [-30, 380], [-100, 290]], w: [72, 66, 58, 52, 44, 36, 28] },
  { pts: [[830, 1100], [745, 950], [715, 800], [720, 640], [700, 480], [680, 330], [690, 220], [694, 140]], w: [80, 70, 62, 58, 54, 48, 40, 32] },
];
// Samples along a Catmull-Rom curve through pts: position, unit tangent (tail to head), half-width, arc length.
function bodySamples(pts, ws, n) {
  const S = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = j => .5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
      S.push({ x: f(0), y: f(1), hw: ws[i] + (ws[i + 1] - ws[i]) * t });
    }
  }
  const e = pts[pts.length - 1]; S.push({ x: e[0], y: e[1], hw: ws[ws.length - 1] });
  let len = 0;
  S.forEach((p, i) => {
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    p.tx = (b.x - a.x) / d; p.ty = (b.y - a.y) / d;
    if (i) len += Math.hypot(p.x - S[i - 1].x, p.y - S[i - 1].y); p.s = len;
  });
  return S;
}
// Title card / Monitor / Alert: three frames in a late-90s anime look. Octagon rings, a console grid,
// telemetry gauges and a hazard-stripe border are drawn here; the rest is ordinary layers.
function drawOctRings(g, L, bx, by, bw, bh) { // concentric octagons fading outward
  const cx = bx + bw / 2, cy = by + bh / 2, n = 9, step = Math.min(bw, bh) / 2 / n;
  g.save(); g.strokeStyle = L.bgColor; g.lineJoin = 'miter';
  for (let i = 0; i < n; i++) {
    const r = step * (i + 1); g.globalAlpha = (+L.bgOp || .6) * (1 - i / n); g.lineWidth = Math.max(1.5, 6 - i * .45);
    g.beginPath(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.closePath(); g.stroke();
  }
  g.restore();
}
function drawConsoleGrid(g, L, bx, by, bw, bh) { // a faint grid with scanlines over it
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
  g.strokeStyle = hexA(L.bgColor, .35); g.lineWidth = 1;
  for (let x = bx; x <= bx + bw; x += 75) { g.beginPath(); g.moveTo(x, by); g.lineTo(x, by + bh); g.stroke(); }
  for (let y = by; y <= by + bh; y += 75) { g.beginPath(); g.moveTo(bx, y); g.lineTo(bx + bw, y); g.stroke(); }
  g.fillStyle = 'rgba(0,0,0,.16)'; for (let y = by; y < by + bh; y += 4) g.fillRect(bx, y + 3, bw, 1);
  g.restore();
}
function drawGauges(g, L, o, bx, by, bw, bh) { // four labelled telemetry bars; the readings come from the card's name
  const labels = ['SYNC', 'FIELD', 'POWER', 'LINK'], seed = seedOf(String(o.name || 'card')), rowH = bh / labels.length;
  g.save(); g.font = `700 ${Math.round(rowH * .32)}px "IBM Plex Sans", system-ui, sans-serif`; g.textBaseline = 'top'; g.shadowColor = '#000';
  labels.forEach((lab, i) => {
    const v = 35 + ((seed >>> (i * 5)) % 60), y = by + i * rowH;
    g.fillStyle = L.bgColor; g.fillText(`${lab} ${v}.${(seed >>> (i * 3)) % 10}%`, bx, y);
    g.shadowColor = L.bgColor; g.shadowBlur = 6; g.fillRect(bx, y + rowH * .42, bw * v / 100, rowH * .2); g.shadowBlur = 0;
  });
  g.restore();
}
function drawHazardFrame(g, L, bx, by, bw, bh) { // a diagonal hazard-stripe border, L.pad wide
  const t = +L.pad || 26, s = t * .7;
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.rect(bx + t, by + t, bw - 2 * t, bh - 2 * t); g.clip('evenodd');
  g.fillStyle = L.bdColor; g.fillRect(bx, by, bw, bh);
  g.fillStyle = L.bgColor;
  for (let d = -bh; d < bw + bh; d += s * 2) { g.beginPath(); g.moveTo(bx + d, by); g.lineTo(bx + d + s, by); g.lineTo(bx + d + s - bh, by + bh); g.lineTo(bx + d - bh, by + bh); g.closePath(); g.fill(); }
  g.restore();
}
function drawShadeTop(g, L, bx, by, bw, bh) { // a dark fade that falls from the top of the box
  const [r0, g0, b0] = hex(L.bgColor), op = +L.bgOp || .9, gr = g.createLinearGradient(0, by, 0, by + bh);
  gr.addColorStop(0, `rgba(${r0},${g0},${b0},${op})`); gr.addColorStop(.55, `rgba(${r0},${g0},${b0},${op * .7})`); gr.addColorStop(1, `rgba(${r0},${g0},${b0},0)`);
  g.fillStyle = gr; g.fillRect(bx, by, bw, bh);
}
// Arena: an anime trading-card look. A coloured border with a honeycomb, gold lines and corner rings,
// a gold hexagon for the mana value, a black type pill, a red type tab and glossy mana orbs.
const ARENA = { W: ['#e9b62c', '#7a5208', '#fff0a8'], U: ['#119fb7', '#083f52', '#86f0fb'], B: ['#5b2d91', '#1f0b3d', '#c49cf0'],
  R: ['#d41f27', '#650a0e', '#ff8576'], G: ['#2c9a45', '#0f421b', '#97eaa3'], M: ['#5d2f96', '#1c0c36', '#9ef06a'],
  A: ['#7d8795', '#262c35', '#dfe6ee'], L: ['#8a6a3e', '#3a2a14', '#e8d2a8'], C: ['#7d8795', '#262c35', '#dfe6ee'] };
const ARENA_ORB = { W: ['#fffbe0', '#e5c85a', 'WHITE'], U: ['#c6f2ff', '#1386c9', 'BLUE'], B: ['#9c8fb0', '#2b1d3d', 'BLACK'],
  R: ['#ffb3a0', '#d1201f', 'RED'], G: ['#bdf5c2', '#1f8a3a', 'GREEN'], C: ['#f0f0f0', '#8a8f96', 'COLORLESS'] };
function arenaColors(o) { // the card's colours in WUBRG order; lands by the mana they make
  const pips = new Set([...(o.cost || '').matchAll(/\{([^}]+)\}/g)].flatMap(m => m[1].toUpperCase().split('/')));
  let cols = ['W', 'U', 'B', 'R', 'G'].filter(c => pips.has(c));
  if (!cols.length && /(^|[^a-z])land([^a-z]|$)/i.test(o.type || '')) {
    if (/any color/i.test(o.rules || '')) cols = ['W', 'U', 'B', 'R', 'G'];
    else {
      const BASIC = { Plains: 'W', Island: 'U', Swamp: 'B', Mountain: 'R', Forest: 'G' }, words = (o.type || '').split(/[^A-Za-z]+/);
      const made = new Set([...(o.rules || '').matchAll(/\{([WUBRG])\}/g)].map(m => m[1]));
      for (const [t, c] of Object.entries(BASIC)) if (words.includes(t)) made.add(c);
      cols = ['W', 'U', 'B', 'R', 'G'].filter(c => made.has(c));
    }
  }
  return cols;
}
function drawArenaFrame(g, o) {
  const [main, dark, light] = ARENA[cardColor(o)] || ARENA.C, cols = arenaColors(o);
  const ring = () => { g.beginPath(); g.rect(-40, -40, 830, 1130); g.rect(26, 26, 698, 998); };
  const fill = g.createLinearGradient(0, 0, 750, 1050);
  if (cols.length > 1) cols.forEach((c, i) => fill.addColorStop(i / (cols.length - 1), ARENA[c][0]));
  else { fill.addColorStop(0, light); fill.addColorStop(.25, main); fill.addColorStop(.7, main); fill.addColorStop(1, dark); }
  g.save(); ring(); g.fillStyle = fill; g.fill('evenodd'); g.clip('evenodd');
  g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1.2; // honeycomb
  for (let y = -40; y < 1090; y += 40) for (let x = -40; x < 790; x += 46) {
    const cx = x + ((Math.round((y + 40) / 40) % 2) ? 23 : 0);
    g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; g.lineTo(cx + 13 * Math.cos(a), y + 13 * Math.sin(a)); } g.closePath(); g.stroke();
  }
  if (cols.length > 1) { g.fillStyle = 'rgba(40,16,70,.3)'; g.fillRect(-40, -40, 830, 1130); }
  g.restore();
  const gold = g.createLinearGradient(0, 0, 0, 1050);
  gold.addColorStop(0, '#fff6c2'); gold.addColorStop(.35, '#f2c94c'); gold.addColorStop(.6, '#b9861b'); gold.addColorStop(1, '#ffe38a');
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = gold; g.lineWidth = 4; g.strokeRect(25, 25, 700, 1000);
  g.globalAlpha = .7; g.strokeStyle = light; g.lineWidth = 1.6; g.strokeRect(11, 11, 728, 1028); g.globalAlpha = 1;
  g.strokeStyle = gold; g.lineWidth = 2.6; g.fillStyle = gold;
  const path = d => { g.beginPath(); d(); g.stroke(); };
  path(() => { g.moveTo(18, 120); g.lineTo(18, 230); g.lineTo(32, 252); g.lineTo(18, 274); g.lineTo(18, 880); });
  path(() => { g.moveTo(732, 120); g.lineTo(732, 230); g.lineTo(718, 252); g.lineTo(732, 274); g.lineTo(732, 880); });
  for (const s of [1, -1]) { const x0 = s > 0 ? 32 : 718; g.beginPath(); g.moveTo(x0, 252); g.lineTo(x0 + 20 * s, 238); g.lineTo(x0 + 20 * s, 266); g.closePath(); g.fill(); }
  path(() => { g.moveTo(60, 22); g.lineTo(100, 60); g.lineTo(220, 60); g.lineTo(250, 38); g.moveTo(690, 22); g.lineTo(650, 60); g.lineTo(530, 60); g.lineTo(500, 38); });
  g.lineWidth = 3; path(() => { g.moveTo(330, 4); g.lineTo(375, 40); g.lineTo(420, 4); });
  g.lineWidth = 2; path(() => { g.moveTo(350, 4); g.lineTo(375, 24); g.lineTo(400, 4); });
  g.lineWidth = 2.6; path(() => { g.moveTo(18, 950); g.lineTo(44, 972); g.lineTo(44, 1028); g.moveTo(732, 950); g.lineTo(706, 972); g.lineTo(706, 1028); });
  g.lineWidth = 3; path(() => g.arc(688, 62, 30, 0, Math.PI * 2)); g.lineWidth = 1.8; path(() => g.arc(688, 62, 20, 0, Math.PI * 2));
  g.beginPath(); g.arc(688, 62, 6, 0, Math.PI * 2); g.fill();
  g.lineWidth = 2.4; path(() => { g.moveTo(688, 22); g.lineTo(688, 8); g.moveTo(688, 102); g.lineTo(688, 116); g.moveTo(648, 62); g.lineTo(634, 62); g.moveTo(728, 62); g.lineTo(742, 62); });
  g.beginPath(); g.moveTo(375, 38); g.lineTo(384, 47); g.lineTo(375, 56); g.lineTo(366, 47); g.closePath(); g.fill();
  g.restore();
}
function drawArenaHex(g, o, bx, by, bw, bh) { // the mana value in a gold hexagon, with the colour named above; lands get a LAND tag
  const cols = arenaColors(o), land = /(^|[^a-z])land([^a-z]|$)/i.test(o.type || '') && !(o.cost || '').trim();
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (land) {
    g.beginPath(); g.roundRect(bx, by + 8, bw + 30, 56, 10); g.fillStyle = '#0a0a0a'; g.fill();
    g.lineWidth = 3; g.strokeStyle = '#e8e2d0'; g.stroke();
    g.font = '800 30px "Rubik", system-ui, sans-serif'; g.fillStyle = '#ffffff'; g.fillText('LAND', bx + (bw + 30) / 2, by + 38);
    g.restore(); return;
  }
  const s = Math.min(bw / 104, bh / 116), cx = bx + bw / 2, cy = by + bh / 2 + 4 * s;
  const hexPath = r => { g.beginPath(); for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + k * Math.PI / 3; g.lineTo(cx + r * Math.cos(a), cy + r * 1.08 * Math.sin(a)); } g.closePath(); };
  const gold = g.createLinearGradient(0, cy - 54 * s, 0, cy + 54 * s);
  gold.addColorStop(0, '#fff6c2'); gold.addColorStop(.5, '#e2b23a'); gold.addColorStop(1, '#8a5f0c');
  hexPath(50 * s); g.fillStyle = gold; g.fill(); g.lineWidth = 3 * s; g.strokeStyle = '#2a1a00'; g.stroke();
  const inner = g.createLinearGradient(cx - 30 * s, cy - 30 * s, cx + 30 * s, cy + 30 * s);
  const ic = cols.length ? cols : ['C'];
  ic.forEach((c, i) => inner.addColorStop(ic.length > 1 ? i / (ic.length - 1) : 0, (ARENA[c] || ARENA.C)[0])); if (ic.length === 1) inner.addColorStop(1, (ARENA[ic[0]] || ARENA.C)[0]);
  hexPath(34 * s); g.fillStyle = inner; g.fill();
  const label = !cols.length ? 'COLORLESS' : cols.length > 2 ? 'MULTICOLOR' : cols.map(c => ARENA_ORB[c][2]).join('·');
  g.font = `900 ${12 * s}px "Rubik", system-ui, sans-serif`;
  const lw = g.measureText(label).width + 14 * s, lg = g.createLinearGradient(0, by - 4 * s, 0, by + 14 * s);
  lg.addColorStop(0, '#fff6c2'); lg.addColorStop(1, '#e2b23a');
  g.beginPath(); g.roundRect(cx - lw / 2, by - 6 * s, lw, 20 * s, 8 * s); g.fillStyle = lg; g.fill(); g.lineWidth = 2 * s; g.strokeStyle = '#2a1a00'; g.stroke();
  g.fillStyle = '#3a2600'; g.fillText(label, cx, by + 4.5 * s);
  g.font = `800 ${64 * s}px "Rubik", system-ui, sans-serif`;
  const mv = String(manaValue(o));
  g.lineWidth = 9 * s; g.strokeStyle = '#2a1500'; g.strokeText(mv, cx, cy + 3 * s); g.fillStyle = '#fff6c9'; g.fillText(mv, cx, cy + 3 * s);
  g.restore();
}
function drawArenaPill(g, L, bx, by, bw, bh) { // black type pill with a gold tick, fading out on the right
  const gr = g.createLinearGradient(bx, 0, bx + bw, 0);
  gr.addColorStop(0, '#000000'); gr.addColorStop(.85, '#1c1c1c'); gr.addColorStop(1, 'rgba(30,30,30,0)');
  g.save(); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + bw - bh / 2, by); g.arc(bx + bw - bh / 2, by + bh / 2, bh / 2, -Math.PI / 2, Math.PI / 2); g.lineTo(bx, by + bh); g.closePath();
  g.globalAlpha = L.bgOp ?? 1; g.fillStyle = gr; g.fill(); g.globalAlpha = 1;
  const tk = g.createLinearGradient(0, by, 0, by + bh); tk.addColorStop(0, '#fff2b0'); tk.addColorStop(1, '#b98a20');
  g.fillStyle = tk; g.fillRect(bx, by, Math.min(12, bh * .25), bh); g.restore();
}
function drawArenaTab(g, bx, by, bw, bh) { // the red tab hanging under the name bar
  const gr = g.createLinearGradient(0, by, 0, by + bh); gr.addColorStop(0, '#ff3b3b'); gr.addColorStop(1, '#c00d12');
  g.save(); g.beginPath(); g.moveTo(bx + bw * .06, by); g.lineTo(bx + bw * .94, by); g.lineTo(bx + bw, by + bh); g.lineTo(bx, by + bh); g.closePath();
  g.fillStyle = gr; g.fill(); g.restore();
}
function drawArenaOrbs(g, o, bx, by, bw, bh) { // one glossy orb per colour, right-aligned, colourless gets a silver one
  const cols = arenaColors(o), list = cols.length ? cols : ['C'];
  const gap = 10, d = Math.min(bh - 14, 70, (bw - 14 - gap * (list.length - 1)) / list.length);
  let x = bx + bw - list.length * d - (list.length - 1) * gap;
  g.save(); g.textAlign = 'center'; g.lineJoin = 'round';
  for (const c of list) {
    const [hi, lo, name] = ARENA_ORB[c], cx = x + d / 2, cy = by + d / 2;
    g.beginPath(); g.arc(cx, cy, d / 2 + 7, 0, Math.PI * 2); g.fillStyle = '#c9a23a'; g.fill();
    g.beginPath(); g.arc(cx, cy, d / 2 + 5, 0, Math.PI * 2); g.fillStyle = '#111111'; g.fill();
    const r = g.createRadialGradient(cx - d * .15, cy - d * .2, 0, cx, cy, d * .65);
    r.addColorStop(0, '#ffffff'); r.addColorStop(.18, hi); r.addColorStop(.75, lo); r.addColorStop(1, '#000000');
    g.beginPath(); g.arc(cx, cy, d / 2, 0, Math.PI * 2); g.fillStyle = r; g.fill();
    g.font = '800 11px "Rubik", system-ui, sans-serif'; g.lineWidth = 3; g.strokeStyle = '#000'; g.strokeText(name, cx, by + d + 2); g.fillStyle = '#fff'; g.fillText(name, cx, by + d + 2);
    x += d + gap;
  }
  g.restore();
}
function drawDragonFrame(g, col) {
  const hi = mixHex(col, '#ffffff', .65), lo = mixHex(col, '#000000', .45), mid = mixHex(col, '#000000', .12), ink = mixHex(col, '#000000', .7);
  for (const B of DRAGON_BODIES) {
    const S = bodySamples(B.pts, B.w, 30);
    const sideA = S.map(p => [p.x - p.ty * p.hw, p.y + p.tx * p.hw]), sideB = S.map(p => [p.x + p.ty * p.hw, p.y - p.tx * p.hw]);
    const outline = () => { g.beginPath(); g.moveTo(...sideA[0]); for (const q of sideA) g.lineTo(...q); for (let i = sideB.length - 1; i >= 0; i--) g.lineTo(...sideB[i]); g.closePath(); };
    g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 26; g.shadowOffsetY = 8; outline(); g.fillStyle = lo; g.fill(); g.restore();
    g.save(); outline(); g.clip();
    let next = 0, row = 0;
    if (st.scaleTex) { // the picture follows the body's curve: each slice gets the texture turned to its own direction
      const T = st.scaleTex, k = 280 / T.width, pat = g.createPattern(T, 'repeat');
      for (let i = 0; i < S.length - 1; i++) {
        const p = S[i], j = Math.min(S.length - 1, i + 2);
        g.save(); g.beginPath(); g.moveTo(...sideA[i]); g.lineTo(...sideA[j]); g.lineTo(...sideB[j]); g.lineTo(...sideB[i]); g.closePath(); g.clip();
        pat.setTransform(new DOMMatrix().translate(p.x, p.y).rotate(Math.atan2(p.tx, -p.ty) * 180 / Math.PI).translate(0, -p.s).scale(k));
        g.fillStyle = pat; g.fillRect(-200, -200, 1200, 1500); g.restore();
      }
      g.globalCompositeOperation = 'multiply'; outline(); g.fillStyle = col; g.fill(); g.globalCompositeOperation = 'source-over';
    } else // rows of scales across the body, laid tail first so each row's rounded edges overlap the row behind it
    for (const p of S) {
      if (p.s < next) continue;
      const r = 12 + p.hw * .07; next = p.s + r * 1.1; row++;
      g.save(); g.translate(p.x, p.y); g.rotate(Math.atan2(p.tx, -p.ty)); // local +y points back toward the tail
      for (let u = -p.hw - r * 2 + (row % 2 ? r : 0); u < p.hw + r * 2; u += r * 2) {
        g.beginPath(); g.moveTo(u - r, -r * 1.4); g.lineTo(u - r, 0); g.arc(u, 0, r, Math.PI, 0, true); g.lineTo(u + r, -r * 1.4); g.closePath();
        const gr = g.createRadialGradient(u, -r * .6, r * .1, u, -r * .1, r * 1.2);
        gr.addColorStop(0, lo); gr.addColorStop(.5, mid); gr.addColorStop(.85, col); gr.addColorStop(1, hi);
        g.fillStyle = gr; g.fill();
        g.beginPath(); g.arc(u, 0, r, Math.PI * .98, Math.PI * .02, true); g.lineWidth = 1.6; g.strokeStyle = hexA(ink, .8); g.stroke();
        g.beginPath(); g.arc(u, -r * .1, r * .78, Math.PI * .85, Math.PI * .15, true); g.lineWidth = 1.1; g.strokeStyle = 'rgba(255,255,250,.5)'; g.stroke();
      }
      g.restore();
    }
    // the belly: broad plates along the side that faces the middle of the card
    const inner = S.map(p => { const a = [p.x - p.ty * p.hw, p.y + p.tx * p.hw], b = [p.x + p.ty * p.hw, p.y - p.tx * p.hw]; return Math.abs(a[0] - 375) < Math.abs(b[0] - 375) ? 1 : -1; });
    const bel = S.map((p, i) => { const k = inner[i]; return [[p.x - k * p.ty * p.hw, p.y + k * p.tx * p.hw], [p.x - k * p.ty * p.hw * .55, p.y + k * p.tx * p.hw * .55]]; });
    g.beginPath(); g.moveTo(...bel[0][0]); for (const q of bel) g.lineTo(...q[0]); for (let i = bel.length - 1; i >= 0; i--) g.lineTo(...bel[i][1]); g.closePath();
    const bg2 = g.createLinearGradient(0, 0, 750, 0); bg2.addColorStop(0, mixHex(col, '#ffffff', .3)); bg2.addColorStop(1, mixHex(col, '#ffffff', .3));
    g.fillStyle = bg2; g.fill(); g.lineWidth = 1.6; g.strokeStyle = hexA(ink, .7); g.stroke();
    next = 0;
    for (let i = 0; i < S.length; i++) { if (S[i].s < next) continue; next = S[i].s + 15; g.beginPath(); g.moveTo(...bel[i][0]); g.lineTo(...bel[i][1]); g.lineWidth = 1.3; g.strokeStyle = hexA(ink, .55); g.stroke(); }
    // round the body: darker toward both flanks
    for (let i = 0; i < S.length - 1; i++) {
      const gr = g.createLinearGradient(...sideA[i], ...sideB[i]);
      gr.addColorStop(0, 'rgba(0,0,0,.42)'); gr.addColorStop(.28, 'rgba(0,0,0,0)'); gr.addColorStop(.72, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.42)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(...sideA[i]); g.lineTo(...sideA[i + 1]); g.lineTo(...sideB[i + 1]); g.lineTo(...sideB[i]); g.closePath(); g.fill();
    }
    const dk = g.createLinearGradient(0, 590, 0, 1070); // from the type line down, the body sinks into shadow
    dk.addColorStop(0, 'rgba(12,8,3,0)'); dk.addColorStop(.45, 'rgba(12,8,3,.55)'); dk.addColorStop(1, 'rgba(8,5,2,.94)');
    g.fillStyle = dk; g.fillRect(-100, 590, 1000, 600);
    g.restore();
    outline(); g.lineWidth = 3; g.strokeStyle = hexA(ink, .85); g.stroke();
  }
}
// The name banner of the dragon frame: a band of pale dragon fire pouring from the right-hand dragon's neck across
// the top, ending in a curl on the left and licking back along its lower edge in tongues of flame. It has a fine
// double rule just inside its edge, smoke-soft shading and wisps that follow the flow.
function drawDragonFire(g, bx, by, bw, bh, col) {
  const P = (u, v) => [bx + u * bw, by + v * bh], ink = mixHex(col, '#2a2218', .85);
  const shape = () => {
    g.beginPath(); g.moveTo(...P(.07, .52));
    g.bezierCurveTo(...P(.0, .48), ...P(-.01, .2), ...P(.03, .06));          // the flicked curl at the left
    g.bezierCurveTo(...P(.04, .2), ...P(.07, .24), ...P(.11, .2));
    g.bezierCurveTo(...P(.3, .02), ...P(.55, .12), ...P(.78, .03));          // top edge
    g.bezierCurveTo(...P(.92, -.02), ...P(.995, .12), ...P(.99, .42));       // over the shoulder
    g.bezierCurveTo(...P(.985, .7), ...P(.975, .88), ...P(.97, 1));          // the neck going down
    g.lineTo(...P(.885, 1));
    g.bezierCurveTo(...P(.89, .8), ...P(.9, .62), ...P(.84, .54));
    g.bezierCurveTo(...P(.76, .5), ...P(.72, .58), ...P(.66, .8));           // tongues of flame licking down and back
    g.bezierCurveTo(...P(.65, .62), ...P(.6, .56), ...P(.54, .6));
    g.bezierCurveTo(...P(.46, .64), ...P(.42, .74), ...P(.35, .92));
    g.bezierCurveTo(...P(.36, .72), ...P(.32, .64), ...P(.26, .66));
    g.bezierCurveTo(...P(.2, .68), ...P(.16, .74), ...P(.12, .86));
    g.bezierCurveTo(...P(.13, .7), ...P(.11, .58), ...P(.07, .52));
    g.closePath();
  };
  g.save();
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 18; g.shadowOffsetY = 6; shape(); g.fillStyle = col; g.fill(); g.shadowColor = 'transparent';
  g.save(); shape(); g.clip();
  const gr = g.createLinearGradient(0, by, 0, by + bh);
  gr.addColorStop(0, mixHex(col, '#ffffff', .6)); gr.addColorStop(.45, col); gr.addColorStop(1, mixHex(col, '#5a5040', .4));
  g.fillStyle = gr; g.fillRect(bx - 20, by - 20, bw + 40, bh + 40);
  const R = rng(4242);
  for (let i = 0; i < 46; i++) { // billowing smoke: soft light and grey puffs
    const [x, y] = P(R(), R() * .7), rad = 16 + R() * 46, light = R() < .55, rg = g.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, light ? 'rgba(255,255,252,.35)' : 'rgba(90,82,70,.1)'); rg.addColorStop(1, light ? 'rgba(255,255,252,0)' : 'rgba(90,82,70,0)');
    g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  // a fine double rule inside the edge: a dark band, then the fire again over most of it, leaving one thin line
  shape(); g.lineWidth = 24; g.strokeStyle = hexA(ink, .8); g.stroke();
  shape(); g.lineWidth = 20; g.strokeStyle = mixHex(col, '#ffffff', .25); g.stroke();
  for (const [w0, a] of [[16, .1], [9, .14]]) { shape(); g.lineWidth = w0; g.strokeStyle = hexA(mixHex(col, '#3a3428', .7), a); g.stroke(); }
  g.restore();
  shape(); g.lineWidth = 2; g.strokeStyle = hexA(ink, .9); g.stroke();
  g.restore();
}
// A regal title bar: a dark bar with pointed ends set in a wider pale-gold chevron frame, a fine inner rule and a
// small diamond at each point.
function drawRegalPlaque(g, L, bx, by, bw, bh) {
  const rim = L.bdColor || '#d8c9a2', dark = L.bgColor, ink = '#1e160e', k = Math.min(bh / 2 + 6, 34), my = by + bh / 2;
  const hexP = (i, ext) => {
    const x0 = bx - ext + i, x1 = bx + bw + ext - i, y0 = by + i, y1 = by + bh - i, kk = k - i * .5;
    g.beginPath(); g.moveTo(x0, my); g.lineTo(x0 + kk, y0); g.lineTo(x1 - kk, y0); g.lineTo(x1, my); g.lineTo(x1 - kk, y1); g.lineTo(x0 + kk, y1); g.closePath();
  };
  g.save(); g.lineJoin = 'miter';
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 12; g.shadowOffsetY = 4;
  hexP(-7, 18); const rg = g.createLinearGradient(0, by - 7, 0, by + bh + 7);
  rg.addColorStop(0, mixHex(rim, '#ffffff', .4)); rg.addColorStop(.5, rim); rg.addColorStop(1, mixHex(rim, '#000000', .35));
  g.fillStyle = rg; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 1.5; g.strokeStyle = ink; g.stroke();
  hexP(-2, 8); g.lineWidth = 1; g.strokeStyle = hexA(ink, .5); g.stroke();
  hexP(0, 4); const dg = g.createLinearGradient(0, by, 0, by + bh);
  dg.addColorStop(0, mixHex(dark, '#ffffff', .16)); dg.addColorStop(.5, dark); dg.addColorStop(1, mixHex(dark, '#000000', .35));
  g.fillStyle = dg; g.fill(); g.lineWidth = 1.4; g.strokeStyle = ink; g.stroke();
  hexP(6, 4); g.lineWidth = 1.4; g.strokeStyle = hexA(rim, .85); g.stroke();
  g.beginPath(); g.moveTo(bx + k, by + 3); g.lineTo(bx + bw - k, by + 3); g.lineWidth = 1; g.strokeStyle = 'rgba(255,245,220,.22)'; g.stroke(); // a little sheen
  const d = Math.min(7, bh * .14);
  for (const x of [bx - 4 + k * .55, bx + bw + 4 - k * .55]) { g.beginPath(); g.moveTo(x, my - d); g.lineTo(x + d * .8, my); g.lineTo(x, my + d); g.lineTo(x - d * .8, my); g.closePath(); g.fillStyle = rim; g.fill(); g.lineWidth = 1; g.strokeStyle = ink; g.stroke(); }
  g.restore();
}
// ---------- Kintsugi (gold-mended ceramic) ----------
// Glaze colours by card colour: white porcelain, turquoise, tenmoku brown-black, raku red, celadon green, grey stoneware.
const GLAZE = { W: '#e8e4d8', U: '#2aa3c2', B: '#2e2823', R: '#a33a2c', G: '#6f9a78', M: '#9b958b', A: '#b4b8bc', L: '#b39a78', C: '#9b958b' };
// One gold seam: a wandering path drawn as a dark-gold bed, a gold fill and a bright highlight, with its width
// swelling and thinning along the way and a pool of gold where it starts.
function goldSeam(g, pts, w0, rnd) {
  const pass = (col, k, dx, dy) => {
    g.strokeStyle = col;
    for (let i = 1; i < pts.length; i++) {
      g.lineWidth = Math.max(1, w0 * k * (.55 + rnd() * .9));
      g.beginPath(); g.moveTo(pts[i - 1][0] + dx, pts[i - 1][1] + dy); g.lineTo(pts[i][0] + dx, pts[i][1] + dy); g.stroke();
    }
  };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 3; g.shadowOffsetY = 1.5;
  pass('#7a5512', 1.35, 0, 0); g.shadowColor = 'transparent';
  pass('#d9ab3c', 1, 0, 0); pass('#f2d27a', .55, -.6, -.8); pass('rgba(255,248,214,.85)', .2, -1, -1.4);
  const [px, py] = pts[Math.floor(pts.length * .4)];
  g.fillStyle = '#d9ab3c'; g.beginPath(); g.ellipse(px, py, w0 * 1.6, w0 * 1.1, rnd() * 3, 0, Math.PI * 2); g.fill();
  g.fillStyle = 'rgba(255,240,190,.8)'; g.beginPath(); g.ellipse(px - w0 * .4, py - w0 * .35, w0 * .6, w0 * .35, 0, 0, Math.PI * 2); g.fill();
  g.restore();
}
// The whole card as a mended bowl: a glaze in the card's colour, lighter in the middle, with a fine crackle and
// gold seams that cross it from edge to edge and branch. seed varies the breaks from card to card.
function drawKintsugi(g, L, bx, by, bw, bh, glaze, seed) {
  const rnd = rng(seed), dark = lum(glaze) < .3;
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
  const body = g.createRadialGradient(bx + bw * .45, by + bh * .4, 40, bx + bw * .5, by + bh * .5, Math.hypot(bw, bh) * .6);
  body.addColorStop(0, mixHex(glaze, '#ffffff', dark ? .12 : .28)); body.addColorStop(.6, glaze); body.addColorStop(1, mixHex(glaze, '#000000', .3));
  g.fillStyle = body; g.fillRect(bx, by, bw, bh);
  for (let k = 0; k < 900; k++) { // speckles and pooled glaze
    g.fillStyle = rnd() < .5 ? 'rgba(255,255,255,' + (.04 + rnd() * .08).toFixed(3) + ')' : 'rgba(0,0,0,' + (.04 + rnd() * .08).toFixed(3) + ')';
    g.beginPath(); g.arc(bx + rnd() * bw, by + rnd() * bh, .8 + rnd() * 2.2, 0, Math.PI * 2); g.fill();
  }
  const cs = 34, cols = Math.ceil(bw / cs) + 2, rows = Math.ceil(bh / cs) + 2, P = []; // crackle: a jittered net of fine lines
  for (let j = 0; j < rows; j++) { P[j] = []; for (let i = 0; i < cols; i++) P[j][i] = [bx + (i - .5 + (rnd() - .5) * .8) * cs, by + (j - .5 + (rnd() - .5) * .8) * cs]; }
  g.lineWidth = 1.2; g.strokeStyle = dark ? 'rgba(255,255,255,.14)' : 'rgba(10,20,30,.3)';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (i + 1 < cols && rnd() < .85) { g.beginPath(); g.moveTo(...P[j][i]); g.lineTo(...P[j][i + 1]); g.stroke(); }
    if (j + 1 < rows && rnd() < .85) { g.beginPath(); g.moveTo(...P[j][i]); g.lineTo(...P[j + 1][i]); g.stroke(); }
  }
  const walk = (x, y, ang, len) => { const pts = [[x, y]]; for (let d = 0; d < len; d += 16) { ang += (rnd() - .5) * .7; x += Math.cos(ang) * 16; y += Math.sin(ang) * 16; pts.push([x, y]); } return pts; };
  const seams = [ // main breaks from edge to edge, each with a branch or two
    [bx - 10, by + bh * (.1 + rnd() * .2), .35 + rnd() * .3], [bx + bw * (.5 + rnd() * .3), by - 10, 1.9 + rnd() * .4],
    [bx + bw + 10, by + bh * (.55 + rnd() * .2), Math.PI + (rnd() - .5) * .6], [bx + bw * (.1 + rnd() * .3), by + bh + 10, -1.2 - rnd() * .4],
    [bx - 10, by + bh * (.75 + rnd() * .15), -.25 - rnd() * .3],
  ];
  for (const [x, y, a] of seams) {
    const pts = walk(x, y, a, bh * (.55 + rnd() * .35)); goldSeam(g, pts, 5 + rnd() * 3, rnd);
    for (let k = 0; k < 2; k++) { const [x2, y2] = pts[3 + Math.floor(rnd() * (pts.length - 4))]; goldSeam(g, walk(x2, y2, a + (rnd() < .5 ? 1 : -1) * (.8 + rnd() * .6), 90 + rnd() * 160), 3 + rnd() * 2, rnd); }
  }
  g.restore();
}
// Two fine gold seams across the box (laid over the art), as if the card itself had broken and been mended:
// one crossing from the top edge to a side, one shorter from the bottom, meeting in a small pool.
function drawKintsugiCross(g, bx, by, bw, bh, seed) {
  const rnd = rng(seed ^ 0x5bd1);
  const walk = (x, y, ang, len) => { const pts = [[x, y]]; for (let d = 0; d < len; d += 14) { ang += (rnd() - .5) * .6; x += Math.cos(ang) * 14; y += Math.sin(ang) * 14; pts.push([x, y]); } return pts; };
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
  const a = walk(bx + bw * (.15 + rnd() * .2), by - 6, 1.05 + rnd() * .3, Math.hypot(bw, bh) * .75);
  goldSeam(g, a, 3.2, rnd);
  const [mx, my] = a[Math.floor(a.length * (.45 + rnd() * .2))];
  goldSeam(g, walk(mx, my, .2 + rnd() * .5, bw * .5), 2.4, rnd);
  goldSeam(g, walk(bx + bw * (.6 + rnd() * .3), by + bh + 6, -1.9 - rnd() * .4, bh * .45), 2.6, rnd);
  g.restore();
}
// ---------- Yakisugi (charred wood) pieces ----------
// Charred boards: horizontal planks with dark gaps, their faces cracked into the small raised blocks of burnt
// cedar (each block a little lighter along its top edge), and the odd knot.
// A strip torn from coloured paper: ragged short ends, slightly wavering long edges, the pale paper core showing
// along the tear, and a soft shadow where it sits on the art.
function tornStrip(g, L, x, y, w, h, seed) {
  const rnd = rng(seed), wide = w >= h, op = +L.bgOp;
  const bite = Math.min(14, Math.max(6, Math.min(w, h) * .22));
  const slant = [0, 1].map(() => (rnd() - .5) * bite * 1.6); // torn ends run on a slant, never square
  const edge = (inset, endAmp, sideAmp) => { // one closed outline; the ends get the big ragged bites
    const p = [], ea = wide ? endAmp : sideAmp, sa = wide ? sideAmp : endAmp; // ea: left/right edges, sa: top/bottom
    const j = a => (rnd() - .5) * 2 * a, out = bite * .5; // the ends reach a little past the box, so the bites never touch the words
    const sx = (k, t) => wide ? slant[k] * (t / h - .5) - out : 0, sy = (k, t) => wide ? 0 : slant[k] * (t / w - .5) - out;
    for (let t = 0; t < w; t += 5 + rnd() * 5) p.push([x + t, y + sy(0, t) + inset + Math.abs(j(sa))]);
    for (let t = 0; t < h; t += 2 + rnd() * 4) p.push([x + w - sx(1, t) - inset - Math.abs(j(ea)), y + t]);
    for (let t = w; t > 0; t -= 5 + rnd() * 5) p.push([x + t, y + h - sy(1, t) - inset - Math.abs(j(sa))]);
    for (let t = h; t > 0; t -= 2 + rnd() * 4) p.push([x + sx(0, t) + inset + Math.abs(j(ea)), y + t]);
    g.beginPath(); p.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath();
  };
  g.save();
  edge(0, bite * .7, 1.6); // the torn paper's pale core, which also casts the shadow
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 8; g.shadowOffsetY = 3;
  g.fillStyle = hexA(mixHex(L.bgColor, '#f6f0e0', .78), Math.min(1, op + .05)); g.fill();
  g.shadowColor = 'transparent';
  edge(2.2, bite * .55, 1.2); // the coloured face, torn a little inside it
  g.fillStyle = hexA(L.bgColor, op); g.fill();
  if (+L.bdW > 0) { g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
  for (let k = 0; k < 3; k++) { // faint fibres and creases in the paper
    const fy = y + h * (.2 + rnd() * .6); g.strokeStyle = 'rgba(0,0,0,.07)'; g.lineWidth = 1 + rnd();
    g.beginPath(); g.moveTo(x + 4, fy); g.lineTo(x + w - 4, fy + (rnd() - .5) * 4); g.stroke();
  }
  g.restore();
}
function drawCharWood(g, L, bx, by, bw, bh) {
  const rnd = rng(Math.round(bx * 3 + by * 7 + bw)), ph = +L.plank || 150;
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
  g.fillStyle = '#060607'; g.fillRect(bx, by, bw, bh);
  for (let y0 = by; y0 < by + bh; ) { // planks of uneven widths, each burnt differently
    const pH = ph * (.75 + rnd() * .55), top = y0 + 3, h0 = pH - 6;
    g.fillStyle = '#0d0d10'; g.fillRect(bx, top, bw, h0);
    // the char's sheen drifts along the board in slow, overlapping waves, so no stretch looks like the next
    const waves = [0, 1, 2].map(() => [.004 + rnd() * .012, rnd() * 7, .4 + rnd() * .6]);
    const sheen = x => waves.reduce((s, [f, p, a]) => s + Math.sin(x * f + p) * a, 0) / 2;
    const scale = .7 + rnd() * .7; // some boards burn to fine crackle, some to big scales
    for (let y = top + 1; y < top + h0 - 4; ) { // the "alligator" crackle: rows of uneven blocks split by dark fissures
      const ch = (12 + rnd() * 16) * scale; let x = bx - rnd() * 20;
      while (x < bx + bw) {
        const cw = (6 + rnd() * rnd() * 34) * scale, hh = Math.min(ch * (.7 + rnd() * .35), top + h0 - y - 1);
        if (hh < 4) break;
        const v = Math.max(14, Math.min(70, 30 + sheen(x) * 16 + (rnd() - .5) * 18)) | 0;
        const j = () => (rnd() - .5) * Math.min(cw, hh) * .22, gap = 1 + rnd() * 1.8; // jittered corners: cracks, not bricks
        g.fillStyle = 'rgb(' + v + ',' + v + ',' + (v + 3) + ')'; g.beginPath();
        g.moveTo(x + gap + j(), y + gap + j()); g.lineTo(x + cw - gap + j(), y + gap + j());
        g.lineTo(x + cw - gap + j(), y + hh - gap + j()); g.lineTo(x + gap + j(), y + hh - gap + j()); g.closePath(); g.fill();
        if (v > 34) { g.fillStyle = 'rgba(255,255,255,' + ((v - 30) / 260).toFixed(3) + ')'; g.fillRect(x + gap + 1, y + gap, cw - gap * 2 - 2, 1.2); } // glossy lip
        x += cw;
      }
      y += ch * (.8 + rnd() * .15);
    }
    for (let c = rnd() * 3 | 0; c > 0; c--) { // a long check running with the grain
      const cy = top + h0 * (.2 + rnd() * .6), x0 = bx + rnd() * bw, len = 80 + rnd() * 260;
      g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineWidth = 1.5 + rnd() * 2; g.beginPath(); g.moveTo(x0, cy);
      for (let x = x0; x < x0 + len; x += 10) g.lineTo(x, cy + (rnd() - .5) * 3);
      g.stroke();
    }
    const sh = g.createLinearGradient(0, top, 0, top + h0); // each plank a touch darker toward its lower edge
    sh.addColorStop(0, 'rgba(255,255,255,.03)'); sh.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = sh; g.fillRect(bx, top, bw, h0);
    y0 += pH;
  }
  g.restore();
}
// A brushed and stained burnt board (shou sugi ban): the stain colour with dark wavy grain, pale streaks where
// the brush took the char off, a knot, and charred edges. grain sets how strong the grain is (1 = full).
function drawBurntPlank(g, L, bx, by, bw, bh) {
  const base = L.bgColor || '#8a5a30', rnd = rng(Math.round(bx * 5 + by * 3 + bw * 7)), k0 = +L.grain || 1;
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
  const body = g.createLinearGradient(0, by, 0, by + bh); body.addColorStop(0, mixHex(base, '#ffffff', .12)); body.addColorStop(1, mixHex(base, '#000000', .18));
  g.fillStyle = body; g.fillRect(bx, by, bw, bh);
  const n = Math.max(4, Math.round(bh / 6)), ph0 = rnd() * 6;
  for (let k = 0; k < n; k++) {
    const y0 = by + (k + rnd() * .7) * bh / n, amp = 1.5 + rnd() * 4.5, fr = .006 + rnd() * .01, ph = rnd() * 6, light = rnd() < .3;
    g.strokeStyle = light ? 'rgba(255,236,190,' + (.32 * k0).toFixed(3) + ')' : 'rgba(12,7,3,' + ((.25 + rnd() * .5) * k0).toFixed(3) + ')';
    g.lineWidth = light ? 1.2 + rnd() : .8 + rnd() * 2.4;
    g.beginPath();
    for (let x = bx; x <= bx + bw + 8; x += 8) { const y = y0 + Math.sin(x * fr + ph) * amp + Math.sin(x * fr * 2.7 + ph0) * amp * .35; x === bx ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.stroke();
  }
  if (bw > 260 && bh > 120 && k0 >= .5) { // a knot with its grain swirling round it (not on a narrow bar or quiet board, where it sits behind the text)
    const kx = bx + bw * (.25 + rnd() * .5), ky = by + bh * (.35 + rnd() * .3);
    for (let k = 1; k <= 6; k++) { g.strokeStyle = 'rgba(12,7,3,' + (.55 * k0).toFixed(3) + ')'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(kx, ky, k * 11, Math.min(bh * .45, k * 4.2), 0, 0, Math.PI * 2); g.stroke(); }
    g.fillStyle = 'rgba(12,7,3,' + (.7 * k0).toFixed(3) + ')'; g.beginPath(); g.ellipse(kx, ky, 7, 3.5, 0, 0, Math.PI * 2); g.fill();
  }
  const quiet = k0 < .5, ed = quiet ? Math.min(bh * .22, 20) : bh * .22, es = Math.min(quiet ? 20 : 40, bw * .1); // a quiet board chars only a thin rim, so text near its edges stays clear
  for (const [x0, y0, x1, y1, d] of [[0, by, 0, by + ed, 1], [0, by + bh, 0, by + bh - ed, 1], [bx, 0, bx + es, 0, 1], [bx + bw, 0, bx + bw - es, 0, 1]]) {
    const e = g.createLinearGradient(x0, y0, x1, y1); e.addColorStop(0, 'rgba(6,4,2,.85)'); e.addColorStop(1, 'rgba(6,4,2,0)'); g.fillStyle = e; g.fillRect(bx, by, bw, bh); // charred edges
  }
  g.restore();
  g.save(); g.lineWidth = 2; g.strokeStyle = '#060607'; g.strokeRect(bx, by, bw, bh); g.restore();
}
// A hannya mask in tattoo flash style (used instead of blossoms on black cards): ivory face, curling gold horns,
// heavy furrowed brows, gold eyes, and a wide red grin with fangs, all in a heavy black outline. r is about half
// the face's width.
function hannya(g, cx, cy, r, rot) {
  const P = (x, y) => [x * r, y * r], ol = Math.max(2.2, r * .05), line = '#141414';
  g.save(); g.translate(cx, cy); g.rotate(rot); g.lineJoin = 'round'; g.lineCap = 'round';
  for (const m of [1, -1]) { // the horns, behind the face
    g.beginPath(); g.moveTo(...P(m * .18, -.6)); g.bezierCurveTo(...P(m * .3, -.98), ...P(m * .95, -.82), ...P(m * 1.08, -1.32)); // sweeps out, then curls up
    g.bezierCurveTo(...P(m * 1.12, -.86), ...P(m * .9, -.62), ...P(m * .62, -.46)); g.closePath();
    const horn = g.createLinearGradient(...P(m * .3, -.55), ...P(m * 1, -1.3)); horn.addColorStop(0, '#f6dc8a'); horn.addColorStop(1, '#c48d1e');
    g.fillStyle = horn; g.fill(); g.lineWidth = ol; g.strokeStyle = line; g.stroke();
    g.lineWidth = ol * .55; for (const t of [.35, .55]) { g.beginPath(); g.moveTo(...P(m * (.25 + t * .45), -.6 - t * .55)); g.lineTo(...P(m * (.48 + t * .5), -.52 - t * .5)); g.stroke(); }
  }
  g.beginPath(); g.moveTo(...P(0, -.74)); // the face
  g.bezierCurveTo(...P(.46, -.78), ...P(.7, -.68), ...P(.74, -.46)); g.bezierCurveTo(...P(.84, -.1), ...P(.86, .18), ...P(.74, .48));
  g.bezierCurveTo(...P(.52, .86), ...P(.22, 1.04), ...P(0, 1.06)); g.bezierCurveTo(...P(-.22, 1.04), ...P(-.52, .86), ...P(-.74, .48));
  g.bezierCurveTo(...P(-.86, .18), ...P(-.84, -.1), ...P(-.74, -.46)); g.bezierCurveTo(...P(-.7, -.68), ...P(-.46, -.78), ...P(0, -.74)); g.closePath();
  const face = g.createLinearGradient(0, -.7 * r, 0, .9 * r); face.addColorStop(0, '#f7f0df'); face.addColorStop(.6, '#ece2cb'); face.addColorStop(1, '#c9bda3');
  g.fillStyle = face; g.fill();
  g.save(); g.clip(); // a red flush around the eyes and up the brow
  for (const m of [1, -1]) { const fl = g.createRadialGradient(...P(m * .36, -.2), 0, ...P(m * .36, -.2), .42 * r); fl.addColorStop(0, 'rgba(200,40,30,.55)'); fl.addColorStop(1, 'rgba(200,40,30,0)'); g.fillStyle = fl; g.fillRect(-r, -r, 2 * r, 2 * r); }
  g.restore();
  g.lineWidth = ol * 1.2; g.strokeStyle = line; g.stroke();
  g.lineWidth = ol * .6; for (const m of [1, -1]) { g.beginPath(); g.moveTo(...P(m * .05, -.62)); g.quadraticCurveTo(...P(m * .1, -.5), ...P(m * .04, -.4)); g.stroke(); } // furrows between the brows
  for (const m of [1, -1]) {
    g.save(); g.translate(...P(m * .34, -.16)); g.rotate(m * -.48); // an eye: gold almond, black pupil, red rim
    g.beginPath(); g.ellipse(0, 0, .25 * r, .115 * r, 0, 0, Math.PI * 2); g.fillStyle = '#f2c230'; g.fill();
    g.lineWidth = ol * 1.3; g.strokeStyle = '#b3241a'; g.stroke(); g.lineWidth = ol * .8; g.strokeStyle = line; g.stroke();
    g.beginPath(); g.arc(-m * .02 * r, 0, .06 * r, 0, Math.PI * 2); g.fillStyle = line; g.fill(); g.restore();
    g.lineWidth = ol * 2.8; g.strokeStyle = line; g.beginPath(); g.moveTo(...P(m * .06, -.24)); // a heavy brow, low at the centre, flaring up
    g.quadraticCurveTo(...P(m * .3, -.42), ...P(m * .7, -.52)); g.stroke();
    g.beginPath(); g.arc(...P(m * .08, .14), .045 * r, 0, Math.PI * 2); g.fillStyle = line; g.fill(); // a nostril
  }
  const mouth = new Path2D(); mouth.moveTo(...P(-.68, .22)); mouth.quadraticCurveTo(...P(0, .2), ...P(.68, .22)); mouth.quadraticCurveTo(...P(0, 1.06), ...P(-.68, .22));
  g.fillStyle = '#8f1a14'; g.fill(mouth);
  g.save(); g.clip(mouth); g.fillStyle = '#f7f0df';
  g.fillRect(...P(-.7, 0), 1.4 * r, .35 * r); // upper teeth
  g.beginPath(); g.moveTo(...P(-.7, .38)); g.quadraticCurveTo(...P(0, .82), ...P(.7, .38)); g.lineTo(...P(.7, 1.1)); g.lineTo(...P(-.7, 1.1)); g.closePath(); g.fill(); // lower teeth
  g.strokeStyle = line; g.lineWidth = ol * .5;
  for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(...P(k * .13, .2)); g.lineTo(...P(k * .13, .35)); g.stroke(); g.beginPath(); g.moveTo(...P(k * .13, .5)); g.lineTo(...P(k * .13, .8)); g.stroke(); }
  g.restore();
  g.lineWidth = ol; g.strokeStyle = line; g.stroke(mouth);
  for (const m of [1, -1]) { // fangs: long ones down from the top, short ones up from below
    g.beginPath(); g.moveTo(...P(m * .25, .3)); g.lineTo(...P(m * .33, .6)); g.lineTo(...P(m * .41, .31)); g.closePath();
    g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = ol * .8; g.stroke();
    g.beginPath(); g.moveTo(...P(m * .1, .63)); g.lineTo(...P(m * .16, .44)); g.lineTo(...P(m * .22, .6)); g.closePath(); g.fill(); g.stroke();
  }
  g.restore();
}
function tatLeaf(g, x, y, len, rot) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * .5, -len * .32, len, 0); g.quadraticCurveTo(len * .5, len * .32, 0, 0);
  g.fillStyle = '#2f8a4a'; g.fill(); g.strokeStyle = '#141414'; g.lineWidth = Math.max(2, len * .06); g.stroke();
  g.lineWidth = Math.max(1, len * .03); g.beginPath(); g.moveTo(len * .1, 0); g.lineTo(len * .8, 0); g.stroke();
  g.restore();
}
// Blossoms, leaves and loose petals around the edge of the box (the art window), drawn over the art's rim; on a
// black card, hannya masks instead.
function drawSakuraRing(g, bx, by, bw, bh, tip) {
  const spots = [[.02, .04, 50, .2], [.97, .02, 42, .9], [1, .5, 46, .4], [-.01, .58, 40, 1.2], [.14, 1, 48, .6], [.83, .98, 40, 1.5], [.52, 1.03, 30, .1]];
  if (tip === PETAL.B) { // black cards wear hannya masks instead of blossoms, upright with a slight tilt
    if (st.orn) for (const [fx, fy, r, rot] of spots) drawOrnament(g, bx + bw * fx, by + bh * fy, r, (rot - .8) * .2); // in every blossom's place, at its size
    else for (const i of [2, 4, 5]) { const [fx, fy, r, rot] = spots[i]; hannya(g, bx + bw * fx, by + bh * fy, r * 1.5, (rot - .8) * .2); } // spots clear of the name bar
    return;
  }
  for (const [fx, fy, r, rot] of spots) {
    const x = bx + bw * fx, y = by + bh * fy;
    tatLeaf(g, x, y, r * 1.35, rot + 2.2); tatLeaf(g, x, y, r * 1.2, rot + 3.6);
  }
  for (const [fx, fy, r, rot] of spots) sakura(g, bx + bw * fx, by + bh * fy, r, rot, tip);
  for (const [fx, fy, s, rot] of [[.3, -.03, 16, .5], [.72, -.02, 13, 2.1], [1.03, .27, 14, 1.2], [-.03, .3, 13, 3.3], [.36, 1.04, 14, 2.6]]) { // loose petals
    g.save(); g.translate(bx + bw * fx, by + bh * fy); g.rotate(rot);
    g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * .9, -s * .2, 0, s); g.quadraticCurveTo(-s * .9, -s * .2, 0, -s);
    g.fillStyle = tip || PETAL.R; g.fill(); g.strokeStyle = '#141414'; g.lineWidth = 2.2; g.stroke(); g.restore();
  }
}
// A red seal stamp (hanko): a slightly rough red square with a cream inner line and specks where the ink missed.
function drawHanko(g, L, bx, by, bw, bh) {
  const R = rng(Math.round(bx * 3 + by * 7)), j = () => (R() - .5) * 3, red = L.bgColor || '#c8281e';
  g.save(); g.beginPath(); g.moveTo(bx + j(), by + j());
  for (const [px, py] of [[bx + bw, by], [bx + bw, by + bh], [bx, by + bh]]) g.lineTo(px + j(), py + j());
  g.closePath(); g.fillStyle = red; g.fill(); g.clip();
  const t = Math.max(3, +L.bdW || 4), ins = Math.max(5, Math.min(bw, bh) * .08);
  g.strokeStyle = '#f3e7cf'; g.lineWidth = t; g.strokeRect(bx + ins, by + ins, bw - 2 * ins, bh - 2 * ins);
  g.fillStyle = 'rgba(243,231,207,.55)'; for (let k = 0; k < 40; k++) g.fillRect(bx + R() * bw, by + R() * bh, 1.5 + R() * 2, 1.5 + R() * 2);
  g.restore();
}
// A menu cursor (placed across a window's left rim, pointing in at the name): a white glove pointing right. A
// cuff, a squarish fist and one straight finger are outlined together around the outside; the folded thumb and
// the curled fingers are drawn as creases on the fist, so it reads as a hand. Fills the box (w:h about 3:2).
function drawGlove(g, x, y, w, h) {
  const u = w / 66, line = '#14161c', P = (px, py) => [x + px * u, y + py * u];
  const parts = [[2, 15, 12, 24, 3], [11, 10, 32, 31, 7], [36, 11.5, 27, 10, [0, 4.5, 4.5, 0]]]; // cuff, fist, finger
  const each = fn => parts.forEach(([x0, y0, w0, h0, r]) => { g.beginPath(); g.roundRect(x + x0 * u, y + y0 * u, w0 * u, h0 * u, Array.isArray(r) ? r.map(v => v * u) : r * u); fn(); });
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 5 * u; g.shadowOffsetX = 2 * u; g.shadowOffsetY = 3 * u;
  g.strokeStyle = line; g.lineWidth = 4.6 * u; each(() => g.stroke()); // the outline; the fills below cover its inner parts
  g.shadowColor = 'transparent';
  const face = g.createLinearGradient(0, y + 9 * u, 0, y + 42 * u);
  face.addColorStop(0, '#ffffff'); face.addColorStop(.5, '#eff1f4'); face.addColorStop(.8, '#c6cad2'); face.addColorStop(1, '#a3a8b2');
  g.fillStyle = face; each(() => g.fill());
  g.fillStyle = 'rgba(120,126,140,.35)'; g.fillRect(...P(3.5, 16.5), 9 * u, 21 * u); // the cuff a shade darker than the glove
  const crease = (pts, wd, al) => { g.strokeStyle = 'rgba(20,22,28,' + al + ')'; g.lineWidth = wd * u; g.beginPath(); g.moveTo(...P(...pts[0])); g.quadraticCurveTo(...P(...pts[1]), ...P(...pts[2])); g.stroke(); };
  crease([[11.5, 15], [12.5, 37], [11.5, 39]], 1.6, .55); // where the cuff meets the hand
  crease([[16, 21], [24, 15], [36, 21.5]], 1.8, .7); // the thumb folded across the fist, its tip under the finger
  crease([[33, 27], [39, 26.5], [42.5, 28]], 1.6, .6); crease([[33, 33], [39, 32.5], [42.5, 34]], 1.6, .6); // curled fingers
  g.restore();
}
// A full menu screen (see the menu*full presets): backdrop, name window, framed art window, type, rules, P/T.
// kind: a drawMenuWin kind; back: the backdrop's colours; win: every window's colours; tag: a label for the rules.
function menuScreen(kind, back, win, font, kw, tag) {
  const w = { bg: kind, bgOp: 1, ...win }, ink = { color: '#ffffff', effect: 'shadow', effColor: '#000000', effSize: 1 };
  const slate = kind === 'menuslate', tagY = slate ? 626 : 690;
  return [
    { src: 'custom', text: ' ', x: -40, y: -40, w: 830, h: 1130, pad: 0, effect: 'none', ...w, ...back, bdW: 0 },
    { src: 'custom', text: ' ', x: 74, y: 40, w: slate ? 452 : 636, h: 88, pad: 0, effect: 'none', ...w },
    { src: 'custom', text: ' ', x: 44, y: 57, w: 72, h: 50, bg: 'glove', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'name', x: 126, y: 50, w: slate ? 384 : 370, size: 40, font, fit: true, ...ink },
    ...(slate ? [{ src: 'custom', text: ' ', x: 534, y: 40, w: 176, h: 88, pad: 0, effect: 'none', ...w }] : []),
    { src: 'cost', x: slate ? 540 : 496, y: 52, w: slate ? 156 : 190, size: 38, align: slate ? 'center' : 'right', pip: 'classic', effect: 'none' },
    { src: 'custom', text: ' ', x: 40, y: 138, w: 670, h: 476, pad: 0, effect: 'none', ...w },
    { src: 'art', x: 54, y: 152, w: 642, h: 448, bg: 'box', rad: Math.max(2, (+w.rad || 0) - 6), bdW: 2, bdColor: '#0a0e22', effect: 'none' },
    { src: 'type', x: 40, y: 624, w: slate ? 470 : 670, size: 26, font, fit: true, pad: 16, ...w, ...ink },
    { src: 'rulesflavor', x: 40, y: slate ? 696 : 704, w: 670, h: slate ? 240 : 232, size: 30, font, lh: 1.14, pad: 24, pip: 'classic', kw: 'color', kwColor: kw, ...w, ...ink },
    // after the rules window, so a label that sits on its rim is drawn over it
    ...(tag ? [{ src: 'custom', text: tag, x: slate ? 520 : 72, y: tagY, w: slate ? 190 : 120, size: slate ? 24 : 20, font, align: 'center', pad: slate ? 12 : 5, ...(slate ? w : { bg: 'box', bgColor: mixHex(w.bgColor, '#000000', .3), bgOp: 1, rad: 5, bdW: 2, bdColor: w.bdColor }), ...ink }] : []),
    { src: 'pt', x: 556, y: 946, w: 154, size: 32, font, align: 'center', pad: 12, ...w, ...ink },
    { src: 'credit', x: 44, y: 990, w: 490, size: 13, font: 'plex', ...ink },
  ];
}
// Console RPG menu windows, three ways. menublue: a diagonal blue fade (bright top-left, near black
// bottom-right) in a thin silver bevel. menuslate: square grey-blue glass, lighter on the left, with a hairline
// double rule. menuround: textured blue stone with fine scratches, inside a rounded silver rim.
function drawMenuWin(g, L, bx, by, bw, bh) {
  const base = L.bgColor || '#2b3f9e', op = +L.bgOp || 1, rim = L.bdColor || '#d9dde6';
  const kind = L.bg, R = Math.min(+L.rad || (kind === 'menuround' ? 20 : kind === 'menuslate' ? 2 : 8), bw / 2, bh / 2);
  const shape = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, r)); };
  g.save();
  // the face, with a soft shadow under it so it sits on the art
  g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
  const face = kind === 'menublue' ? g.createLinearGradient(bx, by, bx + bw * .55, by + bh * 1.6)
    : kind === 'menuslate' ? g.createLinearGradient(bx, 0, bx + bw, 0) : g.createLinearGradient(0, by, 0, by + bh);
  if (kind === 'menublue') { face.addColorStop(0, mixHex(base, '#ffffff', .22)); face.addColorStop(.45, base); face.addColorStop(1, mixHex(base, '#000000', .72)); }
  else if (kind === 'menuslate') { face.addColorStop(0, mixHex(base, '#ffffff', .16)); face.addColorStop(.6, base); face.addColorStop(1, mixHex(base, '#000000', .4)); }
  else { face.addColorStop(0, mixHex(base, '#ffffff', .08)); face.addColorStop(1, mixHex(base, '#000000', .12)); }
  shape(bx, by, bw, bh, R); g.globalAlpha = op; g.fillStyle = face; g.fill(); g.restore();
  if (kind === 'menuround') { // blue stone: fine diagonal scratches, lighter and darker, and a scatter of grit
    g.save(); shape(bx, by, bw, bh, R); g.clip();
    const rnd = rng(Math.round(bx * 7 + by * 13 + bw)), n = Math.round(bw * bh / 260);
    for (let k = 0; k < n; k++) {
      const x0 = bx + rnd() * bw, y0 = by + rnd() * bh, len = 8 + rnd() * 34, a = -.62 + (rnd() - .5) * .35, lite = rnd() < .5;
      g.strokeStyle = lite ? `rgba(190,205,255,${.1 + rnd() * .16})` : `rgba(4,10,40,${.14 + rnd() * .2})`; g.lineWidth = .8 + rnd() * 1.6;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + Math.cos(a) * len, y0 + Math.sin(a) * len); g.stroke();
    }
    for (let k = 0; k < n / 2; k++) { g.fillStyle = rnd() < .5 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,30,.2)'; g.fillRect(bx + rnd() * bw, by + rnd() * bh, 1.6, 1.6); }
    g.restore();
  }
  if (kind === 'menublue') { // silver bevel: bright on the top and left, grey on the bottom and right, a dark line inside
    const t = Math.max(3, +L.bdW || 5), bev = g.createLinearGradient(bx, by, bx + bw * .25, by + bh * 1.2);
    bev.addColorStop(0, '#ffffff'); bev.addColorStop(.5, rim); bev.addColorStop(1, mixHex(rim, '#000000', .42));
    shape(bx + t / 2, by + t / 2, bw - t, bh - t, R - t / 2); g.lineWidth = t; g.strokeStyle = bev; g.stroke();
    shape(bx + t + .75, by + t + .75, bw - 2 * t - 1.5, bh - 2 * t - 1.5, R - t); g.lineWidth = 1.5; g.strokeStyle = 'rgba(10,14,40,.85)'; g.stroke();
    shape(bx + .75, by + .75, bw - 1.5, bh - 1.5, R); g.lineWidth = 1.5; g.strokeStyle = 'rgba(0,0,0,.7)'; g.stroke();
  } else if (kind === 'menuslate') { // hairline grey frame, a dark line just inside, and a faint highlight along the top
    const t = Math.max(1.5, +L.bdW || 2.5);
    shape(bx + t / 2, by + t / 2, bw - t, bh - t, R); g.lineWidth = t; g.strokeStyle = rim; g.stroke();
    shape(bx + t + 1, by + t + 1, bw - 2 * t - 2, bh - 2 * t - 2, Math.max(0, R - t)); g.lineWidth = 1.5; g.strokeStyle = 'rgba(0,0,0,.55)'; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(bx + t + 2, by + t + 2, bw - 2 * t - 4, Math.min(10, bh * .12));
  } else { // a thick polished tube: white along its top, grey below, dark lines on both sides of it
    const t = Math.max(4, +L.bdW || 8), tube = g.createLinearGradient(0, by, 0, by + bh);
    tube.addColorStop(0, '#ffffff'); tube.addColorStop(.18, rim); tube.addColorStop(.82, mixHex(rim, '#000000', .2)); tube.addColorStop(1, mixHex(rim, '#000000', .45));
    shape(bx + t / 2, by + t / 2, bw - t, bh - t, R - t / 2); g.lineWidth = t; g.strokeStyle = tube; g.stroke();
    g.lineWidth = 1.5; g.strokeStyle = 'rgba(12,16,34,.9)';
    shape(bx + .75, by + .75, bw - 1.5, bh - 1.5, R); g.stroke();
    shape(bx + t + .75, by + t + .75, bw - 2 * t - 1.5, bh - 2 * t - 1.5, R - t); g.stroke();
    shape(bx + t * .3, by + t * .25, bw - t * .6, bh - t * .5, R - t * .3); g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.7)'; g.stroke();
  }
  g.restore();
}
// A paper sticker behind a layer: drop shadow and sheen; the barcode kind adds a barcode on its left,
// the price kind a crossed-out "SALE PRICE" band on top.
function drawSticker(g, L, bx, by, bw, bh, size) {
  const bc = L.bg === 'barcode' ? Math.min(bh * 1.4, 170) : 0, head = L.bg === 'price' ? Math.max(16, size * .62) : 0;
  const x = bx - bc, y = by - head, w = bw + bc, h = bh + head, r = Math.min(+L.rad || 0, w / 2, h / 2);
  g.save();
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 8; g.shadowOffsetX = 1.5; g.shadowOffsetY = 3.5;
  g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = hexA(L.bgColor, Math.max(.6, +L.bgOp)); g.fill();
  g.restore();
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, r); g.clip();
  const gr = g.createLinearGradient(x, y, x + w * .35, y + h);
  gr.addColorStop(0, 'rgba(255,255,255,.3)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(60,40,10,.1)');
  g.fillStyle = gr; g.fillRect(x, y, w, h);
  if (bc) {
    g.fillStyle = '#161616';
    const bars = [1, 2, 1, 3, 1, 1, 2, 4, 1, 2, 3, 1, 1, 2], gaps = [2, 1, 3, 1, 2, 2, 1];
    let cx = x + 9, k = 0; const top = y + h * .16, hh = h * .68;
    while (cx < x + bc - 8) { const lw = bars[k % bars.length] * 1.05; g.fillRect(cx, top, lw, hh); cx += lw + gaps[k % gaps.length] * 1.1; k++; }
  }
  if (head) {
    const red = 'rgba(176, 34, 24, .92)';
    g.font = `700 ${head * .6}px "IBM Plex Sans", system-ui, sans-serif`; g.fillStyle = red; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('SALE PRICE', x + w / 2, y + head * .56);
    g.strokeStyle = red; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(x + w * .14, y + head * .78); g.lineTo(x + w * .86, y + head * .3); g.stroke();
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 6, y + head - 1, w - 12, 1.4);
  }
  g.restore();
  if (+L.bdW > 0) { g.beginPath(); g.roundRect(x, y, w, h, r); g.lineWidth = +L.bdW; g.strokeStyle = L.bdColor; g.stroke(); }
}
// Long rules at a readable size: like a printed card, the text box gets taller and everything above it in that
// column (type line, title bars) moves up with it, while the art window gets shorter.
function reflowLayers(g, o) {
  const layers = (o.layers || []).map(L => ({ ...LDEF, ...L }));
  // Styles with no explicit note layer get one in the footer strip. Build it here, not in each preset:
  // it then receives the same last-pass drawing, contrast backing and collision reflow as authored notes.
  if (o.note && !layers.some(L => L.src === 'note')) {
    const credit = layers.find(L => FOOT_SRC.includes(L.src) && L.src !== 'note' && +L.y >= H * .7) ||
      layers.find(L => L.src === 'credit' || L.src === 'illus');
    let note = { src: 'note', x: 34, y: H - 52, w: W - 68, size: 18, font: 'plex',
      color: '#f4f1ea', align: 'right', effect: 'shadow', effColor: '#000000', effSize: 1 };
    if (credit && credit.align === 'center') {
      note = { ...note, y: Math.min(+credit.y + 28, H - 52), align: 'center' };
    } else if (credit && credit.align === 'right') {
      note = { ...note, align: 'left' };
    } else if (credit) {
      const split = Math.max(34, Math.min(W - 34, +credit.x + +credit.w + 18));
      note = { ...note, x: split, w: W - 34 - split };
    }
    if (credit && +credit.noteBottom) note.noteBottom = +credit.noteBottom; // a style with its own frame keeps the note above it
    layers.push({ ...LDEF, ...note, id: 'auto-note' });
  }
  // The artist / collector line sits in a strip along the bottom, ~0.08" from the edge like printed cards.
  // Text, P/T badges and stickers that reach into that strip where the credit is get moved up or shortened.
  // Text that matters (name, cost, type, rules, P/T) stays inside the safety line, ⅛" inside the cut. It is
  // the words, not their panel, that must clear it, so a box only moves in or narrows as far as its words
  // (inside its padding) would otherwise cross the line.
  const sm = SAFE + 2;
  for (const A of layers) {
    if (['art', 'custom', 'rarity', ...FOOT_SRC].includes(A.src) || +A.rot) continue;
    const pad = +A.pad || 0;
    if (+A.x + pad < sm) { const d = sm - (+A.x + pad); A.x = +A.x + d; A.w = +A.w - d; }
    if (+A.x + +A.w - pad > W - sm) A.w = W - sm + pad - +A.x;
    // (tight line spacing lets tall capitals and accents rise above the box, so those get a little more room)
    const topLine = sm + 4 + Math.max(0, 1.15 - (+A.lh || 1.15)) * (+A.size || 30);
    if (+A.y + pad < topLine) { const d = topLine - (+A.y + pad); A.y = +A.y + d; if (+A.h > 0) A.h = Math.max(20, +A.h - d); }
    if (+A.h > 0 && +A.y + +A.h - pad > H - sm) A.h = Math.max(20, H - sm + pad - +A.y);
  }
  const footSz = A => Math.max(+A.size || 20, TEXT_FLOOR[A.src] || 16), backs = [], footerBoxes = [];
  for (const C of layers) {
    if (!FOOT_SRC.includes(C.src) || +C.rot) continue;
    if (C.id === 'auto-note') continue;
    const sz = footSz(C), pad = +C.pad || 0;
    if (+C.x < 34) { C.w = +C.w - (34 - +C.x); C.x = 34; }
    if (+C.x + +C.w > W - 34) C.w = W - 34 - +C.x;
    // where the credit's words actually are, and how many lines a long artist name wraps onto
    g.font = `600 ${sz}px "IBM Plex Sans", system-ui, sans-serif`;
    const txt = C.src === 'note' ? (o.note || '') : C.src === 'illus' ? 'Illustrated by ' + (o.artist || '') : [o.info, o.artist && '✎ ' + o.artist].filter(Boolean).join('   ');
    const full = g.measureText(txt).width * (C.upper ? 1.12 : 1) + (+C.ls || 0) * txt.length + 8;
    const nLines = C.fit ? 1 : Math.min(3, Math.max(1, Math.ceil(full / Math.max(40, +C.w - 2 * pad))));
    C.y = Math.min(+C.y, H - 24 - sz * 1.2 * nLines - pad * 2);
    const tw = Math.min(+C.w, full);
    const x0 = +C.x + (C.align === 'center' ? (+C.w - tw) / 2 : C.align === 'right' ? +C.w - tw : 0), x1 = x0 + tw;
    if (+C.y < H * .7) continue; // a credit placed higher up (an "Illustrated by" line under the title) is left alone
    // Keep the line off frame and panel edges: when an edge runs through it, centre it in the margin below that
    // edge, or when that margin is too thin, set it just above the edge.
    // (an outer border close to the trim is a floor instead: the line stays inside it)
    const th = sz * 1.15 * nLines, lines = [];
    let floor = H - 22;
    for (const A of layers) {
      if (A === C || FOOT_SRC.includes(A.src) || +A.rot || !(+A.h > 0)) continue;
      const bare = A.src !== 'custom' || !String(A.text || '').trim();
      const strip = +A.h < 60 && !(+A.bdW > 0); // a thin decorative band: the line can sit on it (with a backing)
      const box = A.src === 'art' || (bare && ((A.bg && A.bg !== 'none') || +A.bdW > 0));
      if (!box || strip || +A.x >= x1 + 4 || +A.x + +A.w <= x0 - 4) continue;
      const m = (+A.bdW || 0) / 2 + 6; // clearance from this line
      for (const [e, bot] of [[+A.y, false], [+A.y + +A.h, true]]) {
        if (bot && e >= H - 44 && e < H - 4 && +A.y < H * .5) floor = Math.min(floor, e - (+A.bdW || 0) - 6);
        else if (e > H * .6 && e < H - 4) lines.push({ e, m, A, bot });
      }
    }
    lines.sort((p, q) => p.e - q.e);
    const t0 = Math.min(+C.y + pad, floor - th); // where the words would go
    // the clear bands between frame lines, and the nearest spot in one that the words fit
    let t = t0, best = Infinity;
    for (let k = 0; k <= lines.length; k++) {
      const s = k ? lines[k - 1].e + lines[k - 1].m : H * .6, e = k < lines.length ? Math.min(floor, lines[k].e - lines[k].m) : floor;
      if (e - s < th) continue;
      const pos = t0 >= s && t0 + th <= e ? t0 : e - s < th * 2.6 ? (s + e - th) / 2 : Math.min(Math.max(t0, s + 4), e - th - 4);
      if (Math.abs(pos - t0) < best) { best = Math.abs(pos - t0); t = pos; }
    }
    // nowhere close: shorten the frames that end just above the trim so the line fits under them
    if (best > 8) {
      const low = lines.filter(L => L.e > floor - th - L.m - 1);
      if (low.length && low.every(L => L.bot && floor - th - L.m - +L.A.y >= 80 && L.e - (floor - th - L.m) < 40)) {
        for (const L of low) L.A.h = floor - th - L.m - +L.A.y;
        t = floor - th;
      }
    }
    C.y = t - pad;
    if (C.src === 'credit' || C.src === 'illus') footerBoxes.push({ left: x0, right: x1, top: t, bottom: t + th });
    const top = +C.y - 6, bottom = +C.y + sz * 1.3 + pad * 2;
    for (const A of layers) {
      if (A === C || FOOT_SRC.includes(A.src) || A.src === 'art' || +A.rot || A.vert) continue;
      if (A.src === 'custom' && (!String(A.text || '').trim() || +A.h >= 80)) continue; // backgrounds and frames
      const ah = +A.h > 0 ? +A.h : (+A.size || 30) * 1.3 + (+A.pad || 0) * 2;
      const aTop = +A.y, aBot = aTop + ah;
      // a bare P/T only takes up the width of its numbers, not its whole box
      let ax0 = +A.x, ax1 = ax0 + +A.w;
      if (A.src === 'pt' && (!A.bg || A.bg === 'none') && o.pt) {
        g.font = `700 ${+A.size || 30}px "IBM Plex Sans", system-ui, sans-serif`;
        const pw = Math.min(+A.w, g.measureText(String(o.pt)).width * 1.15 + 2 * (+A.pad || 0));
        if (A.align === 'right') ax0 = ax1 - pw; else if (A.align === 'center') { ax0 += (+A.w - pw) / 2; ax1 = ax0 + pw; } else ax1 = ax0 + pw;
      }
      if (aBot <= top || aTop >= bottom || ax0 >= x1 + 8 || ax1 <= x0 - 8) continue;
      if (+A.h > 0 && aTop < top - 60) {                          // a text box: its words end above the strip,
        if (A.bg && A.bg !== 'none') {                             // but its panel keeps its size, credit on top
          backs.push([A, { ...A, src: 'custom', text: ' ', id: undefined }]);
          A.bg = 'none'; A.bdW = 0;
        }
        A.h = top - aTop;
      }
      else A.y = top - ah;                                       // a badge or a line: lift it above the strip
    }
  }
  for (const [A, back] of backs) layers.splice(layers.indexOf(A), 0, back);
  // Backgrounds (plain panels, fades, washes) that reach an edge of the card carry on into the bleed, so the
  // print file continues them instead of stopping at the cut line.
  for (const A of layers) {
    if (A.src !== 'custom' || String(A.text || '').trim() || !(+A.h >= 80) || +A.rot || +A.bdW > 0 || +A.rad > 0) continue;
    const x0 = +A.x, y0 = +A.y, x1 = x0 + +A.w, y1 = y0 + +A.h;
    const nx0 = x0 <= .5 ? -BLEED : x0, ny0 = y0 <= .5 ? -BLEED : y0, nx1 = x1 >= W - .5 ? W + BLEED : x1, ny1 = y1 >= H - .5 ? H + BLEED : y1;
    A.x = nx0; A.y = ny0; A.w = nx1 - nx0; A.h = ny1 - ny0;
  }
  // and it's drawn last, so stripes, wear and frame pieces never cover it
  layers.push(...layers.splice(0).sort((p, q) => (FOOT_SRC.includes(p.src) ? 1 : 0) - (FOOT_SRC.includes(q.src) ? 1 : 0)));
  const RULES = ['rules', 'rulesflavor', 'rulesx', 'dialog', 'flavor'];
  for (const R of layers) {
    if (!RULES.includes(R.src) || !(+R.h > 0) || R.vert) continue;
    let grow = 0;
    try { grow = drawLayer(g, R, o, true) || 0; } catch (e) { grow = 0; }
    if (!(grow > .5)) continue;
    grow = Math.ceil(grow);
    const top = +R.y, l = +R.x, r = +R.x + +R.w, overlapsX = A => +A.x < r && +A.x + (+A.w || 0) > l;
    const hOf = A => +A.h > 0 ? +A.h : (+A.size || 30) * 1.4;
    const framedOf = A => A.src === 'art' || (A.src === 'custom' && +A.h >= 80 && +A.h < H * .85 && A.bg && A.bg !== 'none'); // thin bars and rules move instead
    let limit = top - grow - 12; // the art and frames must end above this
    const frames = [];
    for (const A of layers) {
      // (rotated side text runs along an edge; its unrotated box says nothing about where it sits)
      if (A === R || +A.rot || A.keep || !overlapsX(A)) continue; // (keep: a poster's art, which the text grows over)
      const aTop = +A.y, aBot = aTop + hOf(A);
      // a panel the text box sits inside (a window, a plaque): it grows with the text
      if (A.src !== 'art' && +A.h > 0 && +A.h < H * .85 && aTop <= top + 2 && aBot >= top + +R.h - 2 && +A.x <= l + 2 && +A.x + +A.w >= r - 2) { A.y = aTop - grow; A.h = +A.h + grow; continue; }
      if (framedOf(A)) { if (aTop < top) frames.push(A); continue; }
      if (aTop < top - 4 && aTop + hOf(A) / 2 < top && aTop >= top - 320) { A.y = aTop - grow; limit = Math.min(limit, A.y - 12); } // just above the box: move up with it
    }
    for (const A of frames) { const aTop = +A.y, aBot = aTop + hOf(A); if (aBot > limit) A.h = Math.max(60, limit - aTop); }
    R.y = top - grow; R.h = +R.h + grow;
  }
  return layers;
}
function renderCustom(g, o, bleed) {
  o = { ...o, layers: reflowLayers(g, o) };
  const feet = o.layers.filter(L => FOOT_SRC.includes(L.src));
  // Text boxes drawn on this card so far (card units); the footer adds its own, then the note avoids them all.
  const ink = { inv: g.getTransform().inverse(), boxes: [], skip: false };
  const isPanel = L => L.src === 'art' || (L.src === 'custom' && !String(L.text || '').replace(/\u00a0/g, '').trim());
  if (feet.length) footerPass = () => {
    inkLog = ink;
    let auto = null;
    const before = ink.boxes.length;
    try {
      for (const L of feet) {
        if (L.id === 'auto-note') { auto = L; continue; }
        const b = drawLayer(g, { ...LDEF, ...L }, o);
        if (b && !b.resizeW) logInkBounds(b);
        if (b && g === ctx) st.layerBounds.push(b);
      }
    } finally { inkLog = null; }
    // the footer band: from one note-height above the highest footer line (the credit) down to the card's edge
    const foot = ink.boxes.slice(before).filter(B => B.top > H * .7);
    const footTop = foot.length ? Math.min(...foot.map(B => B.top)) : H - 60;
    if (auto) drawAutoNote(g, o, placeAutoNote(g, o, auto, ink.boxes, footTop));
  };
  const ar = artRect(o);
  g.save();
  if (ar.win) {
    // drawn with its layer below
  } else if (o.border === 'none' && !(curArt || st).img && !(o.layers || []).length) { // blank template: plain white, edge to edge
    g.fillStyle = '#ffffff'; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);
  } else if (o.border === 'none') {
    drawArt(g, ar, (curArt || st).img);
    if (bleed) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#0b0b0c'; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2); }
  } else {
    g.beginPath(); g.roundRect(ar.x, ar.y, ar.w, ar.h, 14); g.clip();
    drawArt(g, ar, (curArt || st).img);
  }
  g.restore();
  const rec = g === ctx;
  if (rec) st.layerBounds = [];
  for (const L of o.layers || []) {
    if (L.src === 'art' && ar.win) { // an art window: pasted-in, with slightly uneven edges
      g.save();
      if (ar.clean) { artShape(g, ar.x, ar.y, ar.w, ar.h, ar.arch, ar.rad, ar.crt); g.clip(); }
      else {
        const R = rng(ar.x * 7 + ar.y * 13 + ar.w), j = () => (R() - .5) * 5;
        g.beginPath(); g.moveTo(ar.x + j(), ar.y + j());
        for (const [px, py] of [[ar.x + ar.w, ar.y], [ar.x + ar.w, ar.y + ar.h], [ar.x, ar.y + ar.h]]) g.lineTo(px + j(), py + j());
        g.closePath(); g.clip();
      }
      drawArt(g, ar, (curArt || st).img);
      if (ar.crt) crtGlass(g, ar.x, ar.y, ar.w, ar.h);
      g.restore();
    }
    if (FOOT_SRC.includes(L.src)) continue; // drawn after the effects (see footerPass)
    inkLog = ink; ink.skip = isPanel(L);
    let b;
    try { b = drawLayer(g, { ...LDEF, ...L }, o); if (b && !b.resizeW && !ink.skip) logInkBounds(b); }
    finally { inkLog = null; ink.skip = false; }
    if (b && rec) st.layerBounds.push(b);
  }
}

