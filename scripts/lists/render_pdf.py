"""Modelo editorial A4. Os blocos de questão e de gabarito são independentes."""

import subprocess
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

from PIL.Image import DecompressionBombError
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, Frame, Image, KeepTogether, PageTemplate,
                                Paragraph, Spacer, Table, TableStyle)

from scripts.questions.extract import extrair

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


def link(url, texto):
    return f'<link href={quoteattr(url)} color="{VERDE}"><u>{escape(texto)}</u></link>'


def referencia(i, q):
    paginas = "p. " + "–".join(map(str, dict.fromkeys([q["paginas"][0], q["paginas"][-1]])))
    esquerda = [Paragraph(escape(q["nome"]), ITEM), Paragraph(escape(q["assunto"]), NOTA)]
    direita = [Paragraph(link(q["url"], "Abrir prova · " + paginas), LINK),
               Paragraph(escape(q["caderno"]), estilo("Helvetica", 10, CINZA, alignment=2))]
    linha = Table([[Paragraph(f"{i}.", estilo("Times-Bold", 15, VERDE)), esquerda, direita]],
                  colWidths=[38, LARGURA - 190, 152])
    linha.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 15), ("BOTTOMPADDING", (0, 0), (-1, -1), 15),
        ("LINEABOVE", (0, 0), (-1, -1), .5, LINHA),
    ]))
    return linha


def ilustracoes(recortes):
    blocos = []
    for dados, largura, altura, credito in recortes:
        escala = min(1, LARGURA / largura, (A4[1] - 260) / altura)
        if escala < .8:
            raise ValueError("Dividir a região em blocos legíveis e revisar")
        figura = Image(dados, width=largura * escala, height=altura * escala, hAlign="LEFT")
        nota = Paragraph(escape(credito), NOTA)
        if nota.wrap(LARGURA, A4[1])[1] + altura * escala > A4[1] - 235:
            raise ValueError("Rever tamanho da região e dos créditos")
        blocos.append(KeepTogether([figura, nota, Spacer(1, 10)]))
    return blocos


def gabarito(questoes, modo):
    if modo == "sem":
        return []
    respostas = [Paragraph(f'{i}.  ' + link(q["chave"], q["resposta"]), ITEM)
                 for i, q in enumerate(questoes, 1)]
    colunas = 8
    linhas = [respostas[i:i + colunas] for i in range(0, len(respostas), colunas)]
    tabela = Table(linhas, colWidths=[LARGURA / colunas] * colunas)
    tabela.setStyle(TableStyle([("LINEABOVE", (0, 0), (-1, -1), .5, LINHA),
                                ("TOPPADDING", (0, 0), (-1, -1), 7),
                                ("BOTTOMPADDING", (0, 0), (-1, -1), 7)]))
    blocos = [Paragraph("Gabarito", SECAO), tabela]
    if modo == "comentado":
        for i, q in enumerate(questoes, 1):
            if q.get("comentario"):
                blocos.extend([Spacer(1, 10), Paragraph(f'<b>{i}.</b> ' + escape(q["comentario"]), TEXTO)])
    return blocos


def renderizar(lista, saida: Path, respostas="simples", acervo=None, fontes=None):
    doc = BaseDocTemplate(str(saida), pagesize=A4, invariant=1, title=lista["titulo"],
                          author="Vestibular Livre", allowSplitting=True)
    doc.site = lista["site"] or ""
    quadro = Frame(MARGEM, 62, LARGURA, A4[1] - 138, leftPadding=0, rightPadding=0,
                   topPadding=0, bottomPadding=0)
    doc.addPageTemplates(PageTemplate(id="lista", frames=[quadro], onPage=pagina))
    questoes = lista["questoes"]
    total = len(questoes)
    rotulo = "questão" if total == 1 else "questões"
    blocos = [Paragraph(escape(lista["titulo"]), TITULO),
              Paragraph(escape(lista["resumo"]) + f" · {total} {rotulo}", NOTA), Spacer(1, 16)]
    relatorio = []
    for i, q in enumerate(questoes, 1):
        cabecalho = referencia(i, q)
        registro = {"id": q["id"], "numero": i, "modo": "referencial"}
        imagens = []
        if acervo is None:
            registro["motivo"] = "Modo referencial selecionado, sem licença integral presumida"
        else:
            try:
                imagens = ilustracoes(extrair(q, acervo, fontes))
                registro["modo"] = "integral"
            except (ValueError, KeyError, TypeError, OSError, AttributeError, OverflowError,
                    DecompressionBombError, subprocess.SubprocessError) as erro:
                registro["motivo"] = str(erro) if type(erro) is ValueError else "Rever manifesto e arquivo de origem"
        relatorio.append(registro)
        if imagens:
            cabecalho.keepWithNext = True
        blocos.extend([cabecalho, *imagens])
    blocos.extend(gabarito(questoes, respostas))
    doc.build(blocos)
    return relatorio
