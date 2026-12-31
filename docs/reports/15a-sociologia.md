# Etapa 15A — Sociologia do ENEM 2026

O [PR 35](https://github.com/Nosremekk/vestibular-livre/pull/35) foi integrado à main em [1391ff8](https://github.com/Nosremekk/vestibular-livre/commit/1391ff842a4f03e56cfe7d5f10822478e92e6d76). A nova rota `/enem/sociologia/` acrescenta um currículo navegável e progresso local. As aulas e a prática da disciplina permanecem em preparação.

## Resultado da auditoria

Reavaliamos as 48 unidades dos cinco grupos de Humanas. A [memória documental](../../research/enem/sociologia-2026.md) apresenta as 27 selecionadas, as razões para reservar as outras 21, a sequência sugerida de estudo e os critérios para indicadores datados. A proporção de 27/48 (56,25%) mede a fração da área com recorte sociológico. Todas as 27 estão vinculadas. A união de Humanas continua em 48/48. Nenhuma dessas medidas estima quanto o aluno já domina ou a frequência em prova.

A conferência do edital de 2026 e de três retificações manteve a matriz indicada no item 3.1. O servidor do PDF retornou 503. Conferimos o SHA-256 da cópia institucional preservada. Os seis descritores de competência, as 30 habilidades e os objetos existentes foram reutilizados. Há 44 vínculos interpretativos com 23 habilidades das seis competências. Os 20 complementos se apoiam em objetivos cognitivos gerais, sem imputar ao Inep uma lista de autores.

| Eixo | Tópicos incluindo filhos | Tema explícito | Desdobramento | Complemento |
|---|---:|---:|---:|---:|
| Investigação sociológica | 5 | 0 | 0 | 5 |
| Teorias clássicas da vida social | 8 | 1 | 2 | 5 |
| Socialização e instituições | 4 | 0 | 0 | 4 |
| Cultura, identidade e comunicação | 7 | 2 | 4 | 1 |
| Trabalho e transformações produtivas | 6 | 3 | 3 | 0 |
| Estratificação e desigualdades | 6 | 1 | 2 | 3 |
| Formação social brasileira e relações raciais | 6 | 3 | 2 | 1 |
| Estado, poder e cidadania | 8 | 4 | 3 | 1 |
| Movimentos sociais e ação coletiva | 5 | 2 | 3 | 0 |
| Migrações, campo e vida urbana | 5 | 1 | 4 | 0 |
| Consumo, ambiente e ação pública | 4 | 1 | 3 | 0 |
| **11 eixos** | **64** | **18** | **26** | **20** |

Há 57 tópicos de primeiro nível e sete subtópicos. Os 11 pré-requisitos sugerem caminhos sem restringir acesso. Uma mesma pergunta sobre o emprego permite diferenciar trajetórias individuais, condições estruturais e evidência estatística. Os clássicos entram por problemas de explicação. Anomia exige discutir regulação, classe em Marx envolve relações de produção e o tipo ideal em Weber é um instrumento analítico. Para a formação brasileira, confrontar interpretações com seus contextos, fontes e críticas. Ver os [critérios de curadoria](../RESOURCE_CURATION.md#sociologia-e-evidência-empírica).

## Entrega para a pesquisa 15B

- [Roteiro legível](../../research/enem/15a-topicos.md) e [inventário estruturado](../../research/enem/15a-topicos.json) com 64 escopos, buscas, referências e ambiguidades.
- [Esquema das candidatas](../../research/enem/15a-candidatas.schema.json) com autoria, evidências, múltiplas associações e capítulos documentados. Registrar a diferença entre publicação identificada, reprodução e revisão integral.
- Há 23 registros existentes a examinar para 21 tópicos, de Filosofia, História, Geografia, Biologia e Matemática. Cada proposta identifica o material e o limite de sua aplicação. Nenhum foi aprovado ou associado nesta etapa. Os 64 tópicos continuam sem material e sem questão ativada.

## Questões para revisão posterior

O [inventário preliminar](../../research/enem/15a-questoes.json) cruza os 225 pareceres da 12D com os pareceres de Geografia e Filosofia, as fontes, os gabaritos e o estado do catálogo. Das 59 fichas, 30 são exclusivas na triagem e 29 são compartilhadas. Das compartilhadas, 15 de 17 já estão elegíveis em História, seis de seis em Geografia e quatro de seis em Filosofia. Nenhum ID novo foi importado.

| Ano | Fila | Já elegíveis em outra disciplina | Pendentes no banco |
|---|---:|---:|---:|
| 2022 | 13 | 5 | 8 |
| 2023 | 14 | 6 | 8 |
| 2024 | 13 | 5 | 8 |
| 2025 | 9 | 3 | 6 |
| 2026 | 10 | 6 | 4 |
| **Total** | **59** | **25** | **34** |

Todos os 59 aguardam análise temática de Sociologia. As pendências compartilhadas são 2023/59, 2024/51 e 2025/62 e 66. Outros quatro [casos fora da fila](../../research/enem/sociologia-2026.md#banco-de-humanas) merecem releitura. Não houve erro de triagem comprovado que justificasse alterar classificações anteriores.

## Preservação e distribuição

| Indicador | Base | 15A |
|---|---:|---:|
| Disciplinas | 7 | 8 |
| Eixos | 120 | 131 |
| Tópicos | 591 | 655 |
| Unidades documentais | 341 | 341 |
| Videoaulas únicas | 1.114 | 1.114 |
| Leituras | 65 | 65 |
| Questões catalogadas | 675 | 675 |
| Questões únicas elegíveis | 613 | 613 |
| Listas | 31 | 31 |
| Páginas | 605 | 670 |
| Arquivos públicos | 650 | 715 |
| Bytes públicos | 7.798.567 | 8.431.244 |
| Bytes compactados | 426.987 | 454.880 |

O pacote cresceu 27.893 bytes (6,53%). A comparação estrutural com a base confirmou somente acréscimos em disciplinas, eixos, tópicos e cobertura. Entre os 650 arquivos anteriores, mudaram apenas a página inicial, o índice do ENEM e o sitemap. Mantivemos os componentes, estilos, filtros, controles de direitos, dependências e limites da distribuição.

## Verificações locais

- `npm run verify` concluiu sem diagnósticos do Astro, com 82 testes TypeScript e build estático. A suíte `python -m unittest discover -s tests -p 'test_*.py' -v` passou nos 40 testes. Inclui verificações de integridade, ciclos, reuso, elegibilidade e divergência de gabarito.
- Os oito auditores curriculares passaram com a matriz preservada. Os extratores conferiram provas e chaves de Humanas, Natureza e Matemática de 2022 a 2026 contra o catálogo. A conferência documental não substitui revisão pedagógica. O esquema 15B passou na verificação Draft 2020-12 e em ensaio em memória com duas associações, capítulo e rejeição de prefixo de outra disciplina.
- Chromium local percorreu as páginas geradas. Testamos teclado, marcação independente, persistência, sincronização entre abas, fontes em novas abas com destino simulado, estados vazios, filtros e impressão no navegador. Nas quatro larguras, conferimos também texto a 200% e o botão inteiro em 320 × 640 na escala normal. Os 31 downloads coincidiram com os PDFs públicos, em A4, com conversão para impressão virtual em PostScript. Não houve impressão física.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` passaram localmente. Não houve publicação, assinatura de release nem operação na VPS.

## Capturas do build local

| Janela | Navegação | Eixos | Tópico | Filtros |
|---|---|---|---|---|
| 320 px | [ENEM](15a/enem-320.png) | [Sociologia](15a/eixos-320.png) | [Fonte](15a/fonte-320.png) | [Listas](15a/listas-320.png) |
| 390 px | [ENEM](15a/enem-390.png) | [Sociologia](15a/eixos-390.png) | [Fonte](15a/fonte-390.png) | [Listas](15a/listas-390.png) |
| 768 px | [ENEM](15a/enem-768.png) | [Sociologia](15a/eixos-768.png) | [Fonte](15a/fonte-768.png) | [Listas](15a/listas-768.png) |
| 1440 px | [ENEM](15a/enem-1440.png) | [Sociologia](15a/eixos-1440.png) | [Fonte](15a/fonte-1440.png) | [Listas](15a/listas-1440.png) |
