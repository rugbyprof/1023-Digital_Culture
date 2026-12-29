// Draws every figure in this lesson.
//
//   npm run figures
//
// Gold is what's happening now.
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const images = fileURLToPath(new URL('../images/', import.meta.url));
const WINE = '#79032b', GOLD = '#ffc039', INK = '#182637', GRAY = '#455968', PALE = '#edf2f6', NIGHT = '#0d1117';
const W = 1168, MONO = "Menlo, Consolas, 'Liberation Mono', monospace";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const text = (x, y, s, size = 22, fill = INK, anchor = 'middle', weight = 700) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>\n`;
const code = (x, y, s, size = 25, fill = INK, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-family="${MONO}" xml:space="preserve">${esc(s)}</text>\n`;
const box = (x, y, w, h, fill = PALE, stroke = INK) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2"/>\n`;
const arrow = (d, color = GRAY) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="4" marker-end="url(#${color === WINE ? 'w' : 'g'})"/>\n`;

function save(name, h, title, desc, body) {
  const head = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
  writeFileSync(images + name + '.svg',
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" role="img" aria-labelledby="t d" font-family="Arial, 'Liberation Sans', sans-serif">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>
<defs>${head('w', WINE)}${head('g', GRAY)}</defs>
<rect width="${W}" height="${h}" fill="#fff"/>
${body}</svg>
`);
}
const lines = (x, y, list, size, fill, anchor = 'middle', weight = 700) =>
  list.map((l, i) => text(x, y + i * size * 1.25, l, size, fill, anchor, weight)).join('');

// A new thing arrives, and the rest of the pattern shifts to make room.
const old = [['Family', 'Dinner at six'], ['Friends', 'See them at school'], ['News', 'The evening paper'], ['Work', 'Ends at five'], ['Travel', 'A paper map'], ['Memory', 'A photo album']];
const now = ['Group chat', 'Always in touch', 'All day long', 'Email at night', 'A voice tells you', '5,000 photos'];
for (const step of [0, 1, 2]) {
  let s = '';
  old.forEach(([k, v], i) => {
    const x = step === 2 ? [20, 20, 20, 868, 868, 868][i] : 20 + (i % 3) * 270, y = step === 2 ? 16 + (i % 3) * 112 : 50 + Math.floor(i / 3) * 130;
    const w = step === 2 ? 280 : 250;
    s += box(x, y, w, 96, PALE) + text(x + w / 2, y + 38, k, 25, WINE) + text(x + w / 2, y + 74, step === 2 ? now[i] : v, 23);
    if (step === 2) s += i < 3 ? arrow(`M430 ${172 + (i - 1) * 24}L306 ${y + 48}`) : arrow(`M738 ${172 + (i - 4) * 24}L862 ${y + 48}`);
  });
  if (step === 1) s += box(900, 112, 248, 110, GOLD) + text(1024, 154, 'Smartphone', 27) + text(1024, 192, 'Something new', 22, INK, 'middle', 400);
  if (step === 2) s += box(436, 112, 296, 124, GOLD) + text(584, 182, 'Smartphone', 32);
  save('pattern-' + step, 350, 'Something new joins the pattern', ['Six parts of daily life, each done the old way.', 'A smartphone arrives, next to the six parts.', 'The smartphone is in the middle, and all six parts have changed.'][step], s);
}

{ // technology and culture don't move at the same speed
  let s = text(20, 62, 'Technology', 26, INK, 'start') + `<path d="M220 54H1130" stroke="${WINE}" stroke-width="26" fill="none"/>` + `<path d="M1118 26L1158 54L1118 82Z" fill="${WINE}"/>`;
  s += text(20, 172, 'Culture', 26, INK, 'start') + `<path d="M220 164H470" stroke="${GRAY}" stroke-width="26" fill="none"/>` + `<path d="M458 136L498 164L458 192Z" fill="${GRAY}"/>`;
  s += `<path d="M520 164H1140" stroke="${GOLD}" stroke-width="5" stroke-dasharray="12 10"/>\n` + box(720, 136, 240, 56, GOLD) + text(840, 173, 'The gap', 27);
  save('gap', 212, 'Two speeds', 'Technology has moved a long way. Culture has moved a short way. Between them is a gap.', s);
}

{ // global to local and back
  let s = box(20, 90, 320, 130) + lines(180, 146, ['Technology', 'from everywhere'], 27) + box(828, 90, 320, 130, GOLD) + lines(988, 146, ['Your', 'local culture'], 27);
  s += arrow('M346 116C480 40 690 40 822 112', WINE) + text(584, 44, 'You take it in, and change it to fit', 24) + arrow('M822 198C690 274 480 274 346 202', WINE) + text(584, 292, 'What you made goes back out', 24);
  save('loop', 312, 'Global and local', 'Technology comes from everywhere to a local culture, which changes it to fit. What it makes goes back out to the world.', s);
}

{ // a few to many, or many to many
  const dot = (x, y, r = 17, f = PALE) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="2.5"/>\n`;
  let s = text(290, 34, 'A few to many', 27, WINE) + text(878, 34, 'Many to many', 27, WINE);
  const low = [70, 180, 290, 400, 510];
  low.forEach(x => s += `<path d="M290 110L${x} 262" stroke="${GRAY}" stroke-width="3"/>`); s += dot(290, 104, 34, GOLD); low.forEach(x => s += dot(x, 268));
  const ring = Array.from({length: 7}, (_, i) => [878 + 190 * Math.cos(i / 7 * 2 * Math.PI - Math.PI / 2), 180 + 106 * Math.sin(i / 7 * 2 * Math.PI - Math.PI / 2)].map(Math.round));
  ring.forEach(([x, y], i) => ring.slice(i + 1).forEach(([u, v]) => s += `<path d="M${x} ${y}L${u} ${v}" stroke="${GRAY}" stroke-width="2"/>`)); ring.forEach(([x, y]) => s += dot(x, y, 19, GOLD));
  s += text(290, 326, 'TV, radio, newspapers, movies', 23, INK, 'middle', 400) + text(878, 326, 'The web', 23, INK, 'middle', 400);
  save('many', 342, 'Who gets to talk', 'On the left, one sender reaches five people. On the right, seven people are all connected to each other.', s);
}
