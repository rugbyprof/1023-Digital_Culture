// Draws every figure in this lesson.
//
//   npm run figures
//
// Gold is what's happening now.
// universal.svg, stored.svg, and turing-test.svg are copies from the W02 lesson.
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

{ // 109, three ways
  const node = (x, y, v, base) => box(x, y, 280, 84, PALE) + code(x + 140, y + 38, v, 32, WINE, 'middle') + text(x + 140, y + 70, base, 20, GRAY);
  const both = d => `<path d="${d}" fill="none" stroke="${GRAY}" stroke-width="4" marker-start="url(#g2)" marker-end="url(#g)"/>\n`;
  let s = `<defs><marker id="g2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${GRAY}"/></marker></defs>\n`;
  s += node(444, 16, '109', 'decimal, base 10') + node(20, 206, '1101101', 'binary, base 2') + node(868, 206, '6D', 'hex, base 16');
  s += both('M436 84L240 198') + both('M732 84L928 198') + both('M308 248H860');
  s += text(300, 110, 'place values', 21, INK, 'end') + text(300, 136, '64 32 16 8 4 2 1', 20, GRAY, 'end', 400);
  s += text(868, 110, 'place values', 21, INK, 'start') + text(868, 136, '16 and 1', 20, GRAY, 'start', 400);
  s += text(584, 230, 'groups of four bits', 21);
  save('six-ways', 306, 'One number, three bases', '109 in decimal is 1101101 in binary and 6D in hex. Use place values between decimal and binary, place values of 16 and 1 between decimal and hex, and groups of four bits between binary and hex.', s);
}

{ // 109 to binary, one place at a time
  const places = [64, 32, 16, 8, 4, 2, 1], bits = [1, 1, 0, 1, 1, 0, 1], left = [45, 13, 13, 5, 1, 1, 0];
  const x0 = 190, w = 136;
  [1, 3, 7].forEach((n, i) => {
    let s = '';
    [['Place', places, 40], ['Digit', bits, 100], ['Left over', left, 160]].forEach(([label, row, y], r) => {
      s += text(170, y + 38, label, 21, GRAY, 'end');
      row.forEach((v, k) => {
        const now = k < n && k >= [0, 1, 3][i];
        s += `<rect x="${x0 + k * w}" y="${y}" width="${w}" height="60" fill="${r === 0 ? WINE : now ? GOLD : '#fff'}" stroke="${INK}" stroke-width="2"/>\n`;
        if (r === 0 || k < n) s += code(x0 + (k + 0.5) * w, y + 40, v, r === 2 ? 23 : 30, r === 0 ? '#fff' : INK, 'middle');
      });
    });
    s += text(x0, 26, 'Start with 109', 21, INK, 'start');
    save(`to-binary-${i}`, 236, '109 to binary', `So far: ${places.slice(0, n).map((p, k) => `${p}: digit ${bits[k]}, ${left[k]} left`).join('. ')}.`, s);
  });
}

{ // 1101101 to 6D
  let s = '';
  [['0110', '4 + 2 = 6', '6', 200], ['1101', '8 + 4 + 1 = 13', 'D', 664]].forEach(([b, sum, hex, x]) => {
    s += box(x, 16, 300, 66, GOLD) + code(x + 150, 61, b, 34, INK, 'middle') + text(x + 150, 118, sum, 22, GRAY) + arrow(`M${x + 150} 130V162`) + box(x + 100, 168, 100, 62) + code(x + 150, 211, hex, 34, WINE, 'middle');
  });
  save('to-hex', 244, '1101101 in groups of four', 'Add a zero on the left to make 0110 and 1101. 0110 is 6, and 1101 is 13, which is D. The answer is 6D.', s);
}

{ // the six history topics, in order
  const items = [['1830s', 'Charles Babbage', 'Analytical Engine'], ['1843', 'Ada Lovelace', 'a program for it'], ['1936', 'Universal machine', 'Alan Turing'], ['1945', 'John von Neumann', 'stored program'], ['1950', 'Turing Test', 'can it seem human?'], ['1951', 'UNIVAC', 'made to be sold']];
  let s = `<path d="M30 78H1138" stroke="${GRAY}" stroke-width="4"/>\n`;
  items.forEach(([y, a, b], k) => {
    const x = 104 + k * 192;
    s += text(x, 44, y, 25, WINE) + `<circle cx="${x}" cy="78" r="12" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>\n` + text(x, 124, a, 20) + text(x, 152, b, 19, GRAY, 'middle', 400);
  });
  save('timeline', 172, 'Six topics, in order', items.map(i => i.join(', ')).join('. ') + '. The spaces between dates are not to scale.', s);
}

table('update', ['n = int(input("Number: "))', 'n += 4', 'n *= 3', 'n -= 2', 'n %= 10', 'n /= 2', 'print(n)'],
  ['n', 'type', 'screen'], [['6', 'int', ''], ['10', 'int', ''], ['30', 'int', ''], ['28', 'int', ''], ['8', 'int', ''], ['4.0', 'float', ''], ['4.0', 'float', '4.0']], [
    {hot: [0], rows: 1}, {hot: [1, 2], rows: 3}, {hot: [3, 4], rows: 5}, {hot: [5, 6], rows: 7}]);

table('price', ['age = int(input("Age: "))', 'member = input("Member? ")', 'price = 12', 'if age < 13:', '    price = 6', 'elif age >= 60 or member == "yes":', '    price -= 4', 'print("Pay", price)'],
  ['age', 'member', 'price', 'screen'], [['35', '"yes"', '', ''], ['35', '"yes"', '12', ''], ['35', '"yes"', '8', ''], ['35', '"yes"', '8', 'Pay 8']], [
    {hot: [0, 1], rows: 1}, {hot: [2, 3], rows: 2}, {hot: [5, 6], rows: 3}, {hot: [7], rows: 4}]);
