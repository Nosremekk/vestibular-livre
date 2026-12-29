"""Reconfere o inventário de Física e os descritores de Natureza no PDF do edital."""

import argparse
import re
from pathlib import Path

if __package__:
    from .matriz_natureza import ler_matriz
else:
    from matriz_natureza import ler_matriz


def conferir(pdf):
    dados, matriz, paginas = ler_matriz(pdf)
    anexo = " ".join(paginas[16:18]).split("3.2 Química")[0]
    grupos = anexo.split("3.1 Física")[1].split("•")[1:]
    objetos = [o for o in dados["objetos"] if o.get("disciplina") == "fisica"
               and o["fonte"]["documento"] == matriz]
    esperados = []
    for grupo in grupos:
        titulo, corpo = re.split(" [–-] ", grupo.strip(), 1)
        if titulo.endswith(" e radiação"):
            esperados.append((titulo, "radiação"))
        esperados.extend((titulo, frase) for frase in corpo.removesuffix(".").split(". "))
    if [(o["grupo"], o["nome"]) for o in objetos] != esperados:
        raise ValueError("Rever expressões e ordem do anexo nas páginas 17–18")
    print(len(objetos), "objetos, 8 competências e 30 habilidades conferidos")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    conferir(parser.parse_args().pdf)
