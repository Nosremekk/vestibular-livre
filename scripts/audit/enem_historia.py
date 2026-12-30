"""Reconcilia o inventário de Humanas com a matriz e o roteiro de História."""

import argparse
import json
from pathlib import Path

if __package__:
    from . import matriz_humanas as ch
else:
    import matriz_humanas as ch


def conferir(dados, paginas):
    objetos = ch.conferir(dados, paginas)
    mapeados = ch.recorte(dados, "historia")
    if mapeados != objetos - {f"enem-2026-ch-4-{i}" for i in range(8, 13)}:
        raise ValueError("Rever o recorte histórico e as unidades de Geografia física")
    print(f"Humanas: 6 competências, 30 habilidades e {len(objetos)} unidades. História: {len(mapeados)}.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--gerar", action="store_true", help="Atualizar o Markdown do roteiro")
    args = parser.parse_args()
    dados = json.loads((ch.RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
    conferir(dados, ch.ler(args.pdf, dados))
    roteiro = json.loads((ch.PASTA / "12a-topicos.json").read_text(encoding="utf8"))
    texto = ch.markdown(roteiro, "História", "historia", "12a")
    destino = ch.PASTA / "12a-topicos.md"
    if args.gerar:
        destino.write_text(texto, encoding="utf8")
    elif destino.read_text(encoding="utf8") != texto:
        raise ValueError("Markdown desatualizado")
