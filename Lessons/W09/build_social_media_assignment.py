# Builds 1023_Social_Media_Assignment_Spring_27.pdf. Needs: pip install reportlab
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from reportlab.lib.utils import simpleSplit

BASE = Path(__file__).resolve().parent
OUT = BASE / '1023_Social_Media_Assignment_Spring_27.pdf'
MAROON = colors.HexColor('#89002D')
GOLD = colors.HexColor('#ECA31C')
INK = colors.HexColor('#222430')
c = canvas.Canvas(str(OUT), pagesize=(612, 792))
c.setTitle('CMPS 1023 Social Media Assignment - Spring 2027')
c.setAuthor('CMPS 1023')

def text(x, y, value, size=10.5, font='Helvetica', color=INK):
    c.setFillColor(color); c.setFont(font, size); c.drawString(x, y, value)

def wrap(x, y, value, size=10.5, font='Helvetica', width=None, lead=15):
    """Draw wrapped text, and return the y for whatever comes next."""
    for line in simpleSplit(value, font, size, width or 564 - x):
        text(x, y, line, size, font); y -= lead
    return y

def items(y, values):
    for i, value in enumerate(values, 1):
        text(48, y, f'{i}.')
        y = wrap(62, y, value) - 2
    return y

def header(page):
    logo = BASE.parent / 'W03' / 'msu-header.png'
    c.drawImage(str(logo), 42, 738, width=150, height=50, preserveAspectRatio=True, mask='auto')
    c.setFillColor(MAROON); c.setFont('Helvetica', 10)
    c.drawRightString(570, 764, 'CMPS 1023  /  The Digital Culture')
    c.setFillColor(INK); c.setFont('Helvetica', 8)
    c.drawRightString(570, 748, 'SOCIAL MEDIA  •  WEEK 9')
    c.setStrokeColor(MAROON); c.setLineWidth(1.5); c.line(42, 725, 570, 725)
    c.setFont('Helvetica', 8); c.setFillColor(colors.HexColor('#596273')); c.drawRightString(570, 25, str(page))

def heading(y, value, points=None):
    text(48, y, value, 15, 'Helvetica', MAROON)
    if points:
        c.setFont('Helvetica', 10); c.drawRightString(564, y, f'{points} points')
    c.setStrokeColor(GOLD); c.setLineWidth(1); c.line(48, y-8, 564, y-8)
    return y - 25

def phone():
    c.setFillColor(INK); c.roundRect(512, 646, 40, 70, 6, fill=1, stroke=0)
    c.setFillColor(colors.white); c.rect(516, 654, 32, 54, fill=1, stroke=0)
    for y, color in ((692, GOLD), (675, MAROON), (658, GOLD)):
        c.setFillColor(color); c.rect(519, y, 11, 12, fill=1, stroke=0)
        c.setFillColor(colors.HexColor('#C9CDD5')); c.rect(533, y+7, 12, 2.5, fill=1, stroke=0); c.rect(533, y+2, 8, 2.5, fill=1, stroke=0)

# ---------- page 1
header(1); phone()
text(42,685,'Social Media Assignment',25)
text(42,664,'WHO PICKED THAT POST, AND IS IT TRUE?',10,'Helvetica',MAROON)
y = heading(628,'The challenge')
y = wrap(48,y,'Look closely at a feed, check one post, and make some rules of your own. Go through the Social Media slides first. Everything you need is in there.')
y = wrap(48,y-4,"You don't need an account, and you don't have to post anything. If you don't use social media, use the front page of YouTube or a store's website.")

y = heading(y-14,'Part 1: Count a feed',25)
y = items(y,[
    'Look at the first 20 posts. Put each one in just one group: an ad or someone selling something, someone you know, someone else you chose to follow, or something the app picked for you.',
    'Make a small table with the number in each group. The numbers should add up to 20.',
    'In two or three sentences: what does the app think you like, and what did you do that might have taught it that? Is it right? If it isn\'t your account, who does the page seem to be made for, and how can you tell?'])

y = heading(y-12,'Part 2: Check a post',45)
y = items(y,[
    'Find a public post that says something is a fact. Say what it claims, and give the link. Any topic is fine if it\'s class appropriate. Don\'t use the freezer post from the slides.',
    'Use all four SIFT moves: Stop, Investigate, Find, and Trace. Write one or two sentences for each, about what you did and what you found.',
    'Give links to at least two other sources that you looked at. If you can\'t find two, say where you searched.',
    'Decide: true, false, or can\'t tell. Say why. "Can\'t tell" can earn full points.'])

y = heading(y-12,'Part 3: Make your own rules',25)
y = items(y,[
    'Write three rules for yourself: one about time, one about what you post, and one about what you share. Give a reason for each, using something from the lesson.',
    'Follow one of them for two days. In two or three sentences, say what happened. If you broke it, say so. You won\'t lose points for that.'])
print('page 1 ends at', y); assert y > 35
c.showPage()

# ---------- page 2
header(2)
text(42,684,'Example, turning it in, and grading',23)
text(42,663,'SOCIAL MEDIA ASSIGNMENT  /  SPRING 2027',10,'Helvetica',MAROON)
y = heading(628,'What a good answer looks like')
y = wrap(48,y,'This is one move, Find, for the freezer post in the slides.')
c.setFillColor(colors.HexColor('#F4F1F2')); c.roundRect(48,y-70,516,78,4,fill=1,stroke=0)
text(60,y-9,'Not enough',10,'Helvetica-Bold',MAROON); wrap(140,y-9,'"I looked it up and it was fake."',10,width=412)
text(60,y-31,'Good',10,'Helvetica-Bold',MAROON)
wrap(140,y-31,'"I searched for \'phone battery freezer.\' Apple\'s support page says that cold can make a battery run out sooner, which is the opposite of what the post says. https://support.apple.com/118431"',10,width=412,lead=14)
y = heading(y-102,'Turning it in')
for value in ('Put your name, the course, and the date at the top. Label the three parts. It should be about one or two pages.',
              'Use your own words. If you copy someone\'s exact words, put them in quotation marks and give the link.',
              'Protect people\'s privacy. Leave out anything about your own feed that you\'d rather not share. Don\'t include a friend\'s post, or anything from a private account.',
              'Save it as a Word document or a PDF, and submit it as directed in D2L. The due date is in D2L. Late work loses 5 points a day, and isn\'t accepted more than one week late.'):
    text(48,y,'•'); y = wrap(62,y,value) - 2
y = heading(y-14,'Grading rubric')
rows = [('Part 1: Counts 20 posts in a table that adds up',15),
        ('Part 1: Explains what the app thinks you like (or who the page is for), and why',10),
        ('Part 2: Uses all four moves on the post, and says what each one found (5 each)',20),
        ('Part 2: Links to the post and two other sources, or says where you searched',15),
        ('Part 2: Decides true, false, or can\'t tell, with a reason that fits what you found',10),
        ('Part 3: Gives three rules, each with a reason from the lesson (5 each)',15),
        ('Part 3: Says what happened when you tried one for two days',10),
        ('Is labeled, complete, and easy to read',5)]
assert sum(p for _, p in rows) == 100
x=48; top=y+10; width=516; rh=24
c.setFillColor(MAROON); c.rect(x,top-rh,width,rh,fill=1,stroke=0)
text(x+10,top-16,'Requirement',10,'Helvetica-Bold',colors.white); c.drawRightString(554,top-16,'Points')
for i,(label,points) in enumerate(rows):
    yy=top-rh*(i+2); c.setFillColor(colors.HexColor('#F7F3F4') if i%2==0 else colors.white); c.rect(x,yy,width,rh,fill=1,stroke=0)
    text(x+10,yy+8,label,9.5); c.setFont('Helvetica',10); c.drawRightString(554,yy+8,str(points))
yy=top-rh*(len(rows)+2); c.setFillColor(colors.HexColor('#EEE7EA')); c.rect(x,yy,width,rh,fill=1,stroke=0)
text(x+10,yy+8,'Total',10,'Helvetica-Bold'); c.drawRightString(554,yy+8,'100')
print('page 2 ends at', yy); assert yy > 35
c.save()

# Add the accessibility tags. Needs: pip install pikepdf pdfplumber
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from tag_pdfs import tag
tag(OUT)
