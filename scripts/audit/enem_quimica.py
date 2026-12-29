"""Confere o anexo 3.2 e o inventário de pesquisa de Química do ENEM 2026."""

import argparse
import json
from pathlib import Path

if __package__:
    from .matriz_natureza import RAIZ, ler_matriz
else:
    from matriz_natureza import RAIZ, ler_matriz


PESQUISA = RAIZ / "research/enem"


def segmentar(paginas):
    """Na versão conferida, nenhum grupo de Química atravessa a quebra de página."""
    grupo = 0
    for pagina in (18, 19):
        texto = paginas[pagina - 1]
        if pagina == 18:
            texto = texto.split("3.2 Química", 1)[1]
        for trecho in texto.split("•")[1:]:
            grupo += 1
            titulo, corpo = trecho.strip().split(" - ", 1)
            for numero, frase in enumerate(corpo.removesuffix(".").split(". "), 1):
                local = f"PDF p. {pagina}, Anexo, 3.2 Química, grupo {grupo}, frase {numero}"
                yield titulo, frase, local


def conferir(dados, matriz, paginas):
    objetos = [o for o in dados["objetos"] if o.get("disciplina") == "quimica"
               and o["fonte"]["documento"] == matriz]
    esperados = list(segmentar(paginas))
    if not esperados or [(o["grupo"], o["nome"], o["fonte"]["localizador"]) for o in objetos] != esperados:
        raise ValueError("Rever grupos, frases, ordem e localizadores nas páginas 18–19")
    mapeados = {v["objeto"] for v in dados["cobertura"] if v["origem"] == "programa"}
    if any(o["revisao"] != "mapeado" or o["id"] not in mapeados for o in objetos):
        raise ValueError("Unidade documental sem mapeamento em Química")
    print(len(objetos), "objetos conferidos em", len({o["grupo"] for o in objetos}), "grupos")


def markdown(topicos, dados):
    nomes = {t["id"]: t["nome"] for t in dados["topicos"]}
    linhas = ["# Química do ENEM 2026 — roteiro de pesquisa de aulas", "",
              "Use os termos como sugestões editoriais. Confira o escopo antes de indicar uma publicação. "
              "Consulte a [auditoria](quimica-2026.md) e a [versão estruturada](10a-topicos.json).", ""]
    eixo = None
    for t in topicos:
        if eixo != t["eixo"]:
            eixo = t["eixo"]
            linhas.extend(["## " + eixo["nome"], ""])
        linhas.extend(["### " + t["nome"], "", "`" + t["id"] + "`", "", t["escopo"], ""])
        if t.get("pai"):
            linhas.append("- **Tópico superior** — " + nomes[t["pai"]])
        linhas.append("- **Pré-requisitos** — " + (", ".join(nomes[r] for r in t["requisitos"]) or "Nenhum indicado"))
        linhas.append("- **Conceitos** — " + ", ".join(t["conceitos"]))
        for ref in t["objetos"]:
            linhas.append(f"- **{ref['id']}** — {ref['nome']} ({ref['localizador']})")
        if t["ambiguidades"]:
            linhas.append("- **Delimitação** — " + t["ambiguidades"])
        linhas.extend(["- **Buscas** — " + " / ".join(t["buscas"]), ""])
    return "\n".join(linhas)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--gerar-md", action="store_true", help="Atualizar a versão legível do inventário")
    args = parser.parse_args()
    catalogo, documento, folhas = ler_matriz(args.pdf)
    conferir(catalogo, documento, folhas)
    inventario = json.loads((PESQUISA / "10a-topicos.json").read_text(encoding="utf8"))
    texto = markdown(inventario, catalogo)
    arquivo = PESQUISA / "10a-topicos.md"
    if args.gerar_md:
        arquivo.write_text(texto, encoding="utf8")
    elif texto != arquivo.read_text(encoding="utf8"):
        raise ValueError("Inventário Markdown desatualizado. Revise os dados e execute com --gerar-md.")
