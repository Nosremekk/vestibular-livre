# Física — ENEM regular 2026

## Aplicabilidade e integridade

Consulta de 28/12/2026. O [índice do Inep](https://www.gov.br/inep/pt-br/centrais-de-conteudo/legislacao/enem/) apresentava 2026 como ano mais recente. A [página de legislação da edição](https://www.gov.br/inep/pt-br/centrais-de-conteudo/legislacao/enem/2026) e o [Edital Inep nº 64, de 21 de maio de 2026](https://mecnormas.mec.gov.br/pesquisa/detalhar/11900), publicado em 22/05, foram reabertos. O item 3.1 indica a [matriz do Inep](https://download.inep.gov.br/download/enem/matriz_referencia.pdf). O 3.2 estabelece 45 itens por prova objetiva. O quadro do 3.3 reúne Química, Física e Biologia em Ciências da Natureza e suas Tecnologias.

A ficha do edital listava três retificações. A leitura dos atos de [05/06](https://mecnormas.mec.gov.br/pesquisa/detalhar/12113), [07/10](https://mecnormas.mec.gov.br/pesquisa/detalhar/15620) e [10/11](https://mecnormas.mec.gov.br/pesquisa/detalhar/15959) confirmou alterações nos itens 1 e 4, 5 e 13, respectivamente. Não alteraram a remissão do item 3.1. Nenhum ato posterior substituindo essa matriz foi identificado no recorte consultado.

O download do PDF retornou HTTP 503 nas novas tentativas. Foi usada a cópia de pesquisa do mesmo endereço oficial obtida na [auditoria anterior](2026.md), de 177.800 bytes. SHA-256 conferido contra o catálogo, `6b56d523ccb85f74f7ed33e0cd679f3dd178ed6f13a5b0948bcfdfe8964ce6a1`. O hash confirma a identidade da cópia. Não foi possível comparar os bytes atualmente servidos. Sem data editorial presumida para a matriz. Contar páginas desde a capa.

## Área compartilhada

As sínteses de C1–C8 e H1–H30 ficam no [catálogo](../../data/catalogo.json), com identificadores do conjunto enem-2026-cn. A área pertence à competência e é herdada pela habilidade. A tabela indica os intervalos e o critério editorial de uso.

| Competência | Habilidades | Página do PDF | Uso nesta etapa |
| --- | --- | --- | --- |
| C1 | H1–H4 | 8 | Ondas e usos em H1, comparação de explicações sobre força em H3 |
| C2 | H5–H7 | 8 | Dimensionamento elétrico em H5 |
| C3 | H8–H12 | 8–9 | Recursos, impactos e ciclos atravessam disciplinas. Sem atribuição automática a termologia |
| C4 | H13–H16 | 9 | Processos biológicos, sem vínculo específico proposto |
| C5 | H17–H19 | 9 | H17 para representações e H18 para propriedades aplicadas |
| C6 | H20–H23 | 9–10 | Ênfase física. Movimento, termodinâmica, eletromagnetismo, radiação e energia |
| C7 | H24–H27 | 10 | Ênfase química. Uso de energia isolado não basta para marcar H26 |
| C8 | H28–H30 | 10 | Ênfase biológica. Contexto de saúde isolado não basta para marcar H30 |

H21 pode também exigir transformações químicas. H22 admite efeitos biológicos da interação com matéria. O fluxo de energia em ecossistemas de H9 não se reduz à conservação mecânica. Em futuras questões, verificar o mecanismo necessário à resposta antes de associar outras disciplinas. Nenhum programa de Química ou Biologia foi desdobrado.

## Inventário do anexo 3.1

A banca não enumera individualmente os objetos. Usamos cada frase delimitada por ponto final, preservando enumerações e qualificadores. Há 86 frases e um termo expresso apenas no título do sexto grupo, radiação. Esse termo recebe um registro específico com localizador de título. A decisão evita omiti-lo e não conta H22 como objeto adicional. Os números de grupo e frase são localizadores editoriais. Os IDs publicados devem ser preservados em revisões.

| Grupo de origem | Páginas | Unidades | Destino pedagógico |
| --- | --- | ---: | --- |
| Conhecimentos básicos e fundamentais | 17 | 8 | Medição, investigação, gráficos e vetores |
| Movimento, equilíbrio e leis físicas | 17 | 21 | Cinemática, dinâmica, impulso, estática e hidrostática |
| Energia, trabalho e potência | 17 | 5 | Transferência e conservação de energia |
| Mecânica e Universo | 17 | 7 | Peso compartilhado com dinâmica, gravitação e modelos históricos |
| Fenômenos elétricos e magnéticos | 17–18 | 22 | Eletrostática, eletrodinâmica e magnetismo. A mudança de página ocorre após medidores elétricos |
| Oscilações, ondas, óptica e radiação | 18 | 11 | Ondulatória, acústica, óptica e interação da radiação com a matéria |
| Calor e fenômenos térmicos | 18 | 13 | Termologia, termodinâmica, aplicações e clima |

O comando `python scripts/audit/enem_fisica.py CAMINHO_DO_PDF` verifica hash, reconstrução da sequência dos objetos e correspondência dos códigos de habilidade e competência. Usa Poppler. Não avalia qualidade pedagógica.

## Granularidade e limites

Os 101 vínculos de programa incluem 94 recortes explícitos e sete desdobramentos com justificativa individual. O tratamento explícito identifica o conceito na matriz, mesmo quando o título do tópico sintetiza várias expressões. Um objeto composto pode atender mais de uma unidade de estudo. Uma unidade como peso pode recompor trechos de grupos distintos. Cada tópico tem uma única identidade de progresso.

- Movimento uniforme e uniformemente variado são dois casos editoriais de regularidade, filhos da descrição de movimento. Não se presume uma relação literal de todos os movimentos possíveis.
- Pressão e densidade operacionalizam as variáveis da hidrostática. Recipientes isolantes exemplificam os fenômenos térmicos cotidianos. Condução é filha de transferência térmica.
- Interferência e difração exemplificam fenômenos ondulatórios. A propagação sonora aplica o trecho sobre meios de propagação. Acústica é eixo editorial.
- Radiação é delimitada pela interação com a matéria em H22. Não se ampliou o programa para relatividade ou física quântica. H21 fundamenta usos de leis eletromagnéticas sem exigir um eixo separado de indução, ausente da enumeração.
- Os 20 pré-requisitos indicam operações necessárias ao recorte didático, sem bloqueio. A motivação está em requisitos. Os 20 vínculos com nove habilidades distintas são interpretativos, cada um com motivo. Demais vínculos não presumem correspondência. Não foram incluídos complementos nem incidências históricas.

Cobertura de 87/87 unidades documentais inventariadas. Isso não mede suficiência de ensino, aulas ou exercícios. A revisão editorial permanece aberta no PR.

## Preparação de questões

Usados os pares locais de prova regular impressa e gabarito do [acervo do Inep](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/), segundo dia, azul 7. URLs e hashes individuais estão no catálogo e nos [relatórios por edição](questoes.md). Reutilizados os mesmos documentos de Matemática. Os localizadores são inícios físicos no PDF.

| Edição | Páginas de início de 91 a 135 | Início de 136 | Anulações em Natureza |
| --- | --- | ---: | --- |
| 2022 | 2–16 | 17 | Nenhuma |
| 2023 | 2–15 | 16 | Nenhuma |
| 2024 | 2–15 | 16 | 129 |
| 2025 | 2–15 | 16 | 123 e 132 |
| 2026 | 2–15 | 16 | Nenhuma |

Executar o [extrator por área](../../docs/QUESTION_CURATION.md) com `--area natureza`. Foram lidos 45 números e respostas por edição, com três anulações na área. A saída temporária manteve todos os itens em triagem pendente. A validação estrutural não inclui releitura visual e classificação de todos os enunciados. Não há total de questões de Física demonstrado nesta etapa.

## Fontes para futura curadoria

Triagem de acesso em 28/12/2026. Nenhum destes pontos de partida foi aprovado como aula.

- No YouTube, priorizar Física Total (Ivys Urquiza) para mecânica, Professor Boaro para gráficos e vetores e Professor Ferretto para fundamentos. Verificar a autoria de cada aula, inclusive quando houver outro docente no canal. Consultar também UNIVESP. As quatro pesquisas receberam bloqueio CONNECT 403. Retomar com acesso normal ou links originais enviados pelo mantenedor.
- [Khan Academy em português](https://pt.khanacademy.org/science/physics) retornou desafio de cliente mesmo com HTTP 200. [UNIVESP](https://univesp.br/) retornou 403 e [e-Aulas USP](https://eaulas.usp.br/portal/home) e [CREF/UFRGS](https://www.if.ufrgs.br/novocref/) retornaram 503.
- O [Departamento de Física da UFMG](https://www.fisica.ufmg.br/) e o [FisicaNET](https://www.fisica.net/) responderam. Buscar publicações originais gratuitas e adequadas ao ensino médio antes de qualquer associação. Não inferir vídeo disponível por uma página inicial.

Aplicar a [política de curadoria](../../docs/RESOURCE_CURATION.md) por tópico. Distinguir confirmação de publicação, reprodução, exame pedagógico e suficiência do conjunto.

## Revisão de incidência histórica em 09D

A leitura conjunta da área de Natureza (H22, p. 10) e do grupo de ondas, óptica e radiação (anexo 3.1, p. 18) sustenta a classificação editorial do espalhamento da luz em gotículas em `fisica-radiacao`. O tópico já delimita a interação entre radiação e matéria. O fenômeno não ganhou o estatuto de objeto literal da matriz.

H23 orienta a avaliação de fontes energéticas, mas a referência explícita a fissão e impactos do uso nuclear está em 3.2 (p. 19). O equilíbrio hidrostático em 3.1 (p. 17) tampouco fundamenta a continuidade no escoamento. Mantêm-se os 87 objetos e 83 tópicos. Consulte as [quatro decisões](../../docs/reports/09d-consolidacao-fisica.md#revisão-das-questões).
