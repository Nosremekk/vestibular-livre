"""Lotes locais e promoção explícita de um PDF aprovado, sem servidor."""

import argparse
import json
import re
import unicodedata
from datetime import date
from hashlib import sha256
from pathlib import Path
from tempfile import TemporaryDirectory

from .generate import RAIZ, selecionar
from .render_pdf import renderizar
from scripts.questions.extract import exigir


def validar_licencas(lista, acervo, canal):
    ids = [q["id"] for q in lista["questoes"]]
    exigir(ids and len(ids) == len(set(ids)), "Lote vazio ou duplicado")
    limites = []
    for chave in ids:
        ficha = json.loads((acervo / chave / "manifesto.json").read_text(encoding="utf8"))
        for parte in [ficha, *ficha["elementos"]]:
            limites.append(date.fromisoformat(parte["ate"]))
            exigir(isinstance(parte["canais"], list) and canal in parte["canais"]
                   and limites[-1] >= date.today(),
                   "Vigência ou canal incompatível em " + chave)
    return ids, min(limites).isoformat()


def integral(lista, pasta, acervo, fontes, aprovacao=None):
    """Um artefato só sai da área temporária se todos os itens passarem."""
    ids, limite = validar_licencas(lista, acervo, "local")
    if aprovacao is not None:
        for canal in ("site", "releases"):
            validar_licencas(lista, acervo, canal)
    pasta.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=pasta) as tmp:
        arquivo = Path(tmp) / (lista["id"] + "-integral.pdf")
        relatorio = renderizar(lista, arquivo, "simples", acervo, fontes)
        exigir([r["id"] for r in relatorio] == ids and all(
            r["modo"] == "integral" for r in relatorio), "Composição incompleta")
        if aprovacao is not None:
            exigir(aprovacao == {"questoes": ids, "ate": limite, "sha256": sha256(arquivo.read_bytes()).hexdigest()},
                   "PDF diferente da revisão editorial")
        return arquivo.replace(pasta / arquivo.name)


def gerar(args):
    if args.publicar:
        # Apenas listas nomeadas e com aprovação versionada podem entrar em public.
        aprovacoes = json.loads((RAIZ / "data/integrais.json").read_text())
        exigir(isinstance(aprovacoes.get(args.publicar), dict), "Lista sem aprovação pública")
        lista, = selecionar({"lista": args.publicar})
        integral(lista, RAIZ / "public/listas", args.acervo, args.fontes, aprovacoes[args.publicar])
        return
    pasta = RAIZ / "output/lotes"
    filtros = {"secundarios": args.secundarios}
    if args.vestibulares:
        filtros["vestibulares"] = args.vestibulares
    listas = selecionar({"lista": args.lista} if args.lista else {"agrupar": args.agrupar, **filtros})
    exigir(listas, "Sem itens para os filtros")
    pasta.mkdir(parents=True, exist_ok=True)
    nomes = set()
    for lista in listas:
        if args.agrupar:
            nome = unicodedata.normalize("NFKD", lista["id"]).encode("ascii", "ignore").decode()
            lista["id"] = args.agrupar + "-" + re.sub("[^a-z0-9]+", "-", nome.lower())
        exigir(lista["id"] not in nomes, "Nomes de saída coincidentes")
        nomes.add(lista["id"])
        if args.integral or args.lista:
            integral(lista, pasta, args.acervo, args.fontes)
        else:
            renderizar(lista, pasta / (lista["id"] + ".pdf"))
    print(len(listas), "listas em", pasta)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    grupo = parser.add_mutually_exclusive_group(required=True)
    grupo.add_argument("--agrupar", choices=["eixos", "topicos"])
    grupo.add_argument("--lista")
    grupo.add_argument("--publicar")
    parser.add_argument("--integral", action="store_true")
    parser.add_argument("--vestibulares", nargs="+")
    parser.add_argument("--secundarios", action="store_true")
    parser.add_argument("--acervo", type=Path, default=Path("assets/questions"))
    parser.add_argument("--fontes", type=Path, default=Path("assets/questions/fontes"))
    args = parser.parse_args()
    if not args.agrupar and (args.vestibulares or args.secundarios):
        parser.error("Filtros exigem agrupamento")
    gerar(args)
