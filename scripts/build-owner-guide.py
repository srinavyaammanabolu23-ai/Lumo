"""Build the dated owner handover from its editable Markdown source."""
from pathlib import Path
from html import escape
import re
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs" / "OWNER_LAUNCH_GUIDE.md"
OUTPUT = ROOT / "output" / "pdf" / "LUMO_Owner_and_Launch_Guide.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
TEXT = SOURCE.read_text(encoding="utf-8")
date_match = re.search(r"\| (\d{1,2} \w+ \d{4}) \|", TEXT)
if not date_match:
    raise ValueError("The source must state its review date in the opening metadata.")
REVIEW_DATE = date_match[1]
INK = colors.HexColor("#25204A")
PURPLE = colors.HexColor("#6650AC")
styles = {
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=23, leading=29, textColor=INK, spaceAfter=16),
    "heading": ParagraphStyle("heading", fontName="Helvetica-Bold", fontSize=12, leading=16, textColor=PURPLE, spaceBefore=12, spaceAfter=7, keepWithNext=True),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=10, leading=13.6, textColor=INK, spaceAfter=8),
}

def chrome(canvas, doc):
    width, height = A4
    canvas.saveState()
    canvas.setFillColor(colors.HexColor("#F1EDFC"))
    canvas.rect(0, height - 45, width, 45, fill=1, stroke=0)
    canvas.setFillColor(PURPLE)
    canvas.setFont("Helvetica-Bold", 10)
    canvas.drawString(48, height - 28, "LUMO  /  Owner handover")
    canvas.setFont("Helvetica", 8)
    canvas.drawRightString(width - 48, height - 28, REVIEW_DATE)
    canvas.setStrokeColor(colors.HexColor("#D9D0ED"))
    canvas.line(48, 43, width - 48, 43)
    canvas.setFillColor(PURPLE)
    canvas.drawString(48, 28, "Engineering status, launch plan and maintenance")
    canvas.drawRightString(width - 48, 28, str(doc.page))
    canvas.restoreState()

def body_markup(text):
    # Wrap sources as readable, clickable titles instead of long printed URLs.
    match = re.fullmatch(r"(.+?): (https://\S+)", text)
    if match:
        return f'<link href="{escape(match[2], quote=True)}" color="#6650AC">{escape(match[1])}</link>'
    return escape(text)

story = []
for block in TEXT.strip().split("\n\n"):
    block = block.replace("\n", " ").strip()
    if block.startswith("# "):
        if story:
            story.append(PageBreak())
        story.extend([Spacer(1, 8), Paragraph(escape(block[2:]), styles["title"])])
    elif block.startswith("## "):
        story.append(Paragraph(escape(block[3:]), styles["heading"]))
    else:
        story.append(Paragraph(body_markup(block), styles["body"]))

doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, rightMargin=48, leftMargin=48,
                       topMargin=65, bottomMargin=62,
                       title="LUMO: Owner and launch guide", author="LUMO",
                       subject="Verified preview status and production launch requirements")
doc.build(story, onFirstPage=chrome, onLaterPages=chrome)
print(OUTPUT)
