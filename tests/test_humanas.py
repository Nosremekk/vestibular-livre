import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from scripts.audit.enem_filosofia import conferir_fila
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

    def test_recorte_preliminar_de_filosofia(self):
        raiz = Path(__file__).resolve().parents[1]
        dados = json.loads((raiz / "data/catalogo.json").read_text())
        conferir_fila(dados)
        # Uma chave trocada, mesmo válida para outro item, deve invalidar a fila.
        chave = next(g for g in dados["gabaritos"] if g["questao"] == "enem-2022-regular-dia1-azul-47")
        chave["resposta"] = "A" if chave["resposta"] != "A" else "B"
        with self.assertRaisesRegex(ValueError, chave["questao"]):
            conferir_fila(dados)

    def test_inventario_humanas(self):
        raiz = Path(__file__).resolve().parents[1]
        dados = json.loads((raiz / "data/catalogo.json").read_text())
        disciplinas = {t["id"]: t["disciplina"] for t in dados["topicos"]}
        questoes = {q["id"]: q for q in dados["questoes"] if "-dia1-" in q["id"] and q["numero"] >= 46}
        chaves = {g["questao"]: g for g in dados["gabaritos"]}
        documentos = {d["id"]: d for d in dados["documentos"]}
        cadernos = json.loads((raiz / "research/enem/12a-cadernos.json").read_text())
        self.assertEqual(len(questoes), 225)
        fila_geo = json.loads((raiz / "research/enem/13d-questoes.json").read_text())
        geografia = {q["id"]: q for q in fila_geo}
        self.assertEqual(len(fila_geo), 80)
        self.assertEqual(set(geografia), {q["id"] for q in fila(dados)})
        self.assertEqual(sum(q["elegivelComSecundarios"] for q in fila_geo), 78)
        fila_filo = json.loads((raiz / "research/enem/14d-questoes.json").read_text())
        filosofia = {q["id"]: q for q in fila_filo}
        self.assertEqual(len(fila_filo), 47)
        self.assertEqual(set(filosofia), {q["id"] for q in json.loads((raiz / "research/enem/14a-questoes.json").read_text())})
        self.assertEqual(sum(q["elegivelComSecundarios"] for q in fila_filo), 39)
        fila_soc = json.loads((raiz / "research/enem/15d-questoes.json").read_text())
        sociologia = {q["id"]: q for q in fila_soc}
        self.assertEqual(len(fila_soc), 59)
        self.assertEqual(set(sociologia), {q["id"] for q in json.loads((raiz / "research/enem/15a-questoes.json").read_text())})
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
                geo = geografia.get(id_)
                temas = [c["principal"], *c["secundarios"]] if c["estado"] == "classificada" else []
                for tema in temas:
                    self.assertIn(disciplinas[tema], triagem["disciplinas"])
                    self.assertIn(disciplinas[tema], ("historia", "geografia", "filosofia", "sociologia"))
                    self.assertTrue(tema.startswith(disciplinas[tema] + "-"))
                socio = sociologia.get(id_)
                self.assertEqual(bool(socio), "sociologia" in triagem["disciplinas"])
                if socio:
                    self.assertEqual(socio["disciplinas"], triagem["disciplinas"])
                    self.assertEqual(socio["fonte"], item["fonte"])
                    self.assertEqual(socio["gabarito"], chaves[id_])
                    self.assertEqual(socio["principalNoCatalogo"], c.get("principal"))
                    vinculos = [socio["principal"], *socio["secundarios"]] if socio["principal"] else []
                    self.assertEqual([t for t in temas if disciplinas[t] == "sociologia"], vinculos)
                    self.assertEqual(socio["elegivelComSecundarios"], bool(vinculos))
                    self.assertEqual(socio["estado"], "classificada" if vinculos else "pendente")
                    self.assertTrue(socio["justificativa"])
                    if not vinculos:
                        self.assertTrue(socio["ambiguidade"])
                    elif c["principal"] == socio["principal"]:
                        self.assertIn(socio["justificativa"], c["justificativa"])
                filo = filosofia.get(id_)
                if filo:
                    self.assertEqual(filo["disciplinas"], triagem["disciplinas"])
                    self.assertEqual(filo["fonte"], item["fonte"])
                    self.assertEqual(filo["gabarito"], chaves[id_])
                    self.assertEqual(filo["estado"], c["estado"])
                    self.assertEqual(filo["principalNoCatalogo"], c.get("principal"))
                    self.assertEqual(filo["elegivelComSecundarios"], bool(filo["principal"]))
                    vinculos = [filo["principal"], *filo["secundarios"]] if filo["principal"] else []
                    self.assertEqual([t for t in temas if disciplinas[t] == "filosofia"], vinculos)
                    self.assertTrue(filo["justificativa"])
                    if not vinculos:
                        self.assertTrue(filo["ambiguidade"])
                    elif "historia" not in triagem["disciplinas"]:
                        self.assertIn(filo["justificativa"], c["justificativa"])
                if geo:
                    self.assertEqual(geo["disciplinas"], triagem["disciplinas"])
                    self.assertEqual(geo["fonte"], item["fonte"])
                    self.assertEqual(geo["gabarito"], chaves[id_])
                    self.assertEqual(geo["estado"], c["estado"])
                    self.assertEqual(geo["principalNoCatalogo"], c.get("principal"))
                    self.assertEqual(geo["elegivelComSecundarios"], bool(geo["principal"]))
                    vinculos = [geo["principal"], *geo["secundarios"]] if geo["principal"] else []
                    self.assertEqual([t for t in temas if disciplinas[t] == "geografia"], vinculos)
                    if "historia" not in triagem["disciplinas"]:
                        self.assertIn(geo["justificativa"], c["justificativa"])
                        if not vinculos:
                            self.assertIn(geo["ambiguidade"], c["justificativa"])
                if parecer["revisao"] == "classificada":
                    self.assertIn("historia", triagem["disciplinas"])
                    self.assertEqual(disciplinas[c["principal"]], "historia")
                elif temas:
                    if disciplinas[c["principal"]] == "sociologia":
                        self.assertEqual(socio["principal"], c["principal"])
                        self.assertIn(parecer["revisao"], ("aguardando-curriculo", "ambigua"))
                        if parecer["revisao"] == "ambigua":
                            self.assertTrue(parecer["ambiguidade"])
                        continue
                    self.assertTrue(geo or filo)
                    self.assertEqual(disciplinas[c["principal"]], "geografia" if geo else "filosofia")
                    self.assertEqual(parecer["revisao"], "aguardando-curriculo")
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
