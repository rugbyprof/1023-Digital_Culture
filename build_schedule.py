# Builds 1023_Online_Schedule_Spring_2027.pdf, in the same style as the W01 handouts.
# Needs: pip install reportlab
#
# To change the schedule, edit WEEKS and run this again.
from pathlib import Path

from reportlab.lib import colors
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas

BASE = Path(__file__).resolve().parent
OUT = BASE / '1023_Online_Schedule_Spring_2027.pdf'
MAROON = colors.HexColor('#850027')
GOLD = colors.HexColor('#EFA900')
INK = colors.HexColor('#21232D')
MUTED = colors.HexColor('#6B7280')
LINE = colors.HexColor('#C8CBD2')
BAND = colors.HexColor('#F8F4F4')
EXAM = colors.HexColor('#FDF1D3')

# (week, the day it starts, topic, what you'll do, what's due)
WEEKS = [
    (1, 'Jan 19', 'Number conversions', 'Course documents in D2L. Binary, decimal, and hex by hand', ['Two conversion quizzes']),
    (2, 'Jan 25', 'History of computing', 'Two videos, from Babbage and Lovelace to the microchip', ['History quiz']),
    (3, 'Feb 1', 'Python: your first programs', 'Printing, variables, input, and math', ['Program 1', 'Python Quiz 1']),
    (4, 'Feb 8', 'Python: making decisions', 'True or false, and, or, not, and if statements', ['Program 2', 'Python Quiz 2']),
    (5, 'Feb 15', 'Exam 1', 'Conversions, history, Python basics, and decisions', ['Exam 1']),
    (6, 'Feb 22', 'Python: loops', 'While loops, for loops, range, counting, and totals', ['Program 3', 'Python Quiz 3']),
    (7, 'Mar 1', 'Python: nested loops and functions', 'Loops inside loops, parameters, and return values', ['Python Quiz 4']),
    (8, 'Mar 8', 'Exam 2', 'Python loops and functions', ['Exam 2']),
    (None, 'Mar 15-19', 'Spring Break', '', []),
    (9, 'Mar 22', 'Culture and social media', 'How technology changes us, and how to check what you see', ['Social Media Assignment', 'Cultures & Technology quiz']),
    (10, 'Mar 29', 'Cybersecurity, and your presentation topic', 'Threats and how to stop them. Then pick a topic to present', ['Topic post on D2L']),
    (11, 'Apr 5', 'Big data and Excel', 'The four Vs, formulas, functions, and charts', ['Big Data quiz', 'Excel Assignment']),
    (12, 'Apr 12', 'Exam 3', 'Culture and technology, cybersecurity, big data, and Excel', ['Exam 3']),
    (13, 'Apr 19', 'Your presentation: build your slides', '8 to 12 slides, with pictures and sources', ['Slides uploaded to D2L']),
    (14, 'Apr 26', 'Your presentation: record your video', '5 to 10 minutes, in your own words', ['Video posted on D2L']),
    (15, 'May 3', 'Your presentation: watch and respond', "See what your classmates found, and say something useful", ['Comments on two videos']),
    (16, 'May 10', 'Finals week', 'You made it!', ['No final exam']),
]

c = canvas.Canvas(str(OUT), pagesize=(612, 792))
c.setTitle('CMPS 1023 Tentative Schedule - Spring 2027')
c.setAuthor('Midwestern State University')


def text(x, y, value, size=10, font='Helvetica', color=INK):
    c.setFillColor(color)
    c.setFont(font, size)
    c.drawString(x, y, value)


def calendar(x, y):
    """A small calendar, where the handouts have their picture."""
    c.setFillColor(EXAM)
    c.ellipse(x - 22, y - 4, x + 104, y + 70, fill=1, stroke=0)
    c.setFillColor(colors.white)
    c.setStrokeColor(MAROON)
    c.setLineWidth(2)
    c.roundRect(x, y, 82, 64, 6, fill=1, stroke=1)
    c.setFillColor(MAROON)
    c.roundRect(x, y + 47, 82, 17, 6, fill=1, stroke=0)
    c.rect(x, y + 47, 82, 8, fill=1, stroke=0)
    c.setStrokeColor(GOLD)
    c.setLineWidth(3.5)
    c.setLineCap(1)
    for k in (20, 62):
        c.line(x + k, y + 58, x + k, y + 70)
    for row in range(3):
        for col in range(5):
            exam = (row, col) in ((0, 4), (1, 2), (2, 1))
            c.setFillColor(GOLD if exam else LINE)
            c.roundRect(x + 9 + col * 13.4, y + 34 - row * 13, 10, 9, 1.5, fill=1, stroke=0)
    c.setLineCap(0)


# ---------- the top of the page
c.drawImage(str(BASE / 'Lessons' / 'W03' / 'msu-header.png'), 42, 733, width=151.8, height=51, preserveAspectRatio=True, mask='auto')
c.setFillColor(MAROON)
c.setFont('Helvetica-Bold', 10)
c.drawRightString(570, 765, 'CMPS 1023   /   The Digital Culture')
c.setFillColor(INK)
c.setFont('Helvetica', 8)
c.drawRightString(570, 749, 'COURSE SCHEDULE  •  SPRING 2027')
c.setStrokeColor(MAROON)
c.setLineWidth(2.5)
c.line(42, 724, 570, 724)

text(42, 675, 'Tentative', 22, 'Helvetica-Bold')
text(42, 650, 'Schedule', 22, 'Helvetica-Bold')
text(42, 629, 'ONLINE COURSE  •  SPRING 2027', 10, 'Helvetica-Bold', MAROON)
calendar(466, 632)
c.setStrokeColor(GOLD)
c.setLineWidth(1.2)
c.line(42, 616, 570, 616)

# ---------- the table
X = [42, 104, 392, 570]
ROW, BREAK, HEAD = 32, 19, 22
y = top = 605
c.setFillColor(MAROON)
c.rect(X[0], y - HEAD, X[3] - X[0], HEAD, fill=1, stroke=0)
for x, label in ((X[0], 'Week'), (X[1], "What we're doing"), (X[2], "What's due")):
    text(x + 9, y - 15, label, 10, 'Helvetica-Bold', colors.white)
y -= HEAD


def fit(x, y, value, right, size, font, color):
    assert x + stringWidth(value, font, size) < right - 5, value
    text(x, y, value, size, font, color)


edges = [top, y]
for week, starts, topic, doing, due in WEEKS:
    exam = 'Exam' in topic
    height = ROW if week else BREAK
    c.setFillColor(EXAM if exam else colors.HexColor('#EEE7EA') if not week else BAND if week % 2 == 0 else colors.white)
    c.rect(X[0], y - height, X[3] - X[0], height, fill=1, stroke=0)
    bold = MAROON if exam else INK
    if week:
        text(X[0] + 9, y - 13.5, str(week), 10.5, 'Helvetica-Bold', MAROON)
        text(X[0] + 9, y - 25.5, starts, 8.5, 'Helvetica', MUTED)
    else:
        text(X[0] + 9, y - 12.5, starts, 8.5, 'Helvetica', MUTED)
    fit(X[1] + 9, y - 13, topic, X[2], 10, 'Helvetica-Bold', bold)
    fit(X[1] + 9, y - 25.5, doing, X[2], 9, 'Helvetica', INK)
    for k, line in enumerate(due):
        fit(X[2] + 9, y - 13 - k * 12.5, line, X[3], 9.5, 'Helvetica-Bold' if exam else 'Helvetica', bold)
    y -= height
    edges.append(y)

c.setStrokeColor(LINE)
c.setLineWidth(.45)
for e in edges:
    c.line(X[0], e, X[3], e)
for x in X:
    c.line(x, top, x, y)
print('table ends at', y)
assert y > 42

text(42, 38, "Dates show when each week starts. Exact due dates are in D2L. Good Friday is March 26. The last day to drop with a \"W\" is April 28.", 8, 'Helvetica', MUTED)
c.setFillColor(MUTED)
c.setFont('Helvetica', 8)
c.drawRightString(570, 25, '1')
c.save()

# Add the accessibility tags. Needs: pip install pikepdf pdfplumber
from tag_pdfs import tag
tag(OUT)
