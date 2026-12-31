"""Confere o recorte de Geografia e reproduz o roteiro e a fila de triagem de 13A."""

import argparse
import json
from pathlib import Path

if __package__:
    from . import matriz_humanas as ch
else:
    import matriz_humanas as ch


def conferir(dados, paginas):
    objetos = ch.conferir(dados, paginas)
    historia = ch.recorte(dados, "historia")
    geo = ch.recorte(dados, "geografia")
    # Unidades sem operação espacial própria nesta leitura do programa.
    fora = {f"enem-2026-ch-1-{n}" for n in (5, 8)}
    fora.update(f"enem-2026-ch-2-{n}" for n in (1, 2, 4, 5, 6, 8, 10, 11, 14, 15))
    if geo != objetos - fora or historia | geo != objetos or len(historia & geo) != 31:
        raise ValueError("Rever a partição das 48 unidades de Humanas")
    print(f"Geografia: {len(geo)}/48, compartilhadas: {len(historia & geo)}, união: {len(historia | geo)}.")


def fila(dados):
    itens = {q["id"]: q for q in dados["questoes"] if "-dia1-" in q["id"] and 46 <= q["numero"] <= 90}
    chaves = {g["questao"]: g for g in dados["gabaritos"]}
    revisados = set()
    recorte = []
    for ano in range(2022, 2027):
        pareceres = json.loads((ch.PASTA / f"12d-{ano}.json").read_text(encoding="utf8"))
        for id_, ficha in pareceres.items():
            item = itens[id_]
            if id_ in revisados or not id_.startswith(f"enem-{ano}-") or ficha["motivo"] not in item["classificacao"]["justificativa"]:
                raise ValueError(f"Triagem divergente em {id_}")
            revisados.add(id_)
            if "geografia" not in ficha["disciplinas"]:
                continue
            chave = chaves[id_]
            recorte.append(dict(id=id_, ano=ano, numero=item["numero"], fonte=item["fonte"],
                                gabarito=chave["id"], situacao=chave["situacao"],
                                disciplinas=ficha["disciplinas"], motivoTriagem=ficha["motivo"],
                                # Estado histórico da 12D, anterior aos vínculos de Geografia.
                                estadoNoCatalogo="classificada" if ficha["revisao"] == "classificada" else "pendente",
                                revisaoGeografia="pendente"))
    if revisados != itens.keys() or len(revisados) != 225 or len(recorte) != 80:
        raise ValueError("Conferir os 225 pareceres de Humanas e o recorte preliminar")
    return recorte


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--gerar", action="store_true", help="Atualizar Markdown e inventário de questões")
    args = parser.parse_args()
    dados = json.loads((ch.RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
    conferir(dados, ch.ler(args.pdf, dados))
    roteiro = json.loads((ch.PASTA / "13a-topicos.json").read_text(encoding="utf8"))
    textos = {
        "13a-topicos.md": ch.markdown(roteiro, "Geografia", "geografia", "13a"),
        "13a-questoes.json": json.dumps(fila(dados), indent=2, ensure_ascii=False) + "\n",
    }
    for arquivo, texto in textos.items():
        destino = ch.PASTA / arquivo
        if args.gerar:
            destino.write_text(texto, encoding="utf8")
        elif destino.read_text(encoding="utf8") != texto:
            raise ValueError(f"{arquivo} desatualizado")
