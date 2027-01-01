// Draws every figure in this lesson.
//
//   npm run figures
//
// Gold is the part the slide is about.
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const images = fileURLToPath(new URL('../images/', import.meta.url));
const WINE = '#79032b', GOLD = '#ffc039', INK = '#182637', GRAY = '#455968', PALE = '#edf2f6';
const W = 1168, MONO = "Menlo, Consolas, 'Liberation Mono', monospace";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const text = (x, y, s, size = 22, fill = INK, anchor = 'middle', weight = 700) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>\n`;
const code = (x, y, s, size = 25, fill = INK, anchor = 'middle') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-family="${MONO}" font-weight="700" xml:space="preserve">${esc(s)}</text>\n`;
const box = (x, y, w, h, fill = PALE, stroke = INK) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2"/>\n`;
const arrow = (d, color = GRAY, both = false) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="4" marker-end="url(#${color === WINE ? 'w' : 'g'})"${both ? ` marker-start="url(#${color === WINE ? 'w' : 'g'})"` : ''}/>\n`;

function save(name, h, title, desc, body) {
  const head = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
  writeFileSync(images + name + '.svg',
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" role="img" aria-labelledby="t d" font-family="Arial, 'Liberation Sans', sans-serif">
<title id="t">${esc(title)}</title><desc id="d">${esc(desc)}</desc>
<defs>${head('w', WINE)}${head('g', GRAY)}</defs>
<rect width="${W}" height="${h}" fill="#fff"/>
${body}</svg>
`);
}

const line = (d, c = GRAY) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="4"/>\n`;


{ // comment recipe
  const r = [['Learned', '"I didn\'t know a shop', 'could work like a bank."'], ['Worked', '"The bars made the', 'jump easy to see."'], ['Question', '"What happens if you lose', 'your phone?"']];
  let s = '';
  r.forEach(([a, b, c], i) => { const x = 20 + i * 390; s += box(x, 10, 348, 150, i === 2 ? GOLD : PALE) + text(x + 174, 52, a, 29, WINE) + text(x + 174, 98, b, 22, INK, 'middle', 400) + text(x + 174, 130, c, 22, INK, 'middle', 400); if (i < 2) s += text(x + 369, 96, '+', 36, GRAY); });
  save('recipe', 174, 'A comment in three parts', r.map(([a, b, c]) => `${a}: ${b} ${c}`).join(' '), s);
}
{ // a real conversation
  const m = [[20, 'You', 'What happens if you lose your phone?', PALE], [250, 'The presenter', 'Your money is in your account, not in the phone.', GOLD], [480, 'You', 'So it\'s more like a bank card than like cash?', PALE]];
  let s = '';
  m.forEach(([x, who, t, c], i) => { const y = 8 + i * 84; s += box(x, y, 668, 70, c) + text(x + 20, y + 26, who, 17, c === GOLD ? INK : GRAY, 'start') + text(x + 20, y + 54, t, 23, INK, 'start', 400); });
  save('thread', 264, 'A real conversation', m.map(([, w, t]) => `${w}: ${t}`).join(' '), s);
}
{ // one text message, the whole course
  const c = [['1', 'Bytes', 'the message is 0s and 1s'], ['2', 'History', 'a computer in a pocket'], ['3 to 7', 'Python', 'is there enough money?'], ['9', 'Culture', 'why you\'re sending it'], ['10', 'Security', 'is it really from Mom?'], ['11', 'Big data', 'millions of these a day']];
  let s = box(334, 8, 500, 72, GOLD) + text(584, 54, '"Send $20 to Mom"', 32, WINE);
  c.forEach(([w, a, b], i) => { const x = 20 + (i % 3) * 390, y = 124 + Math.floor(i / 3) * 122; s += box(x, y, 348, 106) + text(x + 14, y + 26, (w.includes(' ') ? 'Weeks ' : 'Week ') + w, 17, GRAY, 'start') + text(x + 174, y + 56, a, 27, WINE) + text(x + 174, y + 88, b, 20, INK, 'middle', 400); });
  s += line('M194 102H974') + line('M584 80V102') + [194, 584, 974].map(x => line(`M${x} 100V122`)).join('');
  save('one-text', 364, 'One text message, the whole course', 'Send 20 dollars to Mom. ' + c.map(([w, a, b]) => `Week ${w}, ${a}: ${b}.`).join(' '), s);
}
