"""Confere Linguagens na matriz preservada, sem acessar a rede."""
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def conferir(pdf):
    dados = json.loads((ROOT / 'data/catalogo.json').read_text())
    matriz = next(d for d in dados['documentos'] if d['id'] == 'enem-2026-matriz')
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != matriz['sha256']:
        raise ValueError('SHA-256 divergente')
    paginas = subprocess.check_output(['pdftotext', str(pdf.resolve()), '-'], encoding='utf8').split('\f')
    for i in (2, 3, 4):
        blocos = re.split(r'(Competência de área \d|H\d+)\s*[-–]\s*', paginas[i-1])
        for rotulo, trecho in zip(blocos[1::2], blocos[2::2]):
            codigo = rotulo.replace('Competência de área ', 'C')
            tabela = 'competencias' if codigo.startswith('C') else 'habilidades'
            item = next(x for x in dados[tabela] if x['id'] == 'enem-2026-lc-' + codigo.lower())
            if item['nome'] != ' '.join(trecho.split()) or not item['fonte']['localizador'].startswith(f'PDF p. {i},'):
                raise ValueError(codigo)
    grupos = ' '.join(' '.join(paginas[13:15]).split()).split('• ')[1:]
    objetos = [o for o in dados['objetos'] if o.get('area') == 'linguagens']
    if len(grupos) != 8 or len(objetos) != 40:
        raise ValueError('Segmentação inesperada')
    for n, trecho in enumerate(grupos, 1):
        partes = [o for o in objetos if o['id'].startswith(f'enem-2026-lc-{n}-')]
        texto = partes[0]['grupo'] + ' ' + ' '.join(o['nome'] for o in partes)
        if re.findall(r'\w+', texto) != re.findall(r'\w+', trecho):
            raise ValueError(f'Anexo 1, grupo {n}')
    print('Linguagens conferida. Oito grupos, 40 unidades.')


if __name__ == '__main__':
    conferir(Path(sys.argv[1]))
