"""Confere a matriz, o recorte filosófico e a fila preliminar de Humanas."""

import argparse
import json
from pathlib import Path

if __package__:
    from . import matriz_humanas as ch
else:
    import matriz_humanas as ch


def ler(arquivo):
    return json.loads((ch.PASTA / arquivo).read_text(encoding="utf8"))


def conferir(dados, paginas):
    objetos = ch.conferir(dados, paginas)
    filosofia = ch.recorte(dados, "filosofia")
    selecao = {1: [1, 4, 5, 6, 7, 8], 2: [1, 2, 6, 10, 13, 14, 15],
               3: [1, 5, 7], 4: [1, 7]}
    esperados = {f"enem-2026-ch-{g}-{n}" for g, frases in selecao.items() for n in frases}
    if filosofia != esperados or not filosofia <= objetos:
        raise ValueError("Rever as unidades do recorte de Filosofia")
    contextos = {
        f"PDF p. 1, eixo cognitivo {codigo} — {nome} (contexto geral)"
        for codigo, nome in (("II", "Compreender fenômenos"), ("IV", "Construir argumentação"))
        if f"{codigo}. {nome}" in paginas[0]
    }
    for t in ler("14a-topicos.json"):
        if "complemento" in t and t["complemento"]["fonte"]["localizador"] not in contextos:
            raise ValueError(f"Eixo cognitivo divergente em {t['id']}")
    print(f"Filosofia cobre {len(filosofia)} das {len(objetos)} unidades da área.")


def conferir_fila(dados):
    itens = {q["id"]: q for q in dados["questoes"] if "-dia1-" in q["id"] and 46 <= q["numero"] <= 90}
    chaves = {g["questao"]: g for g in dados["gabaritos"]}
    triagem = {}
    for ano in range(2022, 2027):
        for id_, ficha in ler(f"12d-{ano}.json").items():
            if id_ in triagem or not id_.startswith(f"enem-{ano}-"):
                raise ValueError(f"Verificar edição e unicidade de {id_}")
            triagem[id_] = ficha
    if len(itens) != 225 or triagem.keys() != itens.keys():
        raise ValueError("Triagem de Humanas incompleta")
    fila = ler("14a-questoes.json")
    if [q["id"] for q in fila] != [k for k, v in triagem.items() if "filosofia" in v["disciplinas"]]:
        raise ValueError("Fila de Filosofia divergente")
    for q in fila:
        id_ = q["id"]
        item, ficha, chave = itens[id_], triagem[id_], chaves[id_]
        esperado = dict(ano=int(id_.split("-")[1]), numero=item["numero"], fonte=item["fonte"],
                        gabarito=chave["id"], fonteGabarito=chave["fonte"], situacao=chave["situacao"],
                        resposta=chave.get("resposta"), disciplinas=ficha["disciplinas"],
                        motivoTriagem=ficha["motivo"],
                        # A fila 14A conserva o estado anterior ao parecer de Filosofia.
                        estadoNoCatalogo="classificada" if ficha["revisao"] == "classificada" else "pendente",
                        revisaoFilosofia="pendente")
        if any(q[k] != v for k, v in esperado.items()) or not q["relacaoPossivel"] or not q["ambiguidade"]:
            raise ValueError(f"Rever parecer ou referência de {id_}")
    print(f"{len(fila)} itens na fila preliminar entre {len(itens)} pareceres.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--gerar", action="store_true", help="Atualizar o roteiro Markdown a partir do JSON")
    args = parser.parse_args()
    dados = json.loads((ch.RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
    conferir(dados, ch.ler(args.pdf, dados))
    conferir_fila(dados)
    texto = ch.markdown(ler("14a-topicos.json"), "Filosofia", "filosofia", "14a")
    destino = ch.PASTA / "14a-topicos.md"
    if args.gerar:
        destino.write_text(texto, encoding="utf8")
    elif destino.read_text(encoding="utf8") != texto:
        raise ValueError("Roteiro Markdown desatualizado")
