"""Origem, integridade e limites da distribuição estática. Apenas biblioteca padrão."""

import gzip
import hashlib
import io
import json
import re
import subprocess
import tarfile
import urllib.request
import zlib
from pathlib import Path
from urllib.parse import urlsplit

REPO = "Nosremekk/vestibular-livre"
FLUXO = ".github/workflows/verify.yml"
REF = "refs/heads/main"
API = (f"https://api.github.com/repos/{REPO}/actions/workflows/verify.yml/runs"
       "?event=push&branch=main&status=success&per_page=10")
SHA = re.compile(r"[0-9a-f]{40}")
MIB = 1024 * 1024
LIMITE = 8 * MIB
OBRIGATORIOS = {"index.html", "404.html", "enem/index.html", "enem/matematica/index.html",
                "listas/index.html", "robots.txt", "sitemap.xml", "favicon.svg"}
ROTA = re.compile(r"(?:[a-z0-9-]+/)*index\.html|_astro/[\w.-]+\.[\w-]{8}\.(?:css|js)|listas/[a-z0-9-]+\.pdf",
                  re.ASCII)


class Recusado(ValueError):
    """Rejeição de conteúdo que exige revisão antes de nova tentativa."""


def exigir(condicao, mensagem):
    if not condicao:
        raise Recusado(mensagem)


def sha256(dados):
    return hashlib.sha256(dados).hexdigest()


class Redirecionamento(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Só os anexos do GitHub precisam de redirecionamento para armazenamento.
        if (urlsplit(req.full_url).hostname == "github.com" and
                urlsplit(newurl).netloc in {"release-assets.githubusercontent.com", "objects.githubusercontent.com"}
                and urlsplit(newurl).scheme == "https"):
            return super().redirect_request(req, fp, code, msg, headers, newurl)
        raise Recusado("Redirecionamento inesperado")


def obter(url, limite):
    pedido = urllib.request.Request(url, headers={"User-Agent": "VestibularLivre-site",
                                                   "Accept-Encoding": "identity", "Cache-Control": "no-cache"})
    with urllib.request.build_opener(Redirecionamento()).open(pedido, timeout=15) as resposta:
        exigir(resposta.status == 200, "Resposta HTTP inesperada")
        dados = resposta.read(limite + 1)
    exigir(0 < len(dados) <= limite, "Resposta vazia ou acima do limite")
    return dados


def candidato():
    execucoes = json.loads(obter(API, MIB))["workflow_runs"]
    aprovadas = [(r["run_number"], r["head_sha"]) for r in execucoes
                 if r["event"] == "push" and r["head_branch"] == "main" and r["path"] == FLUXO
                 and r["status"] == "completed" and r["conclusion"] == "success"
                 and r["head_repository"]["full_name"] == REPO
                 and type(r["run_number"]) is int and r["run_number"] > 0 and SHA.fullmatch(r["head_sha"])]
    return max(aprovadas, default=None)


def autenticar(pasta, commit):
    comando = [
        "/usr/local/bin/cosign", "verify-blob", "--bundle", str(pasta / "manifesto.sigstore.json"),
        "--certificate-identity", f"https://github.com/{REPO}/{FLUXO}@{REF}",
        "--certificate-oidc-issuer", "https://token.actions.githubusercontent.com",
        "--certificate-github-workflow-trigger", "push",
        "--certificate-github-workflow-sha", commit, str(pasta / "manifesto.json"),
    ]
    resultado = subprocess.run(comando, timeout=60, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    exigir(resultado.returncode == 0, "Falha na autenticação Sigstore. Conferir assinatura, relógio e acesso ao TUF")


def baixar(pasta, numero, commit, site):
    exigir(SHA.fullmatch(commit), "Commit inválido")
    base = f"https://github.com/{REPO}/releases/download/site-{commit}/"
    for nome, limite in [("manifesto.json", 4096), ("manifesto.sigstore.json", 256 * 1024)]:
        (pasta / nome).write_bytes(obter(base + nome, limite))
    autenticar(pasta, commit)
    try:
        m = json.loads((pasta / "manifesto.json").read_bytes())
    except (ValueError, RecursionError) as erro:
        raise Recusado("Manifesto ilegível") from erro
    arquivo = f"vestibular-livre-{commit}.tar.gz"
    exigir(isinstance(m, dict) and set(m) == {"formato", "commit", "execucao", "arquivo", "site", "bytes", "sha256"}
           and type(m["formato"]) is int and m["formato"] == 1 and m["commit"] == commit
           and type(m["execucao"]) is int and m["execucao"] == numero and m["site"] == site
           and m["arquivo"] == arquivo and type(m["bytes"]) is int and 0 < m["bytes"] <= LIMITE
           and isinstance(m["sha256"], str) and re.fullmatch("[a-f0-9]{64}", m["sha256"]),
           "Manifesto inválido ou de outra execução")
    esperado = m["sha256"] + "  " + arquivo + "\n"
    exigir(obter(base + arquivo + ".sha256", 256) == esperado.encode(), "Soma divergente do manifesto")
    dados = obter(base + arquivo, m["bytes"])
    exigir(len(dados) == m["bytes"] and sha256(dados) == m["sha256"], "Tamanho ou SHA-256 divergente")
    return dados


def extrair(dados, destino: Path, site):
    """Aceita somente registros USTAR regulares. Nunca usa permissões ou caminhos do sistema do produtor."""
    exigir(len(dados) <= LIMITE, "Pacote grande demais")
    try:
        with gzip.GzipFile(fileobj=io.BytesIO(dados)) as fluxo:
            bruto = fluxo.read(32 * MIB + 1)
        exigir(len(bruto) <= 32 * MIB, "Expansão excessiva")
        posicao = 0
        arquivos = {}
        while bruto[posicao:posicao + 512] != bytes(512):
            bloco = bruto[posicao:posicao + 512]
            exigir(len(bloco) == 512 and bloco[156:157] == b"0" and bloco[257:263] == b"ustar\0",
                   "Registro não regular ou formato inesperado")
            item = tarfile.TarInfo.frombuf(bloco, "ascii", "strict")
            nome = item.name
            exigir(len(arquivos) < 1024 and nome not in arquivos and not item.linkname
                   and (nome in OBRIGATORIOS or ROTA.fullmatch(nome)), "Caminho indevido ou repetido")
            exigir(0 < item.size <= 4 * MIB, "Tamanho de arquivo inválido")
            inicio = posicao + 512
            conteudo = bruto[inicio:inicio + item.size]
            exigir(len(conteudo) == item.size, "Arquivo truncado")
            posicao = inicio + ((item.size + 511) // 512) * 512
            if nome.endswith(".pdf"):
                exigir(conteudo.startswith(b"%PDF-") and conteudo.rstrip().endswith(b"%%EOF"), "PDF inválido")
            else:
                conteudo.decode("utf-8")
            arquivos[nome] = conteudo
        exigir(len(bruto) >= posicao + 1024 and not any(bruto[posicao:]), "Fim de pacote inválido")
    except (tarfile.TarError, EOFError, UnicodeError, gzip.BadGzipFile, zlib.error) as erro:
        raise Recusado("Pacote ilegível") from erro

    exigir(OBRIGATORIOS <= arquivos.keys(), "Faltam páginas ou recursos obrigatórios")
    exigir(f"Sitemap: {site}/sitemap.xml".encode() in arquivos["robots.txt"], "Domínio divergente")
    for extensao in (".css", ".js", ".pdf"):
        exigir(any(nome.endswith(extensao) for nome in arquivos), "Falta recurso " + extensao)
    for nome, conteudo in arquivos.items():
        if nome.endswith("index.html"):
            url = (site + "/" + nome.removesuffix("index.html")).encode()
            exigir(b'rel="canonical" href="' + url + b'"' in conteudo and
                   b"<loc>" + url + b"</loc>" in arquivos["sitemap.xml"], "Rota sem origem ou sitemap")
        if nome.endswith(".html"):
            for caminho in re.findall(rb'(?:href|src)="/([^#"?]*)', conteudo):
                local = caminho.decode()
                exigir((local + "index.html" if not local or local.endswith("/") else local) in arquivos,
                       "Referência interna ausente")
    destino.mkdir()
    for nome, conteudo in arquivos.items():
        caminho = destino / nome
        caminho.parent.mkdir(parents=True, exist_ok=True)
        with caminho.open("xb") as saida:
            saida.write(conteudo)
        caminho.chmod(0o644)
    return {nome: sha256(conteudo) for nome, conteudo in arquivos.items()}
