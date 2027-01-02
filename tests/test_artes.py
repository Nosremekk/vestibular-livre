import unittest

from jsonschema import Draft202012Validator

from scripts.audit.enem_artes import conferir, ler


class Artes(unittest.TestCase):
    def test_inventarios(self):
        conferir()

    def test_esquemas_pesquisa(self):
        ids = [t['id'] for t in ler('18a-topicos')]
        for nome in ('candidatas', 'leituras', 'obras', 'audiovisuais'):
            with self.subTest(nome=nome):
                schema = ler('18a-' + nome + '.schema')
                Draft202012Validator.check_schema(schema)
                validador = Draft202012Validator(schema, format_checker=Draft202012Validator.FORMAT_CHECKER)
                validador.validate(ler('18b-' + nome + '-artes'))
                campos = schema['items']['properties']
                vinculo = campos['associacoes']['items']['properties']
                self.assertEqual(vinculo['topico']['enum'], ids)
                # Dados sintéticos locais, sem publicação no catálogo.
                item = dict.fromkeys(campos)
                item.update(titulo='Exemplo de teste', dataPesquisa='2027-01-01',
                            urlOficial='https://example.org/teste', instituicao='Teste',
                            evidenciaDocumental='Ficha de teste')
                item['associacoes'] = [dict(topico=ids[0], escopo='Analisar uma função',
                                           prioridade='complementar')]
                if nome == 'candidatas':
                    item.update(youtubeId='exemplo0000', canal='Teste',
                                urlOficial='https://www.youtube.com/watch?v=exemplo0000',
                                verificacao=dict(publicacao='pendente', reproducao='pendente',
                                                 revisaoIntegral=False))
                    item['associacoes'][0]['capitulos'] = []
                else:
                    item['acesso'] = 'pendente'
                    item['associacoes'][0]['localizador'] = None
                    if nome == 'leituras':
                        item.update(tipo='critica', direitosOriginal='A verificar',
                                    direitosEdicao='A verificar')
                    elif nome == 'obras':
                        item['justificativa'] = 'Interpretar a encomenda'
                        self.assertFalse(validador.is_valid([dict(item, redistribuicao=True)]))
                    else:
                        item.update(linguagem='Teatro', tipoRegistro='Cena', reproducao='pendente')
                validador.validate([item])
                self.assertFalse(validador.is_valid([item, item]))
                item['associacoes'][0]['topico'] = 'artes-inexistente'
                self.assertFalse(validador.is_valid([item]))
