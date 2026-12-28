"""Gere listas a partir da raiz com python -m scripts.lists.generate --help."""

import argparse
import json
import subprocess
from pathlib import Path

from .render_pdf import renderizar

RAIZ = Path(__file__).resolve().parents[2]


def anos(valores):
    resultado = set()
    for valor in valores:
        inicio, separador, fim = valor.partition("-")
        a, b = int(inicio), int(fim if separador else inicio)
        if not 1000 <= a <= b <= 9999:
            raise ValueError("Intervalo de anos inválido")
        resultado.update(range(a, b + 1))
    return sorted(resultado)


def selecionar(filtros):
    processo = subprocess.run(["node", "scripts/lists/select.ts"], cwd=RAIZ,
                              input=json.dumps(filtros), text=True, capture_output=True)
    if processo.returncode:
        mensagens = processo.stderr.splitlines()
        motivo = next((m for m in mensagens if m.startswith("Error:")), processo.stderr)
        raise ValueError(motivo)
    return json.loads(processo.stdout)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    grupo = parser.add_mutually_exclusive_group()
    grupo.add_argument("--lista", help="ID de uma lista predefinida")
    grupo.add_argument("--predefinidas", action="store_true", help="Gera os PDFs públicos de referência")
    for nome in ("vestibulares", "disciplinas", "eixos", "topicos", "anos"):
        parser.add_argument("--" + nome, nargs="+")
    parser.add_argument("--secundarios", action="store_true")
    parser.add_argument("--quantidade", type=int)
    parser.add_argument("--ordem", choices=["cronologica", "aleatoria"])
    parser.add_argument("--gabarito", choices=["sem", "simples", "comentado"], default="simples")
    parser.add_argument("--modo", choices=["referencial", "integral"], default="referencial")
    parser.add_argument("--acervo", type=Path, default=Path("assets/questions"))
    parser.add_argument("--fontes", type=Path, default=Path("assets/questions/fontes"))
    parser.add_argument("--saida", type=Path, help="Arquivo PDF ou diretório para --predefinidas")
    args = parser.parse_args()

    filtros = {k: v for k, v in vars(args).items()
               if k not in ("gabarito", "modo", "acervo", "fontes", "saida", "lista", "predefinidas")
               and v is not None and v is not False}
    if (args.lista or args.predefinidas) and filtros:
        parser.error("Listas predefinidas têm seleção e ordem próprias")
    if args.predefinidas and (args.modo != "referencial" or args.gabarito != "simples"):
        parser.error("As listas públicas usam referências e gabarito simples")
    if args.quantidade is not None and args.quantidade < 1:
        parser.error("Quantidade deve ser positiva")
    if args.lista:
        filtros["lista"] = args.lista
    if args.predefinidas:
        filtros["predefinidas"] = True
    try:
        if args.anos:
            filtros["anos"] = anos(args.anos)
        for lista in selecionar(filtros):
            if args.predefinidas:
                arquivo = (args.saida or RAIZ / "public/listas") / (lista["id"] + ".pdf")
            else:
                arquivo = args.saida or Path("output/lists/lista.pdf")
                if arquivo.suffix.lower() != ".pdf" or any((RAIZ / pasta) in arquivo.resolve().parents for pasta in ("public", "dist")):
                    parser.error("Use um arquivo .pdf fora de public e dist para listas locais")
            arquivo.parent.mkdir(exist_ok=True, parents=True)
            acervo = args.acervo if args.modo == "integral" else None
            revisao = renderizar(lista, arquivo, args.gabarito, acervo, args.fontes)
            relatorio = arquivo.with_suffix(".revisao.json")
            if args.predefinidas:
                relatorio = RAIZ / "output/revisao" / relatorio.name
            relatorio.parent.mkdir(exist_ok=True, parents=True)
            relatorio.write_text(json.dumps(revisao, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            referencias = sum(item["modo"] == "referencial" for item in revisao)
            print(f"{arquivo} — {len(revisao)} questões, {referencias} por referência. Revisão em {relatorio}")
    except (OSError, ValueError) as erro:
        parser.error(str(erro))


if __name__ == "__main__":
    main()
