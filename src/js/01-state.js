const W = 750, H = 1050, BLEED = 37.5, RES = 2;
// The safety margin print shops ask for: a line ¼" in from the edge of the bleed file, which is twice the
// bleed, so it sits ⅛" (37.5 units) inside the cut. Keep the name, cost, type line, rules and P/T inside
// it; the collector line may fall outside it, and art may cross it. (Checked against the community's own
// overlay of a 2200 x 3000 print file: the green line is ~0.24" in from the file edge.)
const SAFE = BLEED;
const $ = id => document.getElementById(id);
const canvas = $('card'), ctx = canvas.getContext('2d');
const FIELDS = ['name','realName','cost','type','rules','flavor','pt','artist','info','note','battleLand','layout','border','color','titleFont','shade','size','bleed','round','pipStyle','pipColor','rarity','setTint','artFit','artFx','fxDark','fxLight','fxAmt','wear','wearSeed','gloss','misprint','label','aiArt','aiModel','setCode'];
const TEXT_KEYS = ['name','realName','cost','type','rules','flavor','pt','artist','info','note'];

const SAMPLE = {
  name: 'Nocturne Host', cost: '{2}{B}{B}', type: 'Creature — Vampire Noble',
  rules: 'Flying, lifelink\nWhenever another Vampire you control enters, each opponent loses 1 life and you gain 1 life.\n{T}, Pay 2 life: Draw a card. (Lifelink means damage this creature deals also causes you to gain that much life.)',
  flavor: '“Come in, come in. Do wipe your feet. And your throat.”',
  pt: '3/3', artist: 'Sample art', info: '001 · PRX · EN', note: 'Playtest card — not for sale',
  layout: 'fade', border: 'none', color: 'B', titleFont: 'Spectral', shade: '0.78', size: '31', bleed: false, round: true,
  pipStyle: 'classic', pipColor: '#ffffff', rarity: '', setTint: true,
  artFit: 'fill', artFx: 'none', fxDark: '#1d1442', fxLight: '#ffcf70', fxAmt: '0.5', wear: 'none', wearSeed: '0', gloss: false, misprint: 'none', label: 'design', aiArt: false, aiModel: '', setCode: ''
};
// Original example cards used for the random first-visit card.
const EXAMPLES = [
  { name: SAMPLE.name, cost: SAMPLE.cost, type: SAMPLE.type, rules: SAMPLE.rules, flavor: SAMPLE.flavor, pt: SAMPLE.pt },
  { name: 'Gutter Alchemist', cost: '{1}{U}{R}', type: 'Creature — Goblin Wizard', rules: 'Whenever you cast an instant or sorcery spell, Gutter Alchemist deals 1 damage to any target.\n{T}: Draw a card, then discard a card.', flavor: '“Most of my experiments only explode once.”', pt: '2/2' },
  { name: 'Ashen Courier', cost: '{W}', type: 'Creature — Human Scout', rules: 'Flying\nWhen Ashen Courier enters, you gain 2 life.', flavor: 'Every letter it carries smells faintly of smoke.', pt: '1/1' },
  { name: 'Thornwake Colossus', cost: '{4}{G}{G}', type: 'Creature — Elemental Giant', rules: 'Reach, trample\nWhenever another creature you control dies, put a +1/+1 counter on Thornwake Colossus.', flavor: 'The forest remembers every footstep.', pt: '6/6' },
  { name: 'Ledger of Lost Names', cost: '{2}{B}', type: 'Artifact', rules: '{T}, Pay 1 life: Look at the top two cards of your library. Put one into your hand and the other into your graveyard.', flavor: 'Some debts are paid in memories.', pt: '' },
  { name: 'Static Hymn', cost: '{X}{U}', type: 'Instant', rules: 'Counter target spell with mana value X or less. (A spell’s mana value is the total amount of mana in its cost.)', flavor: 'For a moment, the whole world held its breath.', pt: '' },
];
const BLANK = { ...SAMPLE, name: '', cost: '', type: '', rules: '', flavor: '', pt: '', artist: '', info: '', note: '' };

const st = { edits: 0, img: null, zoom: 1, ox: 0, oy: 0, sample: true, layers: [], sel: null, layerBounds: [] };

// ---------- state <-> form ----------
// Custom-layout layers live in st.layers and travel with the form (drafts, print-sheet cards).
function readForm() {
  const o = {};
  for (const k of FIELDS) { const el = $(k); o[k] = el.type === 'checkbox' ? el.checked : el.value; }
  o.layers = st.layers.map(l => ({ ...l }));
  return o;
}
function writeForm(o) {
  for (const k of FIELDS) { const el = $(k); if (!(k in o)) continue; if (el.type === 'checkbox') el.checked = !!o[k]; else el.value = o[k]; }
  // The number's name comes from the type line, which writeForm has just set: a lookup for a planeswalker
  // labels the box "Loyalty" the moment the card arrives.
  syncNumberField();
  if (Array.isArray(o.layers)) {
    st.layers = o.layers.map(l => ({ ...LDEF, ...l }));
    st.blank = !st.layers.length && $('layout').value === 'custom'; // a blank template: keep it empty
    if (!st.layers.some(l => l.id === st.sel)) st.sel = st.layers.length ? st.layers[st.layers.length - 1].id : null;
  }
  updateLook();
}
function saveDraft() { try { localStorage.setItem('proxyforge.v1', JSON.stringify(readForm())); } catch (e) {} }
function loadDraft() { try { const s = localStorage.getItem('proxyforge.v1'); return s ? JSON.parse(s) : null; } catch (e) { return null; } }

// ---------- sample art ----------
function makeSampleArt() {
  const c = document.createElement('canvas'); c.width = 900; c.height = 1260;
  const g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 1260);
  gr.addColorStop(0, '#2a0b14'); gr.addColorStop(.55, '#531525'); gr.addColorStop(1, '#0c0507');
  g.fillStyle = gr; g.fillRect(0, 0, 900, 1260);
  gr = g.createRadialGradient(560, 300, 20, 560, 300, 420);
  gr.addColorStop(0, 'rgba(255,214,190,.55)'); gr.addColorStop(1, 'rgba(255,214,190,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 900, 1260);
  g.fillStyle = '#f3dccb'; g.beginPath(); g.arc(560, 300, 92, 0, 7); g.fill();
  g.fillStyle = '#4d1220'; g.beginPath(); g.arc(598, 280, 86, 0, 7); g.fill();
  // castle silhouette
  g.fillStyle = '#0d0508';
  g.beginPath(); g.moveTo(0, 900);
  const pts = [[80,880],[80,700],[110,660],[140,700],[140,820],[240,820],[240,600],[270,540],[300,600],[300,760],[420,760],[420,520],[455,440],[490,520],[490,780],[600,780],[600,650],[630,610],[660,650],[660,850],[900,870]];
  for (const [x, y] of pts) g.lineTo(x, y);
  g.lineTo(900, 1260); g.lineTo(0, 1260); g.closePath(); g.fill();
  g.fillStyle = '#e8a35c';
  for (const [x, y] of [[262,640],[447,560],[465,620],[620,700],[100,740]]) g.fillRect(x, y, 10, 18);
  // bats
  g.fillStyle = '#12070a';
  for (const [x, y, s] of [[300,260,1],[380,210,.7],[200,330,.8],[720,520,.6]]) {
    g.save(); g.translate(x, y); g.scale(s, s); g.beginPath();
    g.moveTo(0, 0); g.quadraticCurveTo(-20, -18, -46, -8); g.quadraticCurveTo(-30, -2, -26, 8); g.quadraticCurveTo(-12, 0, 0, 8);
    g.quadraticCurveTo(12, 0, 26, 8); g.quadraticCurveTo(30, -2, 46, -8); g.quadraticCurveTo(20, -18, 0, 0); g.fill(); g.restore();
  }
  const img = new Image(); img.src = c.toDataURL('image/png'); return img;
}

