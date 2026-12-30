# 13A — Geografia do ENEM 2026

O [PR #31](https://github.com/Nosremekk/vestibular-livre/pull/31) foi integrado à main em [bab6436](https://github.com/Nosremekk/vestibular-livre/commit/bab6436033b4a17910c2739ed67c710d4e2b7c62). O build desta etapa oferece `/enem/geografia/` e 83 páginas de tópicos. Aulas, classificação temática, filtros de prática e listas de Geografia aguardam etapas posteriores.

## Base documental

A [auditoria por unidade](../../research/enem/geografia-2026.md) registra as fontes e os motivos de inclusão ou exclusão das 48 frases. Em 30/12/2026, conferimos o índice do Inep, o item 3.1 do Edital nº 64 e as três retificações no MEC Normas. A matriz remota retornou HTTP 503. A conferência das páginas 11–13 e 22–24 usou o PDF oficial preservado, com SHA-256 igual ao do catálogo.

| Grupo do anexo 4 | Unidades | Geografia | História | Em ambos |
| --- | ---: | ---: | ---: | ---: |
| Diversidade cultural e conflitos | 8 | 6 | 8 | 6 |
| Organização social e política | 16 | 6 | 16 | 6 |
| Estruturas produtivas | 11 | 11 | 11 | 11 |
| Domínios naturais e ambiente | 12 | 12 | 7 | 7 |
| Representação espacial | 1 | 1 | 1 | 1 |
| **Total** | **48** | **36** | **43** | **31** |

Geografia tem vínculos nas 36 unidades consideradas pertinentes, equivalentes a 75% do universo comum. A união de História e Geografia alcança 48 de 48 unidades (43 + 36 − 31). O indicador mede a existência de recortes documentados. A suficiência pedagógica e as futuras leituras das demais disciplinas exigem avaliações próprias.

Os 16 eixos organizam 58 tópicos de primeiro nível e 25 subtópicos. Há 12 pré-requisitos recomendados, sem bloqueio de navegação. Dos 111 vínculos ao programa, 46 retomam conteúdo explícito e 65 registram desdobramentos editoriais. Os 79 vínculos interpretativos com 20 habilidades reutilizam os descritores das seis competências. As 30 habilidades da área permanecem disponíveis. Quatro tópicos introdutórios ficam sem associação a habilidade.

## Preparação da próxima pesquisa

- O [roteiro Markdown](../../research/enem/13a-topicos.md) acompanha a ordem da interface. O [inventário JSON](../../research/enem/13a-topicos.json) contém escopo, conceitos, fontes, pré-requisitos, ressalvas, termos de pesquisa e sugestões de reuso. Devolver as candidatas no [esquema da 13B](../../research/enem/13a-candidatas.schema.json).
- Avaliar os 15 registros indicados das cinco disciplinas anteriores sem duplicá-los. Priorizar também uma aula sobre o espaço urbano-industrial que articule fábricas, transportes, habitação e condições de vida para suprir a lacuna de História. Confirmar o recorte de cada disciplina antes da associação.
- A [política de dados variáveis](../RESOURCE_CURATION.md#geografia-e-dados-variáveis) separa conceitos, exemplos datados, conjuntura e indicadores. Fontes propostas incluem IBGE, INPE, ANA, EPE, Ipea, ONU e Banco Mundial. Não há coleta automática.
- A [fila de 80 itens](../../research/enem/13a-questoes.json) resulta do cruzamento dos 225 pareceres de Humanas com os registros originais. São 63 exclusivos da triagem de Geografia e 17 compartilhados, dez com História, seis com Sociologia e um com Filosofia. Os dez de História já são elegíveis nessa disciplina. Todos os 80 aguardam revisão em Geografia. O [quadro de dúvidas](../../research/enem/geografia-2026.md#fila-de-ciências-humanas) orienta a próxima leitura dos cadernos.

## Preservação e tamanho

| Indicador | Base integrada | 13A |
| --- | ---: | ---: |
| Disciplinas | 5 | 6 |
| Eixos | 93 | 109 |
| Tópicos e subtópicos | 455 | 538 |
| Unidades documentais mapeadas no projeto | 336 | 341 |
| Videoaulas únicas e leituras | 856 e 46 | 856 e 46 |
| Questões e gabaritos | 675 e 675 | 675 e 675 |
| Questões únicas elegíveis | 509 | 509 |
| PDFs de listas | 22 | 22 |
| Páginas HTML | 467 | 551 |
| Arquivos públicos | 503 | 587 |
| Build em bytes | 5.977.552 | 6.834.711 |
| Pacote em bytes | 321.561 | 360.404 |

A comparação estrutural com a main preserva integralmente os registros das cinco disciplinas. Nos objetos da área, apenas 4-8 a 4-12 passaram a mapeados e perderam a antiga justificativa de reserva. A comparação com o pacote anterior, de árvore idêntica à integração, encontrou diferenças entre os arquivos preexistentes somente na página inicial, no índice do ENEM e no sitemap. O aumento compactado foi de 38.843 bytes (12,08%). Nenhuma dependência, limite, permissão, configuração da VPS ou mecanismo de assinatura precisou mudar.

## Capturas do build local

| Tela | Disciplinas | Geografia | Escala e fonte | Filtros |
| --- | --- | --- | --- | --- |
| 320 × 640 | [ENEM](13a/enem-320.png) | [Eixos](13a/eixos-320.png) | [Tópico](13a/fonte-320.png) | [Listas](13a/listas-320.png) |
| 390 × 844 | [ENEM](13a/enem-390.png) | [Eixos](13a/eixos-390.png) | [Tópico](13a/fonte-390.png) | [Listas](13a/listas-390.png) |
| 768 × 1024 | [ENEM](13a/enem-768.png) | [Eixos](13a/eixos-768.png) | [Tópico](13a/fonte-768.png) | [Listas](13a/listas-768.png) |
| 1440 × 900 | [ENEM](13a/enem-1440.png) | [Eixos](13a/eixos-1440.png) | [Tópico](13a/fonte-1440.png) | [Listas](13a/listas-1440.png) |

## Verificações locais

- `npm run verify` em cópia isolada da árvore de código passou com 69 testes TypeScript, zero diagnósticos do Astro, validação de referências, duplicidades e ciclos e build estático. O teste novo detectou uma divergência de ordem no roteiro de metropolização. Após corrigir o inventário e o catálogo, a sequência corresponde à navegação.
- `python -m unittest discover -s tests -p 'test_*.py' -v` passou nos 37 testes. As seis rotinas de auditoria conferiram a matriz local. O esquema de candidatas passou pela verificação de estrutura Draft 2020-12 e aceita os 83 IDs do inventário.
- O ensaio local em Chromium confirmou as quatro larguras, navegação por teclado, persistência após recarga, marcação e desmarcação sincronizadas entre abas e progresso separado para as seis disciplinas. Com texto a 200%, o índice, os eixos abertos, a fonte de escala cartográfica e a tela inicial das listas não apresentaram rolagem horizontal. Os 83 HTMLs de tópicos contêm os localizadores esperados e estados vazios de materiais e exercícios. A abertura externa usa destino simulado para testar isolamento da nova aba. Acessibilidade básica, sem certificação ou teste com leitores de tela.
- Em 320 × 640 o botão de geração ficou visível. Os filtros por disciplina, eixo, tópico, ano e temas secundários mantiveram as contagens. A conferência no navegador cruzou as 509 questões elegíveis com o gabarito. A impressão foi testada com e sem respostas. Os 22 downloads em 320 × 640 coincidiram byte a byte com os PDFs públicos.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` passaram com validação do manifesto, SHA-256, extração e comparação dos arquivos. A conferência local não aciona o timer nem a assinatura da main. Sem publicação de release ou intervenção na produção.
