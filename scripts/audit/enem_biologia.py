"""Confere o anexo 3.3 do ENEM 2026 e os inventários de Biologia."""

import argparse
import json
from pathlib import Path

if __package__:
    from .matriz_natureza import RAIZ, ler_matriz
else:
    from matriz_natureza import RAIZ, ler_matriz


PESQUISA = RAIZ / "research/enem"


def segmentar(paginas):
    """Juntar as páginas antes de separar frases. A última seção cruza a quebra."""
    inicio = paginas[19].split("3.3 Biologia", 1)[1]
    texto = inicio + " " + paginas[20]
    cursor = 0
    for grupo, trecho in enumerate(texto.split("•")[1:], 1):
        titulo, corpo = trecho.strip().split(" - ", 1)
        cursor = texto.index(titulo, cursor) + len(titulo)
        for numero, frase in enumerate(corpo.removesuffix(".").split(". "), 1):
            pos = texto.index(frase, cursor)
            cursor = pos + len(frase)
            pagina = "p. 21" if pos > len(inicio) else "p. 20"
            if pos < len(inicio) < cursor:
                pagina = "pp. 20–21"
            yield {
                "id": f"enem-2026-bio-{grupo}-{numero}",
                "disciplina": "biologia", "grupo": titulo, "nome": frase,
                "fonte": {
                    "documento": "enem-2026-matriz",
                    "localizador": f"PDF {pagina}, Anexo, 3.3 Biologia, grupo {grupo}, frase {numero}",
                },
                "revisao": "mapeado",
            }


def conferir(dados, matriz, paginas):
    objetos = [o for o in dados["objetos"] if o.get("disciplina") == "biologia"
               and o["fonte"]["documento"] == matriz]
    if not objetos or objetos != list(segmentar(paginas)):
        raise ValueError("Rever unidades, ordem, localizadores e revisão nas páginas 20–21")
    ids = {t["id"] for t in dados["topicos"] if t["disciplina"] == "biologia"}
    vinculos = [v for v in dados["cobertura"] if v["origem"] == "programa"
                and v["edicao"] == "enem-2026" and v["topico"] in ids]
    if {v["objeto"] for v in vinculos} != {o["id"] for o in objetos}:
        raise ValueError("Cobertura documental incompleta ou alheia a Biologia")
    print(len(objetos), "objetos conferidos em", len({o["grupo"] for o in objetos}), "grupos")


def questoes(dados):
    """Projetar a triagem vigente, preservando o inventário histórico da 11A."""
    biologia = {t["id"] for t in dados["topicos"] if t["disciplina"] == "biologia"}
    itens = {q["id"]: q for q in dados["questoes"]}
    chaves = {g["questao"]: g for g in dados["gabaritos"]}
    for ano in range(2022, 2027):
        triagem = json.loads((PESQUISA / f"09c-{ano}.json").read_text(encoding="utf8"))
        for id_, ficha in triagem.items():
            if "biologia" in ficha["disciplinas"]:
                item, chave = itens[id_], chaves[id_]
                temas = [item["classificacao"].get("principal"), *item["classificacao"].get("secundarios", [])]
                vinculos = [t for t in temas if t and t in biologia]
                yield {
                    "id": id_, "ano": ano, "numero": item["numero"], "fonte": item["fonte"],
                    "gabarito": chave["id"], "situacao": chave["situacao"],
                    "disciplinas": ficha["disciplinas"], "motivoTriagem": ficha["motivo"],
                    "estadoNoCatalogo": item["classificacao"]["estado"],
                    "focoBiologia": vinculos[0] if vinculos else None,
                    "apoiosBiologia": vinculos[1:],
                    "principalGlobal": temas[0],
                    "parecer": ficha.get("pendenciaBiologia", item["classificacao"]["justificativa"]),
                    "ambiguidade": item["classificacao"].get("ambiguidade"),
                    "elegivelBiologia": bool(vinculos) and chave["situacao"] == "valida",
                }


def markdown(topicos, dados):
    nomes = {t["id"]: t["nome"] for t in dados["topicos"]}
    materiais = {m["id"]: m["nome"] for m in dados["materiais"]}
    linhas = ["# Biologia do ENEM 2026 — pesquisa externa de aulas", "",
              "Consulte a [auditoria](biologia-2026.md), o [inventário JSON](11a-topicos.json) e "
              "o [formato de entrega das candidatas](11a-candidatas.schema.json). "
              "Todos os localizadores remetem ao [anexo 3.3 da matriz do Inep]"
              "(https://download.inep.gov.br/download/enem/matriz_referencia.pdf). "
              "As possibilidades de reuso ainda exigem avaliação.", ""]
    eixo = None
    for t in topicos:
        if eixo != t["eixo"]:
            eixo = t["eixo"]
            linhas.extend([f"## {eixo['nome']} — `{eixo['id']}`", ""])
        linhas.extend([f"### {t['nome']}", "", f"`{t['id']}`", "", t["escopo"], ""])
        if t.get("pai"):
            linhas.append("- **Tópico superior** — " + nomes[t["pai"]])
        linhas.append("- **Pré-requisitos** — " + (", ".join(nomes[r] for r in t["requisitos"]) or "Nenhum indicado"))
        linhas.append("- **Conceitos** — " + ", ".join(t["conceitos"]))
        for ref in t["objetos"]:
            tipo = "explícito" if ref["tratamento"] == "explicito" else "desdobramento editorial"
            linhas.append(f"- **{ref['id']}** — {ref['nome']} ({ref['localizador']}, {tipo})")
        if t["ambiguidades"]:
            linhas.append("- **Delimitação** — " + t["ambiguidades"])
        for uso in t["reutilizacao"]:
            id_ = uso["material"]
            linhas.append(f"- **Avaliar reuso** — {materiais[id_]} (`{id_}`). {uso['motivo']}")
        if not t["reutilizacao"]:
            linhas.append("- **Reuso** — Nenhum material identificado nesta etapa.")
        linhas.extend(["- **Buscas** — " + " / ".join(t["buscas"]), ""])
    return "\n".join(linhas)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--gerar", action="store_true", help="Atualizar Markdown e recorte da triagem")
    args = parser.parse_args()
    catalogo, documento, folhas = ler_matriz(args.pdf)
    conferir(catalogo, documento, folhas)
    inventario = json.loads((PESQUISA / "11a-topicos.json").read_text(encoding="utf8"))
    arquivos = {
        "11a-topicos.md": markdown(inventario, catalogo),
        "11d-questoes.json": json.dumps(list(questoes(catalogo)), indent=2, ensure_ascii=False) + "\n",
    }
    for nome, texto in arquivos.items():
        arquivo = PESQUISA / nome
        if args.gerar:
            arquivo.write_text(texto, encoding="utf8")
        elif texto != arquivo.read_text(encoding="utf8"):
            raise ValueError(f"{nome} desatualizado. Revise as fontes e execute com --gerar.")
