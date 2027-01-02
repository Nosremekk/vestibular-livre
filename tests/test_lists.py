"""Testes locais da composição e da conferência dos PDFs de prática."""

import hashlib
import json
import re
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from pypdf import PdfReader
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen.canvas import Canvas

from scripts.lists.generate import RAIZ, anos, selecionar
from scripts.lists.render_pdf import MARGEM, renderizar
from scripts.questions.extract import extrair


def amostra(pasta):
    """Arte própria de teste, sem texto de questão ou de prova."""
    origem = pasta / "arte.pdf"
    c = Canvas(str(origem), pagesize=A4, invariant=1)
    c.setFont("Helvetica-Bold", 17)
    c.drawString(55, 745, "Relação entre um número e seu quadrado")
    c.setFont("Times-Italic", 24)
    c.drawString(55, 690, "y = x²")
    c.grid([55 + 75 * i for i in range(7)], [625, 595, 565])
    c.setFont("Helvetica", 14)
    for i, x in enumerate(["x", 0, 1, 2, 3, 4]):
        c.drawCentredString(92 + i * 75, 604, str(x))
        c.drawCentredString(92 + i * 75, 574, "y" if i == 0 else str(x * x))
    c.showPage()
    c.setStrokeColorRGB(.78, .83, .8)
    c.grid([85 + i * 100 for i in range(5)], [300 + i * 100 for i in range(5)])
    c.setFillColorRGB(.08, .34, .24)
    for i in range(5):
        c.drawCentredString(85 + i * 100, 278, str(i))
        c.drawRightString(70, 296 + i * 100, str(i * 4))
        c.circle(85 + i * 100, 300 + i * i * 25, 4, fill=1, stroke=0)
    c.drawString(501, 295, "x")
    c.drawString(82, 720, "y")
    c.drawString(55, 205, "Fim do ensaio de composição. Sem alternativas de prova.")
    c.save()

    sha = hashlib.sha256(origem.read_bytes()).hexdigest()
    origem.rename(pasta / (sha + ".pdf"))
    item = dict(id="teste-grafico", nome="Ensaio de impressão", paginas=[1, 2],
                assunto="Material próprio", caderno="Amostra gráfica", sha256=sha,
                url="https://github.com/Nosremekk/vestibular-livre")
    pasta_item = pasta / item["id"]
    pasta_item.mkdir()
    permissao = dict(reproducao="autorizada", fundamento="Arte própria do teste")
    blocos = [
        ("enunciado", 1, [48, 70, 535, 112]),
        ("formula", 1, [48, 120, 535, 165]),
        ("tabela", 1, [48, 208, 535, 286]),
        ("grafico", 2, [48, 100, 535, 580]),
        ("alternativas", 2, [48, 613, 535, 645]),
    ]
    ficha = dict(questao=item["id"], sha256=sha, integra=True, revisao="aprovada", **permissao,
                 elementos=[dict(tipo=t, pagina=p, regiao=r, credito="Teste de composição · " + t,
                                 **permissao) for t, p, r in blocos])
    arquivo = pasta_item / "manifesto.json"
    arquivo.write_text(json.dumps(ficha))
    return item, arquivo, ficha


class TestListas(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.pasta = Path(tmp.name)
        self.pdf = self.pasta / "teste.pdf"

    def conferir(self, lista, modo="simples"):
        renderizar(lista, self.pdf, modo)
        paginas = PdfReader(self.pdf).pages
        textos, links = [], []
        for numero, p in enumerate(paginas, 1):
            self.assertAlmostEqual(p.mediabox.width, A4[0], places=2)
            self.assertAlmostEqual(p.mediabox.height, A4[1], places=2)
            # O extrator pode unir linhas. Confira o número na posição real do rodapé.
            trechos, rodape = [], []

            def ler_trecho(texto, matriz, posicao, fonte, tamanho):
                x, y = matriz[4] + posicao[4], matriz[5] + posicao[5]
                if texto.strip():
                    trechos.append(texto.strip())
                    if y < MARGEM and x > A4[0] * .75:
                        rodape.append(texto.strip())

            p.extract_text(visitor_text=ler_trecho)
            self.assertEqual(rodape, [str(numero)])
            textos.append("\n".join(trechos))
            for anotacao in p.get("/Annots", []):
                a = anotacao.get_object()
                x, y, direita, topo = a["/Rect"]
                self.assertTrue(MARGEM - .01 <= x < direita <= A4[0] - MARGEM + .01)
                self.assertTrue(62 <= y < topo <= A4[1] - 76)
                links.append(a["/A"]["/URI"])
        itens = lista["questoes"]
        corpo, separador, final = "\n".join(textos).partition("Gabarito")
        self.assertEqual(re.findall(r"(\d+)\.\s+(ENEM \d+ — Questão \d+)", corpo),
                         [(str(i), q["nome"]) for i, q in enumerate(itens, 1)])
        self.assertEqual(bool(separador), modo != "sem")
        chaves = [] if modo == "sem" else itens
        self.assertEqual(re.findall(r"(\d+)\.\s*([A-E])\b", final),
                         [(str(i), q["resposta"]) for i, q in enumerate(chaves, 1)])
        self.assertEqual(links, [q["url"] for q in itens] + [q["chave"] for q in chaves])
        return len(paginas)

    def test_publicacoes(self):
        listas = selecionar({"predefinidas": True})
        self.assertTrue(listas)
        for lista in listas:
            with self.subTest(lista=lista["id"]):
                self.conferir(lista)
                publicado = RAIZ / "public/listas" / (lista["id"] + ".pdf")
                # A compressão pode variar entre plataformas. Compare conteúdo e destinos.
                def conteudo(pdf):
                    return [(p.extract_text(), [a.get_object()["/A"]["/URI"] for a in p["/Annots"]])
                            for p in PdfReader(pdf).pages]
                self.assertEqual(conteudo(self.pdf), conteudo(publicado))
                site = json.loads((RAIZ / "data/projeto.json").read_text())["site"]
                if site:
                    self.assertIn(site, PdfReader(publicado).pages[0].extract_text())

    def test_sorteio_completo(self):
        lista, = selecionar({"ordem": "aleatoria"})
        self.assertEqual(len({q["id"] for q in lista["questoes"]}), 820)
        self.assertGreater(self.conferir(lista, "comentado"), 2)

    def test_lista_mista_sem_repetir_vinculos_interdisciplinares(self):
        lista, = selecionar({
            "disciplinas": ["matematica", "fisica", "quimica", "biologia", "historia", "geografia", "filosofia", "sociologia"],
            "topicos": ["areas", "fisica-gases", "quimica-rendimento", "quimica-energia-nuclear",
                        "quimica-redox", "biologia-respiracao", "biologia-digestao", "historia-fontes", "historia-memoria",
                        "historia-cidadania-antiga", "filosofia-socrates", "historia-borracha", "geografia-politicas", "geografia-escala",
                        "sociologia-relativismo", "sociologia-automacao"],
            "secundarios": True,
        })
        ids = [item["id"] for item in lista["questoes"]]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(ids.count("enem-2022-regular-dia1-azul-80"), 1)
        self.assertEqual(ids.count("enem-2022-regular-dia1-azul-50"), 1)
        self.assertIn("enem-2022-regular-dia1-azul-78", ids)
        self.assertEqual(ids.count("enem-2026-regular-dia1-azul-49"), 1)
        self.assertEqual(ids.count("enem-2026-regular-dia1-azul-50"), 1)
        self.assertIn("enem-2022-regular-dia1-azul-61", ids)
        self.assertEqual(ids.count("enem-2025-regular-dia2-azul-125"), 1)
        self.assertEqual(ids.count("enem-2023-regular-dia2-azul-127"), 1)
        self.assertIn("enem-2024-regular-dia2-azul-107", ids)
        self.assertIn("enem-2026-regular-dia2-azul-136", ids)
        self.assertIn("enem-2023-regular-dia2-azul-93", ids)
        self.conferir(lista)

    def test_filtros(self):
        self.assertEqual(anos(["2022", "2024-2026", "2024"]), [2022, 2024, 2025, 2026])
        with self.assertRaises(ValueError):
            anos(["2025-2024"])
        with self.assertRaisesRegex(ValueError, "Nenhuma questão"):
            selecionar({"anos": [2000]})
        lista, = selecionar({"topicos": ["areas"], "anos": [2026], "secundarios": True, "quantidade": 1})
        self.assertTrue(lista["questoes"][0]["id"].endswith("-136"))
        self.conferir(lista, "sem")

    def test_sem_autorizacao(self):
        lista, = selecionar({"anos": [2026]})
        registros = renderizar(lista, self.pdf, "comentado", self.pasta, self.pasta)
        self.assertTrue(all(r["modo"] == "referencial" and r["motivo"] for r in registros))
        self.assertFalse(any(q.get("comentario") for q in lista["questoes"]))

    def test_recortes_e_paginacao(self):
        q, _, _ = amostra(self.pasta)
        blocos = extrair(q, self.pasta, self.pasta)
        lista = dict(titulo="Teste gráfico", resumo="Arte própria", site=None, questoes=[q])
        registro, = renderizar(lista, self.pdf, "sem", self.pasta, self.pasta)
        self.assertEqual(registro["modo"], "integral")
        paginas = PdfReader(self.pdf).pages
        self.assertEqual(len(paginas), 2)
        imagens = [i.image.size for p in paginas for i in p.images]
        self.assertCountEqual(imagens, [(3 * w, 3 * h) for _, w, h, _ in blocos])
        texto = "".join(p.extract_text() for p in paginas)
        self.assertEqual([texto.index(b[3]) for b in blocos], sorted(texto.index(b[3]) for b in blocos))

    def test_recusa_integral_se_um_elemento_falhar(self):
        q, arquivo, ficha = amostra(self.pasta)
        for alteracao in [dict(reproducao="pendente"), dict(pagina=3), dict(tipo="ilegivel"),
                          dict(regiao=[-1, 0, 15, 30]), dict(credito="")]:
            with self.subTest(alteracao=alteracao):
                elementos = [*ficha["elementos"][:-1], {**ficha["elementos"][-1], **alteracao}]
                arquivo.write_text(json.dumps({**ficha, "elementos": elementos}))
                with self.assertRaises(ValueError):
                    extrair(q, self.pasta, self.pasta)
        arquivo.write_text(json.dumps(ficha))
        (self.pasta / (q["sha256"] + ".pdf")).write_bytes(b"")
        with self.assertRaisesRegex(ValueError, "divergente"):
            extrair(q, self.pasta, self.pasta)
