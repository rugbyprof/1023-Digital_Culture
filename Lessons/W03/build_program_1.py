from reportlab.pdfgen import canvas
from reportlab.lib import colors
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase.pdfmetrics import stringWidth
from pathlib import Path

BASE = Path(__file__).resolve().parent
OUT = BASE / '1023_Program_1_Spring_27.pdf'
MAROON = colors.HexColor('#89002D')
GOLD = colors.HexColor('#ECA31C')
INK = colors.HexColor('#222430')
c = canvas.Canvas(str(OUT), pagesize=(612, 792))
c.setTitle('CMPS 1023 Program 1 - Spring 2027')

def header(page):
    c.drawImage(str(BASE / 'msu-header.png'), 42, 738, width=150, height=50, preserveAspectRatio=True, mask='auto')
    c.setFillColor(MAROON); c.setFont('Helvetica', 10)
    c.drawRightString(570, 764, 'CMPS 1023  /  The Digital Culture')
    c.setFillColor(INK); c.setFont('Helvetica', 8)
    c.drawRightString(570, 748, 'PYTHON PROGRAMMING  •  WEEK 3')
    c.setStrokeColor(MAROON); c.setLineWidth(1.5); c.line(42, 725, 570, 725)
    c.setFont('Helvetica', 8); c.setFillColor(colors.HexColor('#596273')); c.drawRightString(570, 25, str(page))

def text(x, y, s, size=10.5, font='Helvetica', color=INK):
    c.setFillColor(color); c.setFont(font, size); c.drawString(x, y, s)

def heading(y, s):
    text(48,y,s,15,'Helvetica',MAROON); c.setStrokeColor(GOLD); c.setLineWidth(1); c.line(48,y-8,564,y-8)

def snake():
    # A compact two-tone snake emblem, drawn as vector paths.
    c.setLineWidth(15); c.setLineCap(1)
    c.setStrokeColor(colors.HexColor('#3776AB'))
    p=c.beginPath(); p.moveTo(495,677); p.curveTo(474,677,474,702,494,702); p.lineTo(524,702); p.curveTo(541,702,541,681,526,681); p.lineTo(505,681); c.drawPath(p)
    c.setStrokeColor(colors.HexColor('#F3C63D'))
    p=c.beginPath(); p.moveTo(526,674); p.curveTo(547,674,547,649,527,649); p.lineTo(497,649); p.curveTo(480,649,480,670,495,670); p.lineTo(516,670); c.drawPath(p)
    c.setFillColor(colors.white); c.circle(489,700,2,fill=1,stroke=0); c.circle(532,651,2,fill=1,stroke=0)

header(1); snake()
text(42,685,'Program 1',25)
text(42,664,'PLAN A RIDE-SHARE TRIP',10,'Helvetica',MAROON)
heading(628,'The challenge')
text(48,602,'Write a Python program that plans rides for a group. Each car holds up to')
text(48,586,'four passengers. Ask for the number of passengers, then calculate and display:')
text(60,563,'•  the number of completely full cars; and')
text(60,547,'•  the number of passengers in one additional car, if anyone remains.')
heading(515,'Example run')
c.setFillColor(colors.HexColor('#F4F1F2')); c.roundRect(48,423,516,69,4,fill=1,stroke=0)
text(60,473,'How many passengers need a ride? 14',10,'Courier')
text(60,456,'For 14 passengers you will need 3 full cars.',10,'Courier')
text(60,439,'2 people will ride in the extra car.',10,'Courier')
text(48,405,'Why? 3 full cars carry 12 people; the remaining 2 need one extra car.',10)
heading(374,'Build and test')
text(48,350,'1. Read the passenger count as a whole number. Assume it is not negative.')
text(48,332,'2. Use integer division (//) to find full cars and remainder (%) for extra riders.')
text(48,314,'3. Label both results clearly. When the remainder is 0, report 0 extra riders.')
text(48,296,'4. Test at least 0, 4, 5, and 14 passengers to check both cases.')
heading(261,'Documentation and submission')
text(48,237,'Include a heading comment with your name, course, and a short description.')
text(48,221,'Add at least two comments explaining your code, and use proper indentation.')
text(48,199,'Save your Python source as a .py file and submit it as directed in D2L.')
text(48,183,"The due date is in D2L. Late work loses 5 points a day, and isn't accepted more than one week late.")
c.showPage()
header(2)
text(42,684,'Resources and grading',23)
text(42,663,'PROGRAM 1  /  SPRING 2027',10,'Helvetica',MAROON)
heading(625,'Try an online Python editor')
text(48,600,'Choose an editor, write your program, and select Run. Save a copy of your')
text(48,584,'code as a .py file before leaving the page; browser work may not persist.')
links=[('Programiz','https://www.programiz.com/python-programming/online-compiler/'),('OnlineGDB','https://www.onlinegdb.com/online_python_compiler'),('Online Python','https://www.online-python.com/')]
y=556
for name,url in links:
    text(48,y,name,11,'Helvetica-Bold',MAROON); text(160,y,url,9,'Helvetica',MAROON)
    c.linkURL(url,(48,y-3,564,y+12),relative=0); y-=25
heading(458,'Grading rubric')
rows=[('Prompts for input and stores it with the appropriate data type',15),('Calculates the correct number of full cars',25),('Calculates the correct number of remaining passengers',25),('Prints the number of full cars with a label',15),('Prints the number of remaining passengers with a label',15),('Includes the required program documentation',5)]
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
