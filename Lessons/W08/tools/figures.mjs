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

// A program next to a trace table, the way you'd do it on paper.
// steps: {hot: code lines running now, rows: how many rows are filled in}
function table(name, lines, cols, rows, steps) {
  const gap = 40, x0 = 580, w = 568 / cols.length;
  const h = Math.max(66 + lines.length * gap, 100 + rows.length * 46);
  steps.forEach(({hot, rows: n}, i) => {
    let s = text(20, 26, 'The code', 20, GRAY, 'start') + text(x0, 26, 'Your paper', 20, GRAY, 'start');
    s += box(20, 40, 530, h - 54, PALE, PALE);
    lines.forEach((l, k) => {
      const y = 76 + k * gap;
      if (hot.includes(k)) s += `<rect x="20" y="${y - 28}" width="530" height="40" fill="${GOLD}"/>\n`;
      s += code(36, y, l, 22);
    });
    cols.forEach((c, k) => { s += `<rect x="${x0 + k * w}" y="40" width="${w}" height="46" fill="${WINE}" stroke="${INK}" stroke-width="2"/>\n` + code(x0 + (k + 0.5) * w, 71, c, 20, '#fff', 'middle'); });
    rows.forEach((r, j) => r.forEach((v, k) => {
      const y = 86 + j * 46;
      s += `<rect x="${x0 + k * w}" y="${y}" width="${w}" height="46" fill="${j === n - 1 ? GOLD : '#fff'}" stroke="${INK}" stroke-width="2"/>\n`;
      if (j < n) s += code(x0 + (k + 0.5) * w, y + 31, v, 21, INK, 'middle');
    }));
    const said = rows.slice(0, n).map(r => r.map((v, k) => `${cols[k]} ${v || 'blank'}`).join(', ')).join('. ');
    save(`${name}-${i}`, h, `Running: ${hot.map(k => lines[k].trim()).join(', ')}`, `The table so far: ${said || 'empty'}.`, s);
  });
}

table('decide', ['a = 7', 'b = 3', 'a = a + b', 'b = a % 4', 'if a > b and b != 2:', '    print("yes")', 'else:', '    print("no")'],
  ['a', 'b', 'screen'], [['7', '3', ''], ['10', '3', ''], ['10', '2', ''], ['10', '2', 'no']], [
    {hot: [0, 1], rows: 1}, {hot: [2], rows: 2}, {hot: [3], rows: 3}, {hot: [4, 6, 7], rows: 4}]);

table('while', ['total = 0', 'n = 1', 'while n < 10:', '    total += n', '    n += 4', 'print(total)'],
  ['n < 10', 'total', 'n'], [['', '0', '1'], ['True', '1', '5'], ['True', '6', '9'], ['True', '15', '13'], ['False', '15', '13']], [
    {hot: [0, 1], rows: 1}, {hot: [2, 3, 4], rows: 2}, {hot: [2, 3, 4], rows: 3}, {hot: [2, 3, 4], rows: 4}, {hot: [2, 5], rows: 5}]);

table('nested', ['count = 0', 'for i in range(3):', '    for j in range(2):', '        count += i', 'print(count)'],
  ['i', 'j', 'count'], [['0', '0', '0'], ['0', '1', '0'], ['1', '0', '1'], ['1', '1', '2'], ['2', '0', '4'], ['2', '1', '6']], [
    {hot: [1, 2, 3], rows: 2}, {hot: [1, 2, 3], rows: 4}, {hot: [1, 2, 3], rows: 6}]);

table('shrink', ['def shrink(n):', '    if n > 10:', '        return n // 2', '    return n - 1', '', 'x = 21', 'while x > 8:', '    x = shrink(x)', '    print(x)'],
  ['n', 'returns', 'x', 'screen'], [['', '', '21', ''], ['21', '10', '10', '10'], ['10', '9', '9', '9'], ['9', '8', '8', '8']], [
    {hot: [5], rows: 1}, {hot: [2, 7, 8], rows: 2}, {hot: [3, 7, 8], rows: 3}, {hot: [3, 7, 8], rows: 4}]);

{ // the words on the test, on one small program
  let s = box(20, 20, 1128, 300, PALE, PALE);
  s += code(60, 104, 'def area(', 30) + code(222, 104, 'width', 30, WINE) + code(312, 104, ', ', 30) + code(348, 104, 'height', 30, WINE) + code(456, 104, '):', 30);
  s += code(60, 152, '    return width * height', 30);
  s += code(60, 270, 'size = area(', 30) + code(276, 270, '4', 30, WINE) + code(294, 270, ', ', 30) + code(330, 270, '6', 30, WINE) + code(348, 270, ')', 30);
  s += text(345, 58, 'parameters', 22, WINE) + text(312, 306, 'arguments', 22, WINE);
  s += text(620, 104, 'They receive the values: width gets 4, height gets 6.', 21, INK, 'start', 400);
  s += text(620, 152, 'It has a return with a value, so it\'s fruitful.', 21, INK, 'start', 400);
  s += text(620, 270, 'The call. The 24 comes back, and goes in size.', 21, INK, 'start', 400);
  save('words', 340, 'Parameters and arguments', 'In def area(width, height), width and height are parameters. In size = area(4, 6), 4 and 6 are arguments. The function returns 24, which is stored in size.', s);
}
