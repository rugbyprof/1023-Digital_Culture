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


{ // three words
  let s = text(290, 26, 'A script', 21, GRAY) + text(878, 26, 'A card', 21, GRAY);
  s += box(20, 40, 540, 190, '#fff');
  ['"M-PESA was started in 2007 by a phone company', 'called Safaricom. It was made to work on basic', 'phones, and the company gave the SIM card away', 'for free. The slogan was three words long..."'].forEach((t, i) => { s += text(40, 84 + i * 34, t, 21, GRAY, 'start', 400); });
  s += box(608, 40, 540, 190, GOLD) + text(632, 80, 'Slide 4', 21, INK, 'start') + text(878, 148, '2007 · basic · free', 42, WINE) + text(878, 198, 'You say the rest', 22, INK, 'middle', 400);
  save('three-words', 246, 'Three words, not a script', 'On the left, a script of four lines. On the right, a card for slide 4 with three words: 2007, basic, free. You say the rest.', s);
}
{ // spending seven minutes
  const parts = [['Hook', 60, 'why care?'], ['Background', 60, ''], ['Your three points', 180, 'most of your time'], ['Other side', 60, ''], ['Answer', 60, '']];
  let s = '', x = 20; const k = 1128 / 420;
  parts.forEach(([t, sec, sub], i) => { const w = sec * k; s += box(x, 40, w, 92, i === 2 ? GOLD : PALE) + text(x + w / 2, 82, t, i === 2 ? 26 : 20, WINE) + text(x + w / 2, 112, sec === 60 ? '1 min' : `${sec / 60} min, 1 each`, 19, INK, 'middle', 400) + text(x, 24, `${Math.floor((x - 20) / k / 60 + .001)}:00`, 18, GRAY, 'start'); x += w; });
  s += text(1148, 24, '7:00', 18, GRAY, 'end');
  save('seven', 146, 'Seven minutes', 'Hook, 1 minute. Background, 1 minute. Three points, 3 minutes. The other side, 1 minute. Your answer, 1 minute. That is 7 minutes.', s);
}
{ // four rounds
  const r = [['1', 'Alone', 'out loud, notes OK'], ['2', 'Timer', 'cards only'], ['3', 'Record it', 'watch one minute'], ['4', 'A person', 'or a pet']];
  let s = '';
  r.forEach(([n, a, b], i) => { const x = 20 + i * 292; s += box(x, 10, 252, 130, i === 3 ? GOLD : PALE) + text(x + 126, 46, n, 24, i === 3 ? INK : GRAY) + text(x + 126, 84, a, 28, WINE) + text(x + 126, 116, b, 19, INK, 'middle', 400); if (i < 3) s += arrow(`M${x + 256} 75H${x + 286}`); });
  save('rounds', 154, 'Practice four times', r.map(([n, a, b]) => `${n}: ${a}, ${b}.`).join(' '), s);
}
{ // when to change slides
  const p = [['Talk', 420, WINE], ['Stop', 130, GOLD], ['Talk', 420, WINE], ['Stop', 130, GOLD]];
  let s = '', x = 34;
  p.forEach(([t, w, c], i) => { s += `<rect x="${x}" y="44" width="${w - 6}" height="84" rx="6" fill="${c}"/>\n` + text(x + w / 2 - 3, 96, t, 28, c === WINE ? '#fff' : INK); if (c === GOLD) s += arrow(`M${x + w / 2 - 3} 168V136`) + text(x + w / 2 - 3, 194, 'change slides', 20); else s += text(x + w / 2 - 3, 28, `Slide ${i / 2 + 1}`, 20, GRAY); x += w; });
  save('pause', 208, 'Stop talking when you change slides', 'Talk on slide 1. Stop, and change slides. Talk on slide 2. Stop, and change slides.', s);
}
{ // how big is the file
  const st = [['8 minutes', '480 seconds'], ['5 million bits', 'every second'], ['2,400,000,000', 'bits'], ['300 MB', 'divide by 8 bits']];
  let s = '';
  st.forEach(([a, b], i) => { const x = 20 + i * 292; s += box(x, 14, 252, 104, i === 3 ? GOLD : PALE) + text(x + 126, 60, a, i === 2 ? 27 : 28, WINE) + text(x + 126, 94, b, 20, INK, 'middle', 400); if (i < 3) s += text(x + 272, 78, i ? (i === 1 ? '=' : '→') : '×', 32, GRAY); });
  save('size', 132, 'How big is the video?', '8 minutes is 480 seconds. Times 5 million bits every second is 2,400,000,000 bits. Divide by 8 to get 300 million bytes, or 300 megabytes.', s);
}
