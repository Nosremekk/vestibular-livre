"""Reconfere o inventário de Física e os descritores de Natureza no PDF do edital."""

import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path


def conferir(pdf):
    dados = json.loads((Path(__file__).resolve().parents[2] / "data/catalogo.json").read_text())
    matriz = next(d for d in dados["documentos"] if d["id"] == "enem-2026-matriz")
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != matriz["sha256"]:
        raise ValueError("Versão da matriz divergente")
    texto = subprocess.check_output(["pdftotext", "-layout", str(pdf.resolve()), "-"], encoding="utf8")
    paginas = [" ".join(p.split()) for p in texto.split("\f")]
    anexo = " ".join(paginas[16:18]).split("3.2 Química")[0]
    grupos = anexo.split("3.1 Física")[1].split("•")[1:]
    objetos = [o for o in dados["objetos"] if o["disciplina"] == "fisica"
               and o["fonte"]["documento"] == matriz["id"]]
    esperados = []
    for grupo in grupos:
        titulo, corpo = re.split(" [–-] ", grupo.strip(), 1)
        if titulo.endswith(" e radiação"):
            esperados.append((titulo, "radiação"))
        esperados.extend((titulo, frase) for frase in corpo.removesuffix(".").split(". "))
    if [(o["grupo"], o["nome"]) for o in objetos] != esperados:
        raise ValueError("Rever expressões e ordem do anexo nas páginas 17–18")
    area = " ".join(paginas[7:10])
    pares = [(f"C{bloco.split()[0]}", h) for bloco in area.split("Competência de área ")[1:]
             for h in re.findall(r"(H\d+) – ", bloco)]
    codigos = {c["id"]: c["codigo"] for c in dados["competencias"]
               if c["area"] == "ciencias-da-natureza" and c["fonte"]["documento"] == matriz["id"]}
    registros = [(codigos[h["competencia"]], h["codigo"]) for h in dados["habilidades"]
                 if h["competencia"] in codigos]
    if registros != pares:
        raise ValueError("Distribuição divergente nas páginas 8–10")
    print(len(objetos), "objetos,", len(codigos), "competências e", len(pares), "habilidades conferidos")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    conferir(parser.parse_args().pdf)
