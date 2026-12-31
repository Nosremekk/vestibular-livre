import json
import unittest
from collections import Counter

from scripts.audit.enem_sociologia import ch, conferir_fila, ler


class Sociologia(unittest.TestCase):
    def test_roteiro(self):
        texto = ch.markdown(ler("15a-topicos.json"), "Sociologia", "sociologia", "15a")
        self.assertEqual(texto, (ch.PASTA / "15a-topicos.md").read_text(encoding="utf8"))
        esquema = ler("15a-candidatas.schema.json")
        anterior = ler("14a-candidatas.schema.json")
        atualizado = json.dumps(anterior, ensure_ascii=False).replace("14a", "15a")
        self.assertEqual(esquema, json.loads(atualizado.replace("Filosofia", "Sociologia")
                                             .replace("filosofia-", "sociologia-")))

    def test_fila_de_humanas(self):
        dados = json.loads((ch.RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
        conferir_fila(dados)
        fila = ler("15a-questoes.json")
        self.assertEqual(len(fila), 59)
        self.assertEqual(sum(len(i["disciplinas"]) == 1 for i in fila), 30)
        self.assertEqual(Counter(d for i in fila for d in i["disciplinas"]),
                         dict(sociologia=59, historia=17, geografia=6, filosofia=6))
        self.assertEqual(sum(i["elegivelGlobal"] for i in fila), 25)
        apoio = next(i for i in fila if i["ano"] == 2026 and i["numero"] == 50)
        self.assertEqual(apoio["fonte"]["paginas"], [20, 21])
        chave = next(g for g in dados["gabaritos"] if g["questao"] == apoio["id"])
        chave["resposta"] = "B" if apoio["resposta"] == "A" else "A"
        with self.assertRaisesRegex(ValueError, apoio["id"]):
            conferir_fila(dados)
