# Consolidação de Química do ENEM — 10C.1, 10D e 10E

**Química está pronta para o MVP.** A disciplina pode acompanhar Matemática e Física na navegação, no progresso e nas listas. A revisão independente dos pareceres e a conferência audiovisual permanecem abertas. O [PR #25](https://github.com/Nosremekk/vestibular-livre/pull/25) foi integrado à `main` em `b111a7a`, base desta comparação.

| Indicador | Antes | Depois |
|---|---:|---:|
| Unidades documentais mapeadas de Química | 102/102 | 102/102 |
| Eixos e tópicos de Química | 19 e 92 | 19 e 92 |
| Vídeos únicos de Química | 113 | 132 |
| Vínculos de vídeos com tópicos | 120 | 140 |
| Leituras de Química | 20 | 20 |
| Tópicos com algum material | 92 | 92 |
| Tópicos com vídeo | 82 | 90 |
| Tópicos com indicação principal | 77 | 83 |
| Tópicos apenas com leitura | 10 | 2 |
| Suficiência prevista / parcial | 19 / 63 | 24 / 66 |
| Publicação conferida na origem / somente documentada externamente | 52 / 61 | 53 / 79 |
| Reprodução confirmada / revisão integral | 0 / 0 | 0 / 0 |
| Questões acessíveis em Química, incluindo secundários | 0 | 71 |
| Questões únicas elegíveis no projeto | 294 | 361 |
| PDFs de Química / total | 0 / 8 | 4 / 12 |
| Pacote local compactado | 159.753 bytes | 173.787 bytes |

## 10C.1 — Seleção audiovisual

O [inventário complementar](../../research/enem/10c1-fontes.json) registra a autoria informada, o recorte e a decisão sobre cada uma das 36 indicações. A [pesquisa inicial](../../research/enem/10b-fontes-externas.json) permanece como histórico. A data de recebimento do complemento identifica a análise local. O mantenedor não informou a data da nova busca.

- Das 74 pendências de autoria, 33 receberam identificação. Entraram 17 vídeos, 13 ficaram em reserva por sobreposição ou recorte insuficiente e três seguem em revisão de adequação. Restam 41 sem autoria suficiente na pesquisa inicial.
- Dois IDs novos foram aceitos para ácido sulfúrico e metalurgia. A divulgação do Propaga Química sobre propriedades e aplicações tem participação de bolsistas da USP Lorena com orientação docente segundo a pesquisa recebida. Não há comprovação de aprovação institucional.
- O vídeo de Marcelo Bria já estava no catálogo. O tópico de borracha oferece elastômeros (20:50), vulcanização (22:33) e borrachas sintéticas (27:48). Plásticos usa 34:50. A aula de Clapeyron continua compartilhada com Física. O catálogo global soma 487 vídeos únicos e 30 leituras.
- A [página do Descomplica](https://descomplica.com.br/blog/como-ocorre-a-ligacao-ionica-quais-suas-propriedades/) identifica o professor Alan e contém o ID da aula sobre ligação iônica. A [página da Ciência em Ação](https://cienciaemacao.com.br/aula-de-quimica-geral-a-ligacao-ionica/) retornou HTTP 404. Isso não determina a disponibilidade do vídeo. A evidência dos outros 18 novos vídeos é a pesquisa externa fornecida. Nenhum acesso direto ao YouTube foi necessário.
- Os dois tópicos apenas com leitura são cloro e hidróxido de sódio e amônia e ácido nítrico. As três indicações de plantas e processos industriais continuam fora do catálogo até avaliação de nível, segurança e escopo. Os links de leitura foram preservados.

Os vídeos alcançam **90/92 tópicos (97,8%)**. Entre esses 90, há 40 com alguma origem conferida e 50 só com pesquisa externa. A estimativa é prevista em 24/90 (26,7%) e parcial em 66/90 (73,3%). Nenhum parecer confirma suficiência. A análise distingue, por exemplo, a hipótese de Avogadro do uso numérico do volume molar e a barreira de ativação da variação de entalpia. Ainda faltam evidências sobre os sinais e estados físicos em termoquímica, a diferença entre tempo de ajuste e composição de equilíbrio, as etapas conceituais da obtenção do ácido sulfúrico e os impactos da mineração.

## 10D — Revisão do banco

A [distribuição completa](../../research/enem/10d-questoes.md) contém as 75 decisões, os localizadores, links oficiais, respostas, ressalvas e contagens por edição, eixo e tópico, inclusive zeros. A [metodologia](../QUESTION_CURATION.md) separa triagem disciplinar de classificação temática. As cinco provas e os cinco gabaritos consultados foram as cópias locais oficiais do Inep, aplicação regular impressa nacional, dia 2, caderno 7 azul, de 2022 a 2026. Recalculamos os hashes e conferimos ambas as áreas com o extrator. A consulta não verificou alterações posteriores no acervo remoto. A leitura dos itens considerou o comando, os dados, as alternativas e a inspeção de representações gráficas nas páginas das provas.

Dos 225 IDs de Natureza, a triagem indica 60 exclusivos de Química e 15 interdisciplinares (sete com Física e oito com Biologia). As três anulações de Natureza estão fora dos 75. Foram preservadas as sete anulações do banco completo e todos os gabaritos.

| Ano | Analisados | Principal de Química | Vínculo secundário com principal de Física | Sem vínculo de Química |
|---|---:|---:|---:|---:|
| 2022 | 14 | 14 | 0 | 0 |
| 2023 | 15 | 13 | 1 | 1 |
| 2024 | 15 | 12 | 1 | 2 |
| 2025 | 15 | 13 | 1 | 1 |
| 2026 | 16 | 15 | 1 | 0 |
| Total | 75 | 67 | 4 | 4 |

Há 105 vínculos químicos em 71 questões. Dos 92 tópicos, 36 aparecem como principal, 12 somente como secundário e 44 não têm questão elegível no recorte. Os itens 130/2023, 125/2024, 125/2025 e 108/2026 mantêm seu principal de Física. As três disciplinas somam 365 associações disciplinares (220 + 74 + 71) e **361 IDs únicos**. A classificação não estima dificuldade nem altera a cobertura curricular.

As questões 93/2023 e 106/2026 passaram a integrar **Geração nuclear e impactos dos rejeitos** pelo contraste entre produção de calor e combustão fóssil, e pela comparação da renovabilidade das fontes, respectivamente. Nenhum tópico de Física foi atribuído a esses dois itens. A questão 134/2026 permanece pendente em Física por falta de um tópico de continuidade do escoamento.

| Item | Motivo para suspender o vínculo químico |
|---|---|
| 123/2023 | A comparação exige quiralidade e isomeria espacial, além da leitura da conectividade. |
| 107/2024 | O reagente ácido é dado. A localização da secreção digestiva requer avaliação disciplinar futura. |
| 128/2024 | A separação de cargas sustenta a classificação existente em Física. O item não estabelece reação de pilha. |
| 109/2025 | Nomear a descarboxilação exige uma classe de reação sem tópico correspondente. |

## 10E — Listas e interface

Cada seleção tem oito IDs distintos, em uma página A4. Os 32 itens não se repetem entre os quatro arquivos. O primeiro ensaio com nove itens deslocava o gabarito para uma segunda página quase vazia. A versão final mantém o gabarito após o último item, com links para os documentos oficiais. Nenhum enunciado ou elemento gráfico das provas foi republicado.

- [Química geral e estequiometria](../../public/listas/quimica-geral.pdf) reúne transformações, propriedades periódicas, representação, concentração e proporções.
- [Físico-química](../../public/listas/quimica-fisico-quimica.pdf) percorre energia, cinética, equilíbrio e eletroquímica.
- [Química orgânica e biomoléculas](../../public/listas/quimica-organica.pdf) liga o reconhecimento estrutural às propriedades de hormônios e à afinidade por lipídios.
- [Química ambiental e aplicações](../../public/listas/quimica-ambiental.pdf) trata de água, resíduos, reciclagem, combustíveis e fontes energéticas.

Em **Listas**, selecione Química para consultar os 67 itens principais. Em **Mais filtros**, a inclusão dos secundários amplia o resultado para 71. O atalho do tópico já inclui secundários. A página mantém os assuntos globais das questões. O [gerador](../LIST_GENERATION.md) compartilha o mesmo seletor com a interface.

## Verificação e preservação

- Repetimos a [conferência documental de Natureza e Matemática](../QUESTION_CURATION.md#reconferência-de-natureza-em-09c) com os dez PDFs preservados e os pareceres atualizados. Os três scripts de auditoria curricular conferiram na matriz local 33, 87 e 102 unidades, respectivamente em Matemática, Física e Química.
- Comparação com a base por ID e conteúdo. Permanecem os 61, 83 e 92 tópicos, os 450 IDs com números e localizadores, os documentos, os gabaritos, os comentários em seus estados anteriores e as oito listas preexistentes. A regeneração não mudou os arquivos anteriores. Nenhuma classificação principal de Física foi substituída.
- `python -m unittest discover -s tests -p 'test_*.py' -v` passou com 31 testes. A lista mista cobre a questão 125/2025 uma única vez mesmo com filtros por gases e rendimento. Os testes de PDF validam A4, paginação, destinos e gabarito final. Inspeção das quatro páginas renderizadas com Poppler sem cortes ou sobreposições.
- `npm run verify` passou com 51 testes TypeScript, validação referencial, verificação de tipos e 246 páginas estáticas. `npm run pacote -- --distribuir` e `python -m deploy.conferir` validaram localmente 272 arquivos públicos, 3.196.615 bytes antes de compactar. Não houve mudança de dependências, limites, direitos, assinatura ou atualizador. A distribuição assinada de produção e o timer da VPS não foram acionados nesta revisão.
- Em Chromium local, `tests/experiencia.py` verificou teclado, filtros, contagens, impressão com e sem respostas, progresso, isolamento da nova aba, links das páginas e downloads. A terceira disciplina deslocou o botão de geração em 320 × 640 px. Reduzimos apenas os espaços em telas estreitas, conservando as áreas de toque. A sequência rápida de downloads parava no décimo arquivo. Com cliques espaçados em 200 ms, os doze arquivos baixados coincidiram byte a byte com os PDFs públicos.
- Ensaio complementar nas quatro larguras com texto a 100% e 200% nas telas capturadas de borracha e de filtros. Conferimos as posições dos capítulos, a marcação após recarga, a independência entre disciplinas, o estado sem questões e o acesso aos dois itens de energia nuclear. Conferimos a ordem das respostas das quatro listas no navegador. Os destinos externos foram interceptados localmente. Esses testes não verificam a reprodução dos vídeos nem constituem auditoria completa de acessibilidade.

### Capturas do build local

[Formulário inicial em 320 × 640 px](10e/inicial-320.png)

| Tela | 320 px | 390 px | 768 px | 1440 px |
|---|---|---|---|---|
| Borracha e capítulos | [320](10e/borracha-320.png) | [390](10e/borracha-390.png) | [768](10e/borracha-768.png) | [1440](10e/borracha-1440.png) |
| Filtro de Química com secundários | [320](10e/listas-320.png) | [390](10e/listas-390.png) | [768](10e/listas-768.png) | [1440](10e/listas-1440.png) |
| Lista ambiental e gabarito | — | [390](10e/ambiental-390.png) | — | [1440](10e/ambiental-1440.png) |

## Decisão de continuidade

É possível avançar à próxima auditoria curricular após revisão da entrega. Há cobertura documental integral, material em cada tópico e prática com referências verificáveis. A cobertura audiovisual continua parcial em escopo e sem reprodução confirmada. As prioridades de manutenção são validar o acesso às aulas, revisar os pareceres com professores, buscar alternativas para os dois tópicos industriais e resolver as quatro pendências temáticas quando houver fundamento. A reprodução integral das questões continua condicionada à [política de direitos](../CONTENT_POLICY.md).
