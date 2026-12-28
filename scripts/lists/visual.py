"""Parâmetros editoriais e moldura das listas."""

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle

VERDE = "#16583f"
TINTA = "#202923"
CINZA = "#57625b"
LINHA = HexColor("#d6dcd5")
MARGEM = 48
LARGURA = A4[0] - 2 * MARGEM


def estilo(fonte, corpo, cor=TINTA, **opcoes):
    return ParagraphStyle(fonte, fontName=fonte, fontSize=corpo, leading=corpo * 1.3,
                          textColor=HexColor(cor), **opcoes)


TITULO = estilo("Times-Bold", 27)
SECAO = estilo("Times-Bold", 18, VERDE, spaceBefore=14, spaceAfter=6, keepWithNext=True)
ITEM = estilo("Helvetica-Bold", 12)
TEXTO = estilo("Helvetica", 11)
NOTA = estilo("Helvetica", 11, CINZA)
LINK = estilo("Helvetica", 11, VERDE, alignment=2)


def pagina(canvas, doc):
    canvas.saveState()
    direita = A4[0] - MARGEM
    canvas.setFillColor(HexColor(VERDE))
    canvas.setFont("Times-Bold", 17)
    canvas.drawString(MARGEM, A4[1] - 48, "Vestibular Livre")
    canvas.setFont("Helvetica", 10)
    canvas.drawRightString(direita, A4[1] - 47, doc.site)
    canvas.setStrokeColor(HexColor(VERDE))
    canvas.line(MARGEM, A4[1] - 59, direita, A4[1] - 59)
    canvas.setStrokeColor(LINHA)
    canvas.line(MARGEM, 48, direita, 48)
    canvas.setFillColor(HexColor(CINZA))
    canvas.drawString(MARGEM, 30, "Vestibular Livre")
    canvas.drawCentredString(A4[0] / 2, 30, doc.site)
    canvas.drawRightString(direita, 30, str(doc.page))
    canvas.restoreState()
