// Draws every figure in this lesson.
//
//   npm run figures
//
// Gold is what's happening now. Blue is skipped, or left out.
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const images = fileURLToPath(new URL('../images/', import.meta.url));
const WINE = '#79032b', GOLD = '#ffc039', INK = '#182637', GRAY = '#455968', BLUE = '#024f7b', PALE = '#edf2f6', NIGHT = '#0d1117';
const W = 1168, MONO = "Menlo, Consolas, 'Liberation Mono', monospace";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const text = (x, y, s, size = 22, fill = INK, anchor = 'middle', weight = 700) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>\n`;
const code = (x, y, s, size = 25, fill = INK, anchor = 'start', slant = false) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-family="${MONO}"${slant ? ' font-style="italic"' : ''} xml:space="preserve">${esc(s)}</text>\n`;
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

const mark = (x, y, yes) =>
  `<rect x="${x}" y="${y}" width="84" height="32" rx="16" fill="${yes ? INK : '#fff'}" stroke="${yes ? INK : WINE}" stroke-width="2"/>\n` + text(x + 42, y + 23, yes ? 'True' : 'False', 19, yes ? '#fff' : WINE);

// One step of a program: the code, what's in memory, and what's on the screen.
// line: the one running now (null at the end). tests: {line number: result}. skip: lines Python passed over.
function trace(name, lines, steps) {
  const gap = 40, h = Math.max(230, 66 + lines.length * gap);
  steps.forEach(({line = null, vars, out = [], tests = {}, skip = [], hot = []}, i) => {
    let s = text(20, 26, 'Your program', 20, GRAY, 'start') + text(600, 26, 'Memory', 20, GRAY, 'start') + text(880, 26, 'Screen', 20, GRAY, 'start');
    s += box(20, 40, 540, h - 54, PALE, PALE);
    lines.forEach((l, k) => {
      const y = 76 + k * gap;
      if (k === line) s += `<rect x="20" y="${y - 29}" width="540" height="40" fill="${GOLD}"/>\n`;
      s += code(36, y, l, 22, skip.includes(k) ? BLUE : INK, 'start', skip.includes(k));
      if (k in tests) s += mark(462, y - 24, tests[k]);
    });
    Object.entries(vars).forEach(([k, v], j) => {
      const y = 44 + j * 70;
      s += code(600, y + 34, k, 21, WINE) + box(722, y, 126, 52, hot.includes(k) ? GOLD : '#fff') + code(785, y + 34, v, 21, INK, 'middle');
    });
    s += box(880, 40, 268, h - 54, NIGHT, NIGHT);
    out.forEach((l, k) => { s += code(896, 78 + k * 36, l, 20, '#fdfaf5'); });
    const mem = Object.entries(vars).map(([k, v]) => `${k} is ${v}`).join(', ');
    const seen = Object.entries(tests).map(([k, v]) => `${lines[k].trim()} ${v ? 'True' : 'False'}`).join(', ');
    save(`${name}-${i}`, h, line === null ? 'The program is finished' : `Running: ${lines[line].trim()}`, `In memory: ${mem}.${seen ? ` Tested: ${seen}.` : ''} On the screen: ${out.join(' / ') || 'nothing'}.`, s);
  });
}

{ // while, one line at a time
  const lines = ['x = 1', 'while x <= 3:', '    print(x)', '    x += 1', 'print("Done")'];
  trace('while', lines, [
    {line: 0, vars: {x: '1'}, hot: ['x']},
    {line: 1, vars: {x: '1'}, tests: {1: true}},
    {line: 2, vars: {x: '1'}, out: ['1']},
    {line: 3, vars: {x: '2'}, hot: ['x'], out: ['1']},
    {line: 1, vars: {x: '2'}, tests: {1: true}, out: ['1']},
    {line: 3, vars: {x: '3'}, hot: ['x'], out: ['1', '2']},
    {line: 3, vars: {x: '4'}, hot: ['x'], out: ['1', '2', '3']},
    {line: 1, vars: {x: '4'}, tests: {1: false}, out: ['1', '2', '3']},
    {line: 4, vars: {x: '4'}, out: ['1', '2', '3', 'Done']},
  ]);
}
{ // for, one time around per picture
  const lines = ['for i in range(3):', '    print("Lap", i)', 'print("Finished")'], out = [];
  const steps = [0, 1, 2].map(i => { out.push(`Lap ${i}`); return {line: 1, vars: {i: String(i)}, hot: ['i'], out: [...out]}; });
  trace('for', lines, [...steps, {line: 2, vars: {i: '2'}, out: [...out, 'Finished']}]);
}
{ // a running total
  const lines = ['total = 0', 'for n in [5, 8, 2]:', '    total += n', 'print(total)'];
  let total = 0;
  const steps = [5, 8, 2].map(n => { total += n; return {line: 2, vars: {total: String(total), n: String(n)}, hot: ['total']}; });
  trace('total', lines, [{line: 0, vars: {total: '0'}, hot: ['total']}, ...steps, {line: 3, vars: {total: String(total), n: '2'}, out: [String(total)]}]);
}
{ // the biggest so far
  const lines = ['biggest = 0', 'for s in [72, 95, 88]:', '    if s > biggest:', '        biggest = s', 'print(biggest)'];
  trace('biggest', lines, [
    {line: 0, vars: {biggest: '0'}, hot: ['biggest']},
    {line: 3, vars: {biggest: '72', s: '72'}, hot: ['biggest'], tests: {2: true}},
    {line: 3, vars: {biggest: '95', s: '95'}, hot: ['biggest'], tests: {2: true}},
    {line: 2, vars: {biggest: '95', s: '88'}, tests: {2: false}, skip: [3]},
    {line: 4, vars: {biggest: '95', s: '88'}, out: ['95']},
  ]);
}
{ // a loop inside a loop
  const lines = ['for i in range(1, 3):', '    for j in range(1, 4):', '        print(i * j, end=" ")', '    print()'];
  const steps = [], out = [''];
  for (let i = 1; i < 3; i++) {
    for (let j = 1; j < 4; j++) {
      out[i - 1] += i * j + ' ';
      steps.push({line: 2, vars: {i: String(i), j: String(j)}, hot: j === 1 ? ['i', 'j'] : ['j'], out: [...out]});
    }
    out.push('');
    steps.push({line: 3, vars: {i: String(i), j: '3'}, out: [...out]});
  }
  trace('nested', lines, steps);
}

const diamond = (x, y, w, h, s, size = 23) =>
  `<path d="M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}Z" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>\n` + text(x, y + 8, s, size);
const line = d => `<path d="${d}" fill="none" stroke="${GRAY}" stroke-width="4"/>\n`;
{ // around and around
  let s = arrow('M20 114H136') + diamond(290, 114, 300, 120, 'x <= 3?');
  s += arrow('M440 114H596') + text(516, 100, 'True', 21, INK) + box(600, 68, 270, 92) + text(735, 106, 'do the block,', 22) + text(735, 136, 'and change x', 22);
  s += arrow('M735 68V22H70V106') + text(420, 48, 'then ask again', 21, GRAY);
  s += arrow('M290 174V236') + text(340, 208, 'False', 21, WINE) + text(306, 240, 'go on with the rest', 21, GRAY, 'start');
  save('loop', 252, 'A while loop', 'Ask whether x <= 3. If it is True, do the block and change x, then ask again. If it is False, go on with the rest of the program.', s);
}
{ // three ways to use range
  const rows = [['range(5)', 0, 5, 1], ['range(2, 6)', 2, 6, 1], ['range(1, 10, 3)', 1, 10, 3]];
  let s = '';
  rows.forEach(([name, a, b, c], r) => {
    const y = 10 + r * 78;
    s += code(20, y + 39, name, 25);
    for (let n = 0; n <= 10; n++) {
      const x = 330 + n * 74, on = n >= a && n < b && (n - a) % c === 0;
      s += `<rect x="${x}" y="${y}" width="64" height="58" rx="6" fill="${on ? GOLD : '#fff'}" stroke="${n === b ? WINE : on ? INK : '#c9d3da'}" stroke-width="${n === b ? 3 : 2}"${n === b ? ' stroke-dasharray="7 5"' : ''}/>\n`;
      s += text(x + 32, y + 38, n, 23, on ? INK : n === b ? WINE : BLUE, 'middle', on || n === b ? 700 : 400);
    }
  });
  save('range', 240, 'Three ways to use range', 'range(5) gives 0, 1, 2, 3, 4. range(2, 6) gives 2, 3, 4, 5. range(1, 10, 3) gives 1, 4, 7. The end number is never included.', s);
}
