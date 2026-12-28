# 09A — Currículo de Física do ENEM

Base de 28/12/2026. Integração do [PR 18](https://github.com/Nosremekk/vestibular-livre/pull/18) confirmada na main em b9eb4a6. A etapa acrescenta o currículo em `/enem/fisica/`. Materiais e questões continuam restritos à Matemática.

## Resultado documental

A [pesquisa de Física](../../research/enem/fisica-2026.md) reúne atos aplicáveis, hash, decisões de segmentação, relações interdisciplinares, limites e fontes candidatas. O PDF do item 3.1 retornou 503. A cópia de pesquisa com hash idêntico ao já registrado permitiu conferir o texto. As três retificações reabertas não alteraram esse item.

| Medida | Resultado |
| --- | ---: |
| Competências compartilhadas de Natureza | 8 |
| Habilidades compartilhadas de Natureza | 30 |
| Unidades do anexo inventariadas e mapeadas | 87/87 |
| Eixos editoriais | 17 |
| Tópicos, incluindo três subtópicos | 83 |
| Pré-requisitos justificados | 20 |
| Vínculos explícitos / desdobramentos | 94 / 7 |
| Associações interpretativas a habilidades | 20 |
| Aulas e questões de Física cadastradas | 0 |

Os 100% medem cobertura documental no recorte de 86 frases e um termo do título do grupo de ondas. Não equivalem à cobertura de Ciências da Natureza como um todo ou à suficiência de materiais.

| Eixo | Tópicos | Pré-requisitos |
| --- | ---: | ---: |
| Grandezas e medidas | 7 | 1 |
| Cinemática | 5 | 2 |
| Dinâmica | 7 | 2 |
| Impulso e quantidade de movimento | 4 | 2 |
| Estática | 4 | 1 |
| Hidrostática | 4 | 1 |
| Trabalho, energia e potência | 6 | 3 |
| Gravitação | 4 | 0 |
| Termologia | 9 | 1 |
| Termodinâmica | 4 | 1 |
| Ondulatória | 7 | 1 |
| Acústica | 1 | 0 |
| Óptica | 3 | 2 |
| Eletrostática | 6 | 2 |
| Eletrodinâmica | 8 | 1 |
| Magnetismo | 3 | 0 |
| Radiação | 1 | 0 |

## Infraestrutura e preservação

O [contrato](../DATA_SCHEMA.md) liga tópicos a IDs permanentes de eixo. Grandezas e medidas tem registros distintos nas duas disciplinas. A navegação usa edição curricular explícita. As listas e a CLI filtram o mesmo vínculo, com deduplicação por questão e compatibilidade com nomes inequívocos na CLI. Sem questões elegíveis, Física não aparece como opção de prática. Os componentes, estilos e chave local permanecem comuns.

Comparação com a base confirmou os 61 IDs de tópico de Matemática, 33 objetos, 181 materiais, 61 pareceres, 225 questões e gabaritos e quatro listas. As coleções de materiais, questões, gabaritos, pareceres e listas não mudaram. A cobertura de Matemática continua em 33/33.

A leitura por área do segundo dia azul 7 de 2022–2026 delimitou 225 itens de Natureza, três anulados. As cinco transições 135–136 foram conferidas. A extração não atribui disciplina por número. Os pareceres manuais futuros permitem múltiplas disciplinas por ID. Nenhum item de Natureza foi importado. A preparação de fontes registrou o bloqueio do YouTube e as limitações dos demais portais sem aprovar publicações.

## Interface

Capturas reais do build local em Chromium. Cada coluna usa o mesmo conjunto de componentes.

| Tela | Desktop 1440 × 960 | Celular 390 × 844 |
| --- | --- | --- |
| ENEM | [Disciplinas](09a/enem-1440.png) | [Disciplinas](09a/enem-390.png) |
| Física | [Eixos](09a/fisica-1440.png) | [Eixos](09a/fisica-390.png) |
| Propagação do som | [Fonte aberta](09a/fonte-1440.png) | [Fonte aberta](09a/fonte-390.png) |

Testados também 320 × 720, teclado com espaço e Enter, persistência após recarga, progresso independente, expansão da fonte, destino em nova aba e seleção por eixo de Matemática. Sem excesso horizontal nas telas testadas. Conferidos fonte, links externos e estados de indisponibilidade nos 83 HTMLs. Não houve auditoria WCAG integral.

## Verificações

- Os dois scripts de matriz conferiram os grupos e os códigos no PDF local. O extrator foi executado nas cinco edições em ambas as áreas, com conferência contra o catálogo em Matemática.
- Foram regeneradas as quatro listas públicas e os lotes referenciais locais por eixo e tópico principal (14 e 42). Os testes incluem questão interdisciplinar simulada, homônimos, edição histórica com cobertura e transição entre áreas com numeração variável.
- Passaram 26 testes Python e 40 Node. `npm run verify` gerou 153 páginas sem erros ou avisos do Astro. Foram executados `npm run pacote -- --distribuir` e `python -m deploy.conferir`.
- Pacote local de 91.003 bytes compactados, 1.904.640 bytes de tar, 171 entradas e maior arquivo de 101.036 bytes. Limites preservados de 8 MiB, 32 MiB, 1.024 entradas e 4 MiB por arquivo. Nada foi alterado na VPS ou no fluxo de assinatura.
