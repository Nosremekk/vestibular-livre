"""Consumidor local da distribuição estática. Execute com python3 -Es -m deploy.atualizar."""

import argparse
import fcntl
import json
import logging
import os
import shutil
import tempfile
import time
from contextlib import contextmanager
from http.client import HTTPException
from pathlib import Path
from subprocess import TimeoutExpired
from urllib.parse import urlsplit

from .pacote import SHA, MIB, Recusado, baixar, candidato, exigir, extrair, obter, sha256


@contextmanager
def exclusivo(base):
    with (base / "lock").open("a") as arquivo:
        fcntl.flock(arquivo, fcntl.LOCK_EX | fcntl.LOCK_NB)
        yield


def conferir(site, commit, hashes):
    pdf = next(nome for nome in hashes if nome.endswith(".pdf"))
    for nome in ("index.html", "enem/matematica/index.html", "listas/index.html", pdf, "sitemap.xml"):
        rota = nome.removesuffix("index.html")
        corpo = obter(f"{site}/{rota}?vl={commit}", 4 * MIB)
        exigir(sha256(corpo) == hashes[nome], "Conteúdo HTTPS divergente em " + nome)


def conferir_local(pasta, hashes):
    exigir(not pasta.is_symlink() and pasta.is_dir(), "Versão local inválida")
    encontrados = set()
    for arquivo in pasta.rglob("*"):
        exigir(not arquivo.is_symlink(), "Link indevido na versão local")
        if arquivo.is_dir():
            continue
        nome = arquivo.relative_to(pasta).as_posix()
        exigir(nome in hashes and arquivo.is_file() and arquivo.stat().st_size <= 4 * MIB
               and sha256(arquivo.read_bytes()) == hashes[nome], "Arquivos locais divergentes")
        encontrados.add(nome)
    exigir(encontrados == hashes.keys(), "Versão local incompleta")


class Instalacao:
    def __init__(self, base, site):
        url = urlsplit(site)
        exigir(url.scheme == "https" and url.hostname and site == "https://" + url.hostname,
               "Configure a origem HTTPS local")
        self.site = site
        self.base = base
        self.publico = base / "publico"
        self.versoes = self.publico / "versoes"
        self.versoes.mkdir(parents=True, exist_ok=True)
        self.atual = self.publico / "atual"
        self.arquivo = base / "estado.json"
        self.estado = (json.loads(self.arquivo.read_text()) if self.arquivo.exists() else
                       dict(ativa=None, anterior=None, maior=0, validas={}, rejeitadas=[], pendente=None))

    def salvar(self):
        temporario = self.base / "estado.tmp"
        temporario.write_text(json.dumps(self.estado, sort_keys=True) + "\n")
        temporario.chmod(0o600)
        temporario.replace(self.arquivo)

    def apontar(self, commit):
        if commit is None:
            self.atual.unlink(missing_ok=True)
            return
        exigir(SHA.fullmatch(commit) and (self.versoes / commit).is_dir(), "Versão local ausente")
        link = self.publico / ".proxima"
        link.unlink(missing_ok=True)
        link.symlink_to("versoes/" + commit)
        link.replace(self.atual)

    def verificar(self, commit, hashes):
        for tentativa in range(3):
            try:
                conferir(self.site, commit, hashes)
                return
            except (OSError, HTTPException, Recusado) as erro:
                if tentativa == 2:
                    raise Recusado("Conferência HTTPS falhou para " + commit) from erro
                time.sleep(2)

    def recusar(self, commit):
        if commit not in self.estado["rejeitadas"]:
            self.estado["rejeitadas"].append(commit)
        self.salvar()

    def restaurar(self):
        e = self.estado
        falha, anterior = e["pendente"], e["ativa"]
        logging.warning("Restaurando %s após falha ou interrupção de %s", anterior, falha)
        self.apontar(anterior)
        if falha not in e["validas"]:
            self.recusar(falha)
            if (self.versoes / falha).exists():
                shutil.rmtree(self.versoes / falha)
        e["pendente"] = None
        self.salvar()
        if anterior:
            self.verificar(anterior, e["validas"][anterior]["hashes"])

    def limpar(self):
        e = self.estado
        validas = e["validas"]
        for commit in sorted(validas, key=lambda c: validas[c]["numero"]):
            if len(validas) <= 5:
                break
            if commit not in (e["ativa"], e["anterior"]):
                pasta = self.versoes / commit
                if pasta.exists():
                    shutil.rmtree(pasta)
                del validas[commit]
                self.salvar()
                logging.info("Versão expirada %s", commit)

    def ativar(self, commit, registro, nova=None):
        e = self.estado
        e["pendente"] = commit
        self.salvar()
        try:
            if nova:
                nova.rename(self.versoes / commit)
            self.apontar(commit)
            self.verificar(commit, registro["hashes"])
        except Exception:
            self.restaurar()
            raise
        e["validas"][commit] = registro
        e.update(anterior=e["ativa"], ativa=commit, pendente=None, maior=max(e["maior"], registro["numero"]))
        self.salvar()
        logging.info("Ativa %s, anterior %s", commit, e["anterior"])
        self.limpar()

    def executar(self, rollback=None):
        e = self.estado
        if e["pendente"]:
            self.restaurar()
            return
        if self.atual.is_symlink():
            exigir(e["ativa"] and os.readlink(self.atual) == "versoes/" + e["ativa"],
                   "Link atual divergente do estado local")
        else:
            exigir(not self.atual.exists() and not e["ativa"], "Estado local inconsistente")
        self.limpar()
        if rollback is not None:
            commit = e["anterior"] if rollback == "anterior" else rollback
            exigir(commit in e["validas"] and commit != e["ativa"], "Destino de reversão indisponível")
            registro = e["validas"][commit]
            conferir_local(self.versoes / commit, registro["hashes"])
            self.ativar(commit, registro)
            return

        versao = candidato()
        if not versao:
            logging.info("Nenhuma execução aprovada")
            return
        numero, commit = versao
        if numero <= e["maior"] or commit in e["validas"] or commit in e["rejeitadas"]:
            logging.info("Sem atualização elegível para %s", commit)
            return
        logging.info("Validando execução %d, commit %s", numero, commit)
        exigir(not (self.versoes / commit).exists(), "Diretório de versão já existe")
        with tempfile.TemporaryDirectory(dir=self.base, prefix="entrada-") as tmp:
            pasta = Path(tmp)
            nova = pasta / "site"
            try:
                dados = baixar(pasta, numero, commit, self.site)
                hashes = extrair(dados, nova, self.site)
            except Recusado:
                self.recusar(commit)
                raise
            except (HTTPException, OSError, TimeoutExpired):
                tentativas = e.get("tentativas", {})
                n = tentativas.get(commit, 0) + 1
                e["tentativas"] = {commit: n}
                if n >= 3:
                    self.recusar(commit)
                else:
                    self.salvar()
                raise
            self.ativar(commit, dict(numero=numero, hashes=hashes), nova)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--raiz", type=Path, default=Path("/var/lib/vestibular-livre"))
    parser.add_argument("--config", type=Path, default=Path("/etc/vestibular-livre/projeto.json"))
    parser.add_argument("--rollback", nargs="?", const="anterior")
    args = parser.parse_args()
    os.umask(0o022)
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    try:
        with exclusivo(args.raiz):
            site = json.loads(args.config.read_text())["site"]
            Instalacao(args.raiz, site).executar(args.rollback)
    except BlockingIOError:
        logging.info("Atualização já em andamento")
    except Recusado as erro:
        logging.error("%s", erro)
        return 1
    except Exception as erro:
        # Não registrar URLs temporárias de redirecionamento ou dados privados.
        logging.error("Operação interrompida (%s)", type(erro).__name__)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
