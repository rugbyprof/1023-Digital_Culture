// Draws every figure in this lesson.
//
//   npm run figures
//
// Gold is what's happening now. Slanted blue lines are skipped.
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

{ // a plain if, twice
  const lines = raining => [`raining = ${raining}`, 'if raining:', '    print("Umbrella!")', 'print("Bye!")'];
  trace('rain-no', lines('False'), [
    {line: 0, vars: {raining: 'False'}, hot: ['raining']},
    {line: 1, vars: {raining: 'False'}, tests: {1: false}},
    {line: 3, vars: {raining: 'False'}, tests: {1: false}, skip: [2], out: ['Bye!']},
  ]);
  trace('rain-yes', lines('True'), [
    {line: 2, vars: {raining: 'True'}, tests: {1: true}, out: ['Umbrella!']},
    {line: 3, vars: {raining: 'True'}, tests: {1: true}, out: ['Umbrella!', 'Bye!']},
  ]);
}
{ // a ladder of tests
  const lines = ['score = 85', 'if score >= 90:', '    print("A")', 'elif score >= 80:', '    print("B")', 'elif score >= 70:', '    print("C")', 'else:', '    print("Keep going!")'];
  const vars = {score: '85'};
  trace('grade', lines, [
    {line: 1, vars, tests: {1: false}},
    {line: 3, vars, tests: {1: false, 3: true}, skip: [2]},
    {line: 4, vars, tests: {1: false, 3: true}, skip: [2], out: ['B']},
    {vars, tests: {1: false, 3: true}, skip: [2, 5, 6, 7, 8], out: ['B']},
  ]);
}
{ // one if inside another
  const lines = ['hungry = True', 'money = False', 'if hungry:', '    if money:', '        print("Eat out")', '    else:', '        print("Eat at home")', 'else:', '    print("Take a nap")'];
  const vars = {hungry: 'True', money: 'False'};
  trace('nested', lines, [
    {line: 2, vars, tests: {2: true}},
    {line: 3, vars, tests: {2: true, 3: false}},
    {line: 6, vars, tests: {2: true, 3: false}, skip: [4], out: ['Eat at home']},
    {vars, tests: {2: true, 3: false}, skip: [4, 7, 8], out: ['Eat at home']},
  ]);
}

const diamond = (x, y, w, h, s, size = 23) =>
  `<path d="M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}Z" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>\n` + text(x, y + 8, s, size);
const line = d => `<path d="${d}" fill="none" stroke="${GRAY}" stroke-width="4"/>\n`;
{ // a fork in the road
  let s = diamond(270, 120, 300, 130, 'x % 2 == 0?');
  s += arrow('M20 120H112');
  s += arrow('M270 55V38H546') + text(400, 28, 'True', 21, INK) + box(550, 8, 270, 60) + code(685, 46, 'print("even")', 22, INK, 'middle');
  s += arrow('M270 185V202H546') + text(400, 230, 'False', 21, WINE) + box(550, 172, 270, 60) + code(685, 210, 'print("odd")', 22, INK, 'middle');
  s += line('M820 38H910V120') + line('M820 202H910V120') + arrow('M910 120H986') + text(1070, 128, 'keep going', 22, GRAY);
  save('fork', 240, 'if and else are a fork in the road', 'If x % 2 == 0 is True, print even. If it is False, print odd. Then both paths join and the program keeps going.', s);
}
{ // two questions, three endings
  let s = diamond(170, 80, 260, 116, 'hungry?') + diamond(560, 80, 260, 116, 'money?');
  s += arrow('M300 80H426') + text(362, 66, 'True', 20, INK) + arrow('M690 80H846') + text(766, 66, 'True', 20, INK);
  s += box(850, 50, 260, 60) + text(980, 88, 'Eat out', 23);
  s += arrow('M560 138V196') + text(600, 172, 'False', 20, WINE) + box(430, 200, 260, 60) + text(560, 238, 'Eat at home', 23);
  s += arrow('M170 138V196') + text(210, 172, 'False', 20, WINE) + box(40, 200, 260, 60) + text(170, 238, 'Take a nap', 23);
  save('tree', 270, 'A question inside a question', 'If you are hungry, ask about money: yes means eat out, no means eat at home. If you are not hungry, take a nap. Nobody asks about money.', s);
}
{ // logic, worked out a step at a time. Gold parts are worked out next.
  const steps = [['not ', '*5 > 3', ' or ', '*2 == 2', ' and ', '*4 < 1'], ['*not True', ' or True and False'], ['False or ', '*True and False'], ['*False or False']];
  const size = 36, cw = size * 0.602;
  steps.forEach((parts, i) => {
    const all = parts.map(p => p.replace('*', '')).join('');
    let x = (W - all.length * cw) / 2, s = '';
    const x0 = x;
    for (const p of parts) {
      const t = p.replace('*', '');
      if (p[0] === '*') s += `<rect x="${x - 7}" y="20" width="${t.length * cw + 14}" height="58" rx="6" fill="${GOLD}"/>\n`;
      x += t.length * cw;
    }
    save(`logic-${i}`, 96, all, `Work out ${parts.filter(p => p[0] === '*').map(p => p.slice(1)).join(', ')} next.`, s + code(x0, 61, all, size));
  });
}
{ // a number line for a range
  let s = '';
  const X = n => 90 + n * 48;
  s += `<rect x="${X(13)}" y="42" width="${X(19) - X(13)}" height="30" fill="${GOLD}"/>\n` + line(`M${X(0)} 57H${X(21)}`);
  [0, 5, 10, 13, 19].forEach(n => { s += `<path d="M${X(n)} 44V70" stroke="${INK}" stroke-width="3"/>\n` + text(X(n), 100, n, 22, n > 12 ? WINE : INK); });
  s += `<circle cx="${X(13)}" cy="57" r="10" fill="${INK}"/><circle cx="${X(19)}" cy="57" r="10" fill="${INK}"/>\n` + text(X(16), 28, 'teenager', 23, WINE);
  save('range', 112, 'Ages 13 to 19', 'A number line with 13 through 19 marked, including both ends.', s);
}
