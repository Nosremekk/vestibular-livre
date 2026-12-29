import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from scripts.audit.questoes_enem import classificar, extrair


class Humanas(unittest.TestCase):
    def test_dia_um_e_triagem_compartilhada(self):
        capa = ("Caderno 1 Azul 1º Dia 2026 questões de número 01 a 45 relativas à área de Linguagens, Códigos e suas Tecnologias "
                "46 a 47 relativas à área de Ciências Humanas e suas Tecnologias")
        prova = capa + "\fQuestão 01 Questão 01\fQuestão 46 Questão 47\fFim"
        chave = "Gabarito 2026 Azul 1º DIA Caderno 1 Ciências Humanas\n1 A B 46 D\n2 B D 47 Anulada"
        with TemporaryDirectory() as pasta, patch("subprocess.check_output", side_effect=[prova, chave]):
            pv, gb = [Path(pasta, f"2026_{tipo}_impresso_D1_CD1.pdf") for tipo in ("PV", "GB")]
            pv.touch()
            gb.touch()
            id_ = "enem-2026-regular-dia1-azul-46"
            parecer = dict(disciplinas=["historia", "filosofia"], motivo="Teste")
            a, b = extrair(2026, pv, gb, "humanas", {id_: parecer})["questoes"]
            self.assertEqual(a["id"], id_)
            self.assertEqual(a["triagem"]["estado"], "interdisciplinar")
            self.assertEqual(a["gabarito"]["resposta"], "D")
            self.assertEqual(b["triagem"]["estado"], "pendente")
            self.assertEqual(b["gabarito"], {"situacao": "anulada", "pagina": 1})
            with self.assertRaises(ValueError):
                extrair(2026, pv, gb, "natureza")
            with self.assertRaises(ValueError):
                classificar(dict(disciplinas=["fisica"], motivo="Teste"), "humanas")
