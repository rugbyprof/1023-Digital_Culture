from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib import colors

BASE = Path(__file__).resolve().parent
OUT = BASE / '1023_Program_2_Spring_27.pdf'
MAROON = colors.HexColor('#89002D')
GOLD = colors.HexColor('#ECA31C')
INK = colors.HexColor('#222430')
c = canvas.Canvas(str(OUT), pagesize=(612, 792))
c.setTitle('CMPS 1023 Program 2 - Spring 2027')

def text(x, y, value, size=10.5, font='Helvetica', color=INK):
    c.setFillColor(color); c.setFont(font, size); c.drawString(x, y, value)

def header(page):
    logo = BASE.parent / 'W03' / 'msu-header.png'
    c.drawImage(str(logo), 42, 738, width=150, height=50, preserveAspectRatio=True, mask='auto')
    c.setFillColor(MAROON); c.setFont('Helvetica', 10)
    c.drawRightString(570, 764, 'CMPS 1023  /  The Digital Culture')
    c.setFillColor(INK); c.setFont('Helvetica', 8)
    c.drawRightString(570, 748, 'PYTHON PROGRAMMING  •  WEEK 4')
    c.setStrokeColor(MAROON); c.setLineWidth(1.5); c.line(42, 725, 570, 725)
    c.setFont('Helvetica', 8); c.setFillColor(colors.HexColor('#596273')); c.drawRightString(570, 25, str(page))

def heading(y, value):
    text(48, y, value, 15, 'Helvetica', MAROON)
    c.setStrokeColor(GOLD); c.setLineWidth(1); c.line(48, y-8, 564, y-8)

def snake():
    c.setLineWidth(15); c.setLineCap(1)
    c.setStrokeColor(colors.HexColor('#3776AB'))
    p=c.beginPath(); p.moveTo(495,677); p.curveTo(474,677,474,702,494,702); p.lineTo(524,702); p.curveTo(541,702,541,681,526,681); p.lineTo(505,681); c.drawPath(p)
    c.setStrokeColor(colors.HexColor('#F3C63D'))
    p=c.beginPath(); p.moveTo(526,674); p.curveTo(547,674,547,649,527,649); p.lineTo(497,649); p.curveTo(480,649,480,670,495,670); p.lineTo(516,670); c.drawPath(p)
    c.setFillColor(colors.white); c.circle(489,700,2,fill=1,stroke=0); c.circle(532,651,2,fill=1,stroke=0)

header(1); snake()
text(42,685,'Program 2',25)
text(42,664,'BUILD A RECOMMENDER',10,'Helvetica',MAROON)
heading(628,'The challenge')
text(48,602,'Write a Python program that asks two questions, offers choices for each,')
text(48,586,'and recommends something based on both answers. Choose your own topic,')
text(48,570,'such as a restaurant, movie, or vacation destination.')
heading(539,'Example run')
c.setFillColor(colors.HexColor('#F4F1F2')); c.roundRect(48,431,516,84,4,fill=1,stroke=0)
text(60,495,'Vacation type (mountain, beach, city): beach',10,'Courier')
text(60,478,'Budget (cheap, moderate, expensive): cheap',10,'Courier')
text(60,455,'For a cheap beach vacation, I recommend',10,'Courier')
text(60,439,'driving to Corpus Christi.',10,'Courier')
heading(400,'Build and test')
text(48,376,'1. Ask two questions. Show at least three answer options for each question.')
text(48,358,'2. Store each answer in an appropriate data type, such as a string.')
text(48,340,'3. Provide at least nine logical recommendations: one for each of the')
text(61,324,'nine combinations of three choices for each question.')
text(48,306,'4. Use conditionals with logical operators or nested conditionals to choose')
text(61,290,'the recommendation from both answers. Clearly display the result.')
text(48,272,'5. Test all nine combinations. Check that each produces the intended result.')
heading(240,'Documentation and submission')
text(48,216,'Include a heading comment with your name, course, and a short description.')
text(48,200,'Add at least two comments explaining your code, and use proper indentation.')
text(48,178,'Save your Python source as a .py file and submit it as directed in D2L.')
text(48,162,"The due date is in D2L. Late work loses 5 points a day, and isn't accepted more than one week late.")
c.showPage()
header(2)
text(42,684,'Resources and grading',23)
text(42,663,'PROGRAM 2  /  SPRING 2027',10,'Helvetica',MAROON)
heading(625,'Try an online Python editor')
text(48,600,'Choose an editor, write your program, and select Run. Save a copy of your')
text(48,584,'code as a .py file before leaving the page; browser work may not persist.')
links=[('Programiz','https://www.programiz.com/python-programming/online-compiler/'),('OnlineGDB','https://www.onlinegdb.com/online_python_compiler'),('Online Python','https://www.online-python.com/')]
y=556
for name,url in links:
    text(48,y,name,11,'Helvetica-Bold',MAROON); text(160,y,url,9,'Helvetica',MAROON)
    c.linkURL(url,(48,y-3,564,y+12),relative=0); y-=25
heading(458,'Grading rubric')
rows=[('Prompts for two inputs with three options each; stores them appropriately',20),('Provides nine logical recommendation options',20),('Uses conditionals properly to choose the output',20),('Uses logical operators or nesting properly to choose the output',20),('Includes the required program documentation',20)]
x=48; top=437; width=516; rh=30
c.setFillColor(MAROON); c.rect(x,top-rh,width,rh,fill=1,stroke=0)
text(x+10,top-20,'Requirement',10,'Helvetica-Bold',colors.white); text(512,top-20,'Points',10,'Helvetica-Bold',colors.white)
for i,(label,points) in enumerate(rows):
    yy=top-rh*(i+2); c.setFillColor(colors.HexColor('#F7F3F4') if i%2==0 else colors.white); c.rect(x,yy,width,rh,fill=1,stroke=0)
    text(x+10,yy+10,label,9.5); c.setFillColor(INK); c.setFont('Helvetica',10); c.drawRightString(550,yy+10,str(points))
yy=top-rh*(len(rows)+2); c.setFillColor(colors.HexColor('#EEE7EA')); c.rect(x,yy,width,rh,fill=1,stroke=0)
text(x+10,yy+10,'Total',10,'Helvetica-Bold'); c.setFont('Helvetica-Bold',10); c.drawRightString(550,yy+10,'100')
c.save()

# Add the accessibility tags. Needs: pip install pikepdf pdfplumber
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from tag_pdfs import tag
tag(OUT)
