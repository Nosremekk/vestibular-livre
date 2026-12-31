"""Reconcilia questões do primeiro dia com os PDFs oficiais sem extrair textos para publicação."""
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def ler(pasta, fonte):
    pdf = pasta / fonte['url'].split('/')[-1]
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != fonte['sha256']:
        raise ValueError(pdf.name)
    return subprocess.check_output(['pdftotext', '-layout', str(pdf), '-'], encoding='utf8')


def conferir(pasta):
    dados = json.loads((ROOT / 'data/catalogo.json').read_text())
    questoes = {q['id']: q for q in dados['questoes']}
    chaves = {g['questao']: g for g in dados['gabaritos']}
    for f in json.loads((ROOT / 'research/enem/12a-cadernos.json').read_text()):
        ano = f['ano']
        prova = ler(pasta, f['prova']).split('\f')
        linhas = ler(pasta, f['gabarito']).splitlines()
        tabela = [l.split() for l in linhas if re.match(r'^\s*\d+\s+', l)]
        if len(tabela) != 45 or not any(re.search('INGLÊS.*ESPANHOL', l.upper()) for l in linhas):
            raise ValueError(f'Conferir cabeçalho de {ano}')
        for numero, linha in enumerate(tabela, 1):
            opcoes = ('ingles', 'espanhol') if numero <= 5 else (None,)
            if int(linha[0]) != numero or int(linha[-2]) != numero + 45 or len(linha) != 3 + len(opcoes):
                raise ValueError(linha)
            paginas = [i for i, texto in enumerate(prova[:19], 1)
                       for n in re.findall(r'QUESTÃO(\d{1,2})', texto.upper().replace(' ', '')) if int(n) == numero]
            if len(paginas) != len(opcoes):
                raise ValueError((ano, numero, paginas))
            for coluna, idioma in enumerate(opcoes):
                codigo = f'enem-{ano}-regular-dia1-azul-{numero}' + ('-' + idioma if idioma else '')
                item, chave = questoes[codigo], chaves[codigo]
                if (item.get('idioma') != idioma or paginas[coluna] != item['fonte']['paginas'][-1]
                        or chave.get('resposta') != linha[coluna + 1] or chave['situacao'] != 'valida'):
                    raise ValueError(codigo)
        print(ano, '50 referências conferidas')


if __name__ == '__main__':
    conferir(Path(sys.argv[1]))
