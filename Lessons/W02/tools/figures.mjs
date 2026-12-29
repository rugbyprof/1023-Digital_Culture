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

// A time line. Each stop is [year, label, second line]. Labels go above and below in turn.
function timeline(name, title, stops) {
  const x = i => 110 + i * (948 / (stops.length - 1));
  let s = line('M20 140H1148');
  stops.forEach(([y, a, b], i) => {
    const up = i % 2 === 0, X = x(i);
    s += `<circle cx="${X}" cy="140" r="11" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>\n`;
    s += text(X, up ? 52 : 184, y, 25, WINE) + text(X, up ? 82 : 214, a, 20) + (b ? text(X, up ? 108 : 240, b, 18, GRAY, 'middle', 400) : '');
  });
  save(name, 262, title, stops.map(([y, a, b]) => `${y}: ${a}${b ? ', ' + b : ''}.`).join(' '), s);
}
timeline('time-1', 'From an idea to a computer', [['1837', 'Analytical Engine', 'Babbage'], ['1843', 'A program', 'Lovelace'], ['1936', 'Universal machine', 'Turing'], ['1941', 'Z3', 'Zuse'], ['1944', 'Colossus', 'Bletchley Park'], ['1946', 'ENIAC', 'shown to the public'], ['1949', 'EDSAC', 'Cambridge']]);
timeline('time-2', 'From one computer to millions', [['1951', 'UNIVAC, LEO', 'for sale, for business'], ['1953', 'IBM 650', 'mass-produced'], ['1957', 'FORTRAN', 'easier to program'], ['1958', 'First chip', 'Kilby'], ['1959', 'A better chip', 'Noyce'], ['1969', 'The Moon', 'Apollo 11'], ['1977', 'Apple II', 'at home']]);

{ // Babbage's plan next to a computer
  const rows = [['Mill', 'does the arithmetic', 'Processor'], ['Store', 'holds the numbers', 'Memory'], ['Punched cards', 'say what to do', 'Program'], ['Printer', 'shows the answer', 'Screen, printer']];
  let s = text(170, 26, 'Analytical Engine', 21, GRAY) + text(998, 26, 'Your computer', 21, GRAY);
  rows.forEach(([a, m, b], i) => {
    const y = 42 + i * 68;
    s += box(20, y, 300, 56, '#fff') + text(170, y + 37, a, 25, WINE) + arrow(`M330 ${y + 28}H836`, GRAY, true) + `<rect x="450" y="${y + 6}" width="268" height="44" fill="#fff"/>\n` + text(584, y + 36, m, 22, INK, 'middle', 400) + box(848, y, 300, 56, GOLD) + text(998, y + 37, b, 25);
  });
  save('engine', 320, 'The Analytical Engine and a computer', rows.map(([a, m, b]) => `The ${a.toLowerCase()} ${m}, like the ${b.toLowerCase()}.`).join(' '), s);
}
{ // one machine, many programs
  let s = '';
  [['Music program', 'plays a song'], ['Map program', 'finds the way'], ['Game program', 'plays a game']].forEach(([p, r], i) => {
    const y = 10 + i * 84;
    s += box(20, y, 280, 62, '#fff') + text(160, y + 40, p, 24, WINE) + arrow(`M308 ${y + 31}H440`) + arrow(`M728 ${y + 31}H860`) + box(868, y, 280, 62, '#fff') + text(1008, y + 40, r, 24);
  });
  s += box(448, 10, 272, 230, GOLD) + text(584, 118, 'The same', 30) + text(584, 156, 'machine', 30);
  save('universal', 254, 'One machine, many jobs', 'A music program, a map program, and a game program all go into the same machine. It plays a song, finds the way, or plays a game.', s);
}
{ // before and after the stored program
  let s = text(20, 28, 'Before', 23, GRAY, 'start') + text(640, 28, 'After', 23, GRAY, 'start');
  s += box(20, 44, 230, 140, '#fff') + text(135, 104, 'Program', 25, WINE) + text(135, 138, 'cables, switches', 20, INK, 'middle', 400) + arrow('M258 114H310') + box(318, 44, 230, 140) + text(433, 122, 'Machine', 25);
  s += line('M594 20V190', '#bdccd5');
  s += box(640, 44, 270, 140, GOLD) + text(775, 80, 'Memory', 25) + box(658, 96, 112, 70, '#fff') + text(714, 138, 'program', 21, WINE) + box(780, 96, 112, 70, '#fff') + text(836, 138, 'data', 21, WINE) + arrow('M918 114H970', GRAY, true) + box(978, 44, 170, 140) + text(1063, 122, 'Machine', 25);
  save('stored', 200, 'The stored program', 'Before, the program was cables and switches outside the memory. After, the program and the data are both in memory.', s);
}
{ // the Turing Test
  let s = box(20, 85, 250, 90, GOLD) + text(145, 122, 'The judge', 25) + text(145, 153, 'types questions', 20, INK, 'middle', 400);
  s += arrow('M278 112C420 60 480 45 660 45', GRAY, true) + arrow('M278 148C420 200 480 215 660 215', GRAY, true);
  s += `<rect x="560" y="0" width="14" height="260" fill="${INK}"/>\n` + text(540, 134, "can't see", 20, GRAY, 'end');
  s += box(670, 10, 330, 74, '#fff') + text(835, 56, 'A person', 25, WINE) + box(670, 178, 330, 74, '#fff') + text(835, 224, 'A computer', 25, WINE) + text(1024, 138, 'Which is', 22, INK, 'start') + text(1024, 166, 'which?', 22, INK, 'start');
  save('turing-test', 264, 'The Turing Test', 'A judge types questions to a person and to a computer without seeing either one, and has to say which is which.', s);
}
{ // a compiler
  let s = box(20, 20, 330, 110, '#fff') + code(185, 85, 'total = a + b', 28, WINE) + arrow('M358 75H440') + box(448, 20, 272, 110, GOLD) + text(584, 84, 'Compiler', 28) + arrow('M728 75H810') + box(818, 20, 330, 110, INK, INK) + code(983, 66, '10110000 0110', 25, '#fffaf3') + code(983, 104, '00000100 1101', 25, '#fffaf3');
  s += text(185, 162, 'A person can read it', 21, GRAY) + text(584, 162, 'A program that translates', 21, GRAY) + text(983, 162, 'The machine can run it', 21, GRAY);
  save('compiler', 180, 'What a compiler does', 'A compiler turns a line such as total = a + b into 1s and 0s that the machine can run.', s);
}
{ // tube, transistor, chip
  let s = '';
  const X = [194, 584, 974];
  s += `<path d="M154 150V60a40 40 0 0 1 80 0V150Z" fill="${PALE}" stroke="${INK}" stroke-width="3"/>\n` + line('M178 140V80H210V140', WINE) + line('M170 150V176M194 150V176M218 150V176', INK);
  s += `<path d="M550 120V96a34 34 0 0 1 68 0V120Z" fill="${INK}"/>\n` + line('M564 120V176M584 120V176M604 120V176', INK);
  s += `<rect x="924" y="84" width="100" height="70" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>\n`;
  for (let i = 0; i < 5; i++) s += line(`M${936 + i * 19} 84V66M${936 + i * 19} 154V172`, INK);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) s += `<rect x="${936 + c * 11.5}" y="${96 + r * 12}" width="6" height="6" fill="${WINE}"/>\n`;
  s += arrow('M300 110H470') + arrow('M690 110H860');
  [['Vacuum tube', 'one switch, big and hot'], ['Transistor', 'one switch, small and cool'], ['Chip', 'many switches in one piece']].forEach(([a, b], i) => { s += text(X[i], 212, a, 25, WINE) + text(X[i], 242, b, 21, INK, 'middle', 400); });
  save('shrink', 258, 'Three kinds of switch', 'A vacuum tube is one switch, big and hot. A transistor is one switch, small and cool. A chip is many switches in one piece.', s);
}
