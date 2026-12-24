# Auditoria curricular

A unidade de revisão é uma afirmação sobre **um tópico em uma edição**. Separe a previsão no programa, o desempenho descrito pela banca e a escolha de como ensinar. A unidade de publicação é um vínculo em `cobertura`, conforme o [contrato](DATA_SCHEMA.md).

## 1. Fixar a edição e a versão

1. Consulte o [registro de fontes](SOURCES.md). Distinga ano de aplicação e ano de ingresso. Procure edições posteriores, atos de abertura, anexos, retificações, programa, matriz, manual, guia, leituras e redação. Delimite modalidade e fases. Exclua processos especiais quando a amostra for do exame regular.
2. Siga os links institucionais até o documento. Confira emissor, título interno, edição, data publicada e alcance do ato. Registre a URL final e a data de consulta. Em PDF, indique se a página é impressa ou contada desde a capa. Se a paginação variar, prefira seção e item.
3. Localize o trecho que vincula a matriz ou o programa à edição. Para um documento sem ano, exija remissão no ato aplicável ou confirmação institucional explícita. A presença no portal e a data de modificação do arquivo são insuficientes.
4. Compare retificações com os itens usados. Registre a versão substituída e o efeito da mudança. Havendo conflito, suspenda apenas os vínculos afetados até identificar qual redação vigora.

Em `research/<vestibular>/`, agrupe metadados comuns e registre por documento o tipo, situação, retificações, aplicabilidade e função curricular. Use **verificado** para original aberto e trecho conferido, **parcial** para leitura incompleta ou aplicabilidade pendente e **inacessível** para falha de acesso. Registre buscas sem resultado como lacunas. “Não localizada” não significa “inexistente”. Preserve os originais nos portais e publique apenas referências e sínteses próprias.

## 2. Separar o que a fonte diz da organização do projeto

| Elemento | Critério de identificação | Representação |
| --- | --- | --- |
| Competência oficial | Desempenho amplo nomeado pela banca | `competencias`, código e fonte |
| Habilidade oficial | Ação observável na competência indicada pelo documento | `habilidades`, referência à competência e localizador |
| Objeto de conhecimento | Conteúdo enumerado ou delimitado no programa | Expressão de origem e seção no relatório e no localizador |
| Disciplina | Agrupamento reutilizável adotado pelo projeto | `disciplinas` |
| Tópico | Unidade de estudo com escopo delimitado | `topicos`, nome canônico compartilhado |
| Subtópico | Parte de outra unidade de estudo | `pai`, somente quando o escopo estiver contido no do pai |
| Pré-requisito | Conhecimento que viabiliza uma operação posterior | `requisitos` e motivação pedagógica no relatório |
| Complemento | Recomendação editorial que excede a evidência oficial | `complementar` e justificativa |
| Ocorrência | Uso observado em questão real consultada | `prova` com edição, caderno e número |

## 3. Mapear uma amostra

- Registre área, grupo, expressão do objeto e limites da passagem antes de propor nomes. Confira a numeração das habilidades sob cada competência. Marque sínteses em linguagem própria.
- Escolha um grupo com conceitos relacionados. Busque sinônimos no catálogo e reutilize IDs existentes. Crie um tópico apenas quando o estudante puder distingui-lo de outro pelo que precisa compreender ou fazer. Não gere um tópico para cada palavra.
- Para um desdobramento, registre no relatório o trecho de origem, os IDs resultantes e o critério de separação. Indique quais nomes ou vínculos são editoriais. Use `programa` apenas se cada parte conservar escopo explícito na fonte. Um método particular de resolução não se torna exigência por ser útil ao tema.
- Para cada habilidade, compare **ação e objeto**. Registre a relação se explícita ou sustentada por ambos, explicando no segundo caso a interpretação. Sem sustentação, mantenha `habilidades: []`. A proximidade no texto e o pertencimento à área são insuficientes.
- Separe inclusão temática de ordem de estudo. Para cada pré-requisito, identifique a operação que depende dele. Não imponha uma sequência quando houver só afinidade. Não deduza frequência de cobrança nem converta uma ocorrência isolada em programa.

## 4. Revisar e publicar

Um revisor deve conseguir partir do ID de cobertura, chegar à edição e ao trecho exato e refazer a decisão sem consultar material comercial. Confira a cadeia de aplicabilidade, o sentido de cada recorte, a numeração oficial, as duplicidades conceituais e os pré-requisitos. Anote dúvidas e exclusões. Não publique um vínculo que dependa de uma lacuna em aberto.

Execute `npm run verify`, confira a quantidade de registros e revise o diff. A validação estrutural não atesta autenticidade nem interpretação. Em nova edição, reabra o original e repita as verificações antes de criar outra cobertura. Preserve o histórico da edição anterior.
