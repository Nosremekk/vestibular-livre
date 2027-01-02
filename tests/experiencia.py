"""Ensaio opcional em Chromium sobre o build local. Veja docs/reports/08-experiencia.md."""

import json
import re
import sys
from io import BytesIO
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright
from pypdf import PdfReader

RAIZ = Path(__file__).resolve().parents[1]
TELAS = [(320, 640), (390, 844), (768, 1024), (1440, 900)]


def conferir_largura(pagina):
    assert pagina.evaluate("document.documentElement.scrollWidth <= innerWidth"), pagina.url


def conferir_links(pagina):
    invalidos = pagina.locator("a[href]").evaluate_all("""links => links.filter(a =>
      a.origin === location.origin ? a.target !== '' :
        a.target !== '_blank' || !a.relList.contains('noopener') || !a.relList.contains('noreferrer') ||
        !a.getAttribute('aria-label')?.includes('nova aba')
    ).map(a => a.href)""")
    assert not invalidos, (pagina.url, invalidos)


def abrir_externo(pagina, link):
    origem = pagina.url
    with pagina.context.expect_page() as evento:
        link.click()
    aba = evento.value
    aba.wait_for_load_state()
    assert aba.url == link.get_attribute("href")
    assert aba.evaluate("window.opener === null && document.referrer === ''")
    aba.close()
    assert pagina.url == origem


def conferir_banco(pagina):
    dados = json.loads((RAIZ / "data/catalogo.json").read_text())
    documentos = {d["id"]: d["url"] for d in dados["documentos"]}
    chaves = {g["questao"]: g for g in dados["gabaritos"]}
    itens = {q["id"]: q for q in dados["questoes"] if q["classificacao"]["estado"] == "classificada"
             and chaves[q["id"]]["situacao"] == "valida"}
    por_numero = {(id_.split("-")[1], str(q["numero"])): id_ for id_, q in itens.items()}
    assert len(por_numero) == len(itens)
    questoes = pagina.locator("#questoes li").evaluate_all("""itens => itens.map(li =>
        [li.querySelector('strong').textContent, li.querySelector('a').href])""")
    respostas = pagina.locator("#respostas a").evaluate_all("itens => itens.map(a => [a.textContent.trim(), a.href])")
    assert len(questoes) == len(respostas) == len(itens)
    for (titulo, prova), (letra, chave) in zip(questoes, respostas):
        ano, numero = re.findall(r"\d+", titulo)
        identificador = por_numero[ano, numero]
        fonte = itens.pop(identificador)["fonte"]
        gabarito = chaves[identificador]
        assert prova == documentos[fonte["documento"]] + "#page=" + str(fonte["paginas"][0])
        assert letra == gabarito["resposta"]
        assert chave == documentos[gabarito["fonte"]["documento"]] + "#page=" + str(gabarito["fonte"]["pagina"])
    assert not itens


def conferir_curriculo(pagina, base):
    localizar = pagina.locator
    pagina.goto(base + "/enem/")
    totais = localizar("main [data-total]")
    expect(totais).to_have_text(["0"] * 11)
    localizar('main [href="/enem/biologia/"]').press("Enter")
    expect(localizar("h1")).to_have_text("Biologia")
    expect(localizar("main details")).to_have_count(24)
    expect(localizar("main [data-topico]")).to_have_count(119)
    localizar("main summary").first.press("Enter")
    assert not localizar("main details").first.evaluate("e => e.open")
    localizar("main details").evaluate_all("grupos => grupos.forEach(g => g.open = true)")
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    localizar('[value="biologia-fotossintese"]').press("Space")
    localizar("#topico-biologia-fotossintese").press("Enter")
    pagina.reload()
    controle = localizar("main [data-topico]")
    expect(controle).to_be_checked()
    localizar("main summary").last.press("Enter")
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    pagina.goto(base + "/enem/")
    expect(totais).to_have_text(["0", "0", "0", "1", "0", "0", "0", "0", "0", "0", "0"])
    localizar('main [href="/enem/historia/"]').press("Enter")
    expect(localizar("h1")).to_have_text("História")
    expect(localizar("main details")).to_have_count(19)
    expect(localizar("main [data-topico]")).to_have_count(100)
    localizar('[value="historia-fontes"]').press("Space")
    localizar("#topico-historia-fontes").press("Enter")
    pagina.reload()
    expect(controle).to_be_checked()
    localizar("main details:not(.materiais) summary").press("Enter")
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    pagina.goto(base + "/enem/")
    localizar('main [href="/enem/geografia/"]').press("Enter")
    expect(localizar("h1")).to_have_text("Geografia")
    expect(localizar("main details")).to_have_count(16)
    expect(localizar("main [data-topico]")).to_have_count(83)
    localizar("main details").evaluate_all("grupos => grupos.forEach(g => g.open = true)")
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    aba = pagina.context.new_page()
    aba.goto(base + "/enem/geografia/geografia-escala/")
    outro = aba.locator("main [data-topico]")
    escala = localizar('[value="geografia-escala"]')
    escala.press("Space")
    expect(outro).to_be_checked()
    outro.press("Space")
    expect(escala).not_to_be_checked()
    aba.close()
    escala.press("Space")
    expect(localizar('[value="geografia-mapas"]')).not_to_be_checked()
    localizar("#topico-geografia-escala").press("Enter")
    pagina.reload()
    expect(controle).to_be_checked()
    expect(localizar("main .materiais a").first).to_be_visible()
    expect(localizar(".exercicios")).to_contain_text("1 questão relacionada")
    localizar("main details:not(.materiais) summary").press("Enter")
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    pagina.goto(base + "/enem/geografia/geografia-regime/")
    expect(pagina.get_by_role("heading", name="Leitura")).to_be_visible()
    expect(pagina.get_by_text("Ainda não há questões disponíveis para este tópico.")).to_be_visible()
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    pagina.goto(base + "/enem/")
    localizar('main [href="/enem/filosofia/"]').press("Enter")
    expect(localizar("h1")).to_have_text("Filosofia")
    expect(localizar("main details")).to_have_count(11)
    expect(localizar("main [data-topico]")).to_have_count(53)
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    aba = pagina.context.new_page()
    aba.goto(base + "/enem/filosofia/filosofia-logica/")
    logica = localizar('[value="filosofia-logica"]')
    logica.press("Space")
    expect(aba.locator("main [data-topico]")).to_be_checked()
    expect(localizar('[value="filosofia-argumentos"]')).not_to_be_checked()
    aba.close()
    localizar("#topico-filosofia-logica").press("Enter")
    pagina.reload()
    expect(controle).to_be_checked()
    expect(localizar(".materiais a").first).to_be_visible()
    expect(localizar(".exercicios")).to_be_visible()
    localizar("details.materiais summary").press("Enter")
    expect(localizar("details.materiais a").first).to_be_visible()
    localizar("main details:not(.materiais) summary").press("Enter")
    expect(localizar("main details:not(.materiais)")).to_contain_text("Recomendação do projeto")
    pagina.goto(base + "/enem/filosofia/filosofia-perguntas/")
    expect(pagina.get_by_text("Ainda não há questões disponíveis para este tópico.")).to_be_visible()
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    pagina.goto(base + "/enem/")
    localizar('main [href="/enem/sociologia/"]').press("Enter")
    expect(localizar("h1")).to_have_text("Sociologia")
    expect(localizar("main details")).to_have_count(11)
    expect(controle).to_have_count(64)
    pesquisa = localizar('[value="sociologia-pesquisa"]')
    aba = pagina.context.new_page()
    aba.goto(base + "/enem/sociologia/sociologia-pesquisa/")
    pesquisa.press("Space")
    expect(aba.locator("main [data-topico]")).to_be_checked()
    expect(localizar('[value="sociologia-indicadores"]')).not_to_be_checked()
    aba.locator("main [data-topico]").press("Space")
    expect(pesquisa).not_to_be_checked()
    aba.close()
    pesquisa.press("Space")
    localizar("#topico-sociologia-pesquisa").press("Enter")
    pagina.reload()
    expect(controle).to_be_checked()
    expect(localizar('main a[href*="youtube.com"]').first).to_be_visible()
    expect(pagina.get_by_text("Ainda não há questões disponíveis para este tópico.")).to_be_visible()
    fonte = localizar("main details").filter(has_text="Fonte curricular")
    fonte.locator("summary").press("Enter")
    expect(fonte).to_contain_text("Recomendação do projeto")
    pagina.evaluate("document.documentElement.style.fontSize = '200%'")
    conferir_largura(pagina)
    for rota in ("matematica/proporcoes", "fisica/fisica-radiacao", "quimica/quimica-fissao"):
        pagina.goto(f"{base}/enem/{rota}/")
        controle.press("Space")
    pagina.goto(base + "/enem/")
    localizar('main [href="/enem/portugues/"]').press("Enter")
    expect(localizar("main [data-topico]")).to_have_count(76)
    localizar("main [data-topico]").first.press("Space")
    pagina.goto(base + "/enem/")
    localizar('main [href="/enem/literatura/"]').press("Enter")
    expect(localizar("main [data-topico]")).to_have_count(81)
    localizar("main [data-topico]").first.press("Space")
    pagina.goto(base + "/enem/")
    localizar('main [href="/enem/artes/"]').press("Enter")
    expect(localizar("main [data-topico]")).to_have_count(70)
    localizar("main [data-topico]").first.press("Space")
    pagina.goto(base + "/enem/")
    expect(totais).to_have_text(["1"] * 11)
    pagina.goto(base + "/enem/biologia/biologia-fotossintese/")
    controle.press("Space")
    pagina.goto(base + "/enem/")
    expect(totais).to_have_text(["1", "1", "1", "0", "1", "1", "1", "1", "1", "1", "1"])


def exercitar(pagina, base):
    pagina.goto(base + "/listas/")
    localizar = pagina.locator
    gerar = localizar("[type=submit]")
    mais = localizar("#mais summary")
    quantidade = localizar("[name=quantidade]")
    expect(gerar).to_be_in_viewport(ratio=1)
    expect(quantidade).to_be_hidden()
    expect(localizar("output")).to_contain_text("820")
    localizar('[value="artes"]').uncheck()
    expect(localizar("output")).to_contain_text("796")
    localizar('[value="literatura"]').uncheck()
    expect(localizar("output")).to_contain_text("766 questões")
    localizar('[value="portugues"]').uncheck()
    expect(localizar("output")).to_contain_text("642 questões")
    localizar('[value="sociologia"]').uncheck()
    expect(localizar("output")).to_contain_text("613 questões")
    localizar('[value="filosofia"]').uncheck()
    expect(localizar("output")).to_contain_text("577 questões")
    localizar('[value="geografia"]').uncheck()
    expect(localizar("output")).to_contain_text("509 questões")
    localizar('[value="historia"]').uncheck()
    expect(localizar("output")).to_contain_text("433 questões")
    localizar('[value="matematica"]').uncheck()
    localizar('[value="fisica"]').uncheck()
    localizar('[value="quimica"]').uncheck()
    expect(localizar("output")).to_contain_text("71 questões")
    localizar('[value="biologia"]').uncheck()
    localizar('[value="quimica"]').check()
    expect(localizar("output")).to_contain_text("67 questões")
    mais.click()
    localizar("[name=secundarios]").check()
    expect(localizar("output")).to_contain_text("71 questões")
    localizar('[value="biologia"]').check()
    expect(localizar("output")).to_contain_text("142 questões")
    localizar('[value="quimica"]').uncheck()
    expect(localizar("output")).to_contain_text("75 questões")
    localizar("[type=reset]").click()
    expect(localizar("output")).to_contain_text("820 questões")
    mais.focus()
    pagina.keyboard.press("Enter")
    pagina.keyboard.press("Tab")
    expect(localizar("[name=anos]").first).to_be_focused()
    for ano in localizar("[name=anos]").all():
        ano.uncheck()
    expect(gerar).to_be_disabled()
    localizar("[name=anos]").first.check()
    quantidade.fill("0")
    mais.click()
    gerar.click()
    expect(quantidade).to_be_visible()
    expect(quantidade).to_be_focused()
    quantidade.fill("3")
    localizar("[name=ordem]").select_option("aleatoria")
    localizar("[name=gabarito]").select_option("sem")
    mais.click()
    gerar.click()
    expect(localizar("#questoes li")).to_have_count(3)
    expect(localizar("#respostas")).to_be_hidden()
    assert all("Gabarito" not in p.extract_text() for p in PdfReader(BytesIO(pagina.pdf())).pages)
    localizar("#voltar").click()
    expect(gerar).to_be_focused()
    expect(quantidade).to_have_value("3")
    localizar("[type=reset]").click()
    expect(localizar("output")).to_contain_text("820")
    localizar("#eixos summary").click()
    localizar('[value="matematica-estatistica"]').check()
    localizar('[value="matematica-probabilidade"]').check()
    localizar("#topicos summary").click()
    localizar('[value="probabilidade"]').check()
    mais.click()
    localizar("[name=secundarios]").check()
    conferir_largura(pagina)
    gerar.click()
    expect(localizar("#resultado h1")).to_have_text("Noções de probabilidade")
    localizar("#voltar").click()
    localizar("[type=reset]").click()
    expect(mais).to_contain_text("10")
    mais.click()
    quantidade.fill("820")
    gerar.click()
    conferir_banco(pagina)
    conferir_links(pagina)
    conferir_largura(pagina)
    if pagina.viewport_size["width"] == 390:
        abrir_externo(pagina, localizar("#questoes a").first)
        localizar("#respostas summary").click()
        abrir_externo(pagina, localizar("#respostas a").first)
        conferir_banco(pagina)
        localizar("#respostas summary").click()
        impresso = PdfReader(BytesIO(pagina.pdf(prefer_css_page_size=True)))
        texto = "\n".join(p.extract_text() for p in impresso.pages)
        assert texto.count("Gabarito") == 1 and texto.index("Gabarito") > texto.rindex("Questão")
        expect(localizar("#respostas ol")).to_be_hidden()


def testar(base):
    assert urlsplit(base).hostname in {"127.0.0.1", "localhost"}
    with sync_playwright() as p:
        navegador = p.chromium.launch(executable_path=which("chromium"))
        contexto = navegador.new_context(locale="pt-BR")
        # Testar a navegação real entre abas sem depender dos provedores.
        contexto.route(re.compile(r"^https://"), lambda rota: rota.fulfill(
            status=200, content_type="text/html", body="<title>Destino</title>"))
        pagina = contexto.new_page()
        erros = []
        pagina.on("pageerror", lambda erro: erros.append(str(erro)))
        for largura, altura in TELAS:
            pagina.set_viewport_size(dict(width=largura, height=altura))
            # Isolar o progresso do perfil temporário entre as larguras.
            perfil = navegador.new_context(locale="pt-BR", viewport=pagina.viewport_size)
            conferir_curriculo(perfil.new_page(), base)
            perfil.close()
            exercitar(pagina, base)
            print(largura, "px OK")

        for caminho in (RAIZ / "dist").rglob("*.html"):
            rota = caminho.relative_to(RAIZ / "dist").as_posix().removesuffix("index.html")
            pagina.goto(base + "/" + rota)
            conferir_links(pagina)
            conferir_largura(pagina)

        pagina.goto(base + "/enem/fisica/fisica-magnetico/")
        pagina.locator("details.materiais summary").focus()
        pagina.keyboard.press("Enter")
        video = "https://www.youtube.com/watch?v=oqwFZCRApmA"
        capitulos = pagina.locator(f'details.materiais a[href^="{video}"]')
        expect(capitulos).to_have_count(2)
        for link, inicio in zip(capitulos.all(), [43272, 45272]):
            expect(link).to_have_attribute("href", f"{video}&t={inicio}s")
            abrir_externo(pagina, link)

        pagina.goto(base + "/enem/sociologia/sociologia-classes/")
        pagina.locator("details.materiais summary").press("Enter")
        for inicio in (292, 450):
            abrir_externo(pagina, pagina.locator(f'a[href$="mZbgdo2JQho&t={inicio}s"]'))

        pagina.goto(base + "/listas/")
        pagina.locator('[data-lista="sociologia-cultura"]').press("Enter")
        expect(pagina.locator("#questoes li")).to_have_count(8)
        compartilhada = pagina.locator("#questoes li").filter(has_text="2026 — Questão 50")
        expect(compartilhada).to_contain_text("Etnocentrismo e relativismo cultural")

        pagina.goto(base + "/enem/historia/historia-cidade-industrial/")
        pagina.locator("details.materiais summary").press("Enter")
        abrir_externo(pagina, pagina.locator('a[href$="jyf44-qo4p4&t=157s"]'))
        pagina.goto(base + "/enem/matematica/areas/")
        controle = pagina.locator("[data-topico]")
        controle.check()
        pagina.reload()
        expect(controle).to_be_checked()
        abrir_externo(pagina, pagina.locator(".materiais a").first)
        mais_aulas = pagina.locator("details.materiais summary")
        mais_aulas.focus()
        pagina.keyboard.press("Enter")
        expect(pagina.locator("details.materiais a").first).to_be_visible()
        abrir_externo(pagina, pagina.locator("details.materiais a").last)
        expect(controle).to_be_checked()
        pagina.locator("main details:not(.materiais) summary").click()
        abrir_externo(pagina, pagina.locator("main details:not(.materiais) a").first)
        pagina.locator(".exercicios").click()
        expect(pagina.locator("[name=topicos]:checked")).to_have_value("areas")
        expect(pagina.locator("[name=secundarios]")).to_be_checked()
        pdfs = pagina.locator("aside a[download]")
        expect(pdfs).to_have_count(52)
        for link in pdfs.all():
            with pagina.expect_download() as evento:
                link.click()
            referencia = RAIZ / "public" / link.get_attribute("href").lstrip("/")
            assert evento.value.path().read_bytes() == referencia.read_bytes()
            # Espaçar cliques para respeitar o limite de downloads em rajada do Chromium.
            pagina.wait_for_timeout(200)
        assert not erros, erros
        print("Páginas, progresso, novas abas e downloads OK")
        navegador.close()


if __name__ == "__main__":
    testar(sys.argv[1].rstrip("/"))
