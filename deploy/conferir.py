"""Verificação de pré-publicação local. Não substitui a assinatura OIDC na main."""

import json
import os
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

from .pacote import exigir, extrair, sha256


def conferir():
    pasta = Path("output/distribuicao")
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    nome = f"vestibular-livre-{commit}.tar.gz"
    site = json.loads(Path("data/projeto.json").read_text())["site"]
    dados = (pasta / nome).read_bytes()
    soma = sha256(dados)
    exigir((pasta / (nome + ".sha256")).read_text() == f"{soma}  {nome}\n", "SHA-256 inválido")
    exigir(json.loads((pasta / "manifesto.json").read_bytes()) == {
        "formato": 1, "site": site, "commit": commit, "arquivo": nome, "bytes": len(dados),
        "sha256": soma, "execucao": int(os.environ.get("GITHUB_RUN_NUMBER", "1")),
    }, "Metadados divergentes")
    with TemporaryDirectory() as pasta_teste:
        hashes = extrair(dados, Path(pasta_teste) / "site", site)
        dist = Path("dist")
        exigir(hashes == {str(p.relative_to(dist)): sha256(p.read_bytes())
                          for p in dist.rglob("*") if p.is_file()}, "Conteúdo divergente do build")
    print(f"Pacote conferido para {commit}, {len(hashes)} arquivos")


if __name__ == "__main__":
    conferir()
