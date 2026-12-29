"""Add accessibility tags to the PDFs that ReportLab (or a publisher) made without them.

    pip install pikepdf pdfplumber
    python3 tag_pdfs.py              every PDF in DOCS that has no tags yet
    python3 tag_pdfs.py --show FILE  print a PDF's tags, to check them

The build scripts call tag() after they save, so a rebuilt PDF is tagged too.
Nothing on the page changes. It adds headings, paragraphs, lists, tables, links, descriptions of
pictures, a title, and the language. The lesson PDFs from build_pdfs.mjs are tagged by Chrome.
"""
import re
import sys
from pathlib import Path

import pdfplumber
import pikepdf
from pikepdf import Array, Dictionary, Name, Operator, String

BASE = Path(__file__).resolve().parent
LOGO = 'Midwestern State University, a member of the Texas Tech University System'
OFFICE_HOURS = (
    "Dr. Griffin's Spring 2027 schedule and office hours. Office: BO 124F. "
    'Monday and Wednesday: office hours 1:00 to 3:00 pm. CMPS 3013, BO 313, 3:30 to 4:50 pm. '
    'Friday: nothing scheduled. '
    'Tuesday and Thursday: CMPS 4443, BO 103, 11:00 am to 12:20 pm. CMPS 2143, BO 103, 12:30 to 1:50 pm. '
    'Office hours 2:00 to 3:00 pm. '
    'CMPS 1023 is online, with no scheduled meeting time. Contact me by email or through the course site. '
    'Office hours are 6 hours a week, and also by appointment. The schedule may change.')

# h2 and h3 are the font sizes of the headings. Everything 20 points or more is a page title.
# figures: {(page, which picture after the logo): description}. Other pictures are decoration.
W01 = dict(h2=14)
W02 = dict(h2=12, skip_heading='continued')
PROGRAM = dict(h2=15)
DOCS = {
    '1023_Online_Schedule_Spring_2027.pdf': dict(),
    'CMPS-1023_Syllabus_Spring_27.pdf': dict(h2=15, h3=11, figures={
        (1, 'thumb'): 'Small picture of the office hours schedule. Select it to go to the full-size version on the last page.',
        (6, 'big'): OFFICE_HOURS}),
    'Lessons/W01/Binary_to_Decimal_Conversion_Spring_27.pdf': W01,
    'Lessons/W01/Hex_to_Binary_Conversion_Spring_27.pdf': W01,
    'Lessons/W01/Hex_to_Decimal_Conversion_Spring_27.pdf': W01,
    'Lessons/W02/Giant_Brains_Video_Handout_Spring_27.pdf': dict(W02, title='Giant Brains: Guided Viewing Notes'),
    'Lessons/W02/Inventing_the_Future_Video_Handout_Spring_27.pdf': dict(W02, title='Inventing the Future: Guided Viewing Notes'),
    'Lessons/W03/1023_Program_1_Spring_27.pdf': PROGRAM,
    'Lessons/W04/1023_Program_2_Spring_27.pdf': PROGRAM,
    'Lessons/W09/1023_Social_Media_Assignment_Spring_27.pdf': PROGRAM,
    'Lessons/W09/CulturesAndTechnology.pdf': dict(article=True, title='Cultures and Technology: An Analysis of Some of the Changes in Progress'),
}

SHOW = {'Tj', 'TJ', "'", '"'}
PATH = {'m', 'l', 'c', 'v', 'y', 'h', 're', 'W', 'W*'}
PAINT = {'S', 's', 'f', 'F', 'f*', 'B', 'B*', 'b', 'b*', 'n'}
ITEM = re.compile(r'^\s*(?:•|\d{1,2}\.\s)')
# Tables that read across: the first column is the heading, and the first row isn't.
ACROSS = {'Hex', 'Binary digit', 'Binary groups', 'Padded groups', 'Hex digit'}


class Node:
    def __init__(self, role, kids=(), alt=None, scope=None, page=None, span=None, link=None):
        self.role, self.kids, self.alt, self.scope = role, list(kids), alt, scope
        self.page, self.span, self.link = page, span, link


class Run:
    """The text or picture that one drawing command puts on the page."""
    def __init__(self, page, i):
        self.page, self.i, self.text = page, i, ''
        self.x0 = self.top = 1e9
        self.x1 = self.bottom = -1e9
        self.size, self.font, self.image = 0, '', False

    def grow(self, x0, top, x1, bottom):
        self.x0, self.top = min(self.x0, x0), min(self.top, top)
        self.x1, self.bottom = max(self.x1, x1), max(self.bottom, bottom)


# ---------- the drawing commands

def commands(pdf, page):
    """The page's commands, with any nested form copied in, so that every one can be tagged."""
    out = []
    resources = page.obj.Resources = pdf.make_indirect(Dictionary(dict(page.obj.Resources)))

    def walk(stream, res, rename):
        for ins in pikepdf.parse_content_stream(stream):
            args, op = list(ins.operands), str(ins.operator)
            if op in ('BMC', 'BDC', 'EMC', 'MP', 'DP'): continue      # old marks; ours replace them
            kind = {'Tf': '/Font', 'Do': '/XObject', 'gs': '/ExtGState', 'cs': '/ColorSpace', 'CS': '/ColorSpace'}.get(op)
            if kind and args and isinstance(args[0], pikepdf.Name):
                thing = res.get(kind, {}).get(str(args[0]))
                if op == 'Do' and thing is not None and thing.get('/Subtype') == '/Form':
                    out.append(([], 'q'))
                    out.append((list(thing.get('/Matrix', Array([1, 0, 0, 1, 0, 0]))), 'cm'))
                    b = [float(v) for v in thing.BBox]
                    out.append(([b[0], b[1], b[2] - b[0], b[3] - b[1]], 're'))
                    out.append(([], 'W')); out.append(([], 'n'))
                    walk(thing, thing.get('/Resources', res), f'{rename}{str(args[0])[1:]}_')
                    out.append(([], 'Q'))
                    continue
                if rename and thing is not None:
                    new = f'/{rename}{str(args[0])[1:]}'
                    if kind not in resources: resources[kind] = Dictionary()
                    resources[kind][new] = thing
                    args[0] = Name(new)
            out.append((args, op))
    walk(page, resources, '')
    return out


def write(pdf, page, cmds, use):
    """Write the commands back. use(i) is the tag number for piece i, or None if it's decoration."""
    out, i, open_path = [], 0, False
    def begin(n):
        if n is None: out.append(([Name.Artifact], Operator('BMC')))
        else: out.append(([Name.Span, Dictionary(MCID=n)], Operator('BDC')))
    for args, op in cmds:
        piece = op in SHOW or op in ('Do', 'sh', 'INLINE IMAGE')
        if op in PATH and not open_path:
            begin(None); open_path = True
        if piece:
            begin(use(i)); i += 1
        out.append((args, Operator(op)))
        if piece or (open_path and op in PAINT):
            out.append(([], Operator('EMC'))); open_path = False
    page.obj.Contents = pdf.make_stream(pikepdf.unparse_content_stream(out))
    return i


def name_arrows(pdf):
    """Say what the arrows in the Symbol font are. Without this, a screen reader says "fi" for one."""
    names = b'''/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /Arrows def /CMapType 2 def
1 begincodespacerange <00> <FF> endcodespacerange
4 beginbfchar <AC> <2190> <AD> <2191> <AE> <2192> <AF> <2193> endbfchar
endcmap CMapName currentdict /CMap defineresource pop end end'''
    for obj in pdf.objects:
        if isinstance(obj, Dictionary) and obj.get('/BaseFont') == '/Symbol' and '/ToUnicode' not in obj:
            obj.ToUnicode = pdf.make_stream(names)


# ---------- working out what everything is

def read_runs(path):
    pages = []
    with pdfplumber.open(path) as doc:
        for n, p in enumerate(doc.pages):
            runs = {}
            for c in p.chars + p.images:
                i = c.get('mcid')
                if i is None: continue
                r = runs.setdefault(i, Run(n, i))
                r.grow(c['x0'], c['top'], c['x1'], c['bottom'])
                if 'text' in c:
                    r.text += c['text'].replace('(cid:127)', '•'); r.size, r.font = max(r.size, c['size']), c['fontname']
                else:
                    r.image = True
            tables = [] if not runs else [[[cell for cell in row.cells] for row in t.rows] for t in p.find_tables()]
            pages.append(([r for _, r in sorted(runs.items()) if r.image or r.text.strip()], tables, p.width))
    return pages


def lines_of(runs):
    lines = []
    for r in sorted(runs, key=lambda r: (-round(r.size), r.top)):       # big text first, so 2 in 10₂ joins its line
        for ln in lines:
            o = min(ln['bottom'], r.bottom) - max(ln['top'], r.top)
            if o > .3 * min(r.bottom - r.top, ln['bottom'] - ln['top']):
                ln['runs'].append(r); break
        else:
            lines.append(dict(runs=[r], top=r.top, bottom=r.bottom, size=r.size, font=r.font))
    for ln in lines:
        ln['runs'].sort(key=lambda r: r.x0)
        ln['x0'], ln['x1'] = ln['runs'][0].x0, max(r.x1 for r in ln['runs'])
        ln['text'] = ' '.join(r.text.strip() for r in ln['runs'])
    return sorted(lines, key=lambda ln: ln['top'])


def inside(r, box):
    x, y = (r.x0 + r.x1) / 2, (r.top + r.bottom) / 2
    return box and box[0] - 1 <= x <= box[2] + 1 and box[1] - 1 <= y <= box[3] + 1


def table_node(rows, runs):
    """Rows of cells, and the text in them, as a Table."""
    grid = [[(box, [r for ln in lines_of([r for r in runs if inside(r, box)]) for r in ln['runs']]) for box in row if box] for row in rows]
    words = lambda cell: ' '.join(r.text.strip() for r in cell[1])
    if max(len(r) for r in grid) == 1:
        if not words(grid[0][0]).startswith('Requirement'): return None     # a box, not a table
        grid = [[(box, rs[:-1]), (box, rs[-1:])] for [(box, rs)] in grid]    # points are at the right
    columns, first = max(len(r) for r in grid), words(grid[0][0])
    across = first in ACROSS and not re.search('Decimal value|Division', first)
    named = across or first in ('Week', 'KEY IDEA', 'Grade', 'Assignments', 'Requirement')
    table = Node('Table')
    for y, row in enumerate(grid):
        tr = Node('TR'); table.kids.append(tr)
        for x, (box, rs) in enumerate(row):
            head = 'Column' if y == 0 and not across else 'Row' if x == 0 and named else None
            span = columns - len(row) + 1 if x == len(row) - 1 and len(row) < columns else None
            tr.kids.append(Node('TH' if head else 'TD', rs, scope=head, span=span))
    return table


def understand(pages, cfg):
    body, titles = [], 0
    current = None              # the paragraph, item or heading that the next line might belong to
    for n, (runs, tables, width) in enumerate(pages):
        blocks, taken = [], set()
        article = cfg.get('article')
        text = [r for r in runs if not r.image]
        # Headers and footers count once, on the first page.
        if article: text = [r for r in text if r.top > 50]
        else: text = [r for r in text if r.bottom < 755 and (n == 0 or r.top > 58)]
        for rows in [] if article else tables:
            boxes = [b for row in rows for b in row if b]
            mine = [r for r in text if any(inside(r, b) for b in boxes)]
            node = table_node(rows, mine) if mine else None
            if node:
                blocks.append((boxes[0][1], node)); taken |= {r.i for r in mine}
        for r in runs:
            if not r.image: continue
            if r.top < 58 and r.x0 < 60:
                if n == 0: blocks.append((-1, Node('Figure', [r], alt=LOGO)))
                continue
            which = 'big' if r.x1 - r.x0 > 400 else 'thumb' if r.x0 < 60 else ''
            if (n + 1, which) in cfg.get('figures', {}):
                blocks.append((r.top, Node('Figure', [r], alt=cfg['figures'][n + 1, which])))
        text = [r for r in text if r.i not in taken]

        # The three steps on the video handouts read down, not across.
        steps = [r for r in text if re.match(r'\d\. (CAPTURE|CONNECT|QUESTION)$', r.text.strip())]
        for s in steps:
            under = [r for r in text if r not in steps and 0 < r.top - s.top < 20 and abs((r.x0 + r.x1) - (s.x0 + s.x1)) < 30]
            dots = [r for r in text if r.text.strip() in '123' and 0 < s.top - r.top < 35]
            text = [r for r in text if r not in [s] + under + dots]
            blocks.append((s.top + s.x0 / 1e4, Node('P', [s] + under)))

        right = 385 if article else 562
        blocks += [(ln['top'], ln) for ln in lines_of(text)]
        prev = None
        page_title = 0
        for _, b in sorted(blocks, key=lambda b: b[0]):
            if isinstance(b, Node):
                body.append(b); prev = None; continue
            size, item = b['size'], bool(ITEM.match(b['text']))
            if article:
                role = article_role(b, n)
            elif size >= 20: role = 'title'
            elif abs(size - cfg.get('h2', -9)) < .2 and cfg.get('skip_heading', '\0') not in b['text']: role = 'h2'
            elif abs(size - cfg.get('h3', -9)) < .2 and 'Bold' in b['font'] and not b['text'].isupper(): role = 'h3'
            else: role = 'item' if item else 'p'
            join = False
            if prev and prev['node'] and prev['role'] in (role, 'item' if role == 'p' else role) and abs(prev['size'] - size) < .4 and not item:
                gap = b['top'] - prev['top']
                word = len(b['text'].split()[0]) * size * .5
                full = prev['x1'] + word > right
                low = not re.search(r'[.!?:]$', prev['text']) and b['text'][0].islower()
                close = gap <= 1.65 * size
                if role in ('title', 'h1', 'h2', 'h3'): join = close if role != 'h2' or article else False
                elif 'Courier' in b['font']: join = False
                elif article and article_refs(b, prev, body): join = close and b['x0'] > 58
                elif article: join = close and b['x0'] <= prev['first'] + 3
                else: join = close and (full or low)
            if join:
                prev['node'].kids += b['runs']
                prev.update(top=b['top'], x1=b['x1'], text=b['text'], lines=prev['lines'] + 1)
                if article: prev['first'] = b['x0'] if not article_refs(b, prev, body) else prev['first']
                continue
            if role == 'title':
                titles += 1; page_title = 0 if titles == 1 else 1
                node = Node('H1' if titles == 1 else 'H2')
            elif role in ('h2', 'h3'): node = Node(f'H{int(role[1]) + page_title}')
            elif role == 'h1': node = Node('H1')
            elif role == 'item':
                node = Node('LBody'); li = Node('LI', [node])
                if body and body[-1].role == 'L' and prev is not None: body[-1].kids.append(li)
                elif body and body[-1].role == 'L' and prev is None and not blocks_between(body, b): body[-1].kids.append(li)
                else: body.append(Node('L', [li]))
            else: node = Node('P')
            node.kids += b['runs']
            if role != 'item': body.append(node)
            prev = dict(node=node, role=role, size=size, top=b['top'], x1=b['x1'], text=b['text'], lines=1, first=b['x0'])
            node.words = b['text']
    return body


def blocks_between(body, b):
    """An item at the top of a page goes on with the list before it only if it's a bullet."""
    return not b['text'].startswith('•')


def article_refs(b, prev, body):
    return any(getattr(x, 'words', '') == 'References' for x in body)


def article_role(b, page):
    if b['size'] > 15: return 'h1'
    if b['size'] > 11.2 and page: return 'h2'
    if re.fullmatch('Abstract|References', b['text'].strip()): return 'h2'
    return 'p'


# ---------- writing the tags

def tag(path, **override):
    path = Path(path)
    cfg = dict(DOCS.get(path.resolve().relative_to(BASE).as_posix(), {}) if path.resolve().is_relative_to(BASE) else {}, **override)
    pdf = pikepdf.open(path, allow_overwriting_input=True)
    if '/StructTreeRoot' in pdf.Root: return False
    name_arrows(pdf)
    # First number every piece, to find out where each one lands. Then tag them for real.
    cmds = [commands(pdf, p) for p in pdf.pages]
    for page, c in zip(pdf.pages, cmds): write(pdf, page, c, lambda i: i)
    probe = path.with_name('.tag.tmp.pdf')
    try:
        pdf.save(probe); pages = read_runs(probe)
    finally:
        probe.unlink(missing_ok=True)
    body = understand(pages, cfg)

    root = pdf.make_indirect(Dictionary(Type=Name.StructTreeRoot))
    doc = pdf.make_indirect(Dictionary(Type=Name.StructElem, S=Name.Document, P=root, K=Array()))
    root.K = doc
    numbers, parents, extra = [{} for _ in pdf.pages], [[] for _ in pdf.pages], []
    links = [[(a, [float(v) for v in a.Rect], float(p.mediabox[3])) for a in p.obj.get('/Annots', []) if a.get('/Subtype') == '/Link'] for p in pdf.pages]
    linked = set()

    def link_for(run):
        for k, (a, (x0, y0, x1, y1), h) in enumerate(links[run.page]):
            if inside(run, (min(x0, x1), h - max(y0, y1), max(x0, x1), h - min(y0, y1))): return run.page, k

    def make(node, parent):
        e = pdf.make_indirect(Dictionary(Type=Name.StructElem, S=Name('/' + node.role), P=parent, K=Array()))
        if node.alt: e.Alt = String(node.alt)
        attrs = Dictionary(O=Name.Table) if node.scope or node.span else None
        if node.scope: attrs.Scope = Name('/' + node.scope)
        if node.span: attrs.ColSpan = node.span
        if attrs is not None: e.A = attrs
        if node.role == 'L': e.A = Dictionary(O=Name.List, ListNumbering=Name('/None'))
        last = None
        for kid in node.kids:
            if isinstance(kid, Node):
                e.K.append(make(kid, e)); continue
            key = link_for(kid) if node.role != 'Link' else None
            if key:
                if key != last:
                    box = pdf.make_indirect(Dictionary(Type=Name.StructElem, S=Name.Link, P=e, K=Array()))
                    e.K.append(box); last = key
                    if key not in linked:
                        linked.add(key); a = links[key[0]][key[1]][0]
                        box.K.append(Dictionary(Type=Name.OBJR, Obj=a, Pg=pdf.pages[key[0]].obj))
                        extra.append((a, box))
                put(box, kid)
            else:
                last = None; put(e, kid)
        for a, box in extra:
            if box.P == e and not str(a.get('/Contents', '')):
                a.Contents = String(node.alt or (str(a.A.URI) if '/A' in a and '/URI' in a.A else 'Go to another page in this document'))
        return e

    def put(e, run):
        n = len(parents[run.page]); numbers[run.page][run.i] = n; parents[run.page].append(e)
        page = pdf.pages[run.page].obj
        if '/Pg' not in e: e.Pg = page
        e.K.append(n if e.Pg.objgen == page.objgen else Dictionary(Type=Name.MCR, Pg=page, MCID=n))

    for node in body: doc.K.append(make(node, doc))
    nums = Array()
    for n, page in enumerate(pdf.pages):
        write(pdf, page, cmds[n], numbers[n].get)
        page.obj.StructParents = n; page.obj.Tabs = Name.S
        nums.append(n); nums.append(pdf.make_indirect(Array(parents[n])))
    for k, (a, box) in enumerate(extra, len(pdf.pages)):
        a.StructParent = k; nums.append(k); nums.append(box)
    root.ParentTree = pdf.make_indirect(Dictionary(Nums=nums)); root.ParentTreeNextKey = len(pdf.pages) + len(extra)

    title = cfg.get('title') or str(pdf.docinfo.get('/Title', '')) or path.stem.replace('_', ' ')
    pdf.docinfo['/Title'] = title
    pdf.Root.StructTreeRoot = root; pdf.Root.MarkInfo = Dictionary(Marked=True); pdf.Root.Lang = String('en-US')
    pdf.Root.ViewerPreferences = Dictionary(DisplayDocTitle=True)
    with pdf.open_metadata(set_pikepdf_as_editor=False) as meta: meta['dc:title'] = title
    missed = sum(len(l) for l in links) - len(linked)
    if missed: print(f'  {path.name}: {missed} links have no text or picture under them')
    pdf.save(path, min_version='1.7', deterministic_id=True)
    return True


def show(path):
    text = {}
    with pdfplumber.open(path) as doc:
        for n, p in enumerate(doc.pages):
            for c in p.chars:
                if c.get('mcid') is not None: text[n, c['mcid']] = text.get((n, c['mcid']), '') + c['text'].replace('(cid:127)', '•')
    pdf = pikepdf.open(path); at = {p.obj.objgen: i for i, p in enumerate(pdf.pages)}
    def words(e):
        out = []
        for k in e.get('/K', []):
            if isinstance(k, int): out.append(text.get((at[e.Pg.objgen], k), ''))
            elif '/MCID' in k: out.append(text.get((at[k.Pg.objgen], int(k.MCID)), ''))
            elif '/S' in k: out.append(words(k))
        return ' '.join(out)
    def walk(e, d):
        role = str(e.S)[1:]
        if role in ('Document', 'L', 'Table'):
            if d: print('  ' * d + role)
            for k in e.K: walk(k, d + 1)
        elif role == 'TR': print('  ' * d + 'TR ' + ' | '.join(f"{str(c.S)[1:]}{'>' + str(c.A.ColSpan) if '/A' in c and '/ColSpan' in c.A else ''}:{words(c).strip()}" for c in e.K))
        else: print('  ' * d + role, words(e).strip(), f'[{e.Alt}]' if '/Alt' in e else '', '(link)' if any('/S' in k for k in e.get('/K', []) if not isinstance(k, int)) and role != 'LI' else '')
    walk(pdf.Root.StructTreeRoot.K, 0)


if __name__ == '__main__':
    if sys.argv[1:2] == ['--show']: show(sys.argv[2])
    else:
        for name in DOCS: print('tagged' if tag(BASE / name) else 'already tagged', name)
