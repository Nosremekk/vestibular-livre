# 08A a 08C — Experiência de uso e navegação

## 08A — Diagnóstico antes das alterações

A base da revisão é `d47e85f` da main, com o PR #12 integrado. O primeiro ensaio usou o [site em produção](https://vestibular.nosreme.cloud) em Chromium, com perfis temporários. A inspeção foi técnica, sem estudo com estudantes. As imagens registram a página inteira. As alturas abaixo delimitam a primeira tela.

| Janela em pixels | Borda inferior de “Gerar lista” desde o topo | Captura em produção |
| --- | ---: | --- |
| 320 × 640 | 1.008 px | [Listas](08/antes-listas-320.png) |
| 390 × 844 | 1.008 px | [Listas](08/antes-listas-390.png) |
| 768 × 1.024 | 765 px | [Listas](08/antes-listas-768.png) |
| 1.440 × 900 | 832 px | [Listas](08/antes-listas-1440.png) |

- O formulário mostra 13 campos e botões ao abrir a página, contando `input`, `select` e `button` visíveis. Os anos precedem o assunto e ocupam duas linhas no celular. Quantidade, ordem e gabarito usam uma linha cada. A ação principal e a contagem ficam fora da primeira tela nas duas menores larguras.
- Os títulos das listas prontas usam o mesmo tamanho e peso de “Listas prontas”. A hierarquia entre seção e ações fica pouco distinta. O ícone sugere download, mas os quatro links dizem apenas “PDF” e não têm o atributo `download`.
- [Áreas de figuras planas](08/antes-topico-390.png) repete três vezes a autoria. No catálogo há 27 tópicos com mais de um material e autoria idêntica em toda a seleção. Os títulos, a ordem e as autorias de conjuntos mistos precisam ser preservados.
- A abertura de uma aula da OBMEP devolveu HTTP 200 na própria aba. A fonte curricular, os documentos oficiais e os links de prova e resposta no [resultado](08/antes-resultado-390.png) também substituem a página. Uma lista personalizada fica na memória da página, o que torna arriscado sair dela para consultar o enunciado. As setas de saída estão presentes em apenas parte desses links.

Nas quatro larguras foram exercitados o início, os quatro vestibulares, os estados de preparação, os 14 eixos e 61 controles de Matemática, a abertura por teclado de um eixo, a marcação, a recarga, o retorno à disciplina e a desmarcação. O atalho de exercícios de Áreas selecionou o tópico e os vínculos secundários. Foram conferidos os filtros, o retorno à montagem, as quatro listas prontas e a impressão de três referências com gabarito ao final. Os quatro PDFs próprios responderam HTTP 200 e foram lidos com o pypdf. Não se observou rolagem horizontal nas telas testadas. Não houve avaliação audiovisual nem alteração de materiais.

## 08B — Comparação com o build local

As capturas posteriores usam o mesmo navegador, larguras, alturas e escala inicial. O build foi servido localmente com Caddy e a política de segurança do projeto. Não houve implantação nesta revisão.

| Largura | Antes | Depois | Final do botão após a mudança | Redução do deslocamento vertical |
| --- | --- | --- | ---: | ---: |
| 320 px | [Produção](08/antes-listas-320.png) | [Revisão](08/depois-listas-320.png) | 581 px | 427 px |
| 390 px | [Produção](08/antes-listas-390.png) | [Revisão](08/depois-listas-390.png) | 581 px | 427 px |
| 768 px | [Produção](08/antes-listas-768.png) | [Revisão](08/depois-listas-768.png) | 576 px | 189 px |
| 1.440 px | [Produção](08/antes-listas-1440.png) | [Revisão](08/depois-listas-1440.png) | 643 px | 189 px |

A contagem e **Gerar lista** ficam inteiramente visíveis nas quatro janelas. O formulário começa com três campos e botões visíveis pelo mesmo critério da auditoria, além de três controles expansíveis. **Temas** seleciona eixos e restringe as opções de **Tópicos**. [Mais filtros](08/depois-filtros-390.png) reúne os cinco ajustes complementares. O limite solicitado aparece no grupo recolhido. Uma quantidade inválida reabre o grupo ao enviar. **Limpar filtros** aparece após mudanças.

Os nomes das listas prontas passam a usar a tipografia das ações, abaixo dos títulos de seção na hierarquia. A autoria comum aparece no início da seção de materiais. Em conjuntos mistos, cada material mantém seu crédito.

| Comparação a 390 px | Antes | Depois |
| --- | --- | --- |
| Montagem | ![Montagem em produção](08/antes-listas-390.png) | ![Montagem revisada](08/depois-listas-390.png) |
| Tópico | [Áreas em produção](08/antes-topico-390.png) | [Áreas com autoria compartilhada](08/depois-topico-390.png) |
| Referências e gabarito | [Resultado em produção](08/antes-resultado-390.png) | [Resultado com indicação de nova aba](08/depois-resultado-390.png) |

## 08C — Navegação e downloads

A conferência do HTML das 69 páginas encontrou 429 ocorrências de links externos com `target="_blank"`, `rel="noopener noreferrer"` e aviso de nova aba no nome acessível. As 684 ocorrências internas não têm `target`. Os números incluem links repetidos de navegação. Cada PDF pronto ganhou a ação **Baixar PDF** com `download`. Os [testes do ENEM](../../research/enem/08-navegacao.md) registram o recorte de materiais e questões.

Os links de prova e gabarito gerados no navegador receberam os mesmos atributos. O ensaio automatizado abriu abas reais com respostas externas simuladas. Conferiu URL, fragmento, `window.opener` nulo, referência de origem vazia e preservação da lista. Em uma verificação separada, a primeira aula de Áreas abriu o portal real da OBMEP em outra aba, no fragmento previsto e com o mesmo isolamento. A decisão entre aba e janela pertence ao navegador.

## Testes e reprodução

- `npm run verify` aprovou 35 testes, sem erros, avisos ou sugestões do Astro. O comando `python -m unittest discover -s tests -p 'test_*.py' -v` aprovou 20 testes.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` validaram 87 arquivos públicos, 887.788 bytes antes da compactação e 57.416 bytes compactados neste ambiente. Capturas e relatórios ficam fora do pacote.
- No Chromium, foram testados teclado e foco, anos vazios, quantidade inválida, temas combinados, restrição por tópico, vínculos secundários, sorteio, retorno, restauração do padrão, impressão com gabarito recolhido e sem respostas. A lista completa impressa teve um único gabarito após a última questão. Os quatro downloads corresponderam aos arquivos locais.
- Testes adicionais a 320 px cobriram os links de PDFs e documentos sem JavaScript, progresso com armazenamento inválido e indisponível e ampliação CSS de 200% no início, ENEM, Matemática, Áreas e Listas. Não houve rolagem horizontal da página nos casos medidos. A ampliação CSS não substitui ensaios em dispositivos físicos, outros motores ou leitores de tela.

O [ensaio de navegador](../../tests/experiencia.py) é opcional e usa Playwright para Python, Chromium e pypdf. Não integra o build nem exige um serviço adicional em produção. Após o [preparo local](../LIST_GENERATION.md#instalação-local), execute `npm run verify` e mantenha `npm run preview` em um terminal. Em outro, com o ambiente virtual ativo, use o endereço local indicado pelo Astro.

```sh
python -m pip install -r scripts/lists/requirements-test.txt playwright==1.62.0
# Se não houver chromium no PATH
python -m playwright install chromium
python tests/experiencia.py http://localhost:4321
```

O ensaio não revisa a disponibilidade individual dos provedores. A classificação, os gabaritos e a curadoria permanecem inalterados. As listas continuam referenciais.
