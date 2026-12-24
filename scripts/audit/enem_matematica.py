"""Compara o inventário de Matemática do ENEM 2026 com o PDF citado no edital."""

import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path


def conferir(pdf: Path) -> None:
    raiz = Path(__file__).resolve().parents[2]
    dados = json.loads((raiz / "data/catalogo.json").read_text(encoding="utf-8"))
    matriz = next(d for d in dados["documentos"] if d["id"] == "enem-2026-matriz")
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != matriz["sha256"]:
        raise SystemExit("O PDF diverge da versão auditada. Confira a vigência antes de atualizar.")

    texto = subprocess.check_output(
        ["pdftotext", "-layout", "-enc", "UTF-8", str(pdf.resolve()), "-"], encoding="utf-8"
    )
    paginas = [" ".join(p.split()) for p in texto.split("\f")]
    grupos = paginas[15].split("•")[1:]
    if len(grupos) != 5:
        raise SystemExit("Confira a extração da página 16. Esperavam-se cinco grupos.")

    objetos = [o for o in dados["objetos"] if o["id"].startswith("enem-2026-mat-")]
    total = 0
    for trecho in grupos:
        grupo, original = trecho.strip().split(": ", 1)
        itens = [o for o in objetos if o["grupo"] == grupo]
        nomes = [o["nome"] for o in itens]
        # A matriz usa vírgulas no primeiro grupo e antes do último sistema de equações.
        if grupo == "Conhecimentos numéricos":
            recomposto = ", ".join(nomes)
        elif grupo == "Conhecimentos algébricos/geométricos":
            recomposto = "; ".join(nomes[:-1]) + ", " + nomes[-1]
        else:
            recomposto = "; ".join(nomes)
        if recomposto + "." != original:
            raise SystemExit(f"Expressões ou ordem divergentes em {grupo}.")
        total += len(itens)
    if total != len(objetos) or any(o["fonte"]["documento"] != matriz["id"] for o in objetos):
        raise SystemExit("Há objetos fora da matriz ou dos grupos conferidos.")

    area = " ".join(paginas[4:7])
    pares = []
    for bloco in area.split("Competência de área ")[1:]:
        numero = bloco.split()[0]
        pares.extend((f"C{numero}", h) for h in re.findall(r"(H[0-9]+) - ", bloco))
    competencias = {c["id"]: c["codigo"] for c in dados["competencias"]}
    catalogados = [
        (competencias[h["competencia"]], h["codigo"])
        for h in dados["habilidades"] if h["id"].startswith("enem-2026-mat-")
    ]
    if sorted(pares) != sorted(catalogados):
        raise SystemExit("Distribuição de habilidades divergente nas páginas 5 a 7.")
    print(f"PDF conferido. {total} objetos em cinco grupos e {len(pares)} habilidades.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path, help="Arquivo local da matriz do item 3.1")
    conferir(parser.parse_args().pdf)
