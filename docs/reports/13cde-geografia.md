# Geografia do ENEM — consolidação 13C, 13D e 13E

O [PR #32](https://github.com/Nosremekk/vestibular-livre/pull/32) entrou na main em [dfc5fee](https://github.com/Nosremekk/vestibular-livre/commit/dfc5fee91ea44858c0151ef94685dea74a72c11c). A disciplina está pronta para o MVP como roteiro de estudo com fontes e prática referencial. A suficiência das aulas continua em revisão.

## O que mudou

| Indicador | Base 13A | Entrega |
|---|---:|---:|
| Disciplinas / eixos / tópicos | 6 / 109 / 538 | 6 / 109 / 538 |
| Unidades documentais mapeadas | 341 | 341 |
| Vídeos únicos / leituras | 856 / 46 | 1.004 / 59 |
| Questões / gabaritos | 675 / 675 | 675 / 675 |
| Questões únicas elegíveis | 509 | 577 |
| Listas referenciais | 22 | 27 |
| Páginas estáticas / arquivos públicos | 551 / 587 | 551 / 592 |
| Pacote compactado em bytes | 360.404 | 385.692 |

A [auditoria curricular](13a-geografia.md) atribui a Geografia 36 das 48 unidades da área, todas com recorte mapeado. História utiliza 43. Há 31 em comum e a união cobre as 48. Esse indicador não mede disponibilidade de aulas, domínio do estudante ou incidência na prova.

## 13C — Avaliação documental

Os quatro arquivos preservados coincidem byte a byte com os anexos. A [pesquisa original](../../research/enem/13b-candidatas-geografia.json) tem 330.030 bytes e SHA-256 `f16b20c6ed48ce5064779bfa134a401916f505f0fa0b35e7915b7f11feadfdb7`. A validação com o [esquema 13A](../../research/enem/13a-candidatas.schema.json) e os IDs do [roteiro](../../research/enem/13a-topicos.json) identificou 213 vídeos, 227 associações e 83 tópicos. A pesquisa de 30/12/2026 usou o índice do YouTube. Os rótulos em português no catálogo identificam o assunto e podem diferir do título original.

Foram considerados [procedência](../../research/enem/13b-reputacao.md), [cobertura inicial](../../research/enem/13b-cobertura.md) e [cruzamento externo](../../research/enem/13b-relatorio.md). A comparação priorizou o objetivo do tópico, o nível escolar, exemplos específicos e a contribuição em relação às demais indicações. Uma revisão geral pode servir como complemento. Um título genérico não comprova que a aula ensine a interpretar uma legenda, trabalhar com taxas ou distinguir escalas. Experiência docente contextualiza a escolha. Métricas de audiência não entraram na avaliação.

| Unidade de decisão | Aprovadas | Rejeitadas | Pendentes |
|---|---:|---:|---:|
| Publicações únicas | 162 | 29 | 22 |
| Associações originais | 167 | 34 | 26 |

As [decisões individuais](../../research/enem/13c-decisoes.json) distinguem recusa por redundância ou desvio de assunto e pendência por evidência insuficiente. Uma candidata pode ser aproveitada fora do recorte proposto. A aula sobre tipos de bacia foi aceita em bacias, sem atribuir a ela o estudo da sazonalidade fluvial. As outras três associações adicionais são de História.

- **Reuso.** As 162 publicações selecionadas vêm de 62 dos [89 canais](../../research/enem/13c-canais.md). Houve 148 inclusões e 14 coincidências diretas. A revisão das 15 sugestões da 13A aproveitou sete, três já contabilizadas nessas coincidências. Resultado em Geografia, 166 vídeos distintos, 18 deles preexistentes. Os 172 vínculos se dividem em 70 principais, 23 alternativas, 73 complementos e seis resoluções.
- **Presença.** Os [83 pareceres](../../research/enem/13c-materiais.md) registram material em todos os tópicos e vídeo em 81 (97,6%). Dos 43 sem proposta principal, 30 receberam uma após revisão. Outros 11 contam com vídeo sem principal. Êxodo rural e migração de retorno e regimes fluviais e águas subterrâneas têm apenas leitura. Faltam comparações de trajetórias migratórias e de hidrogramas com chuva e contribuição subterrânea.
- **Suficiência audiovisual.** Prevista em nove tópicos, parcial em 72, sem avaliação nos dois com apenas leitura. São zero reproduções confirmadas e zero revisões integrais. A publicação dos 166 vídeos está documentada externamente. A limitação de rede impede afirmar disponibilidade, gratuidade atual, qualidade de áudio, idioma falado ou exatidão de gráficos durante a reprodução.
- **História.** A [cidade industrial](../../research/enem/13c-reuso.md) recebeu três complementos, um deles no capítulo de 157 segundos. A disciplina passa de 99 a 100 tópicos com vídeo e de 183 a 185 vídeos distintos. A suficiência desse tópico segue parcial. Ainda é necessário conferir fontes sobre bairros operários, infraestrutura e condições sanitárias.

### Atualidade e fontes

Foram consultados trechos de 13 leituras gratuitas, vinculadas às páginas originais no [inventário por tópico](../../research/enem/13c-materiais.md). As referências abaixo orientam a revisão, sem publicação de séries estatísticas no site.

| Recorte | Interpretação e data |
|---|---|
| Cartografia e população | O Atlas Escolar do IBGE complementa convenções, mapas temáticos e sensoriamento. Comparar pirâmides de 2010 e 2022. Os recortes sobre quilombolas e domicílios usam o Censo 2022. Não deduzir saldos migratórios ou taxas atuais de urbanização a partir da estrutura etária. |
| Migrações e cidades | A publicação do Ipea de 1999 documenta fluxos históricos, inclusive 1950–1980. Separar êxodo, retorno e deslocamento pendular. O ACNUR sustenta o conceito de refúgio. Conferir a definição territorial de urbano antes de comparar censos. |
| Blocos, comércio e conflitos | Usar a página institucional do Mercosul para os objetivos do bloco. Conferir participantes, tarifas e exceções na data do caso. Em [estatísticas do MDIC](https://www.gov.br/mdic/pt-br/assuntos/comercio-exterior/estatisticas), explicitar período, parceiro e unidade. A discussão da Crimeia em 2014 e da rota de Ormuz em março de 2026 refere-se aos contextos das provas. Separar reivindicação, controle e reconhecimento. |
| Energia | No [BEN 2026](https://dashboard.epe.gov.br/apps/livro-ben/livro/pt/capitulo_1.html), o ano-base é 2025. A página comparativa da EPE apresenta Brasil em 2025 e mundo em 2024. Para comparar participações, alinhar anos e separar oferta de energia de matriz elétrica. |
| Água, saneamento e clima | A edição 2025 da [Conjuntura da ANA](https://conjuntura2025.ana.gov.br/) informa quantidade, usos e riscos climáticos. Verificar o período de cada série. Separar projeções de observações. O [SINISA 2024](https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/saneamento/sinisa/resultados-sinisa) usa 2023 como referência. Distinguir atendimento dos serviços e características domiciliares do Censo 2022. |
| Cobertura vegetal | O [TerraBrasilis do INPE](https://www.terrabrasilis.dpi.inpe.br/sobre/) distingue alertas DETER do mapeamento PRODES. Conferir bioma, intervalo e método. Um alerta não prova ilegalidade. |

Houve respostas 403 no portal geral do Censo e na página de clima da ONU. Foram usados os recortes acessíveis do IBGE Educa e da ANA. Rever exemplos conjunturais conforme a [política editorial](../RESOURCE_CURATION.md#geografia-e-dados-variáveis), sem requisições externas durante o build.

## 13D — Questões

A [fila original](../../research/enem/13a-questoes.json) conserva a triagem de 63 itens exclusivos, dez com História, seis com Sociologia e um com Filosofia. A [análise dos 80 itens](../../research/enem/13d-questoes.json) considera os comandos, suportes visuais e respostas oficiais. As [contagens por ano, eixo e tópico](../../research/enem/13d-distribuicao.md) distinguem o principal local do global. Há 68 principais globais e dez secundários em questões já elegíveis em História. **Incluir tópicos secundários** leva o filtro de Geografia a 78 itens. Os vínculos alcançam 53 dos 83 tópicos.

As questões 54 de 2025 e 85 de 2026 permanecem pendentes por insuficiência de enquadramento. Das 225 de Humanas, 144 são elegíveis e 81 aguardam classificação, sem anulações. O banco completo tem 91 itens pendentes de classificação. Não houve reimportação nem atribuição temática às próximas disciplinas.

## 13E — Listas

As [cinco listas](13e-listas-geografia.md) usam 40 questões distintas com gabaritos ao final. A inspeção visual abrangeu todas as páginas renderizadas. O modo referencial permanece necessário enquanto não houver autorização documentada para reprodução integral.

## Capturas do build local em Chromium

Tela | Montagem | Seleção de Geografia | Sensoriamento remoto
---|---|---|---
320 × 640 | [Filtros](13cde/listas-320.png) | [Lista](13cde/resultado-320.png) | [Tópico](13cde/topico-320.png)
390 × 844 | [Filtros](13cde/listas-390.png) | [Lista](13cde/resultado-390.png) | [Tópico](13cde/topico-390.png)
768 × 1024 | [Filtros](13cde/listas-768.png) | [Lista](13cde/resultado-768.png) | [Tópico](13cde/topico-768.png)
1440 × 960 | [Filtros](13cde/listas-1440.png) | [Lista](13cde/resultado-1440.png) | [Tópico](13cde/topico-1440.png)

## Validação

A comparação estrutural com a main preservou IDs, currículo, gabaritos, resoluções, os registros fora da fila de 80 e as classificações históricas, às quais apenas se acrescentaram vínculos de Geografia. As associações anteriores de materiais e os 22 PDFs originais foram preservados. Nenhuma alteração de componentes, CSS, armazenamento local, dependências, assinatura ou limites de implantação.

- `npm run verify` passou em cópia isolada do código, com 72 testes TypeScript e zero diagnósticos Astro. A primeira execução encontrou um teste de Física que esperava apenas cinco disciplinas no gerador. A lista esperada agora inclui Geografia. Validação do catálogo, identificadores, referências, deduplicação e ciclos passou. O build conferido coincide byte a byte com o usado no navegador.
- `python -m unittest discover -s tests -p 'test_*.py' -v` passou nos 37 testes. Os seis scripts de auditoria curricular usaram a matriz oficial preservada. O extrator conferiu hashes, números, localizadores, anulações e respostas das três áreas de questões nos dois dias de 2022 a 2026, com as cópias locais do Inep. Não houve nova consulta remota aos cadernos.
- Em Chromium local, as quatro larguras passaram por navegação com teclado, persistência e sincronização entre abas, progresso independente e filtros. O botão de geração ficou inteiro em 320 × 640, com a borda inferior a aproximadamente 633 px. Texto a 200% nos tópicos, nos filtros e no resultado sem transbordamento horizontal. A impressão em PDF foi exercitada com e sem gabarito. As 577 respostas e os localizadores foram comparados ao catálogo. Em execução adicional a 320 px, os 27 downloads coincidiram com os arquivos publicados no build. Destinos externos simulados para conferir nova aba e isolamento, incluindo o capítulo de 157 s. Não houve teste com leitor de tela.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` validaram manifesto, soma SHA-256 e conteúdo extraído contra os 592 arquivos do build de 7.102.423 bytes. O aumento compactado foi de 25.288 bytes (7,02%). A verificação local não executa a assinatura de produção nem aciona o timer da VPS.
