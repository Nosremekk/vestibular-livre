"""Material original de demonstração. Executar com PYTHONPATH=. python tests/demonstrar.py."""

import hashlib
import json
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory

from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from scripts.lists.lote import integral


def criar(pasta, nome, indice):
    arquivo = pasta / "origem.pdf"
    c = Canvas(str(arquivo), pagesize=A4, invariant=1)
    c.setFont("Helvetica", 14)
    c.drawString(48, 766, "Qual é a área do quadrado de lado 3 cm?" if indice == 1
                 else "Qual é a área do quadrado de lado 4 cm?")
    c.setFont("Times-Italic", 17)
    c.drawString(48, 718, "A(x) = x²")
    c.setFillColorRGB(.84, .91, .87)
    c.rect(320, 612, 110, 110, fill=1)
    c.setFillColorRGB(.08, .25, .2)
    c.drawString(366, 591, "x")
    c.grid([48, 108, 168, 228], [675, 645, 615])
    for i, v in enumerate(["x", "3", "4", "A", "9", "16"]):
        c.drawCentredString(78 + 60 * (i % 3), 655 - 30 * (i // 3), v)
    c.showPage()
    c.line(80, 712, 80, 566)
    c.line(80, 566, 308, 566)
    c.drawString(54, 710, "A")
    c.drawString(315, 561, "x")
    c.setFillColorRGB(.08, .34, .24)
    for x in range(5):
        c.circle(80 + 52*x, 566 + 8*x*x, 3, stroke=0, fill=1)
        c.drawCentredString(80 + 52*x, 548, str(x))
        if x:
            c.drawRightString(70, 562 + 8*x*x, str(x*x))
    c.drawString(48, 497, "A) 6 cm²          B) 9 cm²          C) 16 cm²")
    c.save()
    sha = hashlib.sha256(arquivo.read_bytes()).hexdigest()
    arquivo.replace(pasta / (sha + ".pdf"))
    chave = "modelo-" + str(indice)
    (pasta / chave).mkdir()
    partes = [("enunciado", 1, [42, 54, 490, 90]), ("formula", 1, [42, 100, 255, 135]),
              ("tabela", 1, [42, 155, 255, 240]), ("imagem", 1, [310, 110, 452, 259]),
              ("grafico", 2, [42, 115, 345, 310]), ("alternativas", 2, [42, 326, 430, 360])]
    direitos = dict(reproducao="autorizada", fundamento="Criação própria", canais=["local"], ate="2099-01-01")
    ficha = dict(questao=chave, sha256=sha, revisao="aprovada", integra=True, **direitos,
                 elementos=[dict(tipo=t, pagina=p, regiao=r, credito="Arte própria do Vestibular Livre",
                                 **direitos) for t, p, r in partes])
    (pasta / chave / "manifesto.json").write_text(json.dumps(ficha))
    return dict(id=chave, nome=nome, paginas=[1, 2], assunto="Área do quadrado",
                caderno="Demonstração", sha256=sha, url="", chave="", resposta="BC"[indice-1])


if __name__ == "__main__":
    with TemporaryDirectory() as tmp:
        pasta = Path(tmp)
        itens = [criar(pasta, "Modelo A — Questão 7", 1), criar(pasta, "Modelo B — Questão 2", 2)]
        for n in [1, 2]:
            lista = dict(id="ensaio-" + str(n), titulo="Geometria plana", resumo="Exemplo próprio de teste",
                         site=json.loads(Path("data/projeto.json").read_text())["site"], questoes=itens[:n])
            shutil.copy(integral(lista, pasta, pasta, pasta), "docs/reports")
