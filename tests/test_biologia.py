import json
import unittest

from scripts.audit.enem_biologia import PESQUISA, RAIZ, markdown, questoes, segmentar


class Biologia(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dados = json.loads((RAIZ / "data/catalogo.json").read_text(encoding="utf8"))

    def test_frase_entre_paginas(self):
        paginas = [""] * 19 + ["3.3 Biologia • Grupo - A, B e C. D:", "E e F. G."]
        itens = list(segmentar(paginas))
        self.assertEqual([o["nome"] for o in itens], ["A, B e C", "D: E e F", "G"])
        for item, pagina in zip(itens, ["p. 20", "pp. 20–21", "p. 21"]):
            self.assertTrue(item["fonte"]["localizador"].startswith(f"PDF {pagina},"))

    def test_inventario_legivel(self):
        pesquisa = json.loads((PESQUISA / "11a-topicos.json").read_text(encoding="utf8"))
        self.assertEqual(markdown(pesquisa, self.dados), (PESQUISA / "11a-topicos.md").read_text(encoding="utf8"))

    def test_recorte_da_triagem_sem_duplicar_interdisciplinares(self):
        itens = json.loads((PESQUISA / "11a-questoes.json").read_text(encoding="utf8"))
        atuais = list(questoes(self.dados))
        self.assertEqual(atuais, json.loads((PESQUISA / "11d-questoes.json").read_text(encoding="utf8")))
        self.assertEqual(len(atuais), 85)
        self.assertEqual({i["id"] for i in itens} - {i["id"] for i in atuais},
                         {"enem-2024-regular-dia2-azul-103"})
        self.assertEqual(sum(i["elegivelBiologia"] for i in atuais), 75)
        self.assertEqual(sum(i["focoBiologia"] is None for i in atuais), 9)
        self.assertTrue(all(not i["elegivelBiologia"] for i in atuais if i["situacao"] == "anulada"))
        self.assertEqual(len({i["id"] for i in itens}), 86)
        self.assertEqual(sum(i["disciplinas"] == ["biologia"] for i in itens), 78)
        self.assertEqual(sum("quimica" in i["disciplinas"] for i in itens), 8)
        self.assertEqual([i["id"] for i in itens if i["situacao"] == "anulada"],
                         ["enem-2025-regular-dia2-azul-123"])
