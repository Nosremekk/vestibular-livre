"""Reconcilia a matriz e o inventário da 15A com as três triagens anteriores."""

import argparse
import json
from pathlib import Path

if __package__:
    from . import matriz_humanas as ch
else:
    import matriz_humanas as ch


def ler(nome):
    return json.loads((ch.PASTA / nome).read_text(encoding="utf8"))


def conferir(dados, paginas):
    objetos = ch.conferir(dados, paginas)
    selecao = {1: [1, 4, 6, 7, 8], 2: [1, 5, 6, 7, 8, 13, 14, 15, 16],
               3: [1, 3, 4, 5, 6, 7, 9, 10, 11], 4: [1, 2, 6, 7]}
    esperados = {f"enem-2026-ch-{g}-{n}" for g, frases in selecao.items() for n in frases}
    recorte = ch.recorte(dados, "sociologia")
    anteriores = set().union(*(ch.recorte(dados, d) for d in ("historia", "geografia", "filosofia")))
    if recorte != esperados or anteriores != objetos:
        raise ValueError("Rever o recorte de Sociologia e a união de Humanas")
    contextos = {
        f"PDF p. 1, eixo cognitivo {codigo} — {nome} (contexto geral)"
        for codigo, nome in (("II", "Compreender fenômenos"), ("III", "Enfrentar situações-problema"),
                             ("IV", "Construir argumentação"))
        if f"{codigo}. {nome}" in paginas[0]
    }
    for t in ler("15a-topicos.json"):
        if "complemento" in t and t["complemento"]["fonte"]["localizador"] not in contextos:
            raise ValueError(f"Conferir contexto de {t['id']}")
    print(f"Sociologia cobre {len(recorte)}/{len(objetos)} unidades de Humanas.")


def referencias(dados):
    itens = {q["id"]: q for q in dados["questoes"] if "-dia1-" in q["id"] and 46 <= q["numero"] <= 90}
    chaves = {g["questao"]: g for g in dados["gabaritos"]}
    anteriores = {}
    for disciplina, etapa in (("geografia", "13d"), ("filosofia", "14d")):
        revisoes = ler(f"{etapa}-questoes.json")
        anteriores[disciplina] = {q["id"]: q for q in revisoes}
        if len(anteriores[disciplina]) != len(revisoes):
            raise ValueError(f"Parecer repetido em {etapa}")
    triagem = {}
    for ano in range(2022, 2027):
        lote = ler(f"12d-{ano}.json")
        if set(lote) != {f"enem-{ano}-regular-dia1-azul-{n}" for n in range(46, 91)}:
            raise ValueError(f"Rever a faixa de Humanas em {ano}")
        triagem.update(lote)
    if triagem.keys() != itens.keys():
        raise ValueError("Inventário de Humanas divergente")
    for disciplina, pareceres in anteriores.items():
        if set(pareceres) != {k for k, v in triagem.items() if disciplina in v["disciplinas"]}:
            raise ValueError(f"Rever fila de {disciplina}")

    for id_, ficha in triagem.items():
        if "sociologia" not in ficha["disciplinas"]:
            continue
        q, g = itens[id_], chaves[id_]
        # Projetar o retrato 15A sem perder vínculos das disciplinas anteriores.
        c = q["classificacao"]
        principal = c.get("principal")
        if principal and principal.startswith("sociologia-"):
            principal = None
        secundarios = [t for t in c.get("secundarios", []) if not t.startswith("sociologia-")]
        estado = "classificada" if principal else "pendente"
        vinculos = {}
        for disciplina in ficha["disciplinas"]:
            if disciplina == "historia":
                vinculos[disciplina] = ficha["revisao"]
            elif disciplina in anteriores:
                anterior = anteriores[disciplina][id_]
                if anterior["gabarito"] != g or anterior["fonte"] != q["fonte"]:
                    raise ValueError(f"Conferir documentos de {id_}")
                vinculos[disciplina] = anterior["estado"]
        yield dict(id=id_, ano=int(id_.split("-")[1]), numero=q["numero"], fonte=q["fonte"],
                   gabarito=g["id"], fonteGabarito=g["fonte"], situacao=g["situacao"],
                   resposta=g.get("resposta"), disciplinas=ficha["disciplinas"],
                   motivoTriagem=ficha["motivo"], estadoNoCatalogo=estado,
                   elegivelGlobal=estado == "classificada" and g["situacao"] == "valida",
                   pareceresAnteriores=vinculos, principalAnterior=principal,
                   secundariosAnteriores=secundarios, revisaoSociologia="pendente")


def conferir_fila(dados):
    fila = ler("15a-questoes.json")
    for esperado, item in zip(referencias(dados), fila, strict=True):
        if (any(item[k] != v for k, v in esperado.items())
                or not item["relacaoPossivel"].strip() or not item["ambiguidade"].strip()):
            raise ValueError(f"Rever ficha de {esperado['id']}")
    print(f"{len(fila)} itens preliminares entre 225 registros de Humanas.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--gerar", action="store_true", help="Atualizar o roteiro Markdown pelo JSON")
    args = parser.parse_args()
    dados = json.loads((ch.RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
    conferir(dados, ch.ler(args.pdf, dados))
    conferir_fila(dados)
    texto = ch.markdown(ler("15a-topicos.json"), "Sociologia", "sociologia", "15a")
    destino = ch.PASTA / "15a-topicos.md"
    if args.gerar:
        destino.write_text(texto, encoding="utf8")
    elif destino.read_text(encoding="utf8") != texto:
        raise ValueError("Roteiro Markdown desatualizado")
