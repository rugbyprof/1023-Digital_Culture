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

// The bake sale. These match examples/bake_sale.xlsx.
const items = [['Cookies', 2, 40], ['Brownies', 3, 25], ['Lemonade', 1.5, 60], ['Cupcakes', 2.5, 30]];
const usd = n => '$' + n.toFixed(2);

// Draws part of a spreadsheet.
//   cells: {D4: '=B4*C4'}   sel: the active cell   hot: gold cells   head: gold row or column headings
//   fill: draw the fill handle on sel              bar: what the formula bar shows
function sheet(name, title, desc, {cells, rows, cols = 'ABCDE', widths = [190, 150, 150, 230, 260], sel, hot = [], head = [], bar, fill, drag, bad = []}) {
  const rh = 42, hh = 34, top = bar === undefined ? 10 : 66, gut = 56, total = widths.slice(0, cols.length).reduce((a, b) => a + b, gut);
  const x0 = Math.round((W - total) / 2), xs = [...cols].map((_, i) => x0 + gut + widths.slice(0, i).reduce((a, b) => a + b, 0));
  const at = ref => { const i = cols.indexOf(ref[0]), r = rows.indexOf(+ref.slice(1)); return [xs[i], top + hh + r * rh, widths[i]]; };
  const h = top + hh + rows.length * rh + 14;
  const rect = (x, y, w, hgt, f, st = '#bdccd5', sw = 1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${hgt}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>\n`;
  let s = '';
  if (bar !== undefined) s += rect(x0, 8, 100, 42, PALE) + text(x0 + 50, 37, sel, 23) + rect(x0 + 108, 8, total - 108, 42, '#fff', GRAY) + text(x0 + 126, 37, 'fx', 22, GRAY, 'start') + code(x0 + 166, 38, bar, 23);
  s += rect(x0, top, gut, hh, PALE);
  [...cols].forEach((c, i) => s += rect(xs[i], top, widths[i], hh, head.includes(c) ? GOLD : PALE) + text(xs[i] + widths[i] / 2, top + 25, c, 20, head.includes(c) ? INK : GRAY));
  rows.forEach((r, k) => {
    const y = top + hh + k * rh;
    s += rect(x0, y, gut, rh, head.includes(r) ? GOLD : PALE) + text(x0 + gut / 2, y + 28, r, 20, head.includes(r) ? INK : GRAY);
    [...cols].forEach((c, i) => {
      const v = cells[c + r], isHead = r === 3 && v !== undefined;
      s += rect(xs[i], y, widths[i], rh, hot.includes(c + r) ? GOLD : isHead ? INK : '#fff');
      if (v === undefined) return;
      const f = String(v).startsWith('='), num = /^[$\d]/.test(v), ink = bad.includes(c + r) ? WINE : isHead && !hot.includes(c + r) ? '#fff' : INK;
      if (f) s += code(xs[i] + 12, y + 29, v, 21, ink);
      else if (isHead || /^#/.test(v)) s += text(xs[i] + widths[i] / 2, y + 29, v, 22, ink);
      else s += num ? text(xs[i] + widths[i] - 12, y + 29, v, 22, ink, 'end', bad.includes(c + r) ? 700 : 400) : text(xs[i] + 12, y + 29, v, 22, ink, 'start', 400);
    });
  });
  if (sel) {
    const [x, y, w] = at(sel);
    s += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="none" stroke="${WINE}" stroke-width="4"/>\n`;
    if (fill) s += `<rect x="${x + w - 7}" y="${y + rh - 7}" width="14" height="14" fill="${WINE}" stroke="#fff" stroke-width="2"/>\n`;
    if (drag) { const [, y2] = at(drag); s += `<path d="M${x + w + 22} ${y + rh}V${y2 + rh - 6}" fill="none" stroke="${WINE}" stroke-width="4" marker-end="url(#w)"/>\n`; }
  }
  save(name, h, title, desc, s);
}
const table = (keys, extra = {}) => {
  const all = {A3: 'Item', B3: 'Price', C3: 'Sold', D3: 'Sales', E3: 'Give back'}, c = {};
  items.forEach(([n, p, q], i) => { const r = i + 4; Object.assign(all, {['A' + r]: n, ['B' + r]: usd(p), ['C' + r]: q, ['D' + r]: usd(p * q), ['E' + r]: usd(p * q / 10)}); });
  for (const k in all) if (keys.includes(k[0])) c[k] = all[k];
  return {...c, ...extra};
};
const R = [3, 4, 5, 6, 7], ALL = [1, 2, ...R], back = {A1: 'Give back', B1: '10%'};
const f4 = {D3: 'Sales', E3: 'Give back'};

// The parts of a sheet
const part = (n, d, o) => sheet('part-' + n, 'Parts of a spreadsheet', d, {cells: table('ABCD'), rows: R, cols: 'ABCD', ...o});
part('row', 'Row 5, the brownies row, is gold.', {head: [5], hot: ['A5', 'B5', 'C5', 'D5']});
part('column', 'Column C, the number sold, is gold.', {head: ['C'], hot: ['C4', 'C5', 'C6', 'C7']});
part('cell', 'Cell C5, which holds 25, is gold.', {head: ['C', 5], hot: ['C5'], sel: 'C5', bar: '25'});
part('range', 'The range C4 to C7 is gold.', {head: ['C', 4, 5, 6, 7], hot: ['C4', 'C5', 'C6', 'C7']});

// A first formula
const first = (n, d, o) => sheet('formula-' + n, 'A first formula', d, {rows: R, cols: 'ABCD', sel: 'D4', ...o});
first(0, 'D4 holds the formula =B4*C4 while it is being typed.', {cells: table('ABC', {D3: 'Sales', D4: '=B4*C4'}), bar: '=B4*C4', hot: ['B4', 'C4']});
first(1, 'D4 now shows 80 dollars. The formula bar still shows =B4*C4.', {cells: table('ABC', {D3: 'Sales', D4: '$80.00'}), bar: '=B4*C4', hot: ['D4']});
first(2, 'The number sold is changed to 50, and D4 shows 100 dollars.', {cells: table('ABC', {D3: 'Sales', C4: 50, D4: '$100.00'}), bar: '=B4*C4', hot: ['C4', 'D4']});

// Filling down
const fill = (n, d, o) => sheet('fill-' + n, 'Filling down', d, {rows: R, cols: 'ABCD', sel: 'D4', ...o});
fill(0, 'D4 is selected. The fill handle is the small square in its lower-right corner.', {cells: table('ABC', {D3: 'Sales', D4: '$80.00'}), fill: true, bar: '=B4*C4'});
fill(1, 'Dragging down to D7 fills in 75, 90, and 75 dollars.', {cells: table('ABCD'), fill: true, drag: 'D7', hot: ['D5', 'D6', 'D7'], bar: '=B4*C4'});
fill(2, 'The formulas are =B4*C4, =B5*C5, =B6*C6, and =B7*C7.', {cells: table('ABC', {D3: 'Sales', D4: '=B4*C4', D5: '=B5*C5', D6: '=B6*C6', D7: '=B7*C7'}), sel: undefined, hot: ['D4', 'D5', 'D6', 'D7']});

// Relative goes wrong, absolute fixes it
const abs = (n, d, o) => sheet('abs-' + n, 'Copying a formula that uses B1', d, {rows: ALL, ...o});
abs(0, 'E4 holds =D4*B1, which gives 8 dollars.', {cells: table('ABCD', {...back, E3: 'Give back', E4: '=D4*B1'}), sel: 'E4', hot: ['B1', 'D4']});
abs(1, 'Filled down, E5 is 0, E6 is a VALUE error, and E7 is 150 dollars.', {cells: table('ABCD', {...back, E3: 'Give back', E4: '$8.00', E5: '$0.00', E6: '#VALUE!', E7: '$150.00'}), bad: ['E5', 'E6', 'E7']});
abs(2, 'The formulas are =D4*B1, =D5*B2, =D6*B3, and =D7*B4.', {cells: table('ABCD', {...back, E3: 'Give back', E4: '=D4*B1', E5: '=D5*B2', E6: '=D6*B3', E7: '=D7*B4'}), hot: ['B1', 'B2', 'B3', 'B4'], bad: ['E5', 'E6', 'E7']});
abs(3, 'With dollar signs, every formula uses $B$1.', {cells: table('ABCD', {...back, E3: 'Give back', E4: '=D4*$B$1', E5: '=D5*$B$1', E6: '=D6*$B$1', E7: '=D7*$B$1'}), hot: ['B1']});
abs(4, 'The answers are now 8, 7.50, 9, and 7.50 dollars.', {cells: table('ABCDE', back), hot: ['E4', 'E5', 'E6', 'E7']});

// Functions, and rounding
sheet('functions', 'Four functions', 'Total 320, smallest 75, biggest 90, and average 80, each next to its formula.', {rows: [3, 4, 5, 6, 7, 8, 9, 10, 11], cols: 'ADE', widths: [220, 240, 0, 0, 0].slice(0, 2).concat(340), cells: {
  ...table('AD'), E3: 'The formula', A8: 'Total', D8: '$320.00', E8: '=SUM(D4:D7)', A9: 'Smallest', D9: '$75.00', E9: '=MIN(D4:D7)', A10: 'Biggest', D10: '$90.00', E10: '=MAX(D4:D7)', A11: 'Average', D11: '$80.00', E11: '=AVERAGE(D4:D7)'}, hot: ['D4', 'D5', 'D6', 'D7']});
sheet('round', 'Hiding the decimals', 'With no decimals, the column shows 8, 8, 9, and 8 dollars, and a total of 32.', {rows: [3, 4, 5, 6, 7, 8], cols: 'AE', widths: [260, 260], cells: {...table('A'), E3: 'Give back', E4: '$8', E5: '$8', E6: '$9', E7: '$8', A8: 'Total', E8: '$32'}, hot: ['E8']});
