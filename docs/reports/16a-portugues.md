# 16A — Linguagens e Língua Portuguesa

Base da main após o [PR 37](https://github.com/Nosremekk/vestibular-livre/pull/37), commit c00d290. A única disciplina nova é Língua Portuguesa, em `/enem/portugues/`. Os mesmos componentes geram os eixos, o progresso e as fontes recolhíveis.

## O que está coberto

A [auditoria das fontes](../../research/enem/linguagens-2026.md) fundamenta o [inventário da área](../../research/enem/16a-area.json) e a [matriz de pertinência](../../research/enem/16a-area.md). Cinco eixos cognitivos comuns, nove competências e 30 habilidades. Oito grupos do anexo foram divididos em 40 unidades editoriais. Todas foram inventariadas. Das 16 centrais ou compartilhadas com Português, 16 têm vínculos. Isso representa 40% da área por presença de vínculo, sem afirmar que os recortes de outras disciplinas estejam concluídos. As outras 24 aguardam implementação.

O [roteiro](../../research/enem/16a-topicos.md) contém 15 eixos, 71 tópicos superiores, cinco subtópicos e 19 relações de pré-requisito recomendadas. Há 13 temas explícitos, 62 desdobramentos e um complemento de ortografia. As associações com habilidades são interpretativas. Nenhum tópico recebeu aulas, leituras ou questões nesta etapa. Suficiência pedagógica dos materiais ainda não avaliada.

## Como estudar e pesquisar

Comece por identificar quem fala e para quem. Localize a passagem que sustenta uma resposta, reformule a ideia central e depois teste inferências. Se duas alternativas parecem equivalentes, marque os termos que alteram alcance, certeza ou causa. Retome referência e conectores antes de comparar a progressão de argumentos. Em dúvida sobre uma construção, altere apenas um termo e explique como mudou a leitura.

A gramática entra pelo efeito da escolha. Em “os leitores que responderam” a relativa restringe o conjunto. Em “os leitores, que responderam,” a explicação se aplica ao conjunto já identificado. O percurso inclui pontuação, concordância e regência sem transformar toda nomenclatura de análise sintática ou exceção ortográfica em exigência do Inep. Nas figuras, priorizar a comparação de versões. Em variação, separar norma idealizada, usos cultos reais e estigma social. Para gêneros digitais, conferir autoria, suporte e circulação.

A pesquisa futura usa o [JSON dos tópicos](../../research/enem/16a-topicos.json) e o [esquema de candidatas](../../research/enem/16a-candidatas.schema.json). Em infográficos, examinar `dge-ler-e-interpretar-graficos-e-tabelas-medidas-de-localizacao-media-moda-e-percentis` como apoio quantitativo. Em suporte digital, avaliar `filosofia-video-4b3664774c53574c387341` como contexto de indústria cultural. Ambos exigem conferência do recorte antes de qualquer vínculo.

## Preservação e validação

A comparação estrutural confirmou cada registro anterior. De oito para nove disciplinas, 131 para 146 eixos, 655 para 731 tópicos e 341 para 381 unidades inventariadas. Permanecem 1.231 vídeos, 65 leituras, 675 questões, 642 elegíveis e 36 listas. Build de 670 para 747 páginas, 720 para 797 arquivos públicos e 474.037 para 506.550 bytes compactados. Pacote validado localmente por `python -m deploy.conferir`.

- `npm run verify` passou com 87 testes, catálogo e build. As nove auditorias passaram. O teste histórico de cobertura foi delimitado para manter os 683 vínculos do recorte anterior.
- 40 testes Python passaram com o Poppler do sistema. Dois testes de recorte falharam inicialmente porque o executável intermediário emitiu avisos. A verificação de avisos foi mantida.
- Chromium local nas quatro dimensões abaixo. Entrada pelo ENEM, teclado, expansão de eixo, persistência e sincronização de conclusão entre abas, consulta de fonte e largura a 100% e 200%. Conferidos contador e botão de geração integralmente visível. Teste direcionado, sem repetir downloads ou a varredura completa das páginas. Nenhuma publicação em produção.

Tela | Entrada | Eixos | Fonte
---|---|---|---
320 px | [ENEM](16a/enem-320.png) | [Leitura](16a/leitura-320.png) | [Inferências](16a/fonte-320.png)
390 px | [ENEM](16a/enem-390.png) | [Leitura](16a/leitura-390.png) | [Inferências](16a/fonte-390.png)
768 px | [ENEM](16a/enem-768.png) | [Leitura](16a/leitura-768.png) | [Inferências](16a/fonte-768.png)
1440 px | [ENEM](16a/enem-1440.png) | [Leitura](16a/leitura-1440.png) | [Inferências](16a/fonte-1440.png)
