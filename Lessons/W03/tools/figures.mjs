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

// One step of a program: the code, what's in memory, and what's on the screen.
function trace(name, lines, steps) {
  const h = 290;
  steps.forEach(({line, vars, out = [], hot = []}, i) => {
    let s = text(20, 26, 'Your program', 20, GRAY, 'start') + text(560, 26, 'Memory', 20, GRAY, 'start') + text(850, 26, 'Screen', 20, GRAY, 'start');
    s += box(20, 40, 500, 236, PALE, PALE);
    lines.forEach((l, k) => {
      const y = 84 + k * 50;
      if (k === line) s += `<rect x="20" y="${y - 33}" width="500" height="46" fill="${GOLD}"/>\n`;
      s += code(36, y, l, 23);
    });
    Object.entries(vars).forEach(([k, v], j) => {
      const y = 44 + j * 78;
      s += code(560, y + 38, k, 23, WINE) + box(660, y, 150, 58, hot.includes(k) ? GOLD : '#fff') + code(735, y + 38, v, 23, INK, 'middle');
    });
    s += box(850, 40, 298, 236, NIGHT, NIGHT);
    out.forEach((l, k) => { s += code(868, 80 + k * 38, l, 21, '#fdfaf5'); });
    const mem = Object.entries(vars).map(([k, v]) => `${k} is ${v}`).join(', ') || 'nothing yet';
    save(`${name}-${i}`, h, `Running: ${lines[line]}`, `In memory: ${mem}. On the screen: ${out.join(' / ') || 'nothing yet'}.`, s);
  });
}

{ // input, process, output
  const parts = [['Input', 'the bill: 60'], ['Process', '60 × 0.20'], ['Output', 'the tip: 12']];
  let s = '';
  parts.forEach(([a, b], i) => {
    const x = 20 + i * 414;
    s += box(x, 20, 300, 130, i === 1 ? GOLD : PALE) + text(x + 150, 72, a, 32, i === 1 ? INK : WINE) + text(x + 150, 116, b, 24, INK, 'middle', 400);
    if (i < 2) s += arrow(`M${x + 304} 85H${x + 408}`);
  });
  save('ipo', 170, 'Input, process, output', 'The bill goes in, the program multiplies it by 0.20, and the tip comes out.', s);
}

trace('assign', ['x = 5', 'y = x', 'x = 8', 'print(x, y)'], [
  {line: 0, vars: {x: '5'}, hot: ['x']},
  {line: 1, vars: {x: '5', y: '5'}, hot: ['y']},
  {line: 2, vars: {x: '8', y: '5'}, hot: ['x']},
  {line: 3, vars: {x: '8', y: '5'}, out: ['8 5']},
]);

trace('text-add', ['a = input("First: ")', 'b = input("Second: ")', 'print(a + b)'], [
  {line: 0, vars: {a: '"5"'}, hot: ['a'], out: ['First: 5']},
  {line: 1, vars: {a: '"5"', b: '"5"'}, hot: ['b'], out: ['First: 5', 'Second: 5']},
  {line: 2, vars: {a: '"5"', b: '"5"'}, out: ['First: 5', 'Second: 5', '55']},
]);
trace('int-add', ['a = int(input("First: "))', 'b = int(input("Second: "))', 'print(a + b)'], [
  {line: 2, vars: {a: '5', b: '5'}, out: ['First: 5', 'Second: 5', '10']},
]);

trace('total', ['total = 10', 'total += 5', 'total *= 2', 'print(total)'], [
  {line: 0, vars: {total: '10'}, hot: ['total']},
  {line: 1, vars: {total: '15'}, hot: ['total']},
  {line: 2, vars: {total: '30'}, hot: ['total']},
  {line: 3, vars: {total: '30'}, out: ['30']},
]);

{ // 17 cookies, 5 to a bag
  let s = '';
  const cookie = (x, y, c) => `<circle cx="${x}" cy="${y}" r="17" fill="${c}" stroke="${INK}" stroke-width="2"/>\n`;
  for (let b = 0; b < 3; b++) {
    s += box(20 + b * 260, 20, 236, 80);
    for (let i = 0; i < 5; i++) s += cookie(54 + b * 260 + i * 42, 60, '#fff');
  }
  for (let i = 0; i < 2; i++) s += cookie(900 + i * 42, 60, GOLD);
  s += text(398, 142, '17 // 5 is 3 full bags', 26, INK) + text(921, 142, '17 % 5 is 2 left over', 26, WINE);
  save('divide', 160, '17 cookies, 5 to a bag', 'Three full bags of five, and two cookies left over.', s);
}

{ // order of operations. The part in brackets is worked out next.
  const steps = [['2 + 3 * ', '4 ** 2', ' // 5 - 1'], ['2 + ', '3 * 16', ' // 5 - 1'], ['2 + ', '48 // 5', ' - 1'], ['', '2 + 9', ' - 1'], ['', '11 - 1', '']];
  const size = 46, cw = size * 0.602;
  steps.forEach(([a, b, c], i) => {
    const x = (W - (a + b + c).length * cw) / 2;
    save(`order-${i}`, 100, a + b + c, `Work out ${b} next.`,
      `<rect x="${x + a.length * cw - 10}" y="18" width="${b.length * cw + 20}" height="66" rx="6" fill="${GOLD}"/>\n` + code(x, 67, a + b + c, size));
  });
}
