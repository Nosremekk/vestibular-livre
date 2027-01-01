"""Concilia o inventário editorial com a matriz compartilhada e o banco público."""
import json
import sys
from collections import Counter
from pathlib import Path

if __package__:
    from .enem_portugues import conferir as conferir_matriz
else:
    from enem_portugues import conferir as conferir_matriz

ROOT = Path(__file__).resolve().parents[2]


def ler(nome):
    return json.loads((ROOT / 'research/enem' / (nome + '.json')).read_text(encoding='utf8'))


def exigir(ok, motivo):
    if not ok:
        raise ValueError(motivo)


def conferir(dados):
    area = ler('17a-area')
    matriz = {u['objeto']: u for u in ler('16a-area')['unidades']}
    exigir(len(area) == len(matriz) == len({u['objeto'] for u in area}) == 40, 'Unidades')
    for unidade in area:
        original = matriz[unidade['objeto']]
        for campo in ('descricao', 'fonte'):
            exigir(unidade[campo] == original[campo], unidade['objeto'])
        exigir(unidade['literatura'] == original['pertinencia']['literatura'], unidade['objeto'])
    roteiro = ler('17a-topicos')
    ids = {t['id'] for t in roteiro}
    topicos = [t for t in dados['topicos'] if t['disciplina'] == 'literatura']
    exigir([t['id'] for t in roteiro] == [t['id'] for t in topicos], 'Ordem dos tópicos')
    for t, r in zip(topicos, roteiro):
        exigir(t['nome'] == r['nome'] and t['eixo'] == r['eixo']['id'], t['id'])
        exigir(r['fonte'] == matriz[r['objetos'][0]]['fonte'], t['id'])
    obras = ler('17a-obras')
    exigir({i for obra in obras for i in obra['topicos']} == ids, 'Obras')
    materiais = {m['id']: m['nome'] for m in dados['materiais']}
    for m in ler('17a-reuso'):
        exigir(materiais.get(m['id']) == m['titulo'] and m['destino'] in ids, m['id'])
    base = {q['id']: q for q in ler('16d-questoes') if not q['idioma']}
    fila = ler('17a-questoes')
    exigir(len(base) == len(fila) == 200 and set(base) == {q['id'] for q in fila}, 'Itens comuns')
    chaves = {g['questao']: g['resposta'] for g in dados['gabaritos'] if g['situacao'] == 'valida'}
    questoes = {q['id']: q for q in dados['questoes']}
    for q in fila:
        codigo = q['id']
        exigir(base[codigo].items() <= q.items(), codigo)
        exigir(chaves[codigo] == q['resposta'] and questoes[codigo]['fonte'] == q['fonte'], codigo)
        exigir((q['propostaLiteratura'] in ids) == (q['papelLiteratura'] != 'sem proposta'), codigo)
    return Counter(q['papelLiteratura'] for q in fila)


if __name__ == '__main__':
    conferir_matriz(Path(sys.argv[1]))
    print(conferir(json.loads((ROOT / 'data/catalogo.json').read_text(encoding='utf8'))))
