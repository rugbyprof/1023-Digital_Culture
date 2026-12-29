// Turns the lesson pages into PDFs for D2L, in the same style as the syllabus.
//
//   node build_pdfs.mjs                    every page
//   node build_pdfs.mjs W06 W09/README.md    only these
//   node build_pdfs.mjs --no-answers W06    leave out the page of answers
//
// Each PDF goes next to its .md file, and replaces the old one.
// Edit the .md, not the PDF. Needs Chrome, and "npm ci" in at least one lesson folder.
//
// To add a page, or change its picture, edit PAGES.
import {existsSync, readFileSync, readdirSync, statSync, unlinkSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, extname, join, relative, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const LESSONS = dirname(fileURLToPath(import.meta.url)), COURSE = dirname(LESSONS);
const TERM = 'Spring 2027', TAG = 'Spring_27';
const GITHUB = 'https://github.com/rugbyprof/1023-Digital_Culture/blob/main/';

// [the page, the label at the top right, the picture, the PDF's name]
const PAGES = [
  ['W01/README.md', 'Week 1', 'Lessons/W01/number-base-conversion-graphic_2.png', 'Week_01_Number_Conversions'],
  ['W02/README.md', 'Week 2', 'images/topics/history.svg', 'Week_02_History_of_Computing'],
  ['W03/README.md', 'Week 3', 'images/topics/python.svg', 'Week_03_Intro_to_Python'],
  ['W04/README.md', 'Week 4', 'images/topics/decisions.svg', 'Week_04_Logic_and_Conditionals'],
  ['W05/README.md', 'Week 5', 'images/topics/test-1.svg', 'Week_05_Test_1_Review'],
  ['W06/README.md', 'Weeks 6 and 7', 'images/topics/loops.svg', 'Week_06_Loops'],
  ['W06/PROGRAM_3.md', 'Week 6', 'images/topics/loops.svg', 'Program_3'],
  ['W07/README.md', 'Week 7', 'images/topics/functions.svg', 'Week_07_Functions'],
  ['W08/README.md', 'Week 8', 'images/topics/test-2.svg', 'Week_08_Test_2_Review'],
  ['W09/README.md', 'Week 9', 'images/topics/culture.svg', 'Week_09_Cultures_and_Technology'],
  ['W09/Social_Media/README.md', 'Week 9', 'images/digital-culture-syllabus-graphic.png', 'Week_09_Social_Media'],
  ['W10/README.md', 'Weeks 10 to 15', 'images/Maroon_Globe_Golden_Digital_Orbits.png', 'Week_10_Your_Presentation'],
  ['W10/TOPICS.md', 'Week 10', 'images/Maroon_Globe_Golden_Digital_Orbits.png', 'Week_10_Presentation_Topics'],
  ['W10/Cybersecurity/README.md', 'Week 10', 'images/topics/security.svg', 'Week_10_Cybersecurity'],
  ['W11/README.md', 'Week 11', 'images/topics/big-data.svg', 'Week_11_Big_Data'],
  ['W11/EXCEL_ASSIGNMENT.md', 'Week 11', 'images/topics/excel.svg', 'Excel_Assignment'],
  ['W11/Excel/README.md', 'Week 11', 'images/topics/excel.svg', 'Week_11_Excel'],
  ['W12/README.md', 'Week 12', 'images/topics/test-3.svg', 'Week_12_Test_3_Review'],
  ['W13/README.md', 'Week 13', 'images/topics/slides.svg', 'Week_13_Build_Your_Slides'],
  ['W14/README.md', 'Week 14', 'images/topics/video.svg', 'Week_14_Record_Your_Video'],
  ['W15/README.md', 'Week 15', 'images/topics/respond.svg', 'Week_15_Watch_and_Respond'],
];

const CSS = `
@page { size: letter; margin: 1.12in .583in .62in; }
* { box-sizing: border-box; }
body { margin: 0; font: 10pt/1.42 Helvetica, Arial, sans-serif; color: #21232d; -webkit-print-color-adjust: exact; }
.top { display: flex; justify-content: space-between; align-items: center; min-height: 82pt; margin-bottom: 6pt; }
.top img { width: 122pt; max-height: 84pt; object-fit: contain; }
h1 { font-size: 22pt; line-height: 1.14; margin: 0 0 6pt; max-width: 370pt; }
.sub { color: #850027; font-weight: 700; font-size: 10pt; text-transform: uppercase; }
h2, h3 { color: #850027; break-after: avoid; break-inside: avoid; }
h2 { font-size: 14pt; line-height: 1.2; border-bottom: 1.2pt solid #efa900; margin: 17pt 0 7pt; padding-bottom: 3pt; }
h3 { font-size: 11.5pt; line-height: 1.2; margin: 12pt 0 4pt; }
.topics h3 { border-bottom: .6pt solid #efa900; padding-bottom: 2pt; }
p { margin: 0 0 7pt; orphans: 2; widows: 2; }
a { color: #850027; text-decoration: none; }
ul, ol { margin: 0 0 8pt; padding-left: 19pt; }
li { margin-bottom: 3pt; }
li > p { margin-bottom: 4pt; }
li::marker { color: #850027; font-weight: 700; }
li.check { list-style: none; position: relative; }
li.check::before { content: ""; position: absolute; left: -16pt; top: 2pt; width: 7.5pt; height: 7.5pt; border: 1pt solid #850027; }
table { width: calc(100% - 1pt); border-collapse: collapse; margin: 5pt 0 10pt; font-size: 9.5pt; }
th { background: #850027; color: #fff; text-align: left; }
th, td { border: .5pt solid #c8cbd2; padding: 4.5pt 7pt; vertical-align: top; }
tbody tr:nth-child(2n) { background: #f8f4f4; }
tr { break-inside: avoid; }
thead { display: table-header-group; }
thead.blank { display: none; }
code { font: 700 .9em Menlo, Consolas, monospace; background: #f3eef0; padding: .5pt 2.5pt; border-radius: 2pt; overflow-wrap: break-word; }
th code { background: none; }
pre { font: 8.8pt/1.42 Menlo, Consolas, monospace; background: #f8f4f4; border: .5pt solid #dccfd4; border-radius: 3pt; padding: 7pt 9pt; margin: 4pt 0 9pt; white-space: pre-wrap; break-inside: avoid; }
pre code { font: inherit; background: none; padding: 0; }
pre.out { background: #fff; border-left: 2.5pt solid #efa900; }
blockquote { margin: 6pt 0 9pt; padding: 7pt 11pt 1pt; background: #fdf1d3; border-radius: 3pt; break-inside: avoid; }
p.figure { text-align: center; break-inside: avoid; margin: 7pt 0 10pt; }
p.figure img { max-width: 100%; max-height: 250pt; }
/* Keep a figure, code, or a short table on the same page as the line that introduces it. */
p:has(+ p.figure), p:has(+ pre), p:has(+ ul), p:has(+ ol), p:has(+ table), p:has(+ blockquote), pre:has(+ pre.out) { break-after: avoid; }
table.short, li:has(> pre) { break-inside: avoid; }
.answers { break-before: page; }
sub { line-height: 0; }
`;

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const slug = s => s.replace(/<[^>]+>/g, '').replace(/&[a-z]+;|&#\d+;/g, '').toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const dataUri = f => `data:image/${extname(f).slice(1)};base64,${readFileSync(f).toString('base64')}`;

function tools() {
  for (const d of readdirSync(LESSONS)) {
    const pkg = join(LESSONS, d, 'package.json');
    if (!existsSync(join(LESSONS, d, 'node_modules', 'puppeteer-core'))) continue;
    const need = createRequire(pkg);
    return [need('markdown-it'), need('puppeteer-core')];
  }
  throw Error('Run "npm ci" in one of the lesson folders first, such as W13.');
}
const [MarkdownIt, puppeteer] = tools();
const md = new MarkdownIt({html: true});

function build([page, label, picture], withAnswers) {
  const file = join(LESSONS, page), here = dirname(file);
  // How to rebuild the slides is for the teacher, so it isn't in the PDF.
  let src = readFileSync(file, 'utf8').replace(/\n(?:---\n\n)?## Rebuilding the slides\n[\s\S]*?(?=\n## |$)/, '\n');
  const title = src.match(/^# (.*)$/m)[1];
  src = src.replace(/^# .*\n/m, '').replace(/^\*\*CMPS 1023.*\n/m, '').replace(/^---$/gm, '');
  // On D2L, the PDF is the version of the slides to open.
  src = src.replace(/\[HTML\]\([^)]*\) · \[PDF\]\(([^)]*)\) · \[source\]\([^)]*\)/g, '[Open the slides (PDF)]($1)');

  // Nobody can open a hidden section in a PDF, so the answers go on the last page.
  const answers = [];
  src = src.replace(/^<details>\n<summary>(.*?)<\/summary>\n([\s\S]*?)^<\/details>$/gm, (all, name, body) => {
    answers.push([name, body]);
    return withAnswers ? `*The answers are on [the last page](#answers).*` : '';
  });
  if (/<details|<summary/.test(src)) throw Error(page + ': a hidden section was not moved');
  // With several sets of answers in a row, say it once.
  if (answers.length > 1) src = src.replace(/(\*The answers are on \[the last page\]\(#answers\)\.\*\s*)+/g, '*The answers are at [the end](#answers).*\n\n');
  if (/^\s*\d+\. +\d+\. /m.test(src + answers.map(a => a[1]).join('\n'))) throw Error(page + ': an answer such as "2. 57. " turns into a list. Write "2. 57\\. "');
  let html = md.render(src);
  if (withAnswers && answers.length)
    html += `<section class="answers"><h2 id="answers">Answers</h2>` + answers.map(([name, body]) => {
      const part = name.replace(/^(Some )?answers:?\s*/i, '');
      return (part ? `<h3>${part[0].toUpperCase() + part.slice(1)}</h3>` : '') + md.render(body);
    }).join('') + '</section>';

  const seen = {};
  html = html.replace(/<h([23])>(.*?)<\/h\1>/g, (all, n, words) => {
    const id = slug(words), k = seen[id] = (seen[id] ?? -1) + 1;
    return `<h${n} id="${k ? id + '-' + k : id}">${words}</h${n}>`;
  });
  html = html.replace(/<p>(<img[^>]*>)<\/p>/g, '<p class="figure">$1</p>')
    .replace(/<li>(\s*<p>)?\[[ x]\] /g, '<li class="check">$1')
    .replace(/<thead>\s*<tr>(\s*<th[^>]*><\/th>)+\s*<\/tr>\s*<\/thead>/g, '')
    .replace(/<table>[\s\S]*?<\/table>/g, t => t.split('<tr>').length <= 10 ? t.replace('<table>', '<table class="short">') : t)
    .replace(/<pre><code class="language-text">/g, '<pre class="out"><code>');
  html = html.replace(/(<img[^>]*src=")([^"]+)"/g, (all, a, src) => {
    const f = resolve(here, decodeURIComponent(src));
    if (!existsSync(f)) throw Error(page + ': no such picture: ' + src);
    return `${a}${pathToFileURL(f)}"`;
  });
  // Links to other files go to GitHub, because the files won't be beside the PDF.
  html = html.replace(/(<a href=")([^"]+)"/g, (all, a, href) => {
    if (/^(https?:|mailto:)/.test(href)) return all;
    if (href.startsWith('#')) {
      if (!html.includes(`id="${href.slice(1)}"`)) throw Error(page + ': no such section: ' + href);
      return all;
    }
    const [path, hash] = href.split('#'), f = resolve(here, decodeURIComponent(path));
    if (!existsSync(f)) throw Error(page + ': no such file: ' + href);
    const raw = /\.(pptx|xlsx|docx)$/.test(f) ? '?raw=true' : '';
    return `${a}${GITHUB}${relative(COURSE, f).split(/[\\/]/).map(encodeURIComponent).join('/')}${raw}${hash ? '#' + hash : ''}"`;
  });
  return {title, html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)} - CMPS 1023</title><style>${CSS}</style></head>
<body class="${page.endsWith('TOPICS.md') ? 'topics' : ''}"><div class="top"><div><h1>${esc(title)}</h1><div class="sub">${label} &nbsp;•&nbsp; ${TERM}</div></div><img src="${pathToFileURL(join(COURSE, picture))}" alt=""></div>
${html}</body></html>`};
}

const args = process.argv.slice(2), withAnswers = !args.includes('--no-answers');
const wanted = args.filter(a => !a.startsWith('--')).map(a => a.replace(/^\.\//, '').replace(/\/$/, ''));
const pages = PAGES.filter(([p]) => !wanted.length || wanted.some(w => p === w || p.startsWith(w + '/')));
if (!pages.length) throw Error('No pages match: ' + wanted.join(' '));

const logo = dataUri(join(LESSONS, 'W03', 'msu-header.png'));
const browser = await puppeteer.launch({channel: 'chrome', headless: true});
try {
  const waiting = [...pages];
  // Four at a time.
  await Promise.all(Array.from({length: 4}, async () => { for (let entry; (entry = waiting.shift());) {
    const [page, label, , name] = entry, {title, html} = build(entry, withAnswers);
    const temp = join(LESSONS, dirname(page), `.${name}.tmp.html`), out = join(LESSONS, dirname(page), `1023_${name}_${TAG}.pdf`);
    const tab = await browser.newPage();
    let size;
    writeFileSync(temp, html);
    try {
      await tab.goto(pathToFileURL(temp).href, {waitUntil: 'load'});
      const print = scale => tab.pdf({
        scale, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, tagged: true, outline: true,
        headerTemplate: `<div style="width:100%;margin:0 .583in;font-family:Helvetica,Arial,sans-serif;-webkit-print-color-adjust:exact"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2.5pt solid #850027;padding-bottom:5pt"><img src="${logo}" style="height:46pt"><div style="text-align:right"><div style="font-size:10pt;font-weight:700;color:#850027">CMPS 1023 &nbsp; / &nbsp; The Digital Culture</div><div style="font-size:8pt;color:#21232d;margin-top:4pt;text-transform:uppercase">${esc(title)} &nbsp;•&nbsp; ${label}</div></div></div></div>`,
        footerTemplate: `<div style="width:100%;margin:0 .583in;text-align:right;font:8pt Helvetica,Arial,sans-serif;color:#6b7280"><span class="pageNumber"></span></div>`,
      });
      // Print it a little smaller, down to 92%, when that saves a page. It keeps a line or two from getting a page alone.
      let best, fewest = Infinity;
      for (const scale of [1, .98, .96, .94, .92]) {
        const pdf = Buffer.from(await print(scale)), count = (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) || []).length;
        if (!count) throw Error(page + ': could not count the pages');
        if (count < fewest) [best, fewest, size] = [pdf, count, scale];
      }
      writeFileSync(out, best);
    } finally {
      unlinkSync(temp);
      await tab.close();
    }
    console.log(`${relative(LESSONS, out)}  ${Math.round(statSync(out).size / 1024)} KB, ${Math.round(size * 100)}%`);
  } }));
} finally {
  await browser.close();
}
