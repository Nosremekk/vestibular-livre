import hashlib
import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from pypdf import PdfReader
from test_lists import amostra
from scripts.lists.generate import selecionar
from scripts.lists.lote import integral


class TestLote(unittest.TestCase):
    def test_temas(self):
        for campo in ("eixos", "topicos"):
            listas = selecionar({"agrupar": campo})
            ids = [q["id"] for lista in listas for q in lista["questoes"]]
            self.assertEqual(len(ids), len(set(ids)))
            self.assertEqual(set(ids), {q["id"] for q in selecionar({})[0]["questoes"]})

    def test_promocao(self):
        with TemporaryDirectory() as tmp:
            pasta = Path(tmp)
            q, arquivo, ficha = amostra(pasta)
            q.update(chave=q["url"], resposta="B")
            lista = dict(id="teste", titulo="Teste", resumo="Amostra", site="", questoes=[q])
            for parte in [ficha, *ficha["elementos"]]:
                parte.update(ate="2099-01-01", canais=["local", "site", "releases"])
            arquivo.write_text(json.dumps(ficha))
            pdf = integral(lista, pasta, pasta, pasta)
            publicos = pasta / "public"
            aprovacao = dict(questoes=[q["id"]], ate="2099-01-01", sha256=hashlib.sha256(pdf.read_bytes()).hexdigest())
            destino = integral(lista, publicos, pasta, pasta, aprovacao)
            self.assertIn("Gabarito", PdfReader(destino).pages[-1].extract_text())
            destino.unlink()
            for alteracao in [dict(sha256=""), dict(questoes=[])]:
                with self.assertRaises(ValueError):
                    integral(lista, publicos, pasta, pasta, aprovacao | alteracao)
            for causa in [dict(ate="2000-01-01"), dict(canais=["local"]), dict(credito="")]:
                parte = ficha["elementos"][0]
                ficha["elementos"][0] = parte | causa
                arquivo.write_text(json.dumps(ficha))
                with self.assertRaises(ValueError):
                    integral(lista, publicos, pasta, pasta, aprovacao)
                self.assertFalse(destino.exists())
                ficha["elementos"][0] = parte
