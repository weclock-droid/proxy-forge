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
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'cigpack', pad: 0, effect: 'none' },
    { src: 'cost', x: 526, y: 44, w: 180, size: 34, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'custom', text: 'FINE QUALITY  ·  EST. 1993', x: 46, y: 48, w: 260, size: 15, font: 'oswald', color: '#f3ede0', ls: 3, align: 'left', effect: 'shadow', effColor: '#000000', effSize: .8 },
    { src: 'name', x: 46, y: 126, w: 658, size: 84, font: 'anton', upper: true, color: '#181818', align: 'center', fit: true, lh: .92, effect: 'outline', effColor: '#f3ede0', effSize: 1.4 },
    { src: 'type', x: 56, y: 218, w: 638, size: 22, font: 'oswald', upper: true, tintInk: 'deep', color: '#2a2218', align: 'center', fit: true, ls: 6, effect: 'none' },
    { src: 'art', x: 70, y: 282, w: 610, h: 406, bg: 'box', effect: 'none' },
    { src: 'rulesflavor', x: 64, y: 786, w: 510, h: 170, size: 25, font: 'crimson', color: '#141414', align: 'left', vmid: true, lh: 1.15, pip: 'classic', effect: 'none' },
    { src: 'pt', x: 586, y: 896, w: 106, size: 38, font: 'anton', color: '#141414', align: 'center', bg: 'box', bgColor: '#efe8d5', bgOp: 1, pad: 6, rad: 2, bdW: 3, bdColor: '#141414', effect: 'none' },
    { src: 'credit', x: 48, y: 984, w: 460, size: 14, font: 'plex', color: '#3a3228', effect: 'none' },
  ],
  shehulk: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'shehulk', pad: 0, effect: 'none' },
    { src: 'custom', text: 'THE\nSENSATIONAL', x: 142, y: 96, w: 118, size: 26, font: 'oswald', upper: true, color: '#d61c1c', align: 'center', lh: .92, effect: 'outline', effColor: '#ffffff', effSize: 1.1 },
    { src: 'name', x: 262, y: 90, w: 382, size: 100, font: 'bangers', upper: true, color: '#d61c1c', align: 'left', fit: true, lh: .86, ls: 2, effect: 'extrude', effColor: '#f5e038', effSize: 1.3 },
    { src: 'cost', x: 652, y: 40, w: 58, size: 34, vert: true, align: 'center', bg: 'box', bgColor: '#ffffff', bgOp: 1, pad: 6, rad: 28, bdW: 3.5, bdColor: '#0b0b0c', pip: 'outline', pipColor: '#0b0b0c', effect: 'none' },
    { src: 'type', x: 42, y: 318, w: 224, size: 22, font: 'oswald', upper: true, color: '#ffffff', align: 'center', fit: true, rot: -12, bg: 'box', bgColor: '#0b0b0c', bgOp: 1, pad: 10, rad: 0, bdW: 3, bdColor: '#0b0b0c', effect: 'none' },
    { src: 'rules', x: 422, y: 368, w: 268, h: 220, size: 21, font: 'comic', upper: true, color: '#ffffff', align: 'center', vmid: true, lh: 1.08, pip: 'classic', effect: 'none' },
    { src: 'flavor', x: 468, y: 632, w: 240, h: 98, size: 19, font: 'comic', upper: true, color: '#ffe033', align: 'center', vmid: true, lh: 1.06, rot: 6, bg: 'box', bgColor: '#0b0b0c', bgOp: 1, pad: 10, rad: 0, bdW: 3, bdColor: '#0b0b0c', effect: 'none' },
    { src: 'pt', x: 582, y: 868, w: 128, size: 68, font: 'bangers', color: '#ffffff', align: 'center', rot: 14, effect: 'outline', effColor: '#0b0b0c', effSize: 1.6 },
    { src: 'credit', x: 42, y: 992, w: 666, size: 15, font: 'plex', color: '#ffffff', align: 'left', effect: 'none' },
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
    { src: 'custom', text: ' ', x: 34, y: 36, w: 682, h: 84, bg: 'box', bgColor: '#f6f3ec', bgOp: .96, pad: 0, rad: 12, bdW: 5, bdColor: '#d4a637', effect: 'none' },
    { src: 'name', x: 56, y: 46, w: 456, size: 44, font: 'spectral', color: '#1d2230', fit: true, effect: 'none' },
    { src: 'cost', x: 516, y: 52, w: 180, size: 40, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'art', x: 44, y: 136, w: 662, h: 456, bg: 'box', rad: 18, bdW: 6, bdColor: '#d4a637', effect: 'none' },
    { src: 'custom', text: ' ', x: 44, y: 136, w: 662, h: 456, bg: 'kintsugicross', bgOp: 1, pad: 0, effect: 'none' },
    { src: 'type', x: 40, y: 608, w: 670, size: 26, font: 'spectral', color: '#1d2230', fit: true, bg: 'box', bgColor: '#f6f3ec', bgOp: .96, pad: 12, rad: 10, bdW: 4, bdColor: '#d4a637', effect: 'none' },
    { src: 'rulesflavor', x: 40, y: 678, w: 670, h: 244, size: 31, font: 'crimson', color: '#1a1c22', lh: 1.18, bg: 'box', bgColor: '#f6f3ec', bgOp: .96, pad: 24, rad: 12, bdW: 4, bdColor: '#d4a637', pip: 'classic', effect: 'none' },
    { src: 'pt', x: 574, y: 932, w: 136, size: 34, font: 'spectral', color: '#1d2230', align: 'center', bg: 'box', bgColor: '#f6f3ec', bgOp: .96, pad: 10, rad: 10, bdW: 4, bdColor: '#d4a637', effect: 'none' },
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
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, bg: 'pokeframe', pad: 0, effect: 'none' },
    { src: 'typeleft', x: 50, y: 50, w: 124, size: 16, font: 'plex', upper: true, italic: true, color: '#1f2329', fit: true, align: 'center', bg: 'box', bgColor: '#e4e7ec', bgOp: 1, pad: 6, rad: 12, bdW: 2.5, bdColor: '#7c828d', effect: 'none' },
    { src: 'name', x: 204, y: 44, w: 324, size: 42, font: 'rubik', color: '#111318', fit: true, effect: 'none' },
    { src: 'cost', x: 534, y: 46, w: 174, size: 36, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'art', x: 58, y: 114, w: 634, h: 404, bg: 'box', effect: 'none' },
    { src: 'subtype', x: 68, y: 534, w: 614, size: 18, font: 'plex', italic: true, color: '#1d2026', align: 'center', fit: true, bg: 'box', bgColor: '#dce0e8', bgOp: 1, pad: 6, rad: 4, bdW: 2, bdColor: '#6f7580', effect: 'none' },
    { src: 'rulesflavor', x: 56, y: 586, w: 638, h: 304, size: 27, font: 'plex', color: '#14161a', lh: 1.18, vmid: true, bg: 'box', bgColor: '#ffffff', bgOp: .52, pad: 14, rad: 8, pip: 'classic', kw: 'color', kwColor: '#14161a', effect: 'none' },
    { src: 'pt', x: 544, y: 918, w: 158, size: 34, font: 'rubik', color: '#14161a', align: 'center', bg: 'box', bgColor: '#e8ebf0', bgOp: .95, pad: 8, rad: 20, bdW: 3, bdColor: '#8d939e', effect: 'none' },
    { src: 'credit', x: 50, y: 982, w: 460, size: 15, font: 'plex', italic: true, color: '#1f2228', effect: 'none' },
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
  'tactical-fullart': () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-full-scrim', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-full-chrome', effect: 'none' },
    { src: 'name', x: 54, y: 42, w: 480, h: 42, pad: 0, size: 32, font: 'oswald', upper: true, color: '#f4f7fc', align: 'left', vmid: true, fit: true, ls: 0.8, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'realname', x: 56, y: 84, w: 380, h: 24, pad: 0, size: 16, font: 'plex', italic: true, color: '#d4af37', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'cost', x: 542, y: 50, w: 158, pad: 0, size: 32, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 54, y: 544, w: 540, h: 48, pad: 0, keep: true, size: 24, font: 'oswald', upper: true, color: '#eef3fa', align: 'left', vmid: true, fit: true, ls: 1.2, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'rarity', x: 642, y: 554, w: 44, pad: 0, size: 28, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 60, y: 612, w: 630, h: 336, size: 23, font: 'plex', color: '#f4f7fc', lh: 1.16, bg: 'none', pad: 6, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 0.9 },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-pt', effect: 'none' },
    { src: 'pt', x: 590, y: 924, w: 112, h: 52, pad: 0, size: 34, font: 'plex', color: '#ffffff', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'credit', x: 52, y: 972, w: 480, size: 13, noteBottom: 1010, font: 'plex', color: '#b8c4d6', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'tactical-framed': () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-framed-bg', effect: 'none' },
    { src: 'art', x: 42, y: 126, w: 666, h: 404, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-framed-chrome', effect: 'none' },
    { src: 'name', x: 54, y: 42, w: 480, h: 42, pad: 0, size: 32, font: 'oswald', upper: true, color: '#f4f7fc', align: 'left', vmid: true, fit: true, ls: 0.8, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'realname', x: 56, y: 84, w: 380, h: 24, pad: 0, size: 16, font: 'plex', italic: true, color: '#d4af37', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'cost', x: 542, y: 50, w: 158, pad: 0, size: 32, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 54, y: 544, w: 540, h: 48, pad: 0, keep: true, size: 24, font: 'oswald', upper: true, color: '#eef3fa', align: 'left', vmid: true, fit: true, ls: 1.2, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'rarity', x: 642, y: 554, w: 44, pad: 0, size: 28, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 60, y: 612, w: 630, h: 336, size: 23, font: 'plex', color: '#f4f7fc', lh: 1.16, bg: 'none', pad: 6, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 0.9 },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-pt', effect: 'none' },
    { src: 'pt', x: 590, y: 924, w: 112, h: 52, pad: 0, size: 34, font: 'plex', color: '#ffffff', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'credit', x: 52, y: 972, w: 480, size: 13, noteBottom: 1010, font: 'plex', color: '#b8c4d6', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'tactical-dossier': () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-dossier-bg', effect: 'none' },
    { src: 'art', x: 42, y: 126, w: 666, h: 434, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-dossier-chrome', effect: 'none' },
    { src: 'name', x: 54, y: 42, w: 480, h: 42, pad: 0, size: 32, font: 'oswald', upper: true, color: '#f4f7fc', align: 'left', vmid: true, fit: true, ls: 0.8, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'realname', x: 56, y: 84, w: 380, h: 24, pad: 0, size: 16, font: 'plex', italic: true, color: '#d4af37', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'cost', x: 542, y: 50, w: 158, pad: 0, size: 32, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 54, y: 574, w: 540, h: 48, pad: 0, keep: true, size: 24, font: 'oswald', upper: true, color: '#eef3fa', align: 'left', vmid: true, fit: true, ls: 1.2, effect: 'shadow', effColor: '#000000', effSize: 1 },
    { src: 'rarity', x: 642, y: 584, w: 44, pad: 0, size: 28, align: 'right', effect: 'none' },
    { src: 'rulesflavor', x: 60, y: 642, w: 630, h: 306, size: 23, font: 'plex', color: '#f4f7fc', lh: 1.16, bg: 'none', pad: 6, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 0.9 },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'tact-pt', effect: 'none' },
    { src: 'pt', x: 590, y: 924, w: 112, h: 52, pad: 0, size: 34, font: 'plex', color: '#ffffff', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'credit', x: 52, y: 972, w: 480, size: 13, noteBottom: 1010, font: 'plex', color: '#b8c4d6', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  lcars: () => [
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'lcars-bg', effect: 'none' },
    { src: 'art', x: 114, y: 114, w: 594, h: 410, rad: 14, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'lcars-artframe', effect: 'none' },
    { src: 'name', x: 122, y: 42, w: 430, h: 44, pad: 0, size: 32, font: 'oswald', upper: true, color: '#ffbe66', align: 'left', vmid: true, fit: true, ls: 0.8, effect: 'none' },
    { src: 'realname', x: 122, y: 86, w: 360, h: 20, pad: 0, size: 15, font: 'plex', italic: true, color: '#9dc4eb', align: 'left', vmid: true, fit: true, effect: 'none' },
    { src: 'cost', x: 560, y: 48, w: 140, pad: 0, size: 28, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'lcars-type', effect: 'none' },
    { src: 'type', x: 130, y: 536, w: 514, h: 38, pad: 0, keep: true, size: 22, font: 'oswald', upper: true, color: '#070b14', align: 'left', vmid: true, fit: true, ls: 0.8, effect: 'none' },
    { src: 'rarity', x: 660, y: 544, w: 34, pad: 0, size: 22, align: 'right', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'lcars-rules', effect: 'none' },
    { src: 'rulesflavor', x: 134, y: 616, w: 554, h: 282, size: 25, font: 'plex', color: '#eef6ff', lh: 1.2, bg: 'none', pad: 4, pip: 'classic', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'lcars-pt', effect: 'none' },
    { src: 'pt', x: 586, y: 922, w: 120, h: 42, pad: 0, size: 28, font: 'oswald', color: '#060912', align: 'center', vmid: true, fit: true, effect: 'none' },
    { src: 'credit', x: 118, y: 974, w: 460, size: 14, noteBottom: 1010, font: 'plex', color: '#9dc4eb', effect: 'none' },
  ],
  'hyrule-fullart': () => [
    // Mythic / Rare — full-bleed portrait art, mossy/gold filigree vignette, translucent emerald rules veil
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-full-scrim', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-full-chrome', effect: 'none' },
    { src: 'name', x: 54, y: 40, w: 478, h: 44, pad: 0, size: 36, font: 'cinzel', color: '#fdf5dc', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'realname', x: 56, y: 88, w: 430, h: 30, pad: 0, size: 24, font: 'crimson', italic: true, color: '#f5dc8e', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'cost', x: 540, y: 50, w: 158, pad: 0, size: 32, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 56, y: 566, w: 580, h: 44, pad: 0, keep: true, size: 25, font: 'cinzel', color: '#f9f1d6', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.1 },
    { src: 'rulesflavor', x: 60, y: 626, w: 630, h: 318, size: 30, font: 'crimson', color: '#f7f3e8', lh: 1.18, bg: 'none', pad: 6, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 0.9 },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-pt-gold', effect: 'none' },
    { src: 'pt', x: 586, y: 915, w: 114, h: 45, pad: 0, size: 38, font: 'cinzel', color: '#fdf5dc', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.4 },
    { src: 'credit', x: 62, y: 982, w: 360, size: 14, font: 'plex', color: '#d8cfa8', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
    { src: 'note', x: 428, y: 982, w: 256, size: 14, font: 'plex', color: '#d8cfa8', align: 'right', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'hyrule-uncommon': () => [
    // Uncommon — ornate Hylian carved-stone & hammered-gold frame with warm parchment rules box
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-uncommon-bg', effect: 'none' },
    { src: 'art', x: 48, y: 134, w: 654, h: 402, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-uncommon-chrome', effect: 'none' },
    { src: 'name', x: 56, y: 40, w: 476, h: 44, pad: 0, size: 36, font: 'cinzel', color: '#fdf4d6', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'realname', x: 58, y: 88, w: 430, h: 30, pad: 0, size: 24, font: 'crimson', italic: true, color: '#f5dc8e', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'cost', x: 540, y: 50, w: 156, pad: 0, size: 31, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 58, y: 550, w: 578, h: 44, pad: 0, keep: true, size: 25, font: 'cinzel', color: '#fdf4d6', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.0 },
    { src: 'rulesflavor', x: 62, y: 610, w: 626, h: 330, size: 30, font: 'crimson', color: '#1d160c', lh: 1.18, bg: 'none', pad: 6, pip: 'classic', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-pt-gold', effect: 'none' },
    { src: 'pt', x: 586, y: 915, w: 114, h: 45, pad: 0, size: 38, font: 'cinzel', color: '#fdf4d6', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'credit', x: 62, y: 982, w: 360, size: 14, font: 'plex', color: '#d8cfa8', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
    { src: 'note', x: 428, y: 982, w: 256, size: 14, font: 'plex', color: '#d8cfa8', align: 'right', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'hyrule-common': () => [
    // Common — clean dungeon-slate & bronze frame with warm parchment rules box
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-common-bg', effect: 'none' },
    { src: 'art', x: 48, y: 134, w: 654, h: 402, bg: 'box', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-common-chrome', effect: 'none' },
    { src: 'name', x: 56, y: 40, w: 476, h: 44, pad: 0, size: 36, font: 'cinzel', color: '#fdf4d6', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'realname', x: 58, y: 88, w: 430, h: 30, pad: 0, size: 24, font: 'crimson', italic: true, color: '#f5dc8e', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'cost', x: 540, y: 50, w: 156, pad: 0, size: 31, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 58, y: 550, w: 578, h: 44, pad: 0, keep: true, size: 25, font: 'cinzel', color: '#fdf4d6', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.0 },
    { src: 'rulesflavor', x: 62, y: 610, w: 626, h: 330, size: 30, font: 'crimson', color: '#1a1610', lh: 1.18, bg: 'none', pad: 6, pip: 'classic', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-pt-stone', effect: 'none' },
    { src: 'pt', x: 586, y: 915, w: 114, h: 45, pad: 0, size: 38, font: 'cinzel', color: '#fdf4d6', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'credit', x: 62, y: 982, w: 360, size: 14, font: 'plex', color: '#d8cfa8', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
    { src: 'note', x: 428, y: 982, w: 256, size: 14, font: 'plex', color: '#d8cfa8', align: 'right', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'hyrule-land': () => [
    // Land — Full-Art Scenic Hyrule Land: edge-to-edge vista + slim header + lowered translucent rules veil
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-land-scrim', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-land-chrome', effect: 'none' },
    { src: 'name', x: 54, y: 40, w: 500, h: 44, pad: 0, size: 36, font: 'cinzel', color: '#fdf5dc', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.4 },
    { src: 'realname', x: 56, y: 88, w: 460, h: 30, pad: 0, size: 24, font: 'crimson', italic: true, color: '#f5dc8e', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'cost', x: 556, y: 50, w: 140, pad: 0, size: 30, align: 'right', pip: 'classic', effect: 'none' },
    { src: 'type', x: 56, y: 660, w: 580, h: 44, pad: 0, keep: true, size: 25, font: 'cinzel', color: '#f9f1d6', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.1 },
    { src: 'rulesflavor', x: 62, y: 718, w: 626, h: 224, size: 30, font: 'crimson', color: '#f7f3e8', lh: 1.2, bg: 'none', pad: 8, vmid: true, pip: 'classic', effect: 'shadow', effColor: '#000000', effSize: 0.9 },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-pt-gold', effect: 'none' },
    { src: 'pt', x: 586, y: 915, w: 114, h: 45, pad: 0, size: 38, font: 'cinzel', color: '#fdf4d6', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'credit', x: 62, y: 982, w: 360, size: 14, font: 'plex', color: '#d8cfa8', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
    { src: 'note', x: 428, y: 982, w: 256, size: 14, font: 'plex', color: '#d8cfa8', align: 'right', effect: 'shadow', effColor: '#000000', effSize: 0.8 },
  ],
  'hyrule-basic': () => [
    // Basic Land — nearly 100% full-bleed art, slim translucent header + Triforce icon + tiny footer
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-basic-scrim', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-basic-chrome', effect: 'none' },
    { src: 'name', x: 56, y: 40, w: 580, h: 44, pad: 0, size: 38, font: 'cinzel', color: '#fdf5dc', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'realname', x: 58, y: 88, w: 480, h: 30, pad: 0, size: 24, font: 'crimson', italic: true, color: '#f5dc8e', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.3 },
    { src: 'credit', x: 62, y: 982, w: 360, size: 14, font: 'plex', color: '#e0d6b8', effect: 'shadow', effColor: '#000000', effSize: 1.0 },
    { src: 'note', x: 428, y: 982, w: 256, size: 14, font: 'plex', color: '#e0d6b8', align: 'right', effect: 'shadow', effColor: '#000000', effSize: 1.0 },
  ],
  'hyrule-token': () => [
    // Token — full-bleed creature art, slim title bar, compact bottom type bar + P/T box (no empty rules box)
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-token-scrim', effect: 'none' },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-token-chrome', effect: 'none' },
    { src: 'name', x: 54, y: 42, w: 580, h: 46, pad: 0, size: 38, font: 'cinzel', color: '#fdf5dc', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.5 },
    { src: 'type', x: 56, y: 912, w: 500, h: 46, pad: 0, keep: true, size: 24, font: 'cinzel', color: '#f9f1d6', align: 'left', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.1 },
    { src: 'custom', text: '\u00a0', x: 0, y: 0, w: 750, h: 1050, size: 20, bg: 'hyrule-pt-token', effect: 'none' },
    { src: 'pt', x: 586, y: 915, w: 114, h: 45, pad: 0, size: 38, font: 'cinzel', color: '#fdf5dc', align: 'center', vmid: true, fit: true, effect: 'shadow', effColor: '#000000', effSize: 1.4 },
    { src: 'credit', x: 62, y: 982, w: 360, size: 14, font: 'plex', color: '#d8cfa8', effect: 'shadow', effColor: '#000000', effSize: 0.9 },
    { src: 'note', x: 428, y: 982, w: 256, size: 14, font: 'plex', color: '#d8cfa8', align: 'right', effect: 'shadow', effColor: '#000000', effSize: 0.9 },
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

const LCARS_PAL = {
  W: { elbow: '#f2c96b', seg1: '#7ec4ff', seg2: '#f0e6cc', seg3: '#eb9a6e', title: '#ffe399', sub: '#a6d4ff', border: '#f0e6cc', panel: '#b8a878', pt: '#f2c96b', pt2: '#fae39c', glow: 'rgba(240,230,204,0.16)', type: ['#f0e6cc', '#f2c96b', '#7ec4ff'] },
  U: { elbow: '#f2a944', seg1: '#6ab8ff', seg2: '#b894e6', seg3: '#e88c66', title: '#ffbe66', sub: '#6ab8ff', border: '#6ab8ff', panel: '#3c78b8', pt: '#f2a944', pt2: '#f7cb6a', glow: 'rgba(28,62,108,0.28)', type: ['#b894e6', '#8b9cf0', '#6ab8ff'] },
  B: { elbow: '#b88ce8', seg1: '#58c4c4', seg2: '#d99852', seg3: '#c97a98', title: '#d5b3ff', sub: '#75d6d6', border: '#b88ce8', panel: '#7a5ca8', pt: '#d99852', pt2: '#f0bb78', glow: 'rgba(110,68,160,0.24)', type: ['#c97a98', '#b88ce8', '#58c4c4'] },
  R: { elbow: '#eb6352', seg1: '#f2a944', seg2: '#f08c68', seg3: '#f5c85b', title: '#ff967d', sub: '#f5c85b', border: '#eb6352', panel: '#b84c40', pt: '#f2a944', pt2: '#f7cb6a', glow: 'rgba(150,44,34,0.26)', type: ['#eb6352', '#f08c68', '#f5c85b'] },
  G: { elbow: '#5ec98c', seg1: '#4dc2c2', seg2: '#f2a944', seg3: '#c4d966', title: '#8ee6b2', sub: '#66d6d6', border: '#5ec98c', panel: '#3b8f64', pt: '#f2a944', pt2: '#f7cb6a', glow: 'rgba(42,128,86,0.24)', type: ['#4dc2c2', '#5ec98c', '#c4d966'] },
  M: { elbow: '#f2be4e', seg1: '#66ccff', seg2: '#c494f0', seg3: '#f08e66', title: '#ffd978', sub: '#7fd4ff', border: '#f2be4e', panel: '#a88a40', pt: '#f2be4e', pt2: '#ffe08a', glow: 'rgba(130,108,48,0.24)', type: ['#f2be4e', '#c494f0', '#66ccff'] },
  A: { elbow: '#f2a944', seg1: '#9eb6cc', seg2: '#6ab8ff', seg3: '#e88c66', title: '#ffbe66', sub: '#9eb6cc', border: '#9eb6cc', panel: '#60788f', pt: '#f2a944', pt2: '#f7cb6a', glow: 'rgba(78,104,130,0.24)', type: ['#9eb6cc', '#b8cde0', '#6ab8ff'] },
  L: { elbow: '#c9a978', seg1: '#6ab8ff', seg2: '#e8b684', seg3: '#8cb39e', title: '#f0d7a8', sub: '#9cc8e8', border: '#c9a978', panel: '#8c7654', pt: '#f2a944', pt2: '#f7cb6a', glow: 'rgba(110,92,60,0.24)', type: ['#c9a978', '#e8b684', '#6ab8ff'] },
  C: { elbow: '#f2a944', seg1: '#9eb6cc', seg2: '#6ab8ff', seg3: '#e88c66', title: '#ffbe66', sub: '#9eb6cc', border: '#9eb6cc', panel: '#60788f', pt: '#f2a944', pt2: '#f7cb6a', glow: 'rgba(78,104,130,0.24)', type: ['#9eb6cc', '#b8cde0', '#6ab8ff'] },
};

function drawLcarsTemplate(g, kind, L, o) {
  const col = cardColor(o);
  const p = LCARS_PAL[col] || LCARS_PAL.U;
  const hasPt = !!(o && String(o.pt || '').trim() && numberKind(o) === 'pt');
  const hasCost = !!(o && String(o.cost || '').trim());
  const hasRealName = !!(o && String(o.realName || '').trim());

  g.save();
  if (kind === 'bg') {
    // Full-bleed obsidian LCARS backdrop covering 1/8" bleed on all 4 sides
    g.fillStyle = '#04060c';
    g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);
    const rg = g.createRadialGradient(465, 360, 40, 465, 360, 620);
    rg.addColorStop(0, p.glow);
    rg.addColorStop(1, 'rgba(4, 6, 12, 0)');
    g.fillStyle = rg;
    g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);

    // Top-left sweeping LCARS elbow (strictly inside SAFE = 37.5)
    g.fillStyle = p.elbow;
    g.beginPath();
    g.moveTo(40, 96);
    g.quadraticCurveTo(40, 40, 98, 40);
    g.lineTo(116, 40);
    g.lineTo(116, 84);
    g.lineTo(104, 84);
    g.quadraticCurveTo(94, 84, 94, 98);
    g.lineTo(94, 148);
    g.lineTo(40, 148);
    g.closePath();
    g.fill();

    // Segmented left telemetry rail
    const segs = [
      [154, 114, p.seg1, 'SYS-' + (col || 'C')],
      [274, 72, p.seg2, 'LCARS'],
      [352, 134, p.seg3, '47-01'],
      [492, 92, p.elbow, 'MK-IV'],
      [590, 56, p.seg1, 'TRC'],
      [652, 152, p.seg2, '47457'],
      [810, 96, p.seg3, 'DATA'],
    ];
    for (const [sy, sh, fill, label] of segs) {
      g.fillStyle = fill;
      g.fillRect(40, sy, 54, sh);
      g.fillStyle = '#06080f';
      g.font = '700 11px "IBM Plex Sans", system-ui, sans-serif';
      g.textAlign = 'right';
      g.textBaseline = 'bottom';
      g.fillText(label, 88, sy + sh - 5);
    }

    // Bottom-left sweeping LCARS elbow + bottom bars
    g.fillStyle = p.elbow;
    g.beginPath();
    g.moveTo(40, 912);
    g.lineTo(94, 912);
    g.lineTo(94, 938);
    g.quadraticCurveTo(94, 954, 108, 954);
    g.lineTo(298, 954);
    g.lineTo(298, 976);
    g.lineTo(98, 976);
    g.quadraticCurveTo(40, 976, 40, 924);
    g.closePath();
    g.fill();

    if (hasPt) {
      g.fillStyle = p.seg1;
      g.fillRect(306, 954, 180, 22);
      g.fillStyle = p.seg2;
      g.fillRect(494, 954, 80, 22);
    } else {
      g.fillStyle = p.seg1;
      g.fillRect(306, 954, 240, 22);
      g.fillStyle = p.seg2;
      g.beginPath();
      g.roundRect(554, 954, 154, 22, 11);
      g.fill();
    }

    // Subtle right-edge status ticks (inside SAFE)
    g.fillStyle = p.seg3;
    g.beginPath(); g.roundRect(704, 44, 7, 42, 3.5); g.fill();
    g.fillStyle = p.seg1;
    g.globalAlpha = 0.72;
    g.beginPath(); g.roundRect(704, 120, 5, 58, 2.5); g.fill();
    g.fillStyle = p.elbow;
    g.beginPath(); g.roundRect(704, 186, 5, 28, 2.5); g.fill();
    g.fillStyle = p.seg2;
    g.beginPath(); g.roundRect(704, 594, 5, 86, 2.5); g.fill();
    g.fillStyle = p.seg3;
    g.beginPath(); g.roundRect(704, 688, 5, 42, 2.5); g.fill();
    g.globalAlpha = 1;

    // Top-right mana capsule when card has a mana cost
    if (hasCost) {
      g.fillStyle = '#10192b';
      g.beginPath();
      g.roundRect(554, 44, 144, 40, 20);
      g.fill();
      g.strokeStyle = p.border;
      g.lineWidth = 2;
      g.stroke();
    }

    // Sub-telemetry micro strip (hidden if realName is set so it never overlaps)
    if (!hasRealName) {
      g.fillStyle = p.sub;
      g.font = '700 10.5px "IBM Plex Sans", system-ui, sans-serif';
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText('STARFLEET DATABASE · ACCESS 47-ALPHA', 122, 97);
    }

  } else if (kind === 'artframe') {
    g.shadowColor = p.glow;
    g.shadowBlur = 12;
    g.strokeStyle = p.border;
    g.lineWidth = 3;
    g.beginPath();
    g.roundRect(114, 114, 594, 410, 14);
    g.stroke();
    g.shadowBlur = 0;

    // Corner targeting brackets
    const b = 18, r = 6;
    g.strokeStyle = p.elbow;
    g.lineWidth = 2.5;
    g.globalAlpha = 0.85;
    // TL
    g.beginPath(); g.moveTo(123, 123 + b); g.lineTo(123, 123 + r); g.quadraticCurveTo(123, 123, 123 + r, 123); g.lineTo(123 + b, 123); g.stroke();
    // TR
    g.beginPath(); g.moveTo(699 - b, 123); g.lineTo(699 - r, 123); g.quadraticCurveTo(699, 123, 699, 123 + r); g.lineTo(699, 123 + b); g.stroke();
    // BL
    g.beginPath(); g.moveTo(123, 515 - b); g.lineTo(123, 515 - r); g.quadraticCurveTo(123, 515, 123 + r, 515); g.lineTo(123 + b, 515); g.stroke();
    // BR
    g.beginPath(); g.moveTo(699 - b, 515); g.lineTo(699 - r, 515); g.quadraticCurveTo(699, 515, 699, 515 - r); g.lineTo(699, 515 - b); g.stroke();
    g.globalAlpha = 1;

  } else if (kind === 'type') {
    const gr = g.createLinearGradient(114, 536, 708, 536);
    gr.addColorStop(0, p.type[0]);
    gr.addColorStop(0.55, p.type[1]);
    gr.addColorStop(1, p.type[2]);
    g.fillStyle = gr;
    g.beginPath();
    g.roundRect(114, 536, 594, 38, 19);
    g.fill();

    // Right dark badge cap for the rarity/set icon
    if (o && o.rarity) {
      g.fillStyle = '#070b14';
      g.beginPath();
      g.roundRect(654, 540, 48, 30, 15);
      g.fill();
    }

  } else if (kind === 'rules') {
    const gr = g.createLinearGradient(114, 586, 114, 912);
    gr.addColorStop(0, 'rgba(16, 28, 52, 0.94)');
    gr.addColorStop(1, 'rgba(9, 16, 32, 0.96)');
    g.fillStyle = gr;
    g.beginPath();
    g.roundRect(114, 586, 594, 326, 14);
    g.fill();
    g.strokeStyle = p.panel;
    g.lineWidth = 2.5;
    g.stroke();

    g.fillStyle = p.elbow;
    g.font = '700 10.5px "IBM Plex Sans", system-ui, sans-serif';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('// SUBROUTINE · TACTICAL MATRIX', 136, 603);

  } else if (kind === 'pt') {
    if (!hasPt) { g.restore(); return; }
    const gr = g.createLinearGradient(584, 922, 708, 922);
    gr.addColorStop(0, p.pt);
    gr.addColorStop(1, p.pt2);
    g.fillStyle = gr;
    g.beginPath();
    g.roundRect(584, 922, 124, 42, 21);
    g.fill();
  }
  g.restore();
}

function hyrulePalette(o) {
  const c = (o && o.color) || 'M';
  const map = {
    W: { base: '#2b2418', dark: '#1a150e', mid: '#3a3020', trim: '#e0c46c' },
    U: { base: '#0f2136', dark: '#091422', mid: '#17314e', trim: '#d4af37' },
    B: { base: '#191326', dark: '#0f0b18', mid: '#261d3a', trim: '#c9a648' },
    R: { base: '#2b1412', dark: '#1a0c0a', mid: '#3d1d19', trim: '#d4a34a' },
    G: { base: '#102819', dark: '#0a1810', mid: '#183c26', trim: '#d4af37' },
    M: { base: '#12271d', dark: '#0b1812', mid: '#1c3b2c', trim: '#e6c660' },
    C: { base: '#1c2124', dark: '#121518', mid: '#293136', trim: '#c4ab64' },
    A: { base: '#1c2124', dark: '#121518', mid: '#293136', trim: '#c4ab64' },
    L: { base: '#1c2f22', dark: '#122016', mid: '#294432', trim: '#9e8244' },
  };
  return map[c] || map.M;
}

function drawTriforce(g, cx, cy, r, fill, stroke) {
  const h = r * 1.732;
  const tri = (tx, ty, s) => {
    const sh = s * 1.732;
    g.beginPath();
    g.moveTo(tx, ty - sh * 0.5);
    g.lineTo(tx - s, ty + sh * 0.5);
    g.lineTo(tx + s, ty + sh * 0.5);
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.stroke(); }
  };
  const s = r * 0.5;
  tri(cx, cy - h * 0.25, s);
  tri(cx - s, cy + h * 0.25, s);
  tri(cx + s, cy + h * 0.25, s);
}

function drawTriforceRarity(g, cx, cy, r, rarity) {
  const code = String(rarity || 'C').toUpperCase();
  const h = r * 1.732;
  const gr = g.createLinearGradient(cx - r, cy - h * 0.5, cx + r, cy + h * 0.5);
  let stroke = '#201808';
  let lw = 1.6;
  if (code === 'M') {
    gr.addColorStop(0, '#ffcb6b');
    gr.addColorStop(0.5, '#f07c20');
    gr.addColorStop(1, '#c43e0c');
    stroke = '#2b0900';
  } else if (code === 'R') {
    gr.addColorStop(0, '#fff2a8');
    gr.addColorStop(0.5, '#e2b73e');
    gr.addColorStop(1, '#a97a14');
    stroke = '#2b1d04';
  } else if (code === 'U') {
    gr.addColorStop(0, '#f4f8fc');
    gr.addColorStop(0.5, '#b6c4d2');
    gr.addColorStop(1, '#6d7e90');
    stroke = '#141c24';
  } else {
    gr.addColorStop(0, '#3d4348');
    gr.addColorStop(1, '#1d2124');
    stroke = '#e0d6bc';
    lw = 1.8;
  }
  g.save();
  g.lineWidth = lw;
  g.lineJoin = 'round';
  drawTriforce(g, cx, cy, r, gr, stroke);
  g.restore();
}

function drawHyruleMoss(g, alpha = 0.72) {
  g.save();
  g.globalAlpha = alpha;
  // Soft organic mossy clusters hugging the outer corners (clear of text & center art)
  const clusters = [
    [14, 18, 42, '#2d4f28'], [42, 4, 28, '#3f6b33'], [-8, 60, 34, '#243f21'],
    [736, 18, 40, '#2d4f28'], [708, 4, 26, '#467237'], [758, 58, 34, '#243f21'],
    [12, 1034, 46, '#284624'], [54, 1052, 30, '#3e6a32'], [-10, 990, 32, '#1f381c'],
    [738, 1034, 44, '#284624'], [696, 1050, 28, '#416f35'], [756, 988, 34, '#1f381c'],
  ];
  for (const [cx, cy, r, col] of clusters) {
    const gr = g.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    gr.addColorStop(0, col);
    gr.addColorStop(1, 'rgba(20, 38, 18, 0)');
    g.fillStyle = gr;
    g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
  }
  // Tiny leaf flecks along outer top/bottom edges
  const leaves = [
    [28, 28, 0.5, 11], [62, 16, -0.3, 9], [16, 86, 1.1, 8],
    [722, 26, -0.5, 11], [688, 14, 0.35, 9], [734, 84, -1.0, 8],
    [30, 1022, -0.6, 11], [72, 1034, 0.2, 8], [720, 1020, 0.65, 11], [678, 1036, -0.25, 8],
  ];
  for (const [lx, ly, rot, s] of leaves) {
    g.save();
    g.translate(lx, ly);
    g.rotate(rot);
    g.fillStyle = '#5c8c42';
    g.beginPath();
    g.ellipse(0, 0, s, s * 0.45, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  g.restore();
}

function drawHyruleTemplate(g, kind, L, o) {
  const poly = (pts) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); };
  const chamf = (x, y, w, h, c = 10) => [[x + c, y], [x + w - c, y], [x + w, y + c], [x + w, y + h - c], [x + w - c, y + h], [x + c, y + h], [x, y + h - c], [x, y + c]];
  const pal = hyrulePalette(o);
  const gold = '#d4af37';
  const goldBright = '#f0d47a';
  const bronze = '#9a8a68';

  const cornerFlourish = (col) => {
    g.save();
    g.strokeStyle = col;
    g.lineWidth = 2.6;
    const cs = [
      [[42, 76], [42, 42], [76, 42]],
      [[674, 42], [708, 42], [708, 76]],
      [[42, 974], [42, 1008], [76, 1008]],
      [[674, 1008], [708, 1008], [708, 974]],
    ];
    for (const [p1, p2, p3] of cs) {
      g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.lineTo(p3[0], p3[1]); g.stroke();
      g.fillStyle = col;
      g.beginPath(); g.arc(p2[0] + (p2[0] < 375 ? 9 : -9), p2[1] + (p2[1] < 525 ? 9 : -9), 3, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  };

  g.save();
  if (kind === 'full-scrim') {
    const top = g.createLinearGradient(0, -BLEED, 0, 170);
    top.addColorStop(0, 'rgba(8, 18, 12, 0.90)');
    top.addColorStop(0.6, 'rgba(8, 18, 12, 0.42)');
    top.addColorStop(1, 'rgba(8, 18, 12, 0.0)');
    g.fillStyle = top; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, 170 + BLEED);

    const bot = g.createLinearGradient(0, 500, 0, H + BLEED);
    bot.addColorStop(0, 'rgba(8, 18, 12, 0.0)');
    bot.addColorStop(0.24, 'rgba(10, 22, 15, 0.72)');
    bot.addColorStop(1, 'rgba(7, 15, 10, 0.95)');
    g.fillStyle = bot; g.fillRect(-BLEED, 500, W + BLEED * 2, H + BLEED - 500);
  } else if (kind === 'full-chrome') {
    // Subtle outer hairline gold filigree border inside safety
    poly(chamf(38, 38, 674, 974, 14));
    g.strokeStyle = 'rgba(230, 198, 96, 0.72)'; g.lineWidth = 2; g.stroke();
    cornerFlourish(goldBright);
    drawHyruleMoss(g, 0.72);

    // Translucent dark-emerald title bar
    poly(chamf(44, 36, 662, 88, 10));
    g.fillStyle = 'rgba(10, 22, 15, 0.74)'; g.fill();
    g.strokeStyle = gold; g.lineWidth = 1.8; g.stroke();

    // Translucent dark-emerald type bar + Triforce rarity icon
    poly(chamf(46, 566, 658, 44, 8));
    g.fillStyle = 'rgba(12, 26, 18, 0.84)'; g.fill();
    g.strokeStyle = goldBright; g.lineWidth = 2; g.stroke();
    drawTriforceRarity(g, 672, 588, 15, o && o.rarity);

    // Translucent emerald rules veil
    poly(chamf(48, 618, 654, 336, 10));
    g.fillStyle = 'rgba(8, 19, 13, 0.78)'; g.fill();
    g.strokeStyle = 'rgba(212, 175, 55, 0.78)'; g.lineWidth = 1.8; g.stroke();

    // Small Triforce divider emblem centered at top edge of rules veil
    drawTriforce(g, W / 2, 618, 11, goldBright, '#182b1e');
  } else if (kind === 'uncommon-bg' || kind === 'common-bg') {
    const isUncommon = kind === 'uncommon-bg';
    const bg = g.createLinearGradient(0, -BLEED, 0, H + BLEED);
    bg.addColorStop(0, isUncommon ? pal.dark : '#121514');
    bg.addColorStop(0.5, isUncommon ? pal.base : '#1e2421');
    bg.addColorStop(1, isUncommon ? pal.dark : '#121514');
    g.fillStyle = bg; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);

    // Subtle stone texture horizontal grain
    g.fillStyle = 'rgba(255, 248, 220, 0.025)';
    for (let y = -BLEED; y < H + BLEED; y += 8) g.fillRect(-BLEED, y, W + BLEED * 2, 2);
  } else if (kind === 'uncommon-chrome' || kind === 'common-chrome') {
    const isUncommon = kind === 'uncommon-chrome';
    const trim = isUncommon ? gold : bronze;
    const trimHi = isUncommon ? goldBright : '#b8a886';

    // Outer frame border
    poly(chamf(34, 34, 682, 982, 12));
    g.strokeStyle = trim; g.lineWidth = isUncommon ? 3 : 2.2; g.stroke();
    if (isUncommon) {
      poly(chamf(40, 40, 670, 970, 10));
      g.strokeStyle = 'rgba(240, 212, 122, 0.45)'; g.lineWidth = 1.2; g.stroke();
      cornerFlourish(trimHi);
    }

    // Header plate
    poly(chamf(46, 36, 658, 88, 8));
    g.fillStyle = isUncommon ? pal.mid : '#242a27'; g.fill();
    g.strokeStyle = trim; g.lineWidth = 2; g.stroke();

    // Art window bezel
    g.strokeStyle = trimHi; g.lineWidth = isUncommon ? 3 : 2.2;
    g.strokeRect(48, 134, 654, 402);
    if (isUncommon) {
      g.strokeStyle = '#0e0c08'; g.lineWidth = 1.4;
      g.strokeRect(45, 131, 660, 408);
    }

    // Type bar + Triforce rarity icon
    poly(chamf(46, 548, 658, 48, 7));
    g.fillStyle = isUncommon ? pal.mid : '#242a27'; g.fill();
    g.strokeStyle = trim; g.lineWidth = 2; g.stroke();
    drawTriforceRarity(g, 672, 572, 15, o && o.rarity);

    // Aged parchment rules box
    const rb = g.createLinearGradient(0, 606, 0, 952);
    if (isUncommon) { rb.addColorStop(0, '#f7f1de'); rb.addColorStop(1, '#e8dcc0'); }
    else { rb.addColorStop(0, '#efe8d5'); rb.addColorStop(1, '#dfd5bc'); }
    poly(chamf(48, 606, 654, 344, 8));
    g.fillStyle = rb; g.fill();
    g.strokeStyle = trim; g.lineWidth = isUncommon ? 2.4 : 2; g.stroke();
    if (isUncommon) {
      drawTriforce(g, W / 2, 606, 9, trimHi, '#3a2c10');
    }
  } else if (kind === 'land-scrim') {
    const top = g.createLinearGradient(0, -BLEED, 0, 155);
    top.addColorStop(0, 'rgba(8, 18, 12, 0.88)');
    top.addColorStop(0.65, 'rgba(8, 18, 12, 0.36)');
    top.addColorStop(1, 'rgba(8, 18, 12, 0.0)');
    g.fillStyle = top; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, 155 + BLEED);

    const bot = g.createLinearGradient(0, 590, 0, H + BLEED);
    bot.addColorStop(0, 'rgba(8, 18, 12, 0.0)');
    bot.addColorStop(0.26, 'rgba(10, 22, 15, 0.68)');
    bot.addColorStop(1, 'rgba(7, 15, 10, 0.94)');
    g.fillStyle = bot; g.fillRect(-BLEED, 590, W + BLEED * 2, H + BLEED - 590);
  } else if (kind === 'land-chrome') {
    // Full-art hairline gold-bronze border + compass corner flourishes
    poly(chamf(38, 38, 674, 974, 14));
    g.strokeStyle = 'rgba(220, 192, 110, 0.72)'; g.lineWidth = 2; g.stroke();
    cornerFlourish('#e6c97a');

    // Slim translucent top header plate
    poly(chamf(44, 36, 662, 88, 10));
    g.fillStyle = 'rgba(10, 24, 16, 0.72)'; g.fill();
    g.strokeStyle = gold; g.lineWidth = 1.8; g.stroke();

    // Lowered translucent type bar + Triforce rarity icon
    poly(chamf(46, 660, 658, 44, 8));
    g.fillStyle = 'rgba(12, 28, 19, 0.82)'; g.fill();
    g.strokeStyle = goldBright; g.lineWidth = 2; g.stroke();
    drawTriforceRarity(g, 672, 682, 15, o && o.rarity);

    // Compact translucent emerald rules veil with faint Triforce compass watermark
    poly(chamf(48, 712, 654, 236, 10));
    g.fillStyle = 'rgba(8, 20, 14, 0.76)'; g.fill();
    g.strokeStyle = 'rgba(212, 175, 55, 0.76)'; g.lineWidth = 1.8; g.stroke();

    g.save();
    g.strokeStyle = 'rgba(230, 198, 96, 0.14)'; g.lineWidth = 1.8;
    g.beginPath(); g.arc(W / 2, 830, 70, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(W / 2, 830, 58, 0, Math.PI * 2); g.stroke();
    drawTriforce(g, W / 2, 830, 34, 'rgba(230, 198, 96, 0.11)', 'rgba(230, 198, 96, 0.22)');
    g.restore();
  } else if (kind === 'basic-scrim') {
    const top = g.createLinearGradient(0, -BLEED, 0, 145);
    top.addColorStop(0, 'rgba(8, 18, 12, 0.84)');
    top.addColorStop(0.6, 'rgba(8, 18, 12, 0.30)');
    top.addColorStop(1, 'rgba(8, 18, 12, 0.0)');
    g.fillStyle = top; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, 145 + BLEED);

    const bot = g.createLinearGradient(0, 935, 0, H + BLEED);
    bot.addColorStop(0, 'rgba(8, 18, 12, 0.0)');
    bot.addColorStop(1, 'rgba(7, 15, 10, 0.82)');
    g.fillStyle = bot; g.fillRect(-BLEED, 935, W + BLEED * 2, H + BLEED - 935);
  } else if (kind === 'basic-chrome') {
    // Minimal hairline gold border + slim top title bar + Triforce rarity icon (no type bar or rules box)
    poly(chamf(38, 38, 674, 974, 14));
    g.strokeStyle = 'rgba(220, 192, 110, 0.68)'; g.lineWidth = 1.8; g.stroke();

    poly(chamf(44, 36, 662, 88, 10));
    g.fillStyle = 'rgba(10, 24, 16, 0.68)'; g.fill();
    g.strokeStyle = gold; g.lineWidth = 1.8; g.stroke();

    drawTriforceRarity(g, 672, 80, 16, o && o.rarity);
  } else if (kind === 'token-scrim') {
    const top = g.createLinearGradient(0, -BLEED, 0, 145);
    top.addColorStop(0, 'rgba(8, 18, 12, 0.88)');
    top.addColorStop(0.6, 'rgba(8, 18, 12, 0.34)');
    top.addColorStop(1, 'rgba(8, 18, 12, 0.0)');
    g.fillStyle = top; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, 145 + BLEED);

    const bot = g.createLinearGradient(0, 860, 0, H + BLEED);
    bot.addColorStop(0, 'rgba(8, 18, 12, 0.0)');
    bot.addColorStop(0.35, 'rgba(10, 22, 15, 0.62)');
    bot.addColorStop(1, 'rgba(7, 15, 10, 0.92)');
    g.fillStyle = bot; g.fillRect(-BLEED, 860, W + BLEED * 2, H + BLEED - 860);
  } else if (kind === 'token-chrome') {
    // Hairline gold border + mossy corners + slim top title bar + compact bottom type bar (zero empty rules box)
    poly(chamf(38, 38, 674, 974, 14));
    g.strokeStyle = 'rgba(230, 198, 96, 0.72)'; g.lineWidth = 2; g.stroke();
    cornerFlourish(goldBright);
    drawHyruleMoss(g, 0.65);

    poly(chamf(44, 38, 662, 62, 10));
    g.fillStyle = 'rgba(10, 22, 15, 0.74)'; g.fill();
    g.strokeStyle = gold; g.lineWidth = 1.8; g.stroke();
    drawTriforceRarity(g, 672, 69, 15, o && o.rarity);

    poly(chamf(46, 912, 526, 46, 8));
    g.fillStyle = 'rgba(12, 26, 18, 0.84)'; g.fill();
    g.strokeStyle = goldBright; g.lineWidth = 2; g.stroke();
  } else if (kind === 'pt-gold' || kind === 'pt-stone' || kind === 'pt-token') {
    if (!o || !String(o.pt || '').trim() || numberKind(o) !== 'pt') { g.restore(); return; }
    const isGold = kind !== 'pt-stone';
    const ptY = 906;
    poly(chamf(582, ptY, 122, 56, 10));
    g.fillStyle = isGold ? '#132419' : '#202624'; g.fill();
    g.strokeStyle = isGold ? goldBright : bronze; g.lineWidth = 2.6; g.stroke();
    poly(chamf(586, ptY + 4, 114, 48, 8));
    g.strokeStyle = isGold ? 'rgba(212, 175, 55, 0.45)' : 'rgba(154, 138, 104, 0.4)'; g.lineWidth = 1.2; g.stroke();
  }
  g.restore();
}

function drawTacticalTemplate(g, kind, L, o) {
  const poly = (pts) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); };
  const chamf = (x, y, w, h, c = 8) => [[x + c, y], [x + w - c, y], [x + w, y + c], [x + w, y + h - c], [x + w - c, y + h], [x + c, y + h], [x, y + h - c], [x, y + c]];
  const accent = (o && o.rarity === 'M') ? '#e86a2c' : (o && o.rarity === 'R') ? '#d4af37' : '#4a8fe7';
  const gold = '#c8a24d';

  g.save();
  if (kind === 'full-scrim') {
    const top = g.createLinearGradient(0, -BLEED, 0, 160);
    top.addColorStop(0, 'rgba(7, 9, 14, 0.92)');
    top.addColorStop(1, 'rgba(7, 9, 14, 0.0)');
    g.fillStyle = top; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, 160 + BLEED);
    const bot = g.createLinearGradient(0, 480, 0, H + BLEED);
    bot.addColorStop(0, 'rgba(7, 9, 14, 0.0)');
    bot.addColorStop(0.28, 'rgba(7, 9, 14, 0.72)');
    bot.addColorStop(1, 'rgba(7, 9, 14, 0.96)');
    g.fillStyle = bot; g.fillRect(-BLEED, 480, W + BLEED * 2, H + BLEED - 480);
  } else if (kind === 'framed-bg' || kind === 'dossier-bg') {
    const bg = g.createLinearGradient(0, -BLEED, 0, H + BLEED);
    bg.addColorStop(0, '#090c12'); bg.addColorStop(1, '#141a24');
    g.fillStyle = bg; g.fillRect(-BLEED, -BLEED, W + BLEED * 2, H + BLEED * 2);
  }

  if (kind === 'full-chrome' || kind === 'framed-chrome' || kind === 'dossier-chrome') {
    const isDossier = kind === 'dossier-chrome';
    const isFull = kind === 'full-chrome';
    const panelFill = isFull ? 'rgba(10, 14, 22, 0.84)' : 'rgba(16, 21, 31, 0.94)';
    const strokeCol = isDossier ? gold : accent;

    // Corner safety brackets
    g.strokeStyle = gold; g.lineWidth = 3.2;
    [[34, 68, 34, 34, 68, 34], [682, 34, 716, 34, 716, 68], [34, 982, 34, 1016, 68, 1016], [682, 1016, 716, 1016, 716, 982]].forEach(([x1, y1, x2, y2, x3, y3]) => {
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.stroke();
    });

    // Header plate
    poly(chamf(42, 36, 666, 80, 8));
    g.fillStyle = panelFill; g.fill();
    g.strokeStyle = strokeCol; g.lineWidth = 2; g.stroke();

    // Art window border (framed & dossier)
    if (!isFull) {
      const ah = isDossier ? 434 : 404;
      poly(chamf(42, 126, 666, ah, 8));
      g.strokeStyle = strokeCol; g.lineWidth = 2.2; g.stroke();
    }

    // Type line bar & Rules box
    const ty = isDossier ? 574 : 544;
    const ry = isDossier ? 634 : 604;
    const rh = isDossier ? 326 : 356;
    poly(chamf(42, ty, 666, 48, 7));
    g.fillStyle = panelFill; g.fill();
    g.strokeStyle = strokeCol; g.lineWidth = 2; g.stroke();

    poly(chamf(42, ry, 666, rh, 8));
    g.fillStyle = panelFill; g.fill();
    g.strokeStyle = strokeCol; g.lineWidth = 2; g.stroke();
  } else if (kind === 'pt') {
    if (!o || !String(o.pt || '').trim() || numberKind(o) !== 'pt') { g.restore(); return; }
    poly(chamf(584, 922, 124, 56, 8));
    g.fillStyle = '#0c1018'; g.fill();
    g.strokeStyle = accent; g.lineWidth = 2.4; g.stroke();
  }
  g.restore();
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
  else if (L.bg && L.bg.startsWith('tact-')) drawTacticalTemplate(g, L.bg.slice(5), L, o);
  else if (L.bg && L.bg.startsWith('hyrule-')) drawHyruleTemplate(g, L.bg.slice(7), L, o);
  else if (L.bg && L.bg.startsWith('lcars-')) drawLcarsTemplate(g, L.bg.slice(6), L, o, bx, by, bw, bh);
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
  else if (L.bg === 'pokeframe') drawPokeFrame(g, L, bx, by, bw, bh, o);
  else if (L.bg === 'cigpack') drawCigPack(g, L, bx, by, bw, bh, o);
  else if (L.bg === 'shehulk') drawSheHulk(g, L, bx, by, bw, bh, o);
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
// ---------- Procedural 2D noise + offscreen texture cache ----------
const TEX_CACHE = new Map();
function cachedTex(key, w, h, fill) {
  let c = TEX_CACHE.get(key);
  if (c) return c;
  if (TEX_CACHE.size >= 24) TEX_CACHE.delete(TEX_CACHE.keys().next().value);
  c = document.createElement('canvas'); c.width = w; c.height = h;
  fill(c.getContext('2d'), w, h);
  TEX_CACHE.set(key, c);
  return c;
}
function hash2(ix, iy, seed) {
  let h = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function valNoise2(x, y, seed) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed), b = hash2(ix + 1, iy, seed), c = hash2(ix, iy + 1, seed), d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
function fbm2(x, y, oct, seed) {
  let v = 0, a = .5, f = 1, norm = 0;
  for (let i = 0; i < oct; i++) { v += a * valNoise2(x * f, y * f, seed + i * 97); norm += a; a *= .5; f *= 2.02; }
  return v / norm;
}
const mixRgb = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// ---------- Kintsugi (gold-mended marble) ----------
// Polished marble palettes by card colour: Carrara white, Lapis ocean, Nero Marquina, Rosso Levanto, Verde Guatemala, Calacatta ivory, Silver travertine, Limestone, Slate.
const GLAZE = { W: '#eceae4', U: '#2d647c', B: '#242224', R: '#7b2e2a', G: '#355d4a', M: '#cfc6b8', A: '#b8babd', L: '#b9a588', C: '#8e8d8a' };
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
// Polished veined marble slab crossed by gold-mended kintsugi seams.
function drawKintsugi(g, L, bx, by, bw, bh, glaze, seed) {
  const rnd = rng(seed), dark = lum(glaze) < .3;
  const tex = cachedTex(`marble:${glaze}:${seed & 63}`, 375, 525, (tg, tw, th) => {
    const base = hex(/^#[0-9a-f]{6}$/i.test(glaze) ? glaze : '#cfc6b8');
    const lite = mixRgb(base, [255, 255, 255], dark ? .18 : .22);
    const deep = mixRgb(base, [0, 0, 0], dark ? .38 : .28);
    const vein = mixRgb(base, dark ? [243, 237, 224] : [38, 35, 32], dark ? .74 : .68);
    const vein2 = mixRgb(base, dark ? [229, 212, 168] : [92, 83, 73], .5);
    const img = tg.createImageData(tw, th), d = img.data, s = (seed & 63) * 13 + 7;
    for (let y = 0; y < th; y++) {
      const v = y / th;
      for (let x = 0; x < tw; x++) {
        const u = x / tw;
        const w1 = fbm2(u * 2.3, v * 2.3, 4, s);
        const w2 = fbm2(u * 4.5 + w1 * 1.4, v * 4.5 - w1 * 1.1, 3, s + 31);
        const cloud = fbm2(u * 1.6 + w1 * .5, v * 1.6 - w2 * .4, 3, s + 71);
        const v1 = Math.pow(1 - Math.abs(Math.sin((u * 3.2 + v * 2.0) + 4.8 * w1)), 7);
        const v2 = Math.pow(1 - Math.abs(Math.sin((u * 6.5 - v * 3.8) + 3.6 * w2)), 11);
        const q = (y * tw + x) * 4;
        for (let c = 0; c < 3; c++) {
          let col = cloud < .5 ? deep[c] + (base[c] - deep[c]) * (cloud * 2) : base[c] + (lite[c] - base[c]) * ((cloud - .5) * 2);
          col = col * (1 - v2 * .48) + vein2[c] * (v2 * .48);
          col = col * (1 - v1 * .72) + vein[c] * (v1 * .72);
          d[q + c] = Math.max(0, Math.min(255, col | 0));
        }
        d[q + 3] = 255;
      }
    }
    tg.putImageData(img, 0, 0);
  });
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
  g.drawImage(tex, bx, by, bw, bh);
  const sheen = g.createLinearGradient(bx, by, bx + bw, by + bh);
  sheen.addColorStop(0, 'rgba(255,255,255,.12)'); sheen.addColorStop(.45, 'rgba(255,255,255,0)'); sheen.addColorStop(.55, 'rgba(255,255,255,.06)'); sheen.addColorStop(1, 'rgba(0,0,0,.18)');
  g.fillStyle = sheen; g.fillRect(bx, by, bw, bh);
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
const SHOUSUGI_DATA = 'data:image/webp;base64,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';
const SHOUSUGI_IMG = typeof Image !== 'undefined' ? (() => { const im = new Image(); im.onload = () => { if (typeof draw === 'function') draw(); }; im.src = SHOUSUGI_DATA; return im; })() : null;
function drawCharWood(g, L, bx, by, bw, bh) {
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
  g.fillStyle = '#0a0a0b'; g.fillRect(bx, by, bw, bh);
  if (SHOUSUGI_IMG && SHOUSUGI_IMG.complete && SHOUSUGI_IMG.naturalWidth > 0) {
    g.drawImage(SHOUSUGI_IMG, bx, by, bw, bh);
  }
  g.restore();
}
// A brushed and stained burnt board (shou sugi ban): anisotropic wood-ring fBM grain, fine wood fibers, and charred outer bevel.
function drawBurntPlank(g, L, bx, by, bw, bh) {
  const base = L.bgColor || '#8a5a30', k0 = +L.grain || 1;
  const seed = Math.round(bx * 5 + by * 3 + bw * 7) & 255;
  const tw = Math.max(96, Math.min(340, Math.round(bw * .5))), th = Math.max(36, Math.min(140, Math.round(bh * .5)));
  const tex = cachedTex(`plank:${base}:${k0}:${tw}x${th}:${seed}`, tw, th, (tg, w, h) => {
    const bRgb = hex(/^#[0-9a-f]{6}$/i.test(base) ? base : '#8a5a30');
    const hiRgb = mixRgb(bRgb, [255, 244, 220], .24);
    const loRgb = mixRgb(bRgb, [18, 10, 5], .42);
    const img = tg.createImageData(w, h), d = img.data;
    const str = k0 < .5 ? .34 : .82;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const wv = fbm2(x * .014, y * .065, 3, seed);
        const rings = .5 + .5 * Math.sin(y * .28 + wv * 6.8);
        const fiber = valNoise2(x * .06, y * .45, seed + 19);
        const t = (rings * .72 + fiber * .28) * str + (1 - str) * .5;
        const q = (y * w + x) * 4;
        for (let c = 0; c < 3; c++) {
          const col = t < .5 ? loRgb[c] + (bRgb[c] - loRgb[c]) * (t * 2) : bRgb[c] + (hiRgb[c] - bRgb[c]) * ((t - .5) * 2);
          d[q + c] = Math.max(0, Math.min(255, col | 0));
        }
        d[q + 3] = 255;
      }
    }
    tg.putImageData(img, 0, 0);
  });
  g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
  g.drawImage(tex, bx, by, bw, bh);
  const quiet = k0 < .5, ed = quiet ? Math.min(bh * .18, 16) : bh * .22, es = Math.min(quiet ? 16 : 36, bw * .08);
  for (const [x0, y0, x1, y1] of [[0, by, 0, by + ed], [0, by + bh, 0, by + bh - ed], [bx, 0, bx + es, 0], [bx + bw, 0, bx + bw - es, 0]]) {
    const e = g.createLinearGradient(x0, y0, x1, y1); e.addColorStop(0, 'rgba(6,4,2,.78)'); e.addColorStop(1, 'rgba(6,4,2,0)'); g.fillStyle = e; g.fillRect(bx, by, bw, bh);
  }
  g.restore();
  g.save(); g.lineWidth = 2; g.strokeStyle = '#060607'; g.strokeRect(bx, by, bw, bh); g.restore();
}
// ---------- Vintage Pack (classic flip-top cigarette hard pack) ----------
const PACK_PAL = {
  W: ['#c59d45', '#7a5d1c'], U: ['#1d4478', '#11294b'], B: ['#232327', '#111114'],
  R: ['#b81d24', '#7c1116'], G: ['#1d6347', '#103d2b'], M: ['#8a2332', '#52121c'],
  A: ['#595854', '#33322f'], L: ['#8c6d46', '#543f24'], C: ['#595854', '#33322f'],
};
function drawCigPack(g, L, bx, by, bw, bh, o) {
  const [cTop, cDeep] = PACK_PAL[cardColor(o)] || PACK_PAL.C;
  g.save();
  // 1. Vintage cream cardstock base (full bleed)
  g.fillStyle = '#f3ede0';
  g.fillRect(bx, by, bw, bh);
  // Subtle box-edge crease shading on left and right edges
  for (const [x0, x1] of [[bx, bx + 26], [bx + bw, bx + bw - 26]]) {
    const gr = g.createLinearGradient(x0, 0, x1, 0);
    gr.addColorStop(0, 'rgba(30,22,12,.22)'); gr.addColorStop(1, 'rgba(30,22,12,0)');
    g.fillStyle = gr; g.fillRect(bx, by, bw, bh);
  }
  // 2. Iconic Marlboro-style angled chevron roof at top (y: 0..246, peaking up to y: 112 at center)
  const roof = g.createLinearGradient(0, by, 0, 246);
  roof.addColorStop(0, cTop); roof.addColorStop(1, cDeep);
  g.beginPath();
  g.moveTo(bx, by); g.lineTo(bx + bw, by); g.lineTo(bx + bw, 246);
  g.lineTo(W / 2, 112); g.lineTo(bx, 246); g.closePath();
  g.fillStyle = roof; g.fill();
  // Metallic gold double pinstripe along the chevron edge
  g.strokeStyle = '#c9a45c'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(bx, 246); g.lineTo(W / 2, 112); g.lineTo(bx + bw, 246); g.stroke();
  g.strokeStyle = '#f0d796'; g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(bx, 240); g.lineTo(W / 2, 106); g.lineTo(bx + bw, 240); g.stroke();
  // 3. Vintage paper tax stamp centered at top edge (x: 315, y: 0, w: 120, h: 36)
  g.save();
  g.fillStyle = '#3b6978';
  g.beginPath(); g.moveTo(315, by); g.lineTo(435, by); g.lineTo(435, 34);
  for (let x = 435; x > 315; x -= 10) { g.lineTo(x - 5, 38); g.lineTo(x - 10, 34); }
  g.closePath(); g.fill();
  g.strokeStyle = '#d7e3e6'; g.lineWidth = 1.2; g.strokeRect(321, 5, 108, 24);
  g.fillStyle = '#eef5f7'; g.font = '700 10px "IBM Plex Sans", sans-serif'; g.textAlign = 'center';
  g.fillText('SERIES 93', 375, 21);
  g.restore();
  // 4. 3D Flip-top lid cut seam at y = 254
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(bx, 254, bw, 7);
  g.fillStyle = '#2b241c'; g.fillRect(bx, 253, bw, 2);
  g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(bx, 255, bw, 1.2);
  // 5. Large framed lithograph illustration window (x: 62, y: 274, w: 626, h: 422)
  g.save();
  g.shadowColor = 'rgba(0,0,0,.22)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
  const gold = g.createLinearGradient(62, 274, 688, 696);
  gold.addColorStop(0, '#e8cf8e'); gold.addColorStop(.5, '#b89552'); gold.addColorStop(1, '#d9bc74');
  g.fillStyle = gold; g.fillRect(62, 274, 626, 422);
  g.shadowColor = 'transparent';
  g.lineWidth = 2; g.strokeStyle = '#5c4610'; g.strokeRect(62, 274, 626, 422);
  g.fillStyle = '#181410'; g.fillRect(70, 282, 610, 406);
  g.restore();
  // 6. Classic black-bordered pack warning box at bottom (x: 46, y: 746, w: 658, h: 224)
  g.fillStyle = '#f7f4ec'; g.fillRect(46, 746, 658, 224);
  g.lineWidth = 5; g.strokeStyle = '#141414'; g.strokeRect(46, 746, 658, 224);
  g.fillStyle = '#141414'; g.fillRect(46, 746, 658, 30);
  g.fillStyle = '#f7f4ec'; g.font = '700 13px "IBM Plex Sans", sans-serif'; g.textAlign = 'center';
  g.fillText('NOTICE  ·  20 CLASS A PROXIES', 375, 766);
  g.restore();
}
// ---------- She-Hulk / Sensational Comic Cover ----------
function drawSheHulk(g, L, bx, by, bw, bh, o) {
  g.save();
  // 1. Top solid black trade-dress banner ("PROXY COMICS GROUP")
  g.fillStyle = '#0b0b0c';
  g.fillRect(0, 0, W, 84);
  g.fillStyle = '#f5e038';
  g.font = '700 42px "Oswald", "Anton", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('PROXY COMICS GROUP', 392, 44);

  // 2. Top-left price & issue box (40¢ | 1 FEB)
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 136, 84);
  g.lineWidth = 4; g.strokeStyle = '#0b0b0c'; g.strokeRect(2, 2, 134, 82);
  g.beginPath(); g.moveTo(76, 0); g.lineTo(76, 84); g.stroke();
  g.fillStyle = '#0b0b0c'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 34px "Oswald", sans-serif'; g.fillText('40¢', 39, 44);
  g.font = '700 26px "Oswald", sans-serif'; g.fillText('1', 106, 30);
  g.font = '700 17px "Oswald", sans-serif'; g.fillText('FEB', 106, 56);

  // 3. Top-left mini art-crop corner box with cyan header strip & comic triangles
  g.fillStyle = '#00a8e8'; g.fillRect(0, 84, 136, 30);
  g.fillStyle = '#0b0b0c';
  g.beginPath(); g.moveTo(52, 106); g.lineTo(62, 91); g.lineTo(72, 106); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(76, 91); g.lineTo(96, 91); g.lineTo(86, 106); g.closePath(); g.fill();
  g.save();
  g.beginPath(); g.rect(0, 114, 136, 188); g.clip();
  g.fillStyle = '#141418'; g.fillRect(0, 114, 136, 188);
  const artImg = (typeof curArt !== 'undefined' && curArt?.img) || (typeof st !== 'undefined' && st?.img);
  if (artImg && artImg.width && artImg.height) {
    const sc = Math.max(136 / artImg.width, 188 / artImg.height);
    const dw = artImg.width * sc, dh = artImg.height * sc;
    g.drawImage(artImg, (136 - dw) / 2, 114 - Math.max(0, (dh - 188) * 0.18), dw, dh);
  }
  g.restore();
  g.lineWidth = 4.5; g.strokeStyle = '#0b0b0c';
  g.strokeRect(2, 84, 134, 218);

  // 4. Left-side red jagged comic starburst under the tilted black type plate
  const sx = 142, sy = 466, spikes = 16, rOut = 98, rIn = 74;
  const star = (dx, dy) => {
    g.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      const r = i % 2 === 0 ? rOut : rIn;
      const px = sx + dx + Math.cos(a) * r, py = sy + dy + Math.sin(a) * r;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
  };
  star(5, 5); g.fillStyle = '#0b0b0c'; g.fill();
  star(0, 0); g.fillStyle = '#e52421'; g.fill();
  g.lineWidth = 4.5; g.strokeStyle = '#0b0b0c'; g.stroke();
  g.save();
  g.translate(sx, sy); g.rotate(-10 * Math.PI / 180);
  g.font = '700 32px "Bangers", "Oswald", sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 5; g.strokeStyle = '#0b0b0c'; g.lineJoin = 'round';
  g.strokeText('FIRST', 0, -16); g.strokeText('ISSUE!', 0, 18);
  g.fillStyle = '#ffe033';
  g.fillText('FIRST', 0, -16); g.fillText('ISSUE!', 0, 18);
  g.restore();

  // 5. Right-side comic cyan callout circle behind rules
  if (o.rules) {
    const cx = 556, cy = 478, rx = 158, ry = 148;
    g.beginPath(); g.ellipse(cx + 5, cy + 5, rx, ry, 0, 0, 7);
    g.fillStyle = '#0b0b0c'; g.fill();
    g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7);
    g.fillStyle = '#026ca8'; g.fill();
    g.lineWidth = 5.5; g.strokeStyle = '#0b0b0c'; g.stroke();
  }

  // 6. Bottom solid black collector bar
  g.fillStyle = '#0b0b0c';
  g.fillRect(0, 970, W, 80);
  g.restore();
}
// ---------- Creature Collector (Pokemon TCG frame) ----------
const POKE_PAL = {
  W: ['#f5e37c', '#e6cf54'], U: ['#66b6e8', '#3c8ec7'], B: ['#9f80c7', '#73579e'],
  R: ['#ee874c', '#c95a2a'], G: ['#74c96d', '#499d45'], M: ['#ead88c', '#cdb35c'],
  A: ['#d8dde4', '#aeb6c2'], L: ['#d9c298', '#b59a6a'], C: ['#d8dde4', '#aeb6c2'],
};
function drawPokeFrame(g, L, bx, by, bw, bh, o) {
  const [cTop, cBot] = POKE_PAL[cardColor(o)] || POKE_PAL.C;
  g.save();
  // 1. Classic golden-yellow outer Pokemon border (full bleed)
  const brd = g.createLinearGradient(bx, by, bx + bw, by + bh);
  brd.addColorStop(0, '#f8dc65'); brd.addColorStop(.5, '#f0c632'); brd.addColorStop(1, '#e3b21c');
  g.fillStyle = brd; g.fillRect(bx, by, bw, bh);
  // Subtle inner border bevel
  g.beginPath(); g.roundRect(28, 28, W - 56, H - 56, 20); g.lineWidth = 3; g.strokeStyle = '#b58c16'; g.stroke();
  g.beginPath(); g.roundRect(30, 30, W - 60, H - 60, 18); g.save(); g.clip();
  // 2. Energy-tinted cardstock body
  const body = g.createLinearGradient(0, 30, 0, H - 30);
  body.addColorStop(0, cTop); body.addColorStop(1, cBot);
  g.fillStyle = body; g.fillRect(30, 30, W - 60, H - 60);
  // Soft mottled cardstock + diagonal foil sweep
  const rnd = rng(4211);
  for (let i = 0; i < 24; i++) {
    const cx = 40 + rnd() * (W - 80), cy = 40 + rnd() * (H - 80), rr = 90 + rnd() * 160;
    const rg = g.createRadialGradient(cx, cy, 4, cx, cy, rr);
    rg.addColorStop(0, i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.08)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.fillRect(30, 30, W - 60, H - 60);
  }
  const holo = g.createLinearGradient(30, 30, W - 30, H - 30);
  holo.addColorStop(0, 'rgba(255,255,255,.18)'); holo.addColorStop(.45, 'rgba(255,255,255,0)');
  holo.addColorStop(.55, 'rgba(255,255,255,.14)'); holo.addColorStop(1, 'rgba(0,0,0,.08)');
  g.fillStyle = holo; g.fillRect(30, 30, W - 60, H - 60);
  g.restore();
  // 3. Beveled metallic art window frame (x52, y108, w646, h416)
  g.save();
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 10; g.shadowOffsetY = 4;
  const met = g.createLinearGradient(52, 108, 698, 524);
  met.addColorStop(0, '#f7e58d'); met.addColorStop(.3, '#c89e32'); met.addColorStop(.6, '#fff2b2'); met.addColorStop(1, '#a67d1e');
  g.fillStyle = met; g.fillRect(50, 106, 650, 420);
  g.shadowColor = 'transparent';
  g.lineWidth = 2; g.strokeStyle = '#5c4610'; g.strokeRect(50, 106, 650, 420);
  g.fillStyle = '#181a1f'; g.fillRect(58, 114, 634, 404);
  g.restore();
  // 4. Subtle attack-box divider & footer rule
  g.fillStyle = 'rgba(0,0,0,.22)';
  g.fillRect(56, 578, 638, 2);
  g.fillRect(56, 906, 638, 2);
  g.restore();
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

