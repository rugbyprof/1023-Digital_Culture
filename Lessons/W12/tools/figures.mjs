// Draws every figure in this lesson.
//
//   npm run figures
//
// Gold is what's happening now.
// Copies from other lessons: pattern-2.svg (W09), cia-all.svg and aspects.svg (W10), v-all.svg and pipeline.svg (W11).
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

// Part of a spreadsheet. sel: the selected cell. bar: the formula bar. fill: show the fill handle. drag: the cell it is dragged to.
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

{ // the eight security words, on one food truck
  const words = [['System resource', 'The cash box'], ['Vulnerability', 'A window that won\'t lock'], ['Adversary', 'A thief'], ['Threat', 'Someone could take it'],
    ['Risk', 'Likely at night, $300'], ['Attack', 'A thief climbs in'], ['Countermeasure', 'A new window lock'], ['Security policy', 'No cash left overnight']];
  [[0, 3], [3, 6], [6, 8]].forEach(([from, to], i) => {
    let s = '';
    words.forEach(([w, d], k) => {
      const x = 20 + (k % 4) * 286, y = 12 + Math.floor(k / 4) * 122, now = k >= from && k < to;
      s += box(x, y, 270, 106, now ? GOLD : k < to ? PALE : '#fff', k < to ? INK : '#bdccd5');
      if (k < to) s += text(x + 135, y + 44, w, 25, now ? INK : WINE) + text(x + 135, y + 80, d, 21, INK, 'middle', 400);
    });
    save(`truck-${i}`, 256, 'Eight security words on a food truck', words.slice(0, to).map(p => p.join(': ')).join('. ') + '.', s);
  });
}

// The food truck's spreadsheet
const base = {A1: 'Tax', B1: '8%', A3: 'Item', B3: 'Price', C3: 'Sold', D3: 'Sales', E3: 'Tax', A4: 'Tacos', B4: '$3.00', C4: '100', A5: 'Nachos', B5: '$6.00', C5: '40', A6: 'Lemonade', B6: '$2.00', C6: '60'};
const sales = {D4: '$300.00', D5: '$240.00', D6: '$120.00'}, rows = [1, 2, 3, 4, 5, 6], widths = [180, 150, 150, 220, 260];
sheet('parts', 'The parts of a sheet', 'Cell B4 is selected, and has the fill handle in its corner. The range C4 to C6 is highlighted.', {cells: {...base, ...sales}, rows, widths, sel: 'B4', bar: '3', fill: true, hot: ['C4', 'C5', 'C6'], head: ['B', 4]});
sheet('relative', 'Relative references', 'D4 holds =B4*C4. Filled down, D5 holds =B5*C5 and D6 holds =B6*C6.', {cells: {...base, D4: '=B4*C4', D5: '=B5*C5', D6: '=B6*C6'}, rows, widths, sel: 'D4', bar: '=B4*C4', fill: true, drag: 'D6', hot: ['D5', 'D6']});
sheet('wrong', 'Without dollar signs', 'E4 is =D4*B1, which is $24.00. Filled down, E5 is $0.00 and E6 is a VALUE error.', {cells: {...base, ...sales, E4: '$24.00', E5: '$0.00', E6: '#VALUE!'}, rows, widths, sel: 'E6', bar: '=D6*B3', bad: ['E5', 'E6']});
sheet('absolute', 'With dollar signs', 'E4 is =D4*$B$1. Filled down, every row uses B1: $24.00, $19.20, and $9.60.', {cells: {...base, ...sales, E4: '$24.00', E5: '$19.20', E6: '$9.60'}, rows, widths, sel: 'E6', bar: '=D6*$B$1', hot: ['B1', 'E4', 'E5', 'E6']});
