// Draws every figure in this lesson.
//
//   npm run figures
//
// Gold is what's happening now. Blue is off, or worth nothing. The numbers are worked out here, not typed in.
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const images = fileURLToPath(new URL('../images/', import.meta.url));
const WINE = '#79032b', GOLD = '#ffc039', INK = '#182637', GRAY = '#455968', BLUE = '#024f7b', PALE = '#edf2f6';
const W = 1168, MONO = "Menlo, Consolas, 'Liberation Mono', monospace";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const hex = n => n.toString(16).toUpperCase();
const commas = n => n.toLocaleString('en-US');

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

// A row of digits under their place values. show: how many rows to fill in (1 digits, 2 places, 3 worth, 4 total).
function places(name, digits, base, show) {
  const ds = [...digits], n = ds.length, cw = Math.min(180, 900 / n), x0 = 210;
  const place = ds.map((_, i) => base ** (n - 1 - i)), val = ds.map(d => parseInt(d, 16)), worth = val.map((v, i) => v * place[i]);
  const total = worth.reduce((a, b) => a + b);
  if (total !== parseInt(digits, base)) throw Error(digits);
  const rows = [['Place value', place.map(commas)], ['Digit', ds], ['Worth', worth.map((w, i) => base === 2 ? w : `${val[i]} × ${commas(place[i])}`)]];
  let s = '';
  rows.forEach(([label, cells], r) => {
    const on = r === 1 || (r === 0 && show >= 2) || (r === 2 && show >= 3), y = 10 + r * 84;
    if (!on) return;
    s += text(190, y + 44, label, 22, GRAY, 'end');
    const hot = (show === 2 && r === 0) || (show >= 3 && r === 2);
    cells.forEach((c, i) => {
      const off = val[i] === 0 && r === 2;
      s += box(x0 + i * cw, y, cw - 10, 68, hot && !off ? GOLD : r === 1 ? '#fff' : PALE) + code(x0 + i * cw + (cw - 10) / 2, y + 45, c, r === 1 ? 34 : 26, off ? BLUE : r === 1 ? WINE : INK);
    });
  });
  if (show >= 4) s += text(x0, 304, `${worth.map(commas).join(' + ')}  =  ${commas(total)}`, 34, WINE, 'start');
  save(name, show >= 4 ? 324 : show === 3 ? 262 : 178, `${digits} in base ${base}`, `Digits ${ds.join(' ')}.` + (show >= 2 ? ` Place values ${place.join(', ')}.` : '') + (show >= 3 ? ` Worth ${worth.join(', ')}.` : '') + (show >= 4 ? ` Total ${total}.` : ''), s);
}
places('ten', '325', 10, 4);
[2, 3, 4].forEach((n, i) => places(`read-${i}`, '1101', 2, n));
places('read-43', '101011', 2, 4);
places('hex-2b', '2B', 16, 4);
places('hex-f7b', 'F7B', 16, 4);

{ // cards with dots: 16, 8, 4, 2, 1
  let s = '';
  [16, 8, 4, 2, 1].forEach((v, i) => {
    const x = 44 + i * 220, cols = v === 16 ? 4 : v === 8 ? 4 : v === 1 ? 1 : 2, rows = v / cols, on = '01101'[i] === '1';
    s += box(x, 10, 200, 170, on ? '#fff' : BLUE, BLUE);
    if (on) for (let k = 0; k < v; k++) s += `<circle cx="${x + 100 + (k % cols - (cols - 1) / 2) * 40}" cy="${95 + (Math.floor(k / cols) - (rows - 1) / 2) * 40}" r="13" fill="${WINE}"/>\n`;
    s += text(x + 100, 216, v, 26, on ? WINE : BLUE) + code(x + 100, 266, on ? '1' : '0', 38, on ? WINE : BLUE);
  });
  save('cards', 284, 'Cards worth 16, 8, 4, 2, and 1', 'The 8, 4, and 1 cards are face up, and show 13 dots. The 16 and 2 cards are face down. In binary that is 01101.', s);
}

// Decimal to binary by subtracting place values. done: how many places are decided.
function subtract(name, n, done) {
  const k = Math.floor(Math.log2(n)), cw = 150, x0 = 210;
  let left = n, s = text(190, 54, 'Place value', 22, GRAY, 'end') + text(190, 138, 'Bit', 22, GRAY, 'end'), msg = '';
  for (let i = 0; i <= k; i++) {
    const p = 2 ** (k - i), now = i === done - 1, fits = left >= p;
    s += box(x0 + i * cw, 10, cw - 10, 68, now ? GOLD : PALE) + code(x0 + i * cw + 70, 55, p, 28);
    if (i < done) {
      s += box(x0 + i * cw, 94, cw - 10, 68, '#fff') + code(x0 + i * cw + 70, 139, fits ? 1 : 0, 34, WINE);
      if (now) msg = fits ? `${p} fits in ${left}.   ${left} − ${p} = ${left - p} left` : `${p} doesn't fit in ${left}.   Still ${left} left`;
      if (fits) left -= p;
    } else s += box(x0 + i * cw, 94, cw - 10, 68, '#fff', '#bdccd5');
  }
  save(name, 236, `Writing ${n} in binary`, msg, s + text(x0, 216, msg, 31, WINE, 'start'));
}
[1, 2, 3, 6].forEach(d => subtract(`write-${d - 1}`, 43, d));

// Repeated division. rows: how many lines to show. up: draw the arrow and the answer.
function divide(name, n, base, rows, up) {
  let s = '', q = n, all = [];
  do { all.push([q, Math.floor(q / base), q % base]); q = Math.floor(q / base); } while (q);
  const gap = 56, h = (up ? all.length : rows) * gap + 50;
  s += text(180, 26, 'Divide', 21, GRAY) + text(430, 26, 'Whole part', 21, GRAY) + text(640, 26, 'Remainder', 21, GRAY);
  if (base === 16) s += text(810, 26, 'Hex digit', 21, GRAY);
  all.slice(0, rows).forEach(([a, b, r], i) => {
    const y = 42 + i * gap, now = !up && i === rows - 1;
    s += box(60, y, 240, 46, now ? GOLD : PALE) + code(180, y + 32, `${a} ÷ ${base}`, 25) + box(360, y, 140, 46, '#fff') + code(430, y + 32, b, 25);
    s += box(570, y, 140, 46, base === 2 && up ? GOLD : '#fff') + code(640, y + 32, r, 27, WINE);
    if (base === 16) s += box(740, y, 140, 46, up ? GOLD : '#fff') + code(810, y + 32, hex(r), 27, WINE);
  });
  const ans = n.toString(base).toUpperCase(), x = base === 16 ? 910 : 740;
  if (all.map(r => hex(r[2])).reverse().join('') !== ans) throw Error(n);
  if (up) s += arrow(`M${x} ${h - 20}V48`, WINE) + text(x + 24, h / 2, 'Read up:', 25, GRAY, 'start') + code(x + 24, h / 2 + 44, ans, 36, WINE, 'start');
  save(name, h, `Dividing ${n} by ${base}`, all.slice(0, rows).map(([a, b, r]) => `${a} divided by ${base} is ${b}, remainder ${r}.`).join(' ') + (up ? ` Read the remainders from bottom to top: ${ans}.` : ''), s);
}
divide('halve-0', 43, 2, 1, false);
divide('halve-1', 43, 2, 6, true);
divide('div16-0', 3963, 16, 1, false);
divide('div16-1', 3963, 16, 3, true);

// Four bits for each hex digit.
function fours(name, groups, {pad = 0, digits = true, down = true}) {
  const n = groups.length, gw = 330, x0 = (W - n * gw + 40) / 2;
  let s = '';
  groups.forEach((g, i) => {
    const x = x0 + i * gw, yb = down ? 130 : 20, yh = down ? 14 : 146;
    [...g].forEach((b, k) => {
      const added = i === 0 && k < pad, X = x + (4 - g.length + k) * 72;
      s += box(X, yb, 66, 66, added ? GOLD : PALE) + code(X + 33, yb + 45, b, 32);
    });
    if (digits) s += arrow(down ? `M${x + 141} 84V122` : `M${x + 141} 94V138`) + box(x + 96, yh, 90, 66, '#fff') + code(x + 141, yh + 46, hex(parseInt(g, 2)), 36, WINE);
  });
  save(name, digits ? (down ? 206 : 222) : 100, `Groups of four: ${groups.join(' ')}`, digits ? `${groups.map(g => `${g} is ${hex(parseInt(g, 2))}`).join(', ')}.` : 'Grouped from the right.', s);
}
const four = h => parseInt(h, 16).toString(2).padStart(4, '0');
fours('f7b', [...'F7B'].map(four), {});
fours('group-0', ['11', '0101', '1010'], {digits: false, down: false});
fours('group-1', ['0011', '0101', '1010'], {digits: false, down: false, pad: 2});
fours('group-2', ['0011', '0101', '1010'], {down: false, pad: 2});

{ // the maroon in these slides
  const pairs = [['Red', '79'], ['Green', '03'], ['Blue', '2B']];
  let s = box(20, 10, 300, 210, WINE, WINE) + code(170, 128, '#79032B', 38, '#fff');
  pairs.forEach(([n, h], i) => {
    const x = 380 + i * 260;
    s += text(x + 115, 40, n, 25, GRAY) + box(x, 58, 230, 76, PALE) + code(x + 115, 110, h, 40, WINE) + text(x + 115, 190, `${parseInt(h, 16)} out of 255`, 25);
  });
  save('maroon', 232, 'The color #79032B', pairs.map(([n, h]) => `${n} is ${h}, which is ${parseInt(h, 16)} out of 255.`).join(' '), s);
}
{ // which way to go
  let s = box(20, 130, 270, 90, '#fff') + text(155, 186, 'Decimal', 32, WINE) + box(449, 130, 270, 90, '#fff') + text(584, 186, 'Binary', 32, WINE) + box(878, 130, 270, 90, '#fff') + text(1013, 186, 'Hex', 32, WINE);
  s += arrow('M298 158H441') + text(370, 146, 'subtract', 20, INK) + arrow('M441 194H298') + text(370, 222, 'add', 20, INK);
  s += arrow('M727 175H870', GRAY, true) + text(799, 160, 'groups', 20, INK) + text(799, 204, 'of four', 20, INK);
  s += arrow('M155 122V44H1013V122', GRAY) + text(584, 30, 'divide by 16, and read up', 22);
  s += arrow('M1013 228V306H155V228', GRAY) + text(584, 338, 'multiply by 256, 16, 1, and add', 22);
  save('map', 350, 'Six conversions', 'Decimal to binary: subtract place values. Binary to decimal: add place values. Between binary and hex: groups of four. Decimal to hex: divide by 16 and read up. Hex to decimal: multiply by the place values and add.', s);
}
