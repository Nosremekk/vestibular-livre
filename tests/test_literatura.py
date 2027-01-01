import json
import unittest

from scripts.audit.enem_literatura import ROOT, conferir, ler


class Literatura(unittest.TestCase):
    def test_fila_sem_alterar_gabaritos(self):
        dados = json.loads((ROOT / 'data/catalogo.json').read_text(encoding='utf8'))
        self.assertEqual(conferir(dados), {
            'principal': 30, 'secundária': 23, 'reexaminar como secundária': 3, 'sem proposta': 144,
        })
        codigo = ler('17a-questoes')[0]['id']
        chave = next(g for g in dados['gabaritos'] if g['questao'] == codigo)
        chave['resposta'] = 'A' if chave['resposta'] != 'A' else 'B'
        with self.assertRaisesRegex(ValueError, codigo):
            conferir(dados)
