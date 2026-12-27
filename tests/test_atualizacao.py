"""Ensaios locais do canal de distribuição e da instalação, sem credenciais."""

import gzip
import io
import json
import tarfile
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from deploy import atualizar, pacote

SITE = "https://example.org"


def sha(n):
    return f"{n:040x}"


def conteudo(n):
    rotas = ["", "enem/", "enem/matematica/", "listas/"]
    arquivos = {
        "404.html": b"404", "favicon.svg": b"<svg/>",
        "robots.txt": f"Sitemap: {SITE}/sitemap.xml".encode(),
        "sitemap.xml": "".join(f"<loc>{SITE}/{r}</loc>" for r in rotas).encode(),
        "_astro/site.12345678.js": b"// teste", "_astro/site.12345678.css": b"body{}",
        "listas/teste.pdf": b"%PDF-1.4\n%%EOF",
    }
    for r in rotas:
        arquivos[r + "index.html"] = f'<link rel="canonical" href="{SITE}/{r}">{n}'.encode()
    return arquivos


def arquivo(arquivos, extra=None):
    saida = io.BytesIO()
    with tarfile.open(fileobj=saida, mode="w:gz", format=tarfile.USTAR_FORMAT) as tar:
        for nome, dados in arquivos.items():
            item = tarfile.TarInfo(nome)
            item.size = len(dados)
            tar.addfile(item, io.BytesIO(dados))
        if extra:
            tar.addfile(extra, io.BytesIO(b"x"))
    return saida.getvalue()


def anexos(n):
    nome = f"vestibular-livre-{sha(n)}.tar.gz"
    dados = arquivo(conteudo(n))
    soma = pacote.sha256(dados)
    manifesto = dict(formato=1, execucao=n, commit=sha(n), site=SITE,
                     arquivo=nome, bytes=len(dados), sha256=soma)
    return {nome: dados, nome + ".sha256": f"{soma}  {nome}\n".encode(),
            "manifesto.json": json.dumps(manifesto).encode(), "manifesto.sigstore.json": b"teste"}


def execucao(n):
    return dict(event="push", head_branch="main", head_repository={"full_name": pacote.REPO},
                run_number=n, head_sha=sha(n), conclusion="success", status="completed", path=pacote.FLUXO)


class Distribuicao(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)
        self.link = self.base / "publico/atual"
        self.versoes = self.base / "publico/versoes"
        self.assinatura = self.simular("deploy.pacote.subprocess.run")
        self.assinatura.return_value.returncode = 0
        self.rede = self.simular("deploy.pacote.obter")
        self.saude = self.simular("deploy.atualizar.obter")
        self.saude.side_effect = self.servir
        self.simular("deploy.atualizar.time.sleep")

    def simular(self, nome):
        contexto = patch(nome)
        self.addCleanup(contexto.stop)
        return contexto.start()

    def servir(self, url, limite):
        rota = url.removeprefix(SITE + "/").split("?")[0]
        return (self.link / (rota + "index.html" if not rota or rota.endswith("/") else rota)).read_bytes()

    def executar(self, n, arquivos=None, rollback=None):
        recursos = arquivos or anexos(n)

        def baixar(url, limite):
            if url == pacote.API:
                return json.dumps({"workflow_runs": [execucao(n)]}).encode()
            self.assertTrue(url.startswith(f"https://github.com/{pacote.REPO}/releases/download/site-{sha(n)}/"))
            return recursos[url.split("/")[-1]]

        self.rede.side_effect = baixar
        with atualizar.exclusivo(self.base):
            atualizar.Instalacao(self.base, SITE).executar(rollback)

    def test_instalacao_procedencia_e_repeticao(self):
        self.executar(1)
        self.assertEqual(self.link.readlink(), Path("versoes") / sha(1))
        comando = self.assinatura.call_args.args[0]
        for opcao, valor in {
            "--certificate-identity": "https://github.com/Nosremekk/vestibular-livre/.github/workflows/verify.yml@refs/heads/main",
            "--certificate-oidc-issuer": "https://token.actions.githubusercontent.com",
            "--certificate-github-workflow-sha": sha(1),
            "--certificate-github-workflow-trigger": "push",
        }.items():
            self.assertEqual(comando[comando.index(opcao) + 1], valor)
        self.executar(1)
        self.assertEqual(self.assinatura.call_count, 1)
        self.assertEqual(self.saude.call_count, 5)
        self.assertEqual((self.link / "index.html").stat().st_mode & 0o777, 0o644)

    def test_build_falho_pr_branch_e_origem_incorreta(self):
        for alteracao in [dict(conclusion="failure"), dict(event="pull_request"), dict(head_branch="outra"),
                          dict(path="outro"), dict(head_repository={"full_name": "outro"})]:
            self.rede.return_value = json.dumps({"workflow_runs": [{**execucao(8), **alteracao}]}).encode()
            atualizar.Instalacao(self.base, SITE).executar()
        self.assinatura.assert_not_called()
        self.assertFalse(self.link.is_symlink())
        self.rede.return_value = json.dumps({"workflow_runs": [execucao(3), execucao(9), execucao(1)]}).encode()
        self.assertEqual(pacote.candidato(), (9, sha(9)))

    def test_assinatura_recusada_sem_baixar_pacote(self):
        self.assinatura.return_value.returncode = 1
        with self.assertRaises(pacote.Recusado):
            self.executar(1)
        self.assertEqual(self.rede.call_count, 3)
        self.executar(1)
        self.assertEqual(self.rede.call_count, 4)
        self.assertFalse(self.link.is_symlink())

    def test_manifesto_tamanho_soma_e_pacote(self):
        self.executar(1)
        for n, alteracao in enumerate([{"bytes": 0}, {"bytes": pacote.LIMITE + 1}, {"commit": sha(1)},
                                       {"site": "outra"}, {"execucao": 1}, {"arquivo": "../site"},
                                       {"sha256": "0" * 64}, None, "soma", "pacote"], 2):
            r = anexos(n)
            if isinstance(alteracao, dict):
                m = json.loads(r["manifesto.json"])
                r["manifesto.json"] = json.dumps({**m, **alteracao}).encode()
            elif alteracao is None:
                r["manifesto.json"] = b"{"
            else:
                nome = next(iter(r)) + (".sha256" if alteracao == "soma" else "")
                r[nome] = b"X" + r[nome][1:]
            with self.subTest(alteracao=alteracao), self.assertRaises(pacote.Recusado):
                self.executar(n, r)
            self.assertEqual(self.link.resolve(), self.versoes / sha(1))

    def test_extracao_insegura(self):
        for nome, tipo in [("../fora", b"0"), ("/absoluto", b"0"), ("index.html", b"0"),
                           ("pasta/../../index.html", b"0"), ("install.sh", b"0"), (".env", b"0"),
                           ("link/index.html", b"2"), ("link/index.html", b"1"), ("dispositivo", b"3")]:
            item = tarfile.TarInfo(nome)
            item.type = tipo
            if tipo in (b"1", b"2"):
                item.linkname = "../fora"
            item.size = 1 if tipo == b"0" else 0
            with self.subTest(nome=nome), self.assertRaises(pacote.Recusado):
                pacote.extrair(arquivo(conteudo(1), item), self.base / "nova", SITE)
        for dados in [arquivo({}), b"erro", gzip.compress(bytes(33 * pacote.MIB)),
                      arquivo({**conteudo(1), "index.html": b"x" * (4 * pacote.MIB + 1)})]:
            with self.assertRaises(pacote.Recusado):
                pacote.extrair(dados, self.base / "nova", SITE)
        self.assertFalse((self.base / "fora").exists())
        self.assertFalse((self.base / "nova").exists())

    def test_exclusao_mutua(self):
        with atualizar.exclusivo(self.base), self.assertRaises(BlockingIOError):
            self.executar(1)
        self.rede.assert_not_called()

    def test_rollback_automatico_e_bloqueio(self):
        self.executar(1)
        self.saude.side_effect = lambda url, limite: (
            b"incorreto" if sha(2) in url else self.servir(url, limite))
        with self.assertRaises(pacote.Recusado):
            self.executar(2)
        self.executar(2)
        self.assertEqual(self.assinatura.call_count, 2)
        self.assertEqual(self.link.resolve(), self.versoes / sha(1))
        self.assertFalse((self.versoes / sha(2)).exists())

    def test_primeira_ativacao_falha(self):
        self.saude.side_effect = TimeoutError()
        with self.assertRaises(pacote.Recusado):
            self.executar(1)
        self.assertFalse(self.link.is_symlink())

    def test_reversao_manual_retencao_e_nao_regressao(self):
        for n in range(1, 8):
            self.executar(n)
        self.assertEqual({p.name for p in self.versoes.iterdir()}, {sha(i) for i in range(3, 8)})
        self.executar(7, rollback="anterior")
        self.executar(7)
        self.executar(2)
        self.assertEqual(self.link.resolve(), self.versoes / sha(6))
        self.executar(7, rollback=sha(3))
        self.executar(8)
        self.assertTrue((self.versoes / sha(3)).is_dir())
        self.assertEqual(len(list(self.versoes.iterdir())), 5)

    def test_retomada_apos_interrupcao(self):
        self.executar(1)
        self.saude.side_effect = KeyboardInterrupt()
        with self.assertRaises(KeyboardInterrupt):
            self.executar(2)
        self.saude.side_effect = self.servir
        self.executar(2)
        self.assertEqual(self.link.readlink(), Path("versoes") / sha(1))

    def test_rollback_recusa_alteracoes_locais(self):
        self.executar(1)
        self.executar(2)
        destino = self.versoes / sha(1)
        extra = destino / "extra"
        extra.write_text("inesperado")
        with self.assertRaises(pacote.Recusado):
            self.executar(2, rollback="anterior")
        extra.unlink()
        (destino / "listas").rename(destino / "originais")
        (destino / "listas").symlink_to("originais")
        with self.assertRaises(pacote.Recusado):
            self.executar(2, rollback="anterior")
        self.assertEqual(self.link.resolve(), self.versoes / sha(2))

    def test_limite_de_tentativas_de_download(self):
        with patch("deploy.atualizar.baixar", side_effect=TimeoutError()) as baixar:
            for _ in range(3):
                with self.assertRaises(TimeoutError):
                    self.executar(1)
            self.executar(1)
            self.assertEqual(baixar.call_count, 3)
        self.executar(2)
        self.assertEqual(self.link.resolve(), self.versoes / sha(2))

    def test_conteudo_e_dominios(self):
        for nome, dados in [("index.html", b"sem origem"), ("sitemap.xml", b"<urlset/>"),
                            ("404.html", b'<a href="/ausente/">'), ("listas/teste.pdf", b"HTML"),
                            ("robots.txt", b"Sitemap: https://example.net/sitemap.xml")]:
            with self.subTest(nome=nome), self.assertRaises(pacote.Recusado):
                pacote.extrair(arquivo({**conteudo(1), nome: dados}), self.base / "nova", SITE)
        self.assertFalse((self.base / "nova").exists())

    def test_redirecionamento_restrito_a_anexos(self):
        from urllib.request import Request

        destino = "https://release-assets.githubusercontent.com/anexo"
        origem = Request("https://github.com/" + pacote.REPO + "/releases/download/site-teste/a")
        redirecionar = pacote.Redirecionamento().redirect_request
        self.assertEqual(redirecionar(origem, None, 302, "", {}, destino).full_url, destino)
        for pedido, url in [(origem, destino.replace("https:", "http:")), (origem, SITE),
                            (Request(SITE), destino), (Request(pacote.API), destino)]:
            with self.assertRaises(pacote.Recusado):
                redirecionar(pedido, None, 302, "", {}, url)
