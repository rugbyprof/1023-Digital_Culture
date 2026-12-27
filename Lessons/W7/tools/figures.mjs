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
// local: {name, vars} for the function that's running. Its box goes away when it's done.
function trace(name, lines, steps) {
  const gap = 40;
  const tall = Math.max(...steps.map(({vars = {}, local}) => Object.keys(vars).length * 64 + (local ? 56 + Object.keys(local.vars).length * 64 : 0)));
  const h = Math.max(230, 66 + lines.length * gap, 56 + tall);
  steps.forEach(({line, vars = {}, local, out = [], hot = []}, i) => {
    let s = text(20, 26, 'Your program', 20, GRAY, 'start') + (tall ? text(590, 26, 'Memory', 20, GRAY, 'start') : '') + text(890, 26, 'Screen', 20, GRAY, 'start');
    s += box(20, 40, 540, h - 54, PALE, PALE);
    lines.forEach((l, k) => {
      const y = 76 + k * gap;
      if (k === line) s += `<rect x="20" y="${y - 29}" width="540" height="40" fill="${GOLD}"/>\n`;
      s += code(36, y, l, 22);
    });
    let y = 44;
    const show = all => Object.entries(all).forEach(([k, v]) => {
      s += code(604, y + 33, k, 21, WINE) + box(716, y, 138, 50, hot.includes(k) ? GOLD : '#fff') + code(785, y + 33, v, 21, INK, 'middle');
      y += 64;
    });
    show(vars);
    if (local) {
      const n = Object.keys(local.vars).length;
      s += `<rect x="590" y="${y}" width="278" height="${46 + n * 64}" rx="8" fill="${PALE}" stroke="${WINE}" stroke-width="3" stroke-dasharray="8 6"/>\n` + text(604, y + 29, `inside ${local.name}`, 20, WINE, 'start');
      y += 42;
      show(local.vars);
    }
    s += box(890, 40, 258, h - 54, NIGHT, NIGHT);
    out.forEach((l, k) => { s += code(906, 78 + k * 36, l, 20, '#fdfaf5'); });
    const list = all => Object.entries(all).map(([k, v]) => `${k} is ${v}`).join(', ') || 'nothing';
    save(`${name}-${i}`, h, `Running: ${lines[line].trim()}`, `In memory: ${list(vars)}.${local ? ` Inside ${local.name}: ${list(local.vars)}.` : ''} On the screen: ${out.join(' / ') || 'nothing'}.`, s);
  });
}

trace('call', ['def greet():', '    print("Hello!")', '    print("Welcome.")', '', 'print("Start")', 'greet()', 'print("End")'], [
  {line: 0},
  {line: 4, out: ['Start']},
  {line: 5, out: ['Start']},
  {line: 1, out: ['Start', 'Hello!']},
  {line: 2, out: ['Start', 'Hello!', 'Welcome.']},
  {line: 6, out: ['Start', 'Hello!', 'Welcome.', 'End']},
]);

trace('param', ['def greet(name):', '    print("Hi,", name)', '', 'greet("Ana")', 'greet("Ben")'], [
  {line: 3},
  {line: 1, local: {name: 'greet', vars: {name: '"Ana"'}}, hot: ['name'], out: ['Hi, Ana']},
  {line: 4, out: ['Hi, Ana']},
  {line: 1, local: {name: 'greet', vars: {name: '"Ben"'}}, hot: ['name'], out: ['Hi, Ana', 'Hi, Ben']},
]);

trace('return', ['def double(n):', '    answer = n * 2', '    return answer', '', 'x = 5', 'y = double(x)', 'print(y)'], [
  {line: 4, vars: {x: '5'}, hot: ['x']},
  {line: 5, vars: {x: '5'}},
  {line: 1, vars: {x: '5'}, local: {name: 'double', vars: {n: '5', answer: '10'}}, hot: ['n', 'answer']},
  {line: 2, vars: {x: '5'}, local: {name: 'double', vars: {n: '5', answer: '10'}}},
  {line: 5, vars: {x: '5', y: '10'}, hot: ['y']},
  {line: 6, vars: {x: '5', y: '10'}, out: ['10']},
]);

{ // a function as a machine
  let s = box(384, 24, 400, 120, GOLD) + code(584, 76, 'double', 32, INK, 'middle') + text(584, 116, 'multiply by 2', 22, INK, 'middle', 400);
  s += box(60, 54, 130, 60) + code(125, 94, '5', 28, INK, 'middle') + arrow('M194 84H378') + text(286, 66, 'goes in', 21, GRAY);
  s += arrow('M788 84H972') + text(880, 66, 'comes out', 21, GRAY) + box(978, 54, 130, 60) + code(1043, 94, '10', 28, INK, 'middle');
  s += text(125, 146, 'argument', 21, WINE) + text(1043, 146, 'return value', 21, WINE);
  save('machine', 166, 'A function is like a machine', 'The argument 5 goes into double, which multiplies by 2. The return value 10 comes out.', s);
}
{ // each call waits for the next one
  let s = '';
  ['countdown(3)', 'countdown(2)', 'countdown(1)', 'countdown(0)'].forEach((c, i) => {
    const x = 20 + i * 290, last = i === 3;
    s += box(x, 30, 236, 110, last ? GOLD : PALE) + code(x + 118, 74, c, 24, INK, 'middle') + text(x + 118, 116, last ? 'prints Blastoff!' : `prints ${3 - i}`, 21, last ? INK : GRAY);
    if (!last) s += arrow(`M${x + 238} 85H${x + 286}`);
  });
  save('recursion', 164, 'A function that calls itself', 'countdown(3) prints 3 and calls countdown(2), which prints 2 and calls countdown(1), which prints 1 and calls countdown(0), which prints Blastoff and stops.', s);
}
