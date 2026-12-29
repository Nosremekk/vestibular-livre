# 11E — Listas de Biologia e consolidação técnica

A base foi o [PR #27](https://github.com/Nosremekk/vestibular-livre/pull/27), integrado à main em `a5c2e6a`. A [curadoria 11C](11c-curadoria-biologia.md) permanece parcial. A [revisão 11D](11d-questoes-biologia.md) explica quais itens sustentam as listas.

## PDFs referenciais

Cada lista reúne oito questões com assunto principal de Biologia. São 40 IDs distintos. A seleção aproxima exemplos de uma mesma ideia para comparação, como os tipos de adaptação dos vertebrados, e evita completar listas com itens pendentes.

| PDF | Recorte |
|---|---|
| [Citologia, bioquímica e metabolismo](../../public/listas/biologia-celulas.pdf) | Organização celular, catálise e obtenção de energia |
| [Genética, biotecnologia e evolução](../../public/listas/biologia-genetica.pdf) | Expressão gênica, herança, clonagem e seleção |
| [Ecologia e meio ambiente](../../public/listas/biologia-ecologia.pdf) | Relações, ciclos e conservação |
| [Fisiologia, imunologia e saúde](../../public/listas/biologia-saude.pdf) | Funções do organismo, resposta imune e prevenção |
| [Diversidade, botânica e zoologia](../../public/listas/biologia-diversidade.pdf) | Reprodução e fisiologia vegetal, invertebrados e vertebrados |

O [gerador](../LIST_GENERATION.md) recompôs as 17 predefinidas. Os 12 PDFs anteriores ficaram idênticos no Git. Renderizamos as cinco novas páginas com Poppler e revisamos título, endereço oficial, margens, numeração, referências, rodapé e gabarito final. Cada lista ocupa uma página A4, sem sobreposições ou cortes observados. Os testes comparam destinos, paginação e letras por posição. O leitor ainda precisa abrir o caderno do Inep para ler cada questão. Não houve liberação integral nem criação de resoluções.

## Comparação local

| Medida | Base 11A | Após 11E |
|---|---:|---:|
| Disciplinas / eixos / tópicos | 4 / 74 / 355 | 4 / 74 / 355 |
| Vídeos únicos / leituras | 487 / 30 | 487 / 37 |
| Questões / gabaritos | 450 / 450 | 450 / 450 |
| IDs únicos elegíveis | 361 | 433 |
| Listas predefinidas | 12 | 17 |
| Páginas HTML / arquivos públicos | 366 / 392 | 366 / 397 |
| Arquivos públicos em bytes | 4.377.982 | 4.487.987 |
| Pacote compactado em bytes | 221.584 | 236.269 |

Os tamanhos de referência são os do [relatório 11A](11a-biologia.md). A comparação estrutural com a base preservou documentos, gabaritos, currículo, IDs, classificações anteriores fundamentadas e associações anteriores de materiais. Entre os 86 itens reavaliados, 83 tiveram alteração no campo de classificação. Nos outros três, a decisão em Biologia consta apenas na ficha de pesquisa.

## Verificações locais

- `npm run verify` concluiu o diagnóstico Astro sem erros ou avisos, os 55 testes TypeScript, a validação referencial e o build estático.
- `python -m unittest discover -s tests -p 'test_*.py' -v` aprovou 34 testes, incluindo composição, filtros, direitos, deduplicação e atualizador. Após `python -m scripts.lists.generate --predefinidas`, os PDFs correspondem ao catálogo.
- Os quatro scripts de auditoria curricular conferiram o original local da matriz por hash e os 33, 87, 102 e 71 objetos, respectivamente, de Matemática, Física, Química e Biologia. Os 293 estão mapeados. A conferência de prova e gabarito está detalhada na 11D.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` validaram o pacote com os limites existentes. Não houve execução do timer na VPS, assinatura de uma nova distribuição ou publicação de release.
- Em Chromium, o [ensaio local](../../tests/experiencia.py) verificou navegação por teclado, progresso por ID, recarga, filtros, vínculos secundários, seleção dos 433 itens e impressão com e sem gabarito. Em 320 × 640, o quarto seletor de disciplina deixou parte do botão **Gerar lista** abaixo da primeira tela. Reduzimos espaçamentos em telas estreitas e repetimos a verificação sem diminuir os alvos de toque.
- Em ensaio complementar, a mesma marcação se propagou entre as abas do tópico e da disciplina. Os tópicos de enzimas e proteínas permaneceram independentes mesmo compartilhando uma videoaula. As cinco listas foram abertas por teclado nas quatro larguras, com conferência da sequência de respostas. Testamos as páginas de aula, leitura e filtros também com tamanho de fonte a 200%, sem rolagem horizontal. Os destinos externos foram simulados no teste de abertura em nova aba. Isso não verifica a reprodução.

## Capturas do build

| Largura | Aula e progresso | Leitura e estado vazio | Filtro de Biologia | Gabarito |
|---:|---|---|---|---|
| 320 px | [Enzimas](11e/enzimas-320.png) | [Primeiros socorros](11e/socorros-320.png) | [Listas](11e/listas-320.png) | — |
| 390 px | [Enzimas](11e/enzimas-390.png) | [Primeiros socorros](11e/socorros-390.png) | [Listas](11e/listas-390.png) | [Ecologia](11e/ecologia-390.png) |
| 768 px | [Enzimas](11e/enzimas-768.png) | [Primeiros socorros](11e/socorros-768.png) | [Listas](11e/listas-768.png) | — |
| 1440 px | [Enzimas](11e/enzimas-1440.png) | [Primeiros socorros](11e/socorros-1440.png) | [Listas](11e/listas-1440.png) | [Ecologia](11e/ecologia-1440.png) |

## Parecer

O catálogo e a prática permitem planejar a expansão para Humanas. Antes de indexar provas do primeiro dia, adaptar a identificação do caderno, as faixas numéricas e os testes do extrator, preservando a unicidade documental por dia. A cobertura curricular das quatro disciplinas é completa no recorte da matriz. O estudo autônomo em Biologia ainda depende da análise do lote externo, da revisão das lacunas e de conferência audiovisual. Nenhuma disciplina nova foi iniciada.
