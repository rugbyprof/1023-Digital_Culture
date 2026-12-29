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


{ // notes into piles
  const piles = [['How it works', ['A shop takes the cash', 'Any phone can do it']], ['Why there', ['Family lives far away', '"Send money home"']], ['What changed', ['27% to 85%', '194,000 families']], ['The other side', ['7 in 10 saw a scam', '14% lost money']]];
  let s = '';
  piles.forEach(([t, notes], i) => {
    const x = 20 + i * 228;
    s += text(x + 104, 28, t, 23, WINE);
    notes.forEach((n, k) => { s += box(x, 46 + k * 88, 208, 72, GOLD) + text(x + 104, 90 + k * 88, n, 19, INK, 'middle', 400); });
  });
  s += line('M930 14V240', '#bdccd5') + text(1050, 28, 'Out', 23, GRAY);
  ['First phone: 1876', 'Bigger screens'].forEach((n, k) => { s += box(946, 46 + k * 88, 202, 72) + text(1047, 90 + k * 88, n, 19, GRAY, 'middle', 400); });
  save('piles', 256, 'Sort the notes into piles', 'Eight notes in four piles. ' + piles.map(([t, n]) => `${t}: ${n.join(', ')}.`).join(' ') + ' Two notes are left out: the first phone, 1876, and bigger screens.', s);
}
{ // a sentence becomes a slide
  let s = box(20, 10, 1128, 92);
  s += `<text x="584" y="47" font-size="24" fill="${INK}" text-anchor="middle">In <tspan font-weight="700" fill="${WINE}">2007</tspan>, <tspan font-weight="700" fill="${WINE}">a phone company</tspan> in Kenya started a service called M-PESA,</text>\n<text x="584" y="81" font-size="24" fill="${INK}" text-anchor="middle">which works a lot like an account, but the company is <tspan font-weight="700" fill="${WINE}">not a bank</tspan>.</text>\n`;
  s += arrow('M300 108V152') + arrow('M868 108V152');
  s += text(300, 182, 'On the slide', 21, GRAY) + box(20, 196, 560, 116, GOLD) + text(300, 240, 'It started in 2007', 28, WINE) + text(300, 282, 'A phone company, not a bank', 24, INK, 'middle', 400);
  s += text(868, 182, 'Out loud', 21, GRAY) + box(588, 196, 560, 116) + text(868, 240, 'Everything else, in your', 24, INK, 'middle', 400) + text(868, 274, 'own words', 24, INK, 'middle', 400);
  save('shrink', 324, 'A sentence becomes a slide', 'The sentence is: In 2007, a phone company in Kenya started a service called M-PESA, which works a lot like an account, but the company is not a bank. The slide keeps: It started in 2007. A phone company, not a bank. The rest is said out loud.', s);
}
{ // which chart
  const names = [['Columns', 'compare a few things'], ['Line', 'change over time'], ['Pie', 'parts of one whole'], ['Big number', 'just one thing']];
  let s = '';
  names.forEach(([a, b], i) => { const x = 20 + i * 292; s += box(x, 10, 252, 170, '#fff') + text(x + 126, 214, a, 25, WINE) + text(x + 126, 244, b, 20, INK, 'middle', 400); });
  [60, 95, 130].forEach((h, k) => { s += `<rect x="${60 + k * 62}" y="${164 - h}" width="46" height="${h}" fill="${k === 2 ? GOLD : WINE}"/>\n`; });
  s += line('M44 164H248', INK) + `<path d="M344 148L400 128L456 82L526 42" fill="none" stroke="${WINE}" stroke-width="6"/>\n` + `<circle cx="526" cy="42" r="10" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>\n` + line('M336 164H540', INK);
  s += `<circle cx="730" cy="95" r="66" fill="${WINE}"/>\n<path d="M730 95V29A66 66 0 0 1 796 95Z" fill="${GOLD}"/>\n` + text(1022, 118, '194,000', 54, WINE);
  save('charts', 258, 'Which chart to use', names.map(([a, b]) => `${a}: ${b}.`).join(' '), s);
}
{ // credit in two places
  let s = text(290, 26, 'Under the photo', 21, GRAY) + text(878, 26, 'On the last slide', 21, GRAY);
  s += box(20, 40, 540, 230, '#fff') + `<rect x="60" y="58" width="460" height="150" fill="${PALE}"/>\n<path d="M60 208L200 110L290 170L380 96L520 208Z" fill="${WINE}"/>\n<circle cx="130" cy="96" r="20" fill="${GOLD}"/>\n` + text(60, 246, 'Photo: Fiona Graham, CC BY-SA 2.0', 21, INK, 'start', 400);
  s += box(608, 40, 540, 230, '#fff') + text(632, 80, 'References', 26, WINE, 'start');
  ['"M-PESA mobile money and Equity', 'agent, Nairobi, Kenya," Fiona Graham,', 'CC BY-SA 2.0, Wikimedia Commons.'].forEach((t, k) => { s += text(632, 124 + k * 34, t, 22, INK, 'start', 400); });
  save('credit', 284, 'Credit goes in two places', 'Under the photo: Photo, Fiona Graham, CC BY-SA 2.0. On the last slide: the title of the photo, Fiona Graham, CC BY-SA 2.0, Wikimedia Commons.', s);
}
{ // effect options, by paragraph
  let s = text(230, 26, 'Effect Options', 21, GRAY) + box(40, 40, 380, 180, '#fff');
  ['As One Object', 'All at Once', 'By Paragraph'].forEach((t, i) => { if (i === 2) s += `<rect x="50" y="162" width="360" height="48" rx="6" fill="${GOLD}"/>\n`; s += text(76, 82 + i * 56, t, 25, INK, 'start', i === 2 ? 700 : 400); });
  s += arrow('M436 130H520') + text(842, 26, 'Your slide', 21, GRAY) + box(536, 40, 612, 180, '#fff');
  ['Made for basic phones', 'Free SIM card', 'A shop near everyone'].forEach((t, i) => { const y = 80 + i * 54; s += box(556, y - 26, 38, 36, GOLD) + text(575, y, i + 1, 21) + text(620, y, '•  ' + t, 25, INK, 'start', 400); });
  save('by-paragraph', 236, 'By Paragraph', 'The Effect Options menu says As One Object, All at Once, and By Paragraph. By Paragraph is chosen. The three bullets on the slide are numbered 1, 2, and 3, one for each click.', s);
}
{ // bars grow
  const v = [27, 40, 67], yr = ['2006', '2009', '2013'];
  let s = '';
  [0, 1, 2].forEach(i => {
    const x = 20 + i * 396;
    s += text(x + 168, 24, `Click ${i + 1}`, 21, GRAY) + box(x, 36, 336, 210, '#fff') + line(`M${x + 20} 208H${x + 316}`, INK);
    v.forEach((n, k) => { const bx = x + 40 + k * 90; s += text(bx + 33, 234, yr[k], 19, INK, 'middle', 400); if (k <= i) s += `<rect x="${bx}" y="${206 - n * 1.9}" width="66" height="${n * 1.9}" fill="${k === i ? GOLD : WINE}"/>\n` + text(bx + 33, 198 - n * 1.9, n + '%', 20); });
    if (i < 2) s += arrow(`M${x + 342} 140H${x + 388}`);
  });
  save('bars', 260, 'One bar for each click', 'Click 1 shows the bar for 2006, 27 percent. Click 2 adds 2009, 40 percent. Click 3 adds 2013, 67 percent.', s);
}
{ // one country at a time
  const spots = [[84, 116, '20%'], [190, 150, '45%'], [262, 104, '70%']];
  let s = '';
  [0, 1, 2].forEach(i => {
    const x = 20 + i * 396;
    s += text(x + 168, 24, `Click ${i + 1}`, 21, GRAY) + box(x, 36, 336, 176, '#fff');
    s += `<path d="M${x + 24} 112C${x + 40} 44 ${x + 130} 86 ${x + 190} 60S${x + 324} 50 ${x + 312} 120S${x + 226} 204 ${x + 150} 192S${x + 18} 170 ${x + 24} 112Z" fill="${PALE}" stroke="#bdccd5" stroke-width="2"/>\n`;
    spots.forEach(([a, b, t], k) => { if (k <= i) s += `<circle cx="${x + a}" cy="${b}" r="32" fill="${k === i ? GOLD : WINE}"/>\n` + text(x + a, b + 8, t, 21, k === i ? INK : '#fff'); });
    if (i < 2) s += arrow(`M${x + 342} 124H${x + 388}`);
  });
  save('map', 226, 'One country at a time', 'A map with three places. The first click shows 20 percent, the second shows 45 percent, and the third shows 70 percent. The numbers are made up.', s);
}
