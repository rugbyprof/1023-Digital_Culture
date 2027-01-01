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


{ // the whole project
  const steps = [['Week 10', 'Topic', 'post it on D2L'], ['Week 13', 'Slides', 'upload them'], ['Week 14', 'Video', 'post it'], ['Week 15', 'Reviews', 'comment on two']];
  let s = '';
  steps.forEach(([w, a, b], i) => {
    const x = 20 + i * 292;
    s += box(x, 40, 252, 110, i === 0 ? GOLD : PALE) + text(x + 126, 26, w, 21, GRAY) + text(x + 126, 90, a, 30, WINE) + text(x + 126, 126, b, 20, INK, 'middle', 400);
    if (i < 3) s += arrow(`M${x + 256} 95H${x + 286}`);
  });
  save('weeks', 164, 'The four steps', steps.map(([w, a, b]) => `${w}: ${a}, ${b}.`).join(' '), s);
}
{ // narrowing a topic
  const rows = [['Phones', 'a whole library', 1128], ['Money on phones', 'still a whole book', 900], ['Money on phones in Kenya', 'getting there', 690], ['Why did it catch on in Kenya?', 'fits in 5 to 10 minutes', 520]];
  let s = '';
  rows.forEach(([a, b, w], i) => {
    const x = (W - w) / 2, y = 10 + i * 76;
    s += box(x, y, w, 64, i === 3 ? GOLD : PALE) + text(W / 2, y + 30, a, 25, WINE) + text(W / 2, y + 54, b, 18, INK, 'middle', 400);
  });
  save('narrow', 316, 'From too big to just right', rows.map(([a, b]) => `${a}: ${b}.`).join(' '), s);
}
{ // ten slides
  const cells = [['1', 'Title', 'names, class'], ['2', 'Outline', "what's coming"], ['3', 'Hook', 'a story or question'], ['4', 'Background', 'what it is'], ['5', 'Point 1', 'how people use it'], ['6', 'Point 2', 'why: the culture'], ['7', 'Point 3', 'what it changed'], ['8', 'The other side', 'who it hurts'], ['9', 'So what?', 'your answer'], ['10', 'References', 'A to Z']];
  let s = '';
  cells.forEach(([n, a, b], i) => {
    const x = 20 + (i % 5) * 228, y = 10 + Math.floor(i / 5) * 146, fixed = [0, 1, 9].includes(i);
    s += box(x, y, 212, 128, fixed ? GOLD : PALE) + text(x + 14, y + 30, n, 20, fixed ? INK : GRAY, 'start') + text(x + 106, y + 72, a, 24, WINE) + text(x + 106, y + 102, b, 18, INK, 'middle', 400);
  });
  save('ten', 296, 'A plan for ten slides', cells.map(([n, a, b]) => `${n}: ${a}, ${b}.`).join(' '), s);
}
{ // the same slide, twice
  let s = text(290, 26, 'Too much', 22, GRAY) + text(878, 26, 'Better', 22, GRAY);
  s += box(20, 40, 540, 280, '#fff') + text(40, 76, 'Mobile Money in Kenya', 22, WINE, 'start');
  ['In March 2007 a phone company in Kenya started a service', 'that is called M-PESA and it lets a person send some money', 'to another person by using a phone, and it was used a lot', 'by people who had moved to the city for work and wanted', 'to send some of the money that they earned back home to', 'their families, and later on a study that was done found', 'that 194,000 households had been lifted out of extreme', 'poverty, which is about 2 percent of all the households.'].forEach((l, i) => { s += text(40, 108 + i * 25, l, 17, INK, 'start', 400); });
  s += box(608, 40, 540, 280, '#fff') + text(632, 88, 'Money home, by phone', 30, WINE, 'start');
  s += text(632, 142, '•  Started 2007', 25, INK, 'start', 400) + text(632, 182, '•  City workers, family back home', 25, INK, 'start', 400) + text(632, 266, '194,000', 56, INK, 'start') + text(632, 300, 'households out of extreme poverty', 22, INK, 'start', 400);
  save('before-after', 334, 'The same slide, before and after', 'On the left, a paragraph of eight lines. On the right, two short bullets and one big number, 194,000 households out of extreme poverty.', s);
}
{ // animation: one click at a time
  let s = '';
  ['Kenya', 'Kenya', 'Kenya'].forEach((_, i) => {
    const x = 20 + i * 396;
    s += box(x, 36, 336, 190, '#fff') + text(x + 168, 24, i ? `Click ${i}` : 'The slide opens', 20, GRAY);
    ['Who uses it?', 'Family far away', 'Small shops'].forEach((t, k) => { if (k <= i) s += k ? `<rect x="${x + 24}" y="${64 + k * 48}" width="288" height="40" rx="6" fill="${k === i ? GOLD : PALE}"/>\n` + text(x + 40, 92 + k * 48, t, 22, INK, 'start') : text(x + 24, 84, t, 25, WINE, 'start'); });
    if (i < 2) s += arrow(`M${x + 342} 130H${x + 388}`);
  });
  save('animate', 240, 'An animation shows one thing at a time', 'The slide opens with only a question. The first click shows family far away. The second click shows small shops.', s);
}
{ // where to put the camera
  let s = '';
  const person = (x, y) => `<circle cx="${x}" cy="${y}" r="34" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>\n<path d="M${x - 58} ${y + 104}q0 -62 58 -62t58 62Z" fill="${WINE}"/>\n`;
  s += text(290, 28, 'Looking up your nose', 22, GRAY) + person(180, 90) + line('M60 196H520', INK) + `<path d="M380 196L440 150L450 156L396 196Z" fill="${INK}"/>\n` + arrow('M424 146L226 78');
  s += text(878, 28, 'Eye to eye', 22, GRAY) + person(768, 90) + line('M648 196H1108', INK) + `<rect x="950" y="136" width="110" height="58" fill="${PALE}" stroke="${INK}" stroke-width="2"/>\n` + text(1005, 172, 'books', 19) + `<path d="M985 136L1010 70L1022 74L1000 136Z" fill="${INK}"/>\n` + arrow('M1004 82L814 88');
  save('camera', 214, 'Raise the camera', 'With a laptop on the table, the camera looks up at you. Put it on a stack of books, and the camera is level with your eyes.', s);
}
