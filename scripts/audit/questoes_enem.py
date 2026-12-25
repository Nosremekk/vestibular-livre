"""Extrai localizadores e respostas do caderno azul regular, sem copiar enunciados."""

import argparse
import hashlib
import json
import re
import subprocess
import unicodedata
from pathlib import Path

CABECALHO = re.compile(r"Q\s*U\s*E\s*S\s*T\s*[ÃA]\s*O\s*(\d{3})\b", re.I)
RESPOSTA = re.compile(r"\b(\d{3})\s+(Anulad[oa]|[A-E])\s*$", re.I)


def normalizar(texto):
    return re.sub("[^A-Z0-9]", "", unicodedata.normalize("NFD", texto.upper()))


def ler(pdf, tipo, ano):
    if pdf.name != f"{ano}_{tipo}_impresso_D2_CD7.pdf":
        raise ValueError(f"Confira o nome original do PDF {tipo} de {ano}")
    paginas = subprocess.check_output(
        ["pdftotext", "-layout", "-enc", "UTF-8", str(pdf.resolve()), "-"],
        encoding="utf-8",
    ).rstrip("\f").split("\f")
    capa = normalizar(paginas[0])
    # Em algumas edições a identificação só está em texto nos rodapés.
    texto = normalizar("".join(paginas))
    identificacao = "CADERNO7AZUL" in texto or (tipo == "GB" and "AZUL2DIACADERNO7" in capa)
    if "2DIA" not in capa or not identificacao or "MATEMATICA" not in capa:
        raise ValueError(f"Dia, caderno ou cor ilegíveis em {pdf}")
    if tipo == "GB" and f"GABARITO{ano}" not in capa:
        raise ValueError("Ano do gabarito divergente")
    # Em 2023 o ano da prova só aparece graficamente. Confirmar a capa e o hash.
    if tipo == "PV" and ano != 2023 and str(ano) not in texto:
        raise ValueError("Ano da prova ausente ou divergente")
    return paginas


def extrair(ano, prova, gabarito):
    paginas = ler(prova, "PV", ano)
    chave = ler(gabarito, "GB", ano)
    faixa = re.search(r"(\d+)A(\d+)RELATIVASAAREADEMATEMATICA", normalizar(paginas[0]))
    if not faixa or faixa.groups() != ("136", "180"):
        raise ValueError("Faixa de Matemática ausente ou diferente do formato auditado")
    numeros = range(int(faixa[1]), int(faixa[2]) + 1)
    inicios = {}
    respostas = {}
    for pagina, conteudo in enumerate(paginas, 1):
        for linha, texto in enumerate(conteudo.splitlines(), 1):
            for marca in CABECALHO.finditer(texto):
                n = int(marca[1])
                if n < numeros.start:
                    continue
                if n in inicios or n not in numeros:
                    raise ValueError(f"Cabeçalho duplicado ou inesperado: {n}")
                inicios[n] = dict(pagina=pagina, linha=linha, coluna=marca.start() + 1)

    for pagina, conteudo in enumerate(chave, 1):
        for texto in conteudo.splitlines():
            marca = RESPOSTA.search(texto)
            if not marca:
                continue
            n = int(marca[1])
            if n in respostas or n not in numeros:
                raise ValueError(f"Resposta duplicada ou inesperada: {n}")
            valor = marca[2].upper()
            resultado = {"situacao": "anulada"} if valor.startswith("ANULAD") else {
                "situacao": "valida", "resposta": valor,
            }
            respostas[n] = dict(pagina=pagina, **resultado)

    for origem, achados in [("prova", inicios), ("gabarito", respostas)]:
        faltam = sorted(set(numeros) - achados.keys())
        if faltam:
            raise ValueError(f"Falha de extração em {origem}: {faltam}")
    # A ordem de leitura é numérica. Duas colunas podem compartilhar a mesma linha.
    # Nos cadernos auditados, a contracapa delimita a última questão.
    if inicios[numeros[-1]]["pagina"] != len(paginas) - 1:
        raise ValueError("Rever fim da seção de Matemática")
    contracapa = dict(pagina=len(paginas), linha=1, coluna=1)
    itens = []
    for n in numeros:
        inicio = inicios[n]
        fim = inicios.get(n + 1, contracapa)
        if fim["pagina"] - inicio["pagina"] not in (0, 1):
            raise ValueError(f"Rever transição de páginas após {n}")
        itens.append(dict(numero=n, inicio=inicio, fimExclusivo=fim, gabarito=respostas[n]))
    return {
        "edicao": f"enem-{ano}",
        "prova": hashlib.sha256(prova.read_bytes()).hexdigest(),
        "gabarito": hashlib.sha256(gabarito.read_bytes()).hexdigest(),
        "questoes": itens,
    }


def conferir(resultado, catalogo):
    ids = {}
    for tipo in ("prova", "gabarito"):
        documentos = [d for d in catalogo["documentos"] if d["edicao"] == resultado["edicao"]
                      and d.get("caderno", {}).get("tipo") == tipo]
        if len(documentos) != 1 or documentos[0]["sha256"] != resultado[tipo]:
            raise ValueError(f"Documento ausente, ambíguo ou alterado: {tipo}")
        ids[tipo] = documentos[0]["id"]

    questoes = [q for q in catalogo["questoes"] if q["fonte"]["documento"] == ids["prova"]]
    respostas = {g["questao"]: g for g in catalogo["gabaritos"]}
    if len(questoes) != len(resultado["questoes"]):
        raise ValueError("Quantidade divergente no catálogo")
    for q, item in zip(sorted(questoes, key=lambda q: q["numero"]), resultado["questoes"]):
        g = respostas[q["id"]]
        esperado = item["gabarito"]
        if (item["numero"] != q["numero"] or q["fonte"]["paginas"] != [item["inicio"]["pagina"]]
                or g["fonte"] != {"documento": ids["gabarito"], "pagina": esperado["pagina"]}
                or g["situacao"] != esperado["situacao"]
                or g.get("resposta") != esperado.get("resposta")):
            raise ValueError(f"Divergência em {q['id']}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ano", type=int)
    parser.add_argument("prova", type=Path)
    parser.add_argument("gabarito", type=Path)
    parser.add_argument("--conferir", type=Path, metavar="CATALOGO")
    args = parser.parse_args()
    try:
        resultado = extrair(args.ano, args.prova, args.gabarito)
        if args.conferir:
            conferir(resultado, json.loads(args.conferir.read_text(encoding="utf-8")))
    except (OSError, subprocess.CalledProcessError, ValueError, KeyError) as erro:
        parser.error(str(erro))
    print(json.dumps(resultado, ensure_ascii=False, indent=2))
