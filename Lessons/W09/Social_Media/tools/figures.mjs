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

{ // the feed learns from you
  const s4 = [[20, 'You stop', 'and watch'], [320, 'The app', 'writes it down'], [620, 'It guesses what', "you'll watch next"], [920, 'It shows you', 'more of that']];
  let s = '';
  s4.forEach(([x, a, b], i) => { s += box(x, 20, 228, 116, i === 0 ? GOLD : PALE) + lines(x + 114, 72, [a, b], 25); if (i < 3) s += arrow(`M${x + 234} 78H${x + 292}`); });
  s += `<path d="M1034 142V206H134V144" fill="none" stroke="${WINE}" stroke-width="4" marker-end="url(#w)"/>\n` + text(584, 240, 'Again, and again, and again', 24, WINE);
  save('loop', 258, 'How a feed learns', 'You stop and watch. The app writes it down, guesses what you will watch next, and shows you more. Then it starts over.', s);
}

{ // the same app on two phones
  const phone = (x, who, posts, f) => {
    let s = `<rect x="${x}" y="14" width="340" height="336" rx="26" fill="${NIGHT}"/>` + `<rect x="${x + 14}" y="58" width="312" height="272" fill="#fff"/>` + text(x + 170, 45, who, 24, '#fff');
    posts.forEach((p, i) => s += box(x + 28, 72 + i * 62, 284, 50, f, f) + text(x + 170, 105 + i * 62, p, 22));
    return s;
  };
  const s = phone(120, "Sam's phone", ['Football', 'Football trades', 'Truck repair', 'Football'], PALE) + phone(708, "Kim's phone", ['Baking bread', 'Cat videos', 'Knitting', 'Baking disasters'], GOLD) + lines(584, 164, ['Same app.', 'Same minute.'], 27, WINE);
  save('two-phones', 364, 'Two feeds', "Sam's phone shows football and truck repair. Kim's phone shows baking, cats, and knitting. It is the same app at the same minute.", s);
}

{ // one post, passed on by three people each time
  let s = '';
  const rows = [[1, 46, 20], [3, 126, 17], [9, 206, 14], [27, 286, 10]], xs = n => Array.from({length: n}, (_, i) => 30 + 800 * (i + .5) / n);
  rows.slice(0, 3).forEach(([n, y], k) => xs(n).forEach((x, i) => [0, 1, 2].forEach(j => s += `<path d="M${x} ${y}L${xs(n * 3)[i * 3 + j]} ${rows[k + 1][1]}" stroke="${GRAY}" stroke-width="2"/>`)));
  rows.forEach(([n, y, r], k) => { xs(n).forEach(x => s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${k === 0 ? WINE : GOLD}" stroke="${INK}" stroke-width="2"/>`); s += text(880, y + 9, ['1 person posts it', '3 share it', '9 share it', '27 share it'][k], 25, INK, 'start'); });
  save('spread', 320, 'How a post spreads', 'One person posts it, three share it, then nine, then twenty-seven.', s);
}
