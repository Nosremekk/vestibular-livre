# 12A — História e estrutura compartilhada de Ciências Humanas

A base é a integração do [PR #29](https://github.com/Nosremekk/vestibular-livre/pull/29) à main em `acd466b`. História está disponível no build em `/enem/historia/`. A navegação usa os componentes existentes, com progresso local e fontes recolhíveis. Os tópicos informam que materiais e questões ainda não estão disponíveis.

## Resultado curricular

A [auditoria documental](../../research/enem/historia-2026.md) discrimina os cinco grupos, as páginas, as decisões editoriais e as fronteiras com outras disciplinas. O edital e suas três retificações foram consultados no MEC Normas. O Inep retornou HTTP 503 para a matriz. A cópia oficial local passou pela conferência de SHA-256.

| Indicador | Resultado |
| --- | ---: |
| Competências e habilidades comuns a Humanas | 6 e 30 |
| Unidades inventariadas e compartilháveis | 48 |
| Unidades com vínculo histórico | 43 (89,58% da área) |
| Reservadas para Geografia física | 5 |
| Eixos pedagógicos | 19 |
| Tópicos de primeiro nível e subtópicos | 84 e 16 |
| Pré-requisitos indicativos | 9 |
| Vínculos explícitos e desdobramentos editoriais | 51 e 83 |
| Vínculos interpretativos com habilidades | 95 |

Todos os tópicos têm referência. A contagem documental considera cada frase uma vez. Os cinco objetos sem vínculo histórico permanecem visíveis na auditoria. Um objeto pode receber tópicos de várias disciplinas da área, preservando as contagens independentes. Nenhuma das outras disciplinas de Humanas foi cadastrada.

A organização combina temporalidades e problemas históricos. Há recortes próprios sobre sociedades africanas, povos indígenas antes e depois da conquista, revoluções americanas e experiências asiáticas. O [procedimento de curadoria](../RESOURCE_CURATION.md#critérios-historiográficos-para-humanas) orienta a distinguir fonte, fato e interpretação, comparar perspectivas sustentadas, reconhecer anacronismos e explicitar controvérsias.

## Pesquisa externa 12B

- [Roteiro Markdown](../../research/enem/12a-topicos.md) e [inventário JSON](../../research/enem/12a-topicos.json) com os 100 escopos, conceitos, hierarquia, relações, origem, pesquisas e ressalvas.
- [Esquema de candidatas](../../research/enem/12a-candidatas.schema.json) e [contrato](../DATA_SCHEMA.md#pesquisa-de-história). Cada publicação pode ter vários vínculos com prioridades e capítulos distintos.
- Quatro hipóteses concretas de reuso em História ambiental. Confirmar se cada material oferece contexto histórico ou serve apenas de apoio conceitual. Não houve pesquisa de aulas ou alteração da curadoria.

## Primeiro dia do ENEM

Os [cinco pares oficiais](../../research/enem/12a-cadernos.json) têm URLs diretas e SHA-256 dos dez PDFs consultados em 29/12/2026. O [acervo do Inep](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/) identifica o caderno 1 azul da aplicação regular impressa nacional. Em 2025 a página também contém o caderno azul da aplicação regional, com arquivo D3. Foi selecionado D1 em todas as edições. Excluímos variantes digitais, especiais e reaplicações.

| Edição | Questões de Humanas | Páginas iniciais de 46 e 90 | Chaves válidas | Anuladas |
| --- | --- | --- | ---: | ---: |
| 2022 | 46–90 | 21 e 31 | 45 | 0 |
| 2023 | 46–90 | 20 e 31 | 45 | 0 |
| 2024 | 46–90 | 20 e 31 | 45 | 0 |
| 2025 | 46–90 | 22 e 31 | 45 | 0 |
| 2026 | 46–90 | 21 e 31 | 45 | 0 |

A extração temporária reconciliou 225 números com as respostas da coluna de Humanas. São itens de toda a área, sem classificação por disciplina. A [metodologia de triagem](../QUESTION_CURATION.md#ciências-humanas-no-primeiro-dia) exige justificar cada vínculo pela operação cognitiva. A conferência visual individual de enunciados, colunas e figuras fica para a classificação futura. O validador do catálogo já separa documentos por dia. A conferência Python passou a usar também o dia e voltou a verificar os 450 itens do segundo dia contra os pares preservados.

## Estado consolidado

| Medida | Main após #29 | 12A |
| --- | ---: | ---: |
| Disciplinas | 4 | 5 |
| Eixos | 74 | 93 |
| Tópicos | 355 | 455 |
| Unidades mapeadas / inventariadas | 293/293 | 336/341 |
| Videoaulas únicas | 673 | 673 |
| Leituras | 45 | 45 |
| Questões / gabaritos | 450/450 | 450/450 |
| Questões únicas elegíveis | 433 | 433 |
| Listas referenciais | 17 | 17 |
| Páginas | 366 | 467 |
| Arquivos públicos | 397 | 498 |
| Soma dos arquivos em bytes | 4.666.621 | 5.698.253 |
| Pacote local compactado em bytes | 247.880 | 295.309 |

A comparação estrutural de todas as coleções preservou os registros anteriores e sua ordem. Foram acrescentados apenas disciplina, eixos, tópicos, objetos, descritores e vínculos de programa. Os PDFs predefinidos foram regenerados sem diferença no Git.

## Verificação local

- `npm run verify` passou com 62 testes TypeScript, diagnóstico Astro sem erros, validação referencial, ciclos, unicidade, filtros e build estático. O teste com uma disciplina simulada compartilhou o objeto sem duplicar cobertura. A suíte Python passou nos 35 testes com Poppler do sistema.
- As cinco auditorias documentais passaram. O esquema de retorno passou na verificação de JSON Schema 2020-12. As verificações de estrutura não substituem uma revisão historiográfica independente.
- Conferidos nos 100 HTMLs os títulos, fontes e estados sem aulas e questões. No Chromium local, testamos as quatro larguras, texto a 200%, teclado, abertura de eixos e fontes, nova aba isolada e marcações independentes nas cinco disciplinas após recarga. Os destinos externos foram simulados. Não se realizou auditoria WCAG integral.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` passaram com os limites vigentes. Os testes do atualizador foram locais. Não houve assinatura de release, acesso à VPS ou alteração de infraestrutura.

## Capturas do build local

| Largura | ENEM | História | Fontes históricas e historiografia |
| ---: | --- | --- | --- |
| 320 px | [Disciplinas](12a/enem-320.png) | [Eixos](12a/eixos-320.png) | [Fonte](12a/fonte-320.png) |
| 390 px | [Disciplinas](12a/enem-390.png) | [Eixos](12a/eixos-390.png) | [Fonte](12a/fonte-390.png) |
| 768 px | [Disciplinas](12a/enem-768.png) | [Eixos](12a/eixos-768.png) | [Fonte](12a/fonte-768.png) |
| 1440 px | [Disciplinas](12a/enem-1440.png) | [Eixos](12a/eixos-1440.png) | [Fonte](12a/fonte-1440.png) |
