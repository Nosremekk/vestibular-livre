"""Extrai localizadores e respostas do caderno azul regular, sem copiar enunciados."""

import argparse
import hashlib
import json
import re
import subprocess
import unicodedata
from pathlib import Path

CABECALHO = re.compile(r"Q\s*U\s*E\s*S\s*T\s*[ÃA]\s*O\s*(\d{2,3})\b", re.I)
RESPOSTA = re.compile(r"\b(\d{2,3})\s+(Anulad[oa]|[A-E])\b", re.I)


def normalizar(texto):
    return re.sub("[^A-Z0-9]", "", unicodedata.normalize("NFD", texto.upper()))


AREAS = {"matematica": "MATEMATICA", "natureza": "CIENCIASDANATUREZA", "humanas": "CIENCIASHUMANAS"}
DISCIPLINAS = {
    "natureza": {"fisica", "quimica", "biologia"},
    "humanas": {"historia", "geografia", "filosofia", "sociologia"},
}


def referencia(area):
    return (1, 1) if area == "humanas" else (2, 7)


def classificar(parecer, area="natureza"):
    if parecer is None:
        return {"estado": "pendente"}
    if not isinstance(parecer, dict) or not isinstance(parecer.get("motivo"), str):
        raise ValueError("Parecer sem motivo")
    disciplinas = parecer.get("disciplinas")
    if (not isinstance(disciplinas, list) or not disciplinas or any(not isinstance(d, str) or d not in DISCIPLINAS[area] for d in disciplinas)
            or len(set(disciplinas)) != len(disciplinas) or not parecer["motivo"].strip()):
        raise ValueError("Parecer disciplinar inválido")
    return {"estado": "interdisciplinar" if len(disciplinas) > 1 else "disciplinar",
            "disciplinas": disciplinas, "motivo": parecer["motivo"]}


def ler(pdf, tipo, ano, area):
    dia, caderno = referencia(area)
    if pdf.name != f"{ano}_{tipo}_impresso_D{dia}_CD{caderno}.pdf":
        raise ValueError(f"Confira o nome original do PDF {tipo} de {ano}")
    paginas = subprocess.check_output(
        ["pdftotext", "-layout", "-enc", "UTF-8", str(pdf.resolve()), "-"],
        encoding="utf-8",
    ).rstrip("\f").split("\f")
    capa = normalizar(paginas[0])
    # Em algumas edições a identificação só está em texto nos rodapés.
    texto = normalizar("".join(paginas))
    identificacao = f"CADERNO{caderno}AZUL" in texto or (tipo == "GB" and f"AZUL{dia}DIACADERNO{caderno}" in capa)
    if f"{dia}DIA" not in capa or not identificacao or AREAS[area] not in capa:
        raise ValueError(f"Dia, caderno ou cor ilegíveis em {pdf}")
    if tipo == "GB" and f"GABARITO{ano}" not in capa:
        raise ValueError("Ano do gabarito divergente")
    # Em 2023 o ano da prova só aparece graficamente. Confirmar a capa e o hash.
    if tipo == "PV" and ano != 2023 and str(ano) not in texto:
        raise ValueError("Ano da prova ausente ou divergente")
    return paginas


def extrair(ano, prova, gabarito, area="matematica", pareceres=None):
    dia, _ = referencia(area)
    paginas = ler(prova, "PV", ano, area)
    chave = ler(gabarito, "GB", ano, area)
    faixas = re.findall(r"(\d+)A(\d+)RELATIVASAAREADE([A-Z]+?)ESUASTECNOLOGIAS", normalizar(paginas[0]))
    intervalos = {nome: range(int(i), int(f) + 1) for i, f, nome in faixas}
    numeros = intervalos.get(AREAS[area])
    if (not numeros or len(intervalos) != len(faixas)
            or any(not faixa for faixa in intervalos.values())
            or len(set().union(*intervalos.values())) != sum(map(len, intervalos.values()))):
        raise ValueError("Faixa ausente ou ambígua na capa")
    seguinte = any(f.start == numeros.stop for f in intervalos.values())
    if pareceres is not None and not isinstance(pareceres, dict):
        raise ValueError("Pareceres devem ser indexados por ID")
    pareceres = dict(pareceres or {})
    inicios = {}
    apoios = {}
    respostas = {}
    for pagina, conteudo in enumerate(paginas, 1):
        for linha, texto in enumerate(conteudo.splitlines(), 1):
            # O comando pode começar na página seguinte ao texto comum.
            apoio = re.search(r"TEXTO PARA AS QUESTÕES DE (\d+) A (\d+)\b", " ".join(texto.upper().split()))
            if apoio:
                primeiro, ultimo = map(int, apoio.groups())
                if primeiro in numeros or ultimo in numeros:
                    if not (primeiro in numeros and ultimo in numeros and primeiro <= ultimo):
                        raise ValueError("Intervalo de texto comum inválido")
                    for n in range(primeiro, ultimo + 1):
                        if n in apoios:
                            raise ValueError("Texto comum duplicado")
                        apoios[n] = pagina
            for marca in CABECALHO.finditer(texto):
                n = int(marca[1])
                if n not in numeros and not (seguinte and n == numeros.stop):
                    continue
                if n in inicios:
                    raise ValueError(f"Cabeçalho duplicado ou inesperado: {n}")
                inicios[n] = dict(pagina=pagina, linha=linha, coluna=marca.start() + 1)

    for pagina, conteudo in enumerate(chave, 1):
        for texto in conteudo.splitlines():
            for marca in RESPOSTA.finditer(texto):
                n = int(marca[1])
                if n not in numeros:
                    continue
                if n in respostas:
                    raise ValueError(f"Resposta duplicada: {n}")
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
    if seguinte and numeros.stop not in inicios:
        raise ValueError("Início da área seguinte ausente")
    if not seguinte and inicios[numeros[-1]]["pagina"] != len(paginas) - 1:
        raise ValueError("Rever fim da última seção")
    contracapa = dict(pagina=len(paginas), linha=1, coluna=1)
    itens = []
    for n in numeros:
        inicio = inicios[n]
        fim = inicios.get(n + 1, contracapa)
        if fim["pagina"] - inicio["pagina"] not in (0, 1):
            raise ValueError(f"Rever transição de páginas após {n}")
        chave_item = f"enem-{ano}-regular-dia{dia}-azul-{n}"
        item = dict(id=chave_item, numero=n, inicio=inicio, fimExclusivo=fim, gabarito=respostas[n])
        if n in apoios:
            if inicio["pagina"] - apoios[n] not in (0, 1):
                raise ValueError("Rever localização do texto comum")
            item["paginaApoio"] = apoios[n]
        if area in DISCIPLINAS:
            item["triagem"] = classificar(pareceres.pop(chave_item, None), area)
        itens.append(item)
    if pareceres:
        raise ValueError("Parecer fora do recorte")
    return {
        "edicao": f"enem-{ano}", "area": area,
        "prova": hashlib.sha256(prova.read_bytes()).hexdigest(),
        "gabarito": hashlib.sha256(gabarito.read_bytes()).hexdigest(),
        "questoes": itens,
    }


def conferir(resultado, catalogo):
    ids = {}
    for tipo in ("prova", "gabarito"):
        documentos = [d for d in catalogo["documentos"] if d["edicao"] == resultado["edicao"]
                      and d.get("caderno", {}).get("tipo") == tipo
                      and d["caderno"]["dia"] == referencia(resultado["area"])[0]]
        if len(documentos) != 1 or documentos[0]["sha256"] != resultado[tipo]:
            raise ValueError(f"Documento ausente, ambíguo ou alterado: {tipo}")
        ids[tipo] = documentos[0]["id"]

    questoes = [q for q in catalogo["questoes"] if q["fonte"]["documento"] == ids["prova"]
                and resultado["questoes"][0]["numero"] <= q["numero"] <= resultado["questoes"][-1]["numero"]]
    respostas = {g["questao"]: g for g in catalogo["gabaritos"]}
    if len(questoes) != len(resultado["questoes"]):
        raise ValueError("Quantidade divergente no catálogo")
    for q, item in zip(sorted(questoes, key=lambda q: q["numero"]), resultado["questoes"]):
        g = respostas[q["id"]]
        esperado = item["gabarito"]
        pagina = item["inicio"]["pagina"]
        paginas = list(range(item.get("paginaApoio", pagina), pagina + 1))
        if (item["numero"] != q["numero"] or q["fonte"]["paginas"] != paginas
                or g["fonte"] != {"documento": ids["gabarito"], "pagina": esperado["pagina"]}
                or g["situacao"] != esperado["situacao"]
                or g.get("resposta") != esperado.get("resposta")):
            raise ValueError(f"Divergência em {q['id']}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ano", type=int)
    parser.add_argument("prova", type=Path)
    parser.add_argument("gabarito", type=Path)
    parser.add_argument("--area", choices=AREAS, default="matematica")
    parser.add_argument("--pareceres", type=Path, help="Triagem manual de Natureza ou Humanas por ID")
    parser.add_argument("--conferir", type=Path, metavar="CATALOGO")
    args = parser.parse_args()
    try:
        resultado = extrair(args.ano, args.prova, args.gabarito, args.area,
                            json.loads(args.pareceres.read_text()) if args.pareceres else None)
        if args.conferir:
            conferir(resultado, json.loads(args.conferir.read_text(encoding="utf-8")))
    except (OSError, subprocess.CalledProcessError, ValueError, KeyError) as erro:
        parser.error(str(erro))
    print(json.dumps(resultado, ensure_ascii=False, indent=2))
