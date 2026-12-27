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

// The four Vs, one lit up at a time.
const vs = [['volume', 'Volume', 'How much?'], ['velocity', 'Velocity', 'How fast?'], ['variety', 'Variety', 'How many kinds?'], ['veracity', 'Veracity', 'How true?']];
for (const hot of ['all', ...vs.map(v => v[0])]) {
  let s = '';
  vs.forEach(([k, name, q], i) => {
    const x = 20 + i * 286, on = hot === 'all' || hot === k;
    s += box(x, 16, 268, 116, on ? GOLD : PALE, on ? INK : GRAY) + text(x + 134, 66, name, 34, on ? INK : GRAY) + text(x + 134, 106, q, 24, on ? INK : GRAY, 'middle', 400);
  });
  save('v-' + hot, 148, 'The four Vs', 'Volume: how much? Velocity: how fast? Variety: how many kinds? Veracity: how true?', s);
}

{ // from data to a decision
  let s = '';
  [['Collect', 'Orders, clicks'], ['Store', 'On many computers'], ['Clean', 'Fix, or leave out'], ['Analyze', 'Look for patterns'], ['Decide', 'A person, or a rule']].forEach(([a, b], i) => {
    const x = 20 + i * 232;
    s += box(x, 20, 200, 116, i === 2 ? GOLD : PALE) + text(x + 100, 68, a, 29) + text(x + 100, 106, b, 20, INK, 'middle', 400);
    if (i < 4) s += arrow(`M${x + 204} 78H${x + 228}`);
  });
  save('pipeline', 156, 'From data to a decision', 'Collect, store, clean, analyze, decide.', s);
}

{ // a week of steps, with and without the typo
  const steps = [6200, 8100, 7400, 5900, 71000, 7700, 6800], days = 'SMTWTFS';
  const plot = (x0, title, data, max, ticks) => {
    const base = 300, top = 90, w = 460;
    let s = text(x0, 34, title, 24, INK, 'start');
    for (const t of ticks) {
      const y = base - t / max * (base - top);
      s += `<path d="M${x0 + 72} ${y}H${x0 + 72 + w}" stroke="${t ? '#d5dee5' : GRAY}" stroke-width="${t ? 1 : 2}"/>\n` + text(x0 + 62, y + 7, t.toLocaleString('en-US'), 19, GRAY, 'end', 400);
    }
    data.forEach((v, i) => {
      const x = x0 + 72 + 20 + i * 64, h = v / max * (base - top), hot = v > 50000;
      if (v) s += `<path d="M${x} ${base}V${base - h + 4}q0 -4 4 -4H${x + 32}q4 0 4 4V${base}Z" fill="${hot ? WINE : GRAY}"/>\n`;
      else s += text(x + 18, base - 12, '?', 24, WINE);
      if (hot) s += text(x + 18, base - h - 12, v.toLocaleString('en-US'), 21, INK);
      s += text(x + 18, base + 28, days[i], 19, GRAY, 'middle', 400);
    });
    return s;
  };
  const s = plot(20, 'Everything', steps, 80000, [0, 20000, 40000, 60000]) + plot(612, 'Without the typo', steps.map(v => v > 50000 ? 0 : v), 10000, [0, 2500, 5000, 7500]);
  save('steps', 344, 'Steps each day for a week', 'Two bar charts. In the first, Thursday is 71,000 and every other day is under 8,200. In the second, Thursday is left out and the days run from 5,900 to 8,100.', s);
}

{ // names removed, and put back
  const card = (x, title, rows, hot) => {
    let s = box(x, 16, 380, 300, '#fff', GRAY) + text(x + 190, 52, title, 24, WINE);
    rows.forEach((r, i) => s += box(x + 24, 72 + i * 58, 332, 46, hot(i) ? GOLD : PALE, hot(i) ? INK : PALE) + text(x + 190, 103 + i * 58, r, 23));
    return s;
  };
  let s = card(20, 'Hospital data, no names', ['Illness', 'ZIP code', 'Birth date', 'Sex'], i => i > 0) + card(768, 'A public list', ['Name', 'ZIP code', 'Birth date', 'Sex'], i => i > 0);
  [1, 2, 3].forEach(i => s += `<path d="M382 ${95 + i * 58}H786" stroke="${WINE}" stroke-width="4" stroke-dasharray="10 8"/>\n`);
  s += box(446, 76, 276, 46, WINE, WINE) + text(584, 107, 'Now it has a name', 24, '#fff');
  save('match', 332, 'Putting the name back', 'Hospital data without names, and a public list with names, both have ZIP code, birth date, and sex. Matching those three puts a name on the illness.', s);
}

{ // one computer, or four
  let s = text(20, 34, 'One computer', 24, INK, 'start');
  const job = (x, y, n, w = 124) => box(x, y, w, 46, PALE) + text(x + w / 2, y + 32, n, 23);
  for (let i = 0; i < 8; i++) s += job(20 + i * 130, 52, i + 1);
  s += text(1148, 34, 'Done after 8 hours', 24, WINE, 'end') + text(20, 154, 'Four computers', 24, INK, 'start');
  for (let c = 0; c < 4; c++) for (let j = 0; j < 2; j++) s += job(20 + j * 130, 172 + c * 52, c * 2 + j + 1);
  s += box(290, 172, 150, 202, GOLD) + lines(365, 264, ['Put it', 'together'], 25) + text(464, 280, 'Done after 2 hours, and a little more', 24, WINE, 'start');
  save('split', 392, 'Splitting up a job', 'One computer does eight parts, one after another. Four computers do two parts each at the same time, and then the results are put together.', s);
}
