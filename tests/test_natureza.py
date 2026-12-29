import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from scripts.audit.questoes_enem import classificar, extrair


class Natureza(unittest.TestCase):
    def test_parecer(self):
        self.assertEqual(classificar(None)["estado"], "pendente")
        for d in ("fisica", "quimica", "biologia"):
            self.assertEqual(classificar(dict(disciplinas=[d], motivo="Teste"))["estado"], "disciplinar")
        for ds in [[], ["fisica", "fisica"], ["outra"]]:
            with self.assertRaises(ValueError):
                classificar(dict(disciplinas=ds, motivo="Teste"))

    def test_faixas_dinamicas_e_transicao(self):
        capa = ("94 a 95 relativas à área de Ciências da Natureza e suas Tecnologias "
                "96 a 97 relativas à área de Matemática e suas Tecnologias")
        prova = [capa, "Questão 94   Questão 95", "Questão 96   Questão 97", "Fim"]
        chave = ["94 A 96 D\n95 Anulada 97 C"]
        with TemporaryDirectory() as tmp:
            pdf = Path(tmp) / "teste"
            pdf.touch()
            chave_id = "enem-2026-regular-dia2-azul-94"
            with patch("scripts.audit.questoes_enem.ler", side_effect=[prova, chave] * 3):
                parecer = {chave_id: dict(disciplinas=["fisica", "biologia"], motivo="Teste")}
                a, b = extrair(2026, pdf, pdf, "natureza", parecer)["questoes"]
                self.assertEqual(a["id"], chave_id)
                self.assertEqual(a["triagem"]["estado"], "interdisciplinar")
                self.assertEqual(a["gabarito"]["resposta"], "A")
                self.assertEqual(b["gabarito"]["situacao"], "anulada")
                self.assertEqual(b["fimExclusivo"], extrair(2026, pdf, pdf)["questoes"][0]["inicio"])
                prova[2] = "Questão 97"
                with self.assertRaisesRegex(ValueError, "área seguinte"):
                    extrair(2026, pdf, pdf, "natureza")

    def test_inventarios_e_gabaritos(self):
        import json
        raiz = Path(__file__).resolve().parents[1]
        catalogo = json.loads((raiz / "data/catalogo.json").read_text())
        questoes = {q["id"]: q for q in catalogo["questoes"]}
        disciplinas = {t["id"]: t["disciplina"] for t in catalogo["topicos"]}
        respostas = {g["questao"]: g for g in catalogo["gabaritos"]}
        self.assertEqual(len(questoes), 675)
        self.assertEqual(sum("-dia2-" in q for q in questoes), 450)
        self.assertEqual(set(questoes), set(respostas))
        # Coluna de Natureza dos gabaritos oficiais. Hífen indica anulação.
        colunas = {
            2022: "ADBADABEABCEEEACCBDDADDCBBCCAEBAEBEBEACCCDDDE",
            2023: "DBEABDABDCACDBECDDDBCAAABBACCCADEBECCCEDAEEED",
            2024: "BCEAACDEDCAAEDDDEBBDDBECCAEDBBAAACCAEE-CBBCED",
            2025: "DDCDCBDDCDAEAAEAECEEBDBBCCDCBBBD-BBDCEAEE-ABA",
            2026: "CCCBCCDECECEBDEACCDAEDECBADDDCBBDCEBAABCEAAAE",
        }
        for ano, coluna in colunas.items():
            registros = json.loads((raiz / f"research/enem/09c-{ano}.json").read_text())
            self.assertEqual(len(registros), 45)
            for numero, letra in enumerate(coluna, 91):
                chave = f"enem-{ano}-regular-dia2-azul-{numero}"
                ficha = registros[chave]
                parecer = classificar(ficha)
                self.assertEqual(respostas[chave].get("resposta", "-"), letra)
                item = questoes[chave]
                self.assertEqual(item["numero"], numero)
                self.assertTrue(2 <= item["fonte"]["paginas"][0] <= 16)
                c = item["classificacao"]
                if c["estado"] == "classificada":
                    self.assertEqual(ficha["revisao"], "classificada")
                    for topico in [c["principal"], *c["secundarios"]]:
                        self.assertIn(disciplinas[topico], parecer["disciplinas"])
                    if "quimica" in parecer["disciplinas"]:
                        temas = [c["principal"], *c["secundarios"]]
                        vinculo = any(t.startswith("quimica-") for t in temas)
                        self.assertEqual(vinculo, not ficha.get("pendenciaQuimica"))
                        self.assertEqual(vinculo, (ano, numero) not in {(2024, 107), (2024, 128)})
                    if "biologia" in parecer["disciplinas"]:
                        temas = [c["principal"], *c["secundarios"]]
                        self.assertEqual(any(disciplinas[t] == "biologia" for t in temas),
                                         not ficha.get("pendenciaBiologia"))
                else:
                    if "quimica" in parecer["disciplinas"]:
                        self.assertIn((ano, numero), [(2023, 123), (2025, 109)])
                    self.assertEqual(ficha["revisao"], "ambigua")
