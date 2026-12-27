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

// The CIA triad, with one goal lit up at a time.
const goals = {
  c: [584, 58, 'Confidentiality', 'Only the right people see it'],
  i: [230, 322, 'Integrity', "It's right, and it works right"],
  a: [938, 322, 'Availability', "It's there when you need it"],
};
for (const hot of ['all', 'c', 'i', 'a']) {
  let s = `<path d="M584 58L230 322H938Z" fill="none" stroke="${GRAY}" stroke-width="5"/>\n`;
  s += lines(584, 216, ['Information', 'and systems'], 28, INK);
  for (const [k, [x, y, name, sub]] of Object.entries(goals)) {
    const on = hot === k || hot === 'all';
    s += box(x - 205, y - 48, 410, 96, on ? GOLD : PALE, on ? INK : GRAY) + text(x, y - 6, name, 32, on ? INK : GRAY) + text(x, y + 28, sub, 22, on ? INK : GRAY, 'middle', 400);
  }
  save('cia-' + hot, 380, 'The CIA triad', `A triangle around information and systems. Its corners are confidentiality, integrity, and availability.`, s);
}

// The eight words, added one at a time to one story.
function story(name, t, steps) {
  const order = ['resource', 'vulnerability', 'adversary', 'threat', 'risk', 'attack', 'countermeasure', 'policy'];
  for (const step of steps) {
    const has = w => order.indexOf(w) <= step, now = w => order[step] === w;
    const card = (x, w, word, body) =>
      box(x, 140, w, 128, now(word) ? GOLD : PALE) + text(x + w / 2, 170, word === 'resource' ? 'SYSTEM RESOURCE' : word.toUpperCase(), 20, WINE) + lines(x + w / 2, 208, body, 25);
    let s = '';
    if (has('threat')) s += `<path d="M160 136C160 40 340 40 584 40S1008 40 1008 128" fill="none" stroke="${now('threat') ? WINE : GRAY}" stroke-width="4" stroke-dasharray="12 9" marker-end="url(#${now('threat') ? 'w' : 'g'})"/>\n`
      + box(334, 14, 500, 56, now('threat') ? GOLD : '#fff', now('threat') ? INK : GRAY) + text(350, 50, 'THREAT', 20, WINE, 'start') + text(818, 50, t.threat, 23, INK, 'end');
    if (has('adversary')) s += card(20, 280, 'adversary', t.adversary);
    if (has('countermeasure')) s += card(444, 280, 'countermeasure', t.countermeasure);
    else if (has('vulnerability')) s += card(444, 280, 'vulnerability', t.vulnerability);
    s += card(868, 280, 'resource', t.resource);
    if (has('attack')) {
      s += arrow('M304 204H438', WINE) + text(370, 190, 'ATTACK', 20, WINE);
      if (has('countermeasure')) s += `<path d="M356 226l28 28m0 -28l-28 28" stroke="${WINE}" stroke-width="7"/>\n`;
      else s += arrow('M728 204H862', WINE);
    }
    const strip = (x, word, body) => box(x, 304, 554, 62, now(word) ? GOLD : '#fff', now(word) ? INK : GRAY) + text(x + 16, 342, word === 'policy' ? 'POLICY' : 'RISK', 20, WINE, 'start') + text(x + 538, 342, body, 23, INK, 'end');
    if (has('risk')) s += strip(20, 'risk', t.risk);
    if (has('policy')) s += strip(594, 'policy', t.policy);
    save(`${name}-${step}`, 384, `${t.title}: ${order[step]}`, order.slice(0, step + 1).map(w => `${w}: ${[].concat(t[w] ?? 'the adversary acts').join(' ')}`).join('. ') + '.', s);
  }
}
story('bike', {
  title: 'The bike', resource: ['Your $400 bike'], vulnerability: ['A thin cable', 'lock'], adversary: ['A thief with', 'bolt cutters'],
  threat: 'The bike could be stolen', risk: "It's a busy rack, and you'd be out $400",
  countermeasure: ['A steel U-lock'], policy: 'Always lock it to the rack',
}, [0, 1, 2, 3, 4, 5, 6, 7]);
story('email', {
  title: 'The email account', resource: ['Your email', 'account'], vulnerability: ['A password you', 'use everywhere'], adversary: ['Someone with a list', 'of leaked passwords'],
  threat: 'They could get into your email', risk: 'Likely, and email resets everything else',
  countermeasure: ['A new password,', 'and MFA'], policy: 'Staff must use MFA',
}, [5, 7]);

{ // the three aspects
  let s = '';
  [['Specification & Policy', 'What is it', 'supposed to do?'], ['Implementation & Mechanism', 'How does', 'it do it?'], ['Correctness & Assurance', 'Does it', 'really work?']].forEach(([a, b, c], i) => {
    const x = 20 + i * 396;
    s += box(x, 20, 336, 190, PALE) + text(x + 168, 62, a, 21, WINE) + lines(x + 168, 122, [b, c], 32);
    if (i < 2) s += arrow(`M${x + 342} 115H${x + 390}`);
  });
  s += `<path d="M960 216V262H190V220" fill="none" stroke="${GRAY}" stroke-width="4" stroke-dasharray="10 8" marker-end="url(#g)"/>\n` + text(584, 294, 'No? Go back and fix it.', 23, GRAY);
  save('aspects', 310, 'Three aspects of security', 'Specification and policy, then implementation and mechanism, then correctness and assurance. If it does not work, go back.', s);
}

{ // a made-up phishing message
  const tag = (x, y, n) => `<circle cx="${x}" cy="${y}" r="19" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>` + text(x, y + 8, n, 22);
  const t = (y, s, size = 24, weight = 400, fill = INK) => text(50, y, s, size, fill, 'start', weight);
  let s = box(20, 12, 1050, 398, '#fff', GRAY) + `<rect x="21" y="13" width="1048" height="104" rx="6" fill="${PALE}"/>`;
  s += t(52, 'From:  Campus IT Help <it-help@campus-verify.example>') + t(94, 'Subject:  Your account will be DELETED TODAY', 24, 700);
  s += t(160, 'Dear user,') + t(206, 'We noticed a problem. You have 1 hour to keep your email and grades.') + t(252, 'Reply with your password and the code we text you, or sign in here:');
  s += box(50, 276, 260, 54, WINE, WINE) + text(180, 311, 'Keep my account', 23, '#fff');
  s += code(334, 311, 'http://campus.example.keep-login.test/', 22, GRAY) + t(384, 'IT Help Desk');
  [[44, 1], [86, 2], [152, 3], [244, 4], [303, 5]].forEach(([y, n]) => s += tag(1116, y, n));
  save('phish', 424, 'A made-up phishing email', 'Five numbered clues: 1 a strange sender address, 2 a threat, 3 no name, 4 asks for a password and code, 5 a link to another site.', s);
}

{ // which part of the address counts
  const y = 120, cw = 21.7, x0 = 60;
  const parts = [['https://', GRAY], ['mybank.example.', GRAY], ['keep-login.test', WINE], ['/mybank', GRAY]];
  let s = '', x = x0;
  for (const [p, c] of parts) {
    const w = p.length * cw;
    if (c === WINE) s += `<rect x="${x - 5}" y="${y - 40}" width="${w + 10}" height="58" fill="${GOLD}"/>` + text(x + w / 2, 190, "Who you're really talking to", 25, WINE);
    if (p.startsWith('mybank')) s += text(x + w / 2, 44, 'Put there to fool you', 23, GRAY);
    if (p.startsWith('/')) s += text(x + w / 2, 44, 'So is this', 23, GRAY);
    s += `<text x="${x}" y="${y}" font-size="36" font-family="${MONO}" fill="${c === WINE ? INK : c}" textLength="${w}" font-weight="700">${p}</text>\n`;
    x += w;
  }
  save('link', 215, 'Reading a web address', 'In https://mybank.example.keep-login.test/mybank the site is keep-login.test, the part just before the first single slash.', s);
}

{ // two locks
  let s = box(20, 50, 300, 120) + text(170, 88, 'SOMETHING YOU KNOW', 20, WINE) + text(170, 134, 'Your password', 27);
  s += text(364, 122, '+', 48) + box(408, 50, 300, 120, GOLD) + text(558, 88, 'SOMETHING YOU HAVE', 20, WINE) + text(558, 134, 'Your phone', 27);
  s += arrow('M720 110H826') + box(838, 50, 310, 120) + text(993, 120, "You're in", 30);
  save('mfa', 220, 'Multifactor authentication', 'Something you know plus something you have lets you in.', s);
}
