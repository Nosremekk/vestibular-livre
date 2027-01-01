"""Confere a rastreabilidade de Artes e a separação entre pesquisa e prática."""
import json
import sys
from pathlib import Path

if __package__:
    from .enem_literatura import ROOT, conferir_matriz, exigir, ler
else:
    from enem_literatura import ROOT, conferir_matriz, exigir, ler


def conferir():
    dados = json.loads((ROOT / 'data/catalogo.json').read_text())
    roteiro = ler('18a-topicos')
    ids = {t['id'] for t in roteiro}
    matriz = {u['objeto']: u for u in ler('16a-area')['unidades']}
    area = ler('18a-area')
    exigir(len(area) == 40 and {u['objeto'] for u in area} == set(matriz), 'Área')
    for u in area:
        fonte = matriz[u['objeto']]
        for campo in ('descricao', 'grupo', 'fonte'):
            exigir(u[campo] == fonte[campo], u['objeto'])
        vinculos = [c['topico'] for c in dados['cobertura'] if c.get('objeto') == u['objeto']]
        exigir(set(u['cobertura']) == {t.split('-')[0] for t in vinculos}, u['objeto'])
        exigir(set(u['topicos']) == ids.intersection(vinculos), u['objeto'])
    banco = {q['id']: q for q in dados['questoes']}
    respostas = {g['questao']: g.get('resposta') for g in dados['gabaritos']}
    fila = ler('18a-questoes')
    exigir(len(fila) == len({q['id'] for q in fila}) == 200, 'Fila')
    exigir({q['id'] for q in fila} == {q['id'] for q in ler('17a-questoes')}, 'IDs')
    finais = ler('18d-questoes')
    for q, decisao in zip(fila, finais, strict=True):
        final = decisao.pop('classificacaoFinal')
        exigir(q == decisao, q['id'])
        item = banco[q['id']]
        exigir(q['resposta'] == respostas[q['id']] and q['fonte'] == item['fonte'], q['id'])
        exigir(final == item['classificacao'], q['id'])
        anterior = q['classificacaoAnterior']
        if not q['topico']:
            exigir(final == anterior, q['id'])
        elif anterior['estado'] == 'classificada':
            exigir(final['principal'] == anterior['principal'] and
                   final['secundarios'] == anterior['secundarios'] + [q['topico']], q['id'])
        else:
            exigir(final['principal'] == q['topico'], q['id'])
        exigir(q['topico'] is None or q['topico'] in ids, q['id'])
    obras = ler('18a-obras')
    autores = {a['id']: a['obras'] for a in ler('18a-artistas')}
    exigir(len({o['id'] for o in obras}) == len(obras), 'Obras repetidas')
    for o in obras:
        exigir(o['id'] in autores[o['autoria']] and set(o['topicos']) <= ids, o['id'])
    materiais = {m['id']: m['nome'] for m in dados['materiais']}
    for m in ler('18a-reuso'):
        exigir(materiais.get(m['id']) == m['titulo'] and m['destino'] in ids, m['id'])


if __name__ == '__main__':
    conferir_matriz(Path(sys.argv[1]))
    conferir()
    print('Artes conferida.')
