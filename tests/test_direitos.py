import json
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]


class Direitos(unittest.TestCase):
    def test_triagem_vinculada_a_versao_inspecionada(self):
        catalogo = json.loads((RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
        inventario = json.loads((RAIZ / "research/enem/08e-direitos.json").read_text(encoding="utf8"))
        fontes = {q["id"]: q["fonte"] for q in catalogo["questoes"]}
        documentos = {d["id"]: d for d in catalogo["documentos"]}
        self.assertEqual(inventario["padrao"], "nao_analisada")
        tipos = set()
        for chave, ficha in inventario["amostra"].items():
            with self.subTest(questao=chave):
                fonte = fontes[chave]
                self.assertEqual(ficha["sha256"], documentos[fonte["documento"]]["sha256"])
                self.assertIn(ficha["pagina"], fonte["paginas"])
                self.assertEqual(ficha["estado"], "pendente")
                self.assertTrue(ficha["elementos"])
                for elemento in ficha["elementos"]:
                    self.assertTrue(elemento["evidencia"].strip() and elemento["pendencia"].strip())
                    tipos.add(elemento["tipo"])
        self.assertTrue({"enunciado", "texto", "figura", "grafico", "tabela", "fotografia"} <= tipos)
