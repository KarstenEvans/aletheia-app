"""Rebuild original executor pages/PDFs from executor-content.json. No network."""
from pathlib import Path
import json
from html import escape
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / 'executor-content.json').read_text())
GREEN, INK, MUTED = map(HexColor, ['#17634e', '#173c35', '#50665f'])
W, H = A4
FONT_DIR = Path('/usr/share/fonts/truetype/liberation')
pdfmetrics.registerFont(TTFont('AletheiaSans', str(FONT_DIR/'LiberationSans-Regular.ttf')))
pdfmetrics.registerFont(TTFont('AletheiaSans-Bold', str(FONT_DIR/'LiberationSans-Bold.ttf')))
pdfmetrics.registerFontFamily('AletheiaSans', normal='AletheiaSans', bold='AletheiaSans-Bold')
STYLE = ParagraphStyle('body', fontName='AletheiaSans', fontSize=12, leading=17, textColor=INK)


def paragraph(c, text, x, y, width=W-96, style=STYLE):
    p = Paragraph(escape(text).replace('\n', '<br/>'), style)
    _, height = p.wrap(width, H)
    if y-height < 60:
        raise ValueError('Page overflow: ' + text[:70])
    p.drawOn(c, x, y-height)
    return y-height-12


def page(c, title, number, subtitle='England and Wales | Aletheia | 6 December 2026'):
    c.setFillColor(GREEN); c.rect(0, H-16, W, 16, fill=1, stroke=0)
    c.setFont('AletheiaSans-Bold', 10); c.drawString(48, H-46, 'ALETHEIA - MAKE A WILL & FAMILY HANDOVER')
    title_style = ParagraphStyle('title', parent=STYLE, fontName='AletheiaSans-Bold', fontSize=23, leading=28)
    y = paragraph(c, title, 48, H-70, style=title_style)
    c.setFont('AletheiaSans', 9); c.setFillColor(MUTED); c.drawString(48, 32, subtitle)
    c.drawRightString(W-48, 32, str(number))
    return y-7


def executor_pdf():
    path = ROOT / 'aletheia-executor-guide.pdf'
    c = canvas.Canvas(str(path), pagesize=A4)
    c.setTitle('Aletheia Executor Guide and Notification Letters')
    c.setAuthor('Aletheia')
    number = 0
    for section in DATA['sections']:
        number += 1; y = page(c, section['title'], number)
        c.bookmarkPage('section_'+section['id']); c.addOutlineEntry(section['title'], 'section_'+section['id'], level=0)
        y = paragraph(c, section['intro'], 48, y)
        for i, item in enumerate(section['items'], 1):
            y = paragraph(c, str(i)+'. '+item, 48, y)
        c.showPage()
    # One purpose per page keeps the original letter readable and gives room for notes.
    for i, letter in enumerate(DATA['letters'], 1):
        number += 1; y = page(c, 'Letter '+str(i)+': '+letter['title'], number)
        c.bookmarkPage('letter_'+str(i)); c.addOutlineEntry('Letter '+str(i)+': '+letter['title'], 'letter_'+str(i), level=0)
        y = paragraph(c, 'Replace the brackets, check your role and use the organisation\'s official secure route. This is a starting point for your own message.', 48, y)
        y = paragraph(c, letter['text'], 48, y)
        c.showPage()
    number += 1; y = page(c, 'Useful official links', number)
    small = ParagraphStyle('small', parent=STYLE, fontSize=10, leading=14)
    for label, url in DATA['sources']:
        p = Paragraph('<b>'+escape(label)+'</b><br/><link href="'+escape(url)+'" color="#17634e">'+escape(url)+'</link>', small)
        _, height = p.wrap(W-96,H)
        if y-height<65:
            c.showPage(); number+=1; y=page(c,'Useful links - continued',number)
        p.drawOn(c,48,y-height); y-=height+5
    note_style = ParagraphStyle('guidance', parent=STYLE, fontSize=10.5, leading=14, textColor=MUTED)
    _, note_height = Paragraph(escape(DATA['guidance_note']), note_style).wrap(W-96, H)
    if y-10-note_height < 60:
        c.showPage(); number += 1; y = page(c, 'A final note', number)
    paragraph(c, DATA['guidance_note'], 48, y-10, style=note_style)
    c.showPage(); c.save()


def packet_pdf():
    c = canvas.Canvas(str(ROOT/'aletheia-family-handover-packet.pdf'), pagesize=A4)
    c.setTitle('Aletheia Family Handover - Ten Fillable Sheets')
    c.setAuthor('Aletheia')
    for page_no, (title, intro, fields) in enumerate(DATA['sheets'], 1):
        y = page(c, str(page_no)+'. '+title, page_no, 'PRIVATE WHEN COMPLETED | Unencrypted | Separate from your will')
        y = paragraph(c, intro, 48, y)
        for field_no, label in enumerate(fields, 1):
            c.setFillColor(INK); c.setFont('AletheiaSans-Bold', 11)
            c.drawString(48, y, label)
            y -= 57
            c.acroForm.textfield(name=f'sheet_{page_no}_field_{field_no}', tooltip=label,
                x=48, y=y, width=W-96, height=46, fontName='Helvetica', fontSize=12,
                textColor=INK, borderColor=HexColor('#8aa99a'), fillColor=white,
                borderWidth=0.7, fieldFlags='multiline', forceBorder=True,
                maxlen=600, value='')
            y -= 26
        if y < 55: raise ValueError('Packet layout overflow')
        if page_no == len(DATA['sheets']):
            note_style = ParagraphStyle('packet-guidance', parent=STYLE, fontSize=10.5, leading=14, textColor=MUTED)
            paragraph(c, DATA['guidance_note'], 48, y-10, style=note_style)
        c.showPage()
    c.save()


def html_page():
    header = '''<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Executor guide: what to do after a death | Aletheia</title><meta name="description" content="A practical free executor guide for England and Wales, with bank access, household bills, probate steps, a calendar and twelve notification letters."><link rel="stylesheet" href="family-pages.css"><meta name="referrer" content="no-referrer"></head><body><a class="skip" href="#content">Skip to the guide</a><main id="content"><header class="topbar"><a href="aletheia-make-a-will.htm">← Make a Will &amp; Family Handover</a><details class="menu"><summary>Menu</summary><nav><a href="aletheia-make-a-will-handover.htm">My family folder</a><a href="aletheia-make-a-will-rsc.htm">Resources &amp; downloads</a><a href="#letters">Notification letters</a><a href="#calendar">Dates and work plan</a></nav></details></header><p class="eyebrow">England and Wales · Free</p><h1>Helping as an executor</h1><p class="lead">What to do first, how to find the information, and how to keep the work manageable.</p><div class="actions"><a class="button primary" href="aletheia-executor-guide.pdf" download>Download guide &amp; letters (PDF)</a><a class="button" href="aletheia-family-handover-packet.pdf" download>Ten blank fillable sheets (PDF)</a><button type="button" id="printGuide">Print this guide</button></div><p class="quiet">Start with the first section. You can use professional help for the parts you need. This guide does not appoint you as executor or submit an application.</p><nav aria-label="On this page"><p>'''
    header += ' · '.join('<a href="#'+s['id']+'">'+escape(s['title'].split(':')[0])+'</a>' for s in DATA['sections'])+'</p></nav>'
    body = ''
    for s in DATA['sections']:
        body += '<article id="'+s['id']+'"><h2>'+escape(s['title'])+'</h2><p>'+escape(s['intro'])+'</p><ol>'
        body += ''.join('<li>'+escape(item)+'</li>' for item in s['items'])+'</ol></article>'
    body += '''<section id="calendar" class="panel"><h2>Dates and a manageable work plan</h2><p>Use the separate dates below. They start different clocks. Confirm actual due dates with the relevant service; a coroner case or other exception may change the route.</p><div class="grid"><div><label for="deathDate">Date of death</label><input type="date" id="deathDate"><p id="ihtResult" class="date-result" role="status"></p></div><div><label for="examinerDate">Medical-examiner confirmation to register</label><input type="date" id="examinerDate"><p id="registrationResult" class="date-result" role="status"></p></div><div><label for="referenceDate">Tell Us Once reference issue date</label><input type="date" id="referenceDate"><p id="referenceResult" class="date-result" role="status"></p></div></div><p>IHT payment applies only when tax is due. It is not a deadline to finish the estate. If an IHT400 is required, check its separate filing deadline and the probate sequence.</p><h3>Your next steps</h3>'''
    for s in DATA['sections']:
        body += '<p class="task"><input type="checkbox" id="task_'+s['id']+'"><label for="task_'+s['id']+'">'+escape(s['title'])+'</label></p>'
    body += '''<button id="saveWorkPlan" type="button" class="primary">Save work plan</button><p id="workStatus" role="status">Dates and ticks stay on this page until you save. Open the downloaded work plan in My family folder to keep working on it.</p></section><section id="letters" class="panel"><h2>Notification letters</h2><p>Choose the organisation, copy the starting letter and replace the brackets. State your role accurately. Use its official bereavement team and secure document route. The app sends nothing.</p><p><a href="aletheia-executor-notification-letters.md" download>Download all twelve letters</a></p>'''
    for i,l in enumerate(DATA['letters'],1):
        body += '<details class="reading"><summary>'+str(i)+'. '+escape(l['title'])+'</summary><pre id="letter_'+str(i)+'">'+escape(l['text'])+'</pre><button type="button" data-copy-letter="letter_'+str(i)+'">Copy this letter</button></details>'
    body += '<p id="letterStatus" role="status"></p></section><details class="reading"><summary>Official help and useful links</summary><ul>'
    body += ''.join('<li><a target="_blank" rel="noopener noreferrer" href="'+escape(url)+'">'+escape(label)+'</a></li>' for label,url in DATA['sources'])+'</ul></details>'
    body += '<p class="muted">'+escape(DATA['guidance_note'])+'</p>'
    body += '''<footer><nav><a href="aletheia-make-a-will.htm">Make a Will</a><a href="aletheia-make-a-will-handover.htm">My family folder</a><a href="aletheia-make-a-will-rsc.htm">Resources &amp; downloads</a></nav><p>Practical guidance for England and Wales, reviewed 6 December 2026. Individual circumstances and provider rules vary. For Scotland or Northern Ireland, start with the jurisdiction-specific links in Resources.</p></footer></main><script src="family-folder.js"></script><script src="executor-guide.js"></script></body></html>'''
    (ROOT/'aletheia-make-a-will-executor.htm').write_text(header+body)
    md = '# Executor guide\n\nEngland and Wales. Reviewed 6 December 2026.\n\n'
    for s in DATA['sections']: md+='## '+s['title']+'\n\n'+s['intro']+'\n\n'+'\n'.join(str(i)+'. '+v for i,v in enumerate(s['items'],1))+'\n\n'
    md+='## Official help\n\n'+'\n'.join('- ['+label+']('+url+')' for label,url in DATA['sources'])+'\n'
    md += '\n## A final note\n\n'+DATA['guidance_note']+'\n'
    (ROOT/'aletheia-executor-guide.md').write_text(md)
    letters = '# Executor notification letters\n\nTwelve original starting points. Replace brackets, state your role accurately, and use each organisation\'s official secure route. Nothing is sent automatically.\n\n'
    letters += '\n\n'.join('## '+str(i)+'. '+letter['title']+'\n\n'+letter['text'] for i,letter in enumerate(DATA['letters'],1))+'\n'
    (ROOT/'aletheia-executor-notification-letters.md').write_text(letters)


if __name__ == '__main__':
    html_page(); executor_pdf(); packet_pdf()
    print('Rebuilt executor HTML/Markdown, executor PDF and ten-sheet fillable PDF.')
