"""Recortes autorizados. Coordenadas em pontos, com origem no canto superior esquerdo."""

import hashlib
import json
import math
import subprocess
from io import BytesIO
from pathlib import Path

from PIL import Image

TIPOS = {"enunciado", "apoio", "alternativas", "imagem", "grafico", "tabela", "formula", "creditos"}
ESCALA = 3  # 216 dpi


def exigir(condicao, motivo):
    if not condicao:
        raise ValueError(motivo)


def autorizado(registro):
    return (registro.get("reproducao") == "autorizada"
            and isinstance(registro.get("fundamento"), str) and registro["fundamento"].strip())


def pagina_pdf(pdf, pagina):
    processo = subprocess.run([
        "pdftoppm", "-f", str(pagina), "-l", str(pagina), "-singlefile",
        "-r", str(72 * ESCALA), "-png", str(pdf.resolve()),
    ], capture_output=True, check=True)
    exigir(not processo.stderr, "Rever avisos na renderização do PDF")
    with Image.open(BytesIO(processo.stdout)) as imagem:
        return imagem.convert("RGB")


def extrair(questao, acervo: Path, fontes: Path):
    """Ou todos os elementos são aceitos, ou a questão permanece referencial."""
    arquivo = acervo / questao["id"] / "manifesto.json"
    exigir(arquivo.is_file(), "Sem autorização documentada para a questão e seus elementos")
    ficha = json.loads(arquivo.read_text(encoding="utf-8"))
    exigir(ficha["questao"] == questao["id"] and ficha["sha256"] == questao["sha256"],
           "Questão ou versão divergente")
    exigir(autorizado(ficha), "Reprodução da questão não confirmada")
    exigir(ficha["revisao"] == "aprovada" and ficha["integra"] is True,
           "Integridade visual pendente de revisão")
    elementos = ficha["elementos"]
    tipos = {e["tipo"] for e in elementos}
    exigir({"enunciado", "alternativas"} <= tipos <= TIPOS, "Elementos incompletos ou desconhecidos")
    paginas = [e["pagina"] for e in elementos]
    exigir(all(type(p) is int for p in paginas) and sorted(set(paginas)) == questao["paginas"]
           and paginas == sorted(paginas), "Páginas divergentes ou fora de ordem")
    for e in elementos:
        exigir(autorizado(e) and isinstance(e["credito"], str) and e["credito"].strip(),
               "Elemento sem autorização ou crédito")
        r = e["regiao"]
        exigir(isinstance(r, list) and len(r) == 4
               and all(type(v) in (float, int) and math.isfinite(v) for v in r), "Região inválida")

    pdf = fontes / (questao["sha256"] + ".pdf")
    exigir(hashlib.sha256(pdf.read_bytes()).hexdigest() == questao["sha256"], "PDF divergente")
    recortes = []
    pagina = None
    for e in elementos:
        if pagina != e["pagina"]:
            pagina = e["pagina"]
            imagem = pagina_pdf(pdf, pagina)
        x, y, direita, base = [round(v * ESCALA) for v in e["regiao"]]
        exigir(0 <= x < direita <= imagem.width and 0 <= y < base <= imagem.height,
               "Região fora dos limites da página")
        dados = BytesIO()
        imagem.crop((x, y, direita, base)).save(dados, format="PNG")
        dados.seek(0)
        recortes.append((dados, (direita - x) / ESCALA, (base - y) / ESCALA, e["credito"]))
    return recortes
