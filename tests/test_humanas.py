import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from scripts.audit.enem_geografia import fila
from scripts.audit.questoes_enem import classificar, extrair


class Humanas(unittest.TestCase):
    def test_dia_um_e_triagem_compartilhada(self):
        capa = ("Caderno 1 Azul 1º Dia 2026 questões de número 01 a 45 relativas à área de Linguagens, Códigos e suas Tecnologias "
                "46 a 47 relativas à área de Ciências Humanas e suas Tecnologias")
        prova = capa + "\fQuestão 01 Questão 01\nTexto para as Questões de 46 a 47.\fQuestão 46 Questão 47\fFim"
        chave = "Gabarito 2026 Azul 1º DIA Caderno 1 Ciências Humanas\n1 A B 46 D\n2 B D 47 Anulada"
        with TemporaryDirectory() as pasta, patch("subprocess.check_output", side_effect=[prova, chave]):
            pv, gb = [Path(pasta, f"2026_{tipo}_impresso_D1_CD1.pdf") for tipo in ("PV", "GB")]
            pv.touch()
            gb.touch()
            id_ = "enem-2026-regular-dia1-azul-46"
            parecer = dict(disciplinas=["historia", "filosofia"], motivo="Teste")
            a, b = extrair(2026, pv, gb, "humanas", {id_: parecer})["questoes"]
            self.assertEqual(a["id"], id_)
            self.assertEqual([a["paginaApoio"], b["paginaApoio"]], [2, 2])
            self.assertEqual(a["triagem"]["estado"], "interdisciplinar")
            self.assertEqual(a["gabarito"]["resposta"], "D")
            self.assertEqual(b["triagem"]["estado"], "pendente")
            self.assertEqual(b["gabarito"], {"situacao": "anulada", "pagina": 1})
            with self.assertRaises(ValueError):
                extrair(2026, pv, gb, "natureza")
            with self.assertRaises(ValueError):
                classificar(dict(disciplinas=["fisica"], motivo="Teste"), "humanas")

    def test_inventario_humanas(self):
        raiz = Path(__file__).resolve().parents[1]
        dados = json.loads((raiz / "data/catalogo.json").read_text())
        disciplinas = {t["id"]: t["disciplina"] for t in dados["topicos"]}
        questoes = {q["id"]: q for q in dados["questoes"] if "-dia1-" in q["id"]}
        chaves = {g["questao"]: g for g in dados["gabaritos"]}
        documentos = {d["id"]: d for d in dados["documentos"]}
        cadernos = json.loads((raiz / "research/enem/12a-cadernos.json").read_text())
        self.assertEqual(len(questoes), 225)
        colunas = {
            2022: "DEABEEDAEBAAECBECBABCDDAAADBCEDAEACDBBCDCBECA",
            2023: "CDAEECABAACEAADECBDAABCDCABADCDEABAABCDDEBADB",
            2024: "CECEBEBCDBADDEBBABCDCAECEDADBAEABEADCEDADACBC",
            2025: "EDECADCEEDCADBDEBBACDDECBADABBCABACEEDDBCBCEA",
            2026: "CCCDEBEDDDEAECBAADCABBAEABCDEDBEDABDEECBEACAE",
        }
        for doc in cadernos:
            ano = doc["ano"]
            prefixo = f"enem-{ano}-regular-dia1-azul-"
            for tipo in ("prova", "gabarito"):
                for campo in ("url", "sha256"):
                    self.assertEqual(documentos[prefixo + tipo][campo], doc[tipo][campo])
            pareceres = json.loads((raiz / f"research/enem/12d-{ano}.json").read_text())
            self.assertEqual(len(pareceres), 45)
            for n, letra in enumerate(colunas[ano], 46):
                id_ = prefixo + str(n)
                item = questoes[id_]
                self.assertEqual(chaves[id_]["resposta"], letra)
                self.assertEqual(chaves[id_]["fonte"], {"documento": prefixo + "gabarito", "pagina": 1})
                self.assertEqual(item["fonte"]["documento"], prefixo + "prova")
                if ano == 2026 and n <= 50:
                    self.assertEqual(item["fonte"]["paginas"], [20, 21])
                parecer = pareceres[id_]
                triagem = classificar(parecer, "humanas")
                c = item["classificacao"]
                self.assertIn(triagem["motivo"], c["justificativa"])
                if c["estado"] == "classificada":
                    self.assertIn("historia", triagem["disciplinas"])
                    self.assertEqual(parecer["revisao"], "classificada")
                    for tema in [c["principal"], *c["secundarios"]]:
                        self.assertIn(disciplinas[tema], triagem["disciplinas"])
                        self.assertEqual(disciplinas[tema], "historia")
                        self.assertTrue(tema.startswith("historia-"))
                elif "historia" in triagem["disciplinas"]:
                    self.assertEqual(parecer["revisao"], "ambigua")
                    self.assertTrue(parecer["ambiguidade"])
                else:
                    self.assertEqual(parecer["revisao"], "aguardando-curriculo")

    def test_recorte_preliminar_de_geografia(self):
        raiz = Path(__file__).resolve().parents[1]
        dados = json.loads((raiz / "data/catalogo.json").read_text())
        recorte = json.loads((raiz / "research/enem/13a-questoes.json").read_text())
        self.assertEqual(recorte, fila(dados))
        self.assertEqual(len({q["id"] for q in recorte}), 80)
        self.assertEqual(sum(q["disciplinas"] == ["geografia"] for q in recorte), 63)
        for disciplina, esperado in (("historia", 10), ("sociologia", 6), ("filosofia", 1)):
            self.assertEqual(sum(disciplina in q["disciplinas"] for q in recorte), esperado)
        for q in recorte:
            self.assertEqual(q["revisaoGeografia"], "pendente")
            self.assertEqual(q["estadoNoCatalogo"] == "classificada", "historia" in q["disciplinas"])
