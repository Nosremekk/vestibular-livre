"""Reconcilia o inventário de Humanas com a matriz e o roteiro de História."""

import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
PASTA = RAIZ / "research/enem"
MATRIZ = "enem-2026-matriz"
AREA = "ciencias-humanas"


def ler(pdf, dados):
    fonte = next(d for d in dados["documentos"] if d["id"] == MATRIZ)
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != fonte["sha256"]:
        raise ValueError("Matriz divergente")
    texto = subprocess.check_output(["pdftotext", "-layout", str(pdf.resolve()), "-"], encoding="utf8")
    return texto.split("\f")


def descritores(paginas):
    competencias, habilidades = [], []
    for pagina in range(11, 14):
        texto = " ".join(paginas[pagina - 1].split())
        for m in re.finditer(r"(Competência de área |H)(\d+) [-–] (.*?)(?= Competência de área | H\d+ [-–] |$)", texto):
            tipo, numero, nome = m.groups()
            codigo = ("H" if tipo == "H" else "C") + numero
            id_ = "enem-2026-ch-" + codigo.lower()
            local = f"PDF p. {pagina}, Ciências Humanas e suas Tecnologias, {codigo}"
            registro = dict(id=id_, codigo=codigo, nome=nome.rstrip("."),
                            fonte=dict(documento=MATRIZ, localizador=local))
            if tipo == "H":
                habilidades.append(dict(**registro, competencia=competencias[-1]["id"]))
            else:
                competencias.append(dict(**registro, area=AREA))
    if len(competencias) != 6 or len(habilidades) != 30:
        raise ValueError("Rever os descritores nas páginas 11–13")
    return competencias, habilidades


def segmentar(paginas):
    # O marcador de alínea é um "o" no início da linha. Preservar artigos internos.
    texto = "\f".join(paginas[21:24])
    grupo = numero = 0
    for bloco in re.finditer(r"^([•o]) (.+?)(?=^[•o] |\Z)", texto.replace("\f", "\f\n"), re.M | re.S):
        if bloco[1] == "•":
            grupo += 1
            titulo = " ".join(bloco[2].split())
            numero = 0
            continue
        for frase in re.finditer(r"[^.]+\.", bloco[2]):
            numero += 1
            bruto = frase[0].strip()
            inicio = bloco.start(2) + frase.start() + frase[0].index(bruto)
            folha = 22 + bloco.string.count("\f", 0, inicio)
            pagina = f"pp. {folha}–{folha + 1}" if "\f" in bruto else f"p. {folha}"
            yield dict(id=f"enem-2026-ch-{grupo}-{numero}", area=AREA, grupo=titulo,
                       nome=" ".join(bruto[:-1].split()),
                       fonte=dict(documento=MATRIZ, localizador=(
                           f"PDF {pagina}, Anexo, 4 Ciências Humanas, grupo {grupo}, frase {numero}")))


def markdown(roteiro):
    linhas = ["# História do ENEM 2026 — roteiro de pesquisa", "",
              "Use o [JSON](12a-topicos.json) e o [esquema de retorno](12a-candidatas.schema.json). "
              "Os exemplos e termos de busca são escolhas editoriais. Consulte a [auditoria](historia-2026.md)."]
    eixo = None
    for t in roteiro:
        if t["eixo"] != eixo:
            eixo = t["eixo"]
            linhas.extend(["", "## " + eixo["nome"], ""])
        linhas.extend(["### " + t["nome"], "", f"`{t['id']}` · " + t["escopo"], ""])
        if t.get("pai"):
            linhas.append("- Tópico superior — " + t["pai"])
        if t["requisitos"]:
            linhas.append("- Antes — " + ", ".join(t["requisitos"]))
        linhas.extend(["- Conceitos — " + ", ".join(t["conceitos"]),
                       "- Pesquisas — " + " / ".join(t["buscas"]),
                       "- Diálogo — " + " · ".join(t["interdisciplinaridade"]),
                       "- Reuso possível — " + t["possibilidade"]])
        for uso in t["reutilizacao"]:
            linhas.append(f"- Material a verificar — {uso['material']}. {uso['motivo']}")
        if t["ambiguidades"]:
            linhas.append("- Atenção — " + t["ambiguidades"])
        for o in t["objetos"]:
            tipo = "explícito" if o["tratamento"] == "explicito" else "desdobramento editorial"
            linhas.append(f"- {o['id']} ({tipo}) — {o['localizador']}. {o['nome']}.")
        linhas.append("")
    return "\n".join(linhas)


def conferir(dados, paginas):
    for chave, registros in zip(("competencias", "habilidades"), descritores(paginas)):
        if registros != [r for r in dados[chave] if r["id"].startswith("enem-2026-ch-")]:
            raise ValueError(f"Conferir {chave}")
    campos = ("id", "area", "grupo", "nome", "fonte")
    objetos = [{k: o[k] for k in campos} for o in dados["objetos"]
               if o.get("area") == AREA and o["fonte"]["documento"] == MATRIZ]
    if objetos != list(segmentar(paginas)) or len(objetos) != 48:
        raise ValueError("Conferir grupo, ordem, grafia e localizadores do anexo 4")
    topicos = {t["id"] for t in dados["topicos"] if t["disciplina"] == "historia"}
    mapeados = {v["objeto"] for v in dados["cobertura"] if v["origem"] == "programa"
                and v["edicao"] == "enem-2026" and v["topico"] in topicos}
    if mapeados != {o["id"] for o in objetos} - {f"enem-2026-ch-4-{i}" for i in range(8, 13)}:
        raise ValueError("Rever o recorte histórico e as reservas de Geografia física")
    print(f"Humanas: 6 competências, 30 habilidades e {len(objetos)} unidades. História: {len(mapeados)}.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--gerar", action="store_true", help="Atualizar o Markdown do roteiro")
    args = parser.parse_args()
    dados = json.loads((RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
    conferir(dados, ler(args.pdf, dados))
    texto = markdown(json.loads((PASTA / "12a-topicos.json").read_text(encoding="utf8")))
    destino = PASTA / "12a-topicos.md"
    if args.gerar:
        destino.write_text(texto, encoding="utf8")
    elif destino.read_text(encoding="utf8") != texto:
        raise ValueError("Markdown desatualizado")
