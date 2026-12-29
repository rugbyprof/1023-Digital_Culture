from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (BaseDocTemplate, Frame, PageBreak, Paragraph,
                                Spacer, Table, TableStyle)
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas

OUT = str(Path(__file__).resolve().parent) + '/'
NAVY = colors.HexColor('#12304A')
TEAL = colors.HexColor('#157A8A')
MINT = colors.HexColor('#EAF5F3')
GOLD = colors.HexColor('#F0A441')
INK = colors.HexColor('#243746')
MUTED = colors.HexColor('#567084')
LINE = colors.HexColor('#B9CBD5')

styles = getSampleStyleSheet()
TITLE = ParagraphStyle('title', parent=styles['Heading1'], fontName='Helvetica-Bold', fontSize=23, leading=27, textColor=NAVY, spaceAfter=5)
DECK = ParagraphStyle('deck', parent=styles['BodyText'], fontName='Helvetica', fontSize=10.5, leading=14, textColor=MUTED, spaceAfter=12)
SECTION = ParagraphStyle('section', parent=styles['Heading2'], fontName='Helvetica-Bold', fontSize=12, leading=15, textColor=NAVY, spaceBefore=9, spaceAfter=5)
BODY = ParagraphStyle('body', parent=styles['BodyText'], fontName='Helvetica', fontSize=10.2, leading=13.5, textColor=INK)
SMALL = ParagraphStyle('small', parent=BODY, fontSize=8.7, leading=11, textColor=MUTED)
TABLE_HEAD = ParagraphStyle('tablehead', parent=SMALL, textColor=colors.white)
NOTE = ParagraphStyle('note', parent=BODY, fontName='Helvetica-Oblique', fontSize=8.8, leading=11, textColor=MUTED)

def header_footer(c, doc):
    c.saveState()
    w, h = letter
    c.setFillColor(NAVY); c.rect(0, h-0.38*inch, w, 0.38*inch, fill=1, stroke=0)
    c.setFont('Helvetica-Bold', 8.5); c.setFillColor(colors.white)
    c.drawString(0.55*inch, h-0.25*inch, 'CMPS 1023  |  DIGITAL CULTURE')
    c.setFont('Helvetica', 8); c.setFillColor(MUTED)
    c.drawString(0.55*inch, 0.34*inch, 'WEEK 2  •  MACHINE THAT CHANGED THE WORLD')
    c.drawRightString(w-0.55*inch, 0.34*inch, f'{doc.page}')
    c.restoreState()

def note_graphic(c, x, y, w, h):
    c.saveState()
    c.setFillColor(colors.HexColor('#F1F7FA')); c.roundRect(x, y, w, h, 10, fill=1, stroke=0)
    c.setFillColor(NAVY); c.setFont('Helvetica-Bold', 9); c.drawString(x+14, y+h-16, 'TAKE NOTES THAT HELP YOU LEARN')
    centers = [x+w*.18, x+w*.50, x+w*.82]
    labels = [('1. CAPTURE', 'names, dates, terms', TEAL), ('2. CONNECT', 'causes, effects, links', GOLD), ('3. QUESTION', 'why does this matter?', colors.HexColor('#D95D52'))]
    cy = y+h*.47
    c.setStrokeColor(colors.HexColor('#8CCFC5')); c.setLineWidth(4); c.line(centers[0]+20, cy, centers[2]-20, cy)
    for cx, (label, sub, color) in zip(centers, labels):
        c.setFillColor(color); c.circle(cx, cy, 19, fill=1, stroke=0)
        c.setFillColor(colors.white); c.setFont('Helvetica-Bold', 14); c.drawCentredString(cx, cy-5, label[0])
        c.setFillColor(NAVY); c.setFont('Helvetica-Bold', 8.5); c.drawCentredString(cx, y+20, label)
        c.setFillColor(MUTED); c.setFont('Helvetica', 7.5); c.drawCentredString(cx, y+9, sub)
    c.restoreState()

def identity():
    data = [[Paragraph('<b>NAME</b>', SMALL), '', Paragraph('<b>DATE</b>', SMALL), '']]
    t = Table(data, colWidths=[.68*inch, 2.52*inch, .58*inch, 2.14*inch])
    t.setStyle(TableStyle([('LINEBELOW',(1,0),(1,0),.65,LINE),('LINEBELOW',(3,0),(3,0),.65,LINE),('VALIGN',(0,0),(-1,-1),'BOTTOM'),('BOTTOMPADDING',(0,0),(-1,-1),4)]))
    return t

def prompt_box(label, prompt, lines=2):
    rows = [[Paragraph(f'<b>{label}</b>', SMALL)], [Paragraph(prompt, NOTE)]] + [[''] for _ in range(lines)]
    t = Table(rows, colWidths=[7.0*inch], rowHeights=[.22*inch,.25*inch]+[.22*inch]*lines)
    t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),MINT),('BOX',(0,0),(-1,-1),.7,LINE),('LINEBELOW',(0,1),(-1,-1),.35,LINE),('LEFTPADDING',(0,0),(-1,-1),8),('RIGHTPADDING',(0,0),(-1,-1),8),('TOPPADDING',(0,0),(-1,-1),4),('BOTTOMPADDING',(0,0),(-1,-1),3)]))
    return t

def fact_table(rows):
    data = [[Paragraph('<b>KEY IDEA</b>', TABLE_HEAD), Paragraph('<b>YOUR NOTES</b>', TABLE_HEAD)]]
    data += [[Paragraph(a, BODY), ''] for a in rows]
    t = Table(data, colWidths=[2.4*inch, 4.6*inch], rowHeights=[.28*inch]+[.66*inch]*len(rows))
    t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),NAVY),('TEXTCOLOR',(0,0),(-1,0),colors.white),('GRID',(0,0),(-1,-1),.45,LINE),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),7),('RIGHTPADDING',(0,0),(-1,-1),7),('TOPPADDING',(0,1),(-1,-1),6)]))
    return t

def build(filename, title, subtitle, pages):
    doc = BaseDocTemplate(OUT+filename, pagesize=letter, leftMargin=.55*inch, rightMargin=.55*inch, topMargin=.76*inch, bottomMargin=.55*inch)
    doc.addPageTemplates([__import__('reportlab.platypus').platypus.PageTemplate(id='notes', frames=[Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id='body')], onPage=header_footer)])
    story = [Paragraph(title, TITLE), Paragraph(subtitle, DECK), identity(), Spacer(1, 10)]
    for i, page in enumerate(pages):
        if i: story += [PageBreak(), Paragraph('Guided viewing notes <font color="#567084">• continued</font>', SECTION), Spacer(1, 4)]
        story += page
    doc.build(story)

giant_pages = [
 [Paragraph('Before you watch', SECTION), Paragraph('Use the graphic to organize your notes. Capture specific facts, connect them to the larger story, and write at least one question.', BODY), Spacer(1,7),
  ('graphic',), Spacer(1,8), Paragraph('Early ideas: a machine that could compute', SECTION),
  fact_table(['Universal machine: what does this phrase suggest?', 'Charles Babbage (1791-1871): Difference Engine and Analytical Engine', 'Ada Countess of Lovelace: why is she connected to software?', '1935-1945: how did the meaning of “computer” change?']), Spacer(1,9),
  prompt_box('CONNECT', 'How did Babbage’s ideas anticipate the computers built during World War II?', 2)],
 [Paragraph('Wartime innovation and competing teams', SECTION),
  fact_table(['Germany: Konrad Zuse, telephone relays, and binary systems', 'United States: Goldstine, Mauchly, Eckert, and ENIAC', 'John von Neumann and the stored-program report', 'England: Williams, Wilkes and EDSAC; Turing, Bletchley Park and Colossus']), Spacer(1,9),
  prompt_box('QUESTION', 'Which wartime need seems to have pushed computer development most strongly? Use one piece of evidence.', 3), Spacer(1,7),
  Paragraph('Exit reflection', SECTION), prompt_box('ONE-SENTENCE SUMMARY', 'How did the idea of a computer move from a person doing calculations to a programmable machine?', 2)]
]

future_pages = [
 [Paragraph('From a giant machine to a commercial tool', SECTION), Paragraph('As you watch, track the change from research project to everyday business technology.', BODY), Spacer(1,7),
  ('graphic',), Spacer(1,8),
  fact_table(['ENIAC at the University of Pennsylvania (1946)', 'Punch cards and the Census Bureau as UNIVAC’s first customer', 'UNIVAC: Universal Automatic Computer', 'LEO (Lyons Electronic Office) in London']), Spacer(1,9),
  prompt_box('CONNECT', 'What changes were necessary for computers to become useful to businesses and government agencies?', 2)],
 [Paragraph('Scale, software, and smaller machines', SECTION),
  fact_table(['UNIVAC, the 1952 presidential election, and public attention', 'IBM: Thomas J. Watson; scientific computers and the IBM 650', 'Late-1950s software trouble, later called the “software crisis”; FORTRAN, COBOL, compilers', 'Transistors replace vacuum tubes; the “tyranny of numbers”', 'Integrated circuits: Jack Kilby and Robert Noyce', 'NASA, mass production, Silicon Valley and Apple']), Spacer(1,8),
  prompt_box('QUESTION', 'Choose one invention from this page. How did it make later computing possible?', 3), Spacer(1,6),
  Paragraph('Exit reflection', SECTION), prompt_box('BIG PICTURE', 'What is the strongest connection between World War II computing and the rise of personal computing?', 2)]
]

def expand_graphics(pages):
    # Replace markers with lightweight flowables that paint a vector graphic.
    from reportlab.platypus import Flowable
    class Graphic(Flowable):
        def __init__(self): super().__init__(); self.width=7*inch; self.height=1.35*inch
        def draw(self): note_graphic(self.canv, 0, 0, self.width, self.height)
    return [[Graphic() if x == ('graphic',) else x for x in page] for page in pages]

build('Giant_Brains_Video_Handout_Spring_27.pdf', 'Giant Brains', 'Guided viewing notes • Machine That Changed the World, Episode 1', expand_graphics(giant_pages))
build('Inventing_the_Future_Video_Handout_Spring_27.pdf', 'Inventing the Future', 'Guided viewing notes • Machine That Changed the World, Episode 2', expand_graphics(future_pages))

# Add the accessibility tags. Needs: pip install pikepdf pdfplumber
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from tag_pdfs import tag
for name in ('Giant_Brains', 'Inventing_the_Future'):
    tag(f'{OUT}{name}_Video_Handout_Spring_27.pdf')
