"""Fonte comum das auditorias de Ciências da Natureza do ENEM 2026."""

import hashlib
import json
import re
import subprocess
from pathlib import Path


RAIZ = Path(__file__).resolve().parents[2]


def ler_matriz(pdf):
    dados = json.loads((RAIZ / "data/catalogo.json").read_text(encoding="utf8"))
    matriz = next(d for d in dados["documentos"] if d["id"] == "enem-2026-matriz")
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != matriz["sha256"]:
        raise ValueError("Versão da matriz divergente")
    texto = subprocess.check_output(["pdftotext", "-layout", str(pdf.resolve()), "-"], encoding="utf8")
    paginas = [" ".join(p.split()) for p in texto.split("\f")]
    area = " ".join(paginas[7:10])
    pares = [(f"C{bloco.split()[0]}", h) for bloco in area.split("Competência de área ")[1:]
             for h in re.findall(r"(H\d+) – ", bloco)]
    codigos = {c["id"]: c["codigo"] for c in dados["competencias"]
               if c["area"] == "ciencias-da-natureza" and c["fonte"]["documento"] == matriz["id"]}
    registros = [(codigos[h["competencia"]], h["codigo"]) for h in dados["habilidades"]
                 if h["competencia"] in codigos]
    if len(codigos) != 8 or len(pares) != 30 or registros != pares:
        raise ValueError("Distribuição divergente nas páginas 8–10")
    return dados, matriz["id"], paginas
