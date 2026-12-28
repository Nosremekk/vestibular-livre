# 09D — Consolidação de Física

Base verificada em 28/12/2026. A main contém os merges de [#21](https://github.com/Nosremekk/vestibular-livre/pull/21) em `9ab82a7` e [#22](https://github.com/Nosremekk/vestibular-livre/pull/22) em `33dfeaa`.

## Alcance da curadoria

| Física | Antes | Depois |
| --- | ---: | ---: |
| Materiais únicos | 152 | 185 |
| Vídeos únicos | 142 | 175 |
| Associações de vídeo a tópico | 172 | 218 |
| Leituras | 10 | 10 |
| Tópicos com indicação de vídeo | 78/83 (94,0%) | 83/83 (100%) |
| Tópicos com fonte de vídeo conferida na origem | 78 | 78 |
| Tópicos com aula principal | 77 | 82 |
| Suficiência prevista | 61 | 65 |
| Suficiência parcial | 17 | 18 |
| Reprodução confirmada, revisão integral ou suficiência confirmada | 0 | 0 |

O projeto passou de 333 para 366 materiais, incluindo 356 vídeos. As 33 novas indicações alcançam 27 tópicos. A [pesquisa externa fornecida pelo mantenedor](../../research/enem/09d-fontes.json) foi realizada em 28/12/2026 com a pesquisa do YouTube no ChatGPT. Usamos os IDs, as autorias e os recortes informados. Os nomes servem para localizar as aulas e podem diferir do título literal. Não tivemos acesso independente às descrições completas, à reprodução, à gratuidade atual sem conta ou à correção das demonstrações. O bloqueio do proxy permanece uma limitação local.

Dos 175 vídeos de Física, 143 têm referência conferida na origem institucional e 32 dependem da pesquisa externa. O [Portal Pion da SBF](https://www.sbfisica.org.br/v1/portalpion/index.php/materiais-didaticos/317-fisica-ondas-frentes-de-onda-e-principio-de-huygens) identifica Rafael Irigoyen, Pura Física e o ID `1vDpyQkPo84` no reprodutor e no link original. A página sustenta a associação a frentes de onda e Huygens. A parte sobre feixes ainda precisa ser conferida.

### Distribuição por autoria e plataforma

Contagem por autoria registrada. Cada número da tabela vale para **cada** nome na linha. Todos os vídeos de Física têm destino no YouTube. Preservamos os créditos originais, inclusive variantes de nome. As leituras são de Toda Matéria (7), Brasil Escola (2) e Instituto de Física da UFRGS (1).

| Vídeos por autoria | Professor, canal ou instituição |
| ---: | --- |
| 63 | Brasil Escola |
| 33 | EstudoEmCasa e RTP (Portugal) |
| 18 | Professor Boaro |
| 14 | Rafael Juca |
| 7 | Sedu-ES · EscoLAR |
| 6 | Sandro Age |
| 5 | Victor Novaes, Física Total — Ivys Urquiza |
| 4 | Professor Pinguim |
| 3 | Thales Azevedo, Portal da OBMEP, Sandro Age Faria |
| 2 | Camilla Codeço, Nelson Cavalcante, Física 2.0 — Davi Oliveira |
| 1 | Me Salva!, Pura Física — Rafael Irigoyen, UFABC, Alex Mossmann, Universo Narrado |

### Decisões pedagógicas

Os cinco tópicos antes restritos a leituras dependem de evidência externa para vídeo. Boaro introduz equilíbrio de partículas, corpos rígidos e Pascal. Davi Oliveira oferece outra exposição de Pascal e Ivys Urquiza complementa com exercícios. As duas indicações de Ivys sobre pontas e blindagem tratam separadamente os fenômenos. Esses quatro conjuntos têm suficiência prevista. A aula de Alex Mossmann sobre marés, com contexto Terra-Lua-Sol da UFABC, mantém parecer parcial pela lacuna climática.

Em pressão, Stevin, leis de Newton, lentes e notação científica, priorizamos introduções brasileiras específicas. As referências institucionais continuam acessíveis em **Mais aulas**. Diagramas de forças segue com complemento e sem aula principal. As justificativas por associação e os pareceres por tópico estão em [materiais e revisoesMateriais](../../data/catalogo.json).

A [revisão do Universo Narrado](https://www.youtube.com/watch?v=oqwFZCRApmA) tem um registro, 14 vínculos complementares e 16 posições da descrição fornecida. Ondas e campo magnético recebem dois capítulos cada. O capítulo de óptica contextualiza espelhos sem garantir métodos de construção de imagens. O de magnetismo não comprova o estudo de linhas de campo. O [contrato de capítulos](../DATA_SCHEMA.md#materiais) vale para qualquer disciplina.

Os 18 pareceres parciais são, pelo sufixo do ID `fisica-`, `investigacao`, `diagramas`, `momento`, `centro`, `universo`, `agua`, `carnot`, `ondas`, `potencial`, `capacitores`, `corrente`, `simbolos`, `magnetico`, `terra`, `radiacao`, `pressao`, `frentes` e `mares`. Priorizar a conferência humana dos cinco conjuntos sem outra evidência audiovisual e dos horários antes de mudar os estados de revisão.

## Revisão das questões

A [matriz do Inep](https://download.inep.gov.br/download/enem/matriz_referencia.pdf) retornou HTTP 503 nesta consulta. A cópia local do documento oficial coincidiu com o SHA-256 do catálogo, `6b56d523ccb85f74f7ed33e0cd679f3dd178ed6f13a5b0948bcfdfe8964ce6a1`. A conferência com `scripts/audit/enem_fisica.py` preservou 87 objetos, 8 competências e 30 habilidades da área, com 83 tópicos de Física em 17 eixos. Veja a [fundamentação curricular](../../research/enem/fisica-2026.md).

Releitura dos itens nos cadernos regulares impressos, segundo dia, 7 azul, e conferência das chaves oficiais. Páginas contadas desde a capa.

| Ano e questão | Página | Chave | Decisão editorial |
| --- | ---: | --- | --- |
| 2023, 93 | 2 | E | Pendente. O ganho comparativo decorre da produção térmica sem combustão fóssil. H23 permite discutir geração, mas a fissão e as vantagens da energia nuclear estão explícitas em 3.2, p. 19. |
| 2026, 106 | 7 | A | Pendente. É preciso comparar renovabilidade e dependência climática. Consumo elétrico e conservação mecânica não cobrem esses critérios. Retomar com o item 93 na revisão interdisciplinar. |
| 2026, 132 | 15 | A | Classificada em `fisica-radiacao`. A redistribuição da luz pelas gotículas reduz o contraste. A palavra dispersão tem aqui sentido de espalhamento. O desdobramento de `enem-2026-fis-6-0` já abrange interação radiação-matéria, com interpretação de H22. Nenhum secundário necessário. |
| 2026, 134 | 15 | A | Pendente. A velocidade de saída altera o alcance. A continuidade relaciona vazão, área e velocidade média no escoamento incompressível. Não se deve presumir vazão idêntica antes e depois da obstrução. A hidrostática da p. 17 não fundamenta esse vínculo. |

Dos [79 itens com Física](../../research/enem/09c-distribuicao.md), 76 têm tema, dois destes foram anulados e 74 são elegíveis, ante 73. Os três pendentes ficam fora da prática. Os 225 itens de Natureza incluem 72 exclusivos de Física, 60 de Química, 78 de Biologia e 15 interdisciplinares (7 Física/Química e 8 Biologia/Química). Dos 225, os 146 sem vínculo com Física aguardam currículo. As três anulações da área permanecem no histórico.

A [próxima auditoria](../EXPANSION.md#reutilização-dos-itens-de-natureza) pode reutilizar todos os IDs, cinco provas, cinco chaves documentais e as respostas individuais. A atualização afeta os vínculos temáticos. Não criamos currículos novos. A comparação com a base preservou os 450 IDs, todos os gabaritos, as listas e os registros de Matemática (61 tópicos, 181 vídeos, 225 questões, 220 elegíveis). A prática combinada passou de 293 a 294.

## Verificações e capturas

- Conferência local dos PDFs oficiais de 2022 a 2026 nas duas áreas pelo [procedimento de extração](../QUESTION_CURATION.md). As dez conferências passaram.
- Oito PDFs referenciais regenerados sem diferença. Os 27 testes Python passaram, incluindo paginação, direitos, gabaritos e atualização. Nenhuma autorização integral foi acrescentada.
- `npm run verify` passou com 45 testes, sem diagnósticos do Astro e com 153 páginas geradas. Cobertura de IDs, filtros, deduplicação, estados externos, capítulos e regressão de elegibilidade.
- Chromium local em 320, 390, 768 e 1440 px. Conferimos teclado, persistência após recarga, estado vazio, seleção, gabarito, impressão e downloads. Inspecionamos os links do build, a largura com texto a 200% nos tópicos exercitados e os 16 destinos temporais em 390 px. As abas usaram respostas externas simuladas. Conferimos URL, isolamento da aba e ausência de referência de origem. A reprodução real no segundo solicitado continua pendente.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` passaram. Pacote local de 116.965 bytes com 175 arquivos públicos. As capturas ficam fora do build. Sem publicação de release, alteração da VPS ou teste direto do timer.

[Capítulos de magnetismo em 1440 px](09d/capitulos-1440.png) · [Pascal, progresso e alternativas em 390 px](09d/pascal-390.png)
