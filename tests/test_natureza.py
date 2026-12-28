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
