import json
import unittest

from scripts.audit.enem_quimica import PESQUISA, RAIZ, markdown, segmentar


class Quimica(unittest.TestCase):
    def test_roteiro_legivel(self):
        dados = json.loads((RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
        pesquisa = json.loads((PESQUISA / "10a-topicos.json").read_text(encoding="utf8"))
        self.assertEqual(markdown(pesquisa, dados), (PESQUISA / "10a-topicos.md").read_text(encoding="utf8"))

    def test_segmentacao_conserva_enumeracoes_e_localizadores(self):
        paginas = [""] * 17 + ["• Física 3.2 Química • Grupo - A, B e C. D.", "• Outro - E e F."]
        itens = list(segmentar(paginas))
        self.assertEqual([i[1] for i in itens], ["A, B e C", "D", "E e F"])
        self.assertIn("grupo 1, frase 2", itens[1][2])
        self.assertEqual(itens[2][2], "PDF p. 19, Anexo, 3.2 Química, grupo 2, frase 1")

    def test_triagem_nao_reimporta_questoes(self):
        fichas = {}
        for ano in range(2022, 2027):
            registros = json.loads((PESQUISA / f"09c-{ano}.json").read_text(encoding="utf8"))
            fichas.update(registros)
        self.assertEqual(len(fichas), 225)
        relacionadas = [f["disciplinas"] for f in fichas.values() if "quimica" in f["disciplinas"]]
        self.assertEqual(len(relacionadas), 75)
        self.assertEqual(relacionadas.count(["quimica"]), 60)
        self.assertEqual(sum("fisica" in ds for ds in relacionadas), 7)
        self.assertEqual(sum("biologia" in ds for ds in relacionadas), 8)
