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
| Objeto de conhecimento | Conteúdo enumerado ou delimitado no programa | `objetos`, grupo e referência à passagem |
| Disciplina | Agrupamento reutilizável adotado pelo projeto | `disciplinas` |
| Tópico | Unidade de estudo com escopo delimitado | `topicos`, nome canônico compartilhado |
| Subtópico | Parte de outra unidade de estudo | `pai`, somente quando o escopo estiver contido no do pai |
| Pré-requisito | Conhecimento que viabiliza uma operação posterior | `requisitos` e motivação pedagógica no relatório |
| Complemento | Recomendação editorial que excede a evidência oficial | `complementar` e justificativa |
| Ocorrência | Uso observado em questão real consultada | `prova` com edição, caderno e número |

## 3. Inventariar e mapear

- Registre área, grupo, expressão do objeto e limites da passagem antes de propor nomes. Confira a numeração das habilidades sob cada competência. Marque sínteses em linguagem própria.
- Delimite os grupos da auditoria. Busque sinônimos no catálogo e reutilize IDs existentes. Crie um tópico apenas quando o estudante puder distingui-lo de outro pelo que precisa compreender ou fazer. Não gere um tópico para cada palavra.
- Para um desdobramento, registre no relatório o trecho de origem, os IDs resultantes e o critério de separação. Indique quais nomes ou vínculos são editoriais. Use `programa` apenas se cada parte conservar escopo explícito na fonte. Um método particular de resolução não se torna exigência por ser útil ao tema.
- Para cada habilidade, compare **ação e objeto**. Quando ambos sustentarem a relação, indique a associação interpretativa e registre o motivo. Sem sustentação, mantenha `habilidades: []`. A proximidade no texto e o pertencimento à área são insuficientes.
- Separe inclusão temática de ordem de estudo. Para cada pré-requisito, identifique a operação que depende dele. Não imponha uma sequência quando houver só afinidade. Não deduza frequência de cobrança nem converta uma ocorrência isolada em programa.

## 4. Medir a cobertura documental

Declare no relatório o critério de segmentação. Preserve grupo, expressões coordenadas e qualificadores. Confira se é possível recompor o trecho de origem, inclusive os termos entre parênteses. O número de objetos depende dessa segmentação quando a banca não fornece uma lista numerada.

Classifique cada objeto como mapeado ou pendente. A revisão exige conferir todas as partes de uma expressão composta antes de considerá-la coberta. Se uma parte essencial continuar sem interpretação defensável, mantenha a unidade pendente com motivo e aguarde antes de publicar o mapeamento.

Calcule **100 × objetos mapeados / objetos inventariados** no mesmo recorte. Conte cada ID uma vez, mesmo com vários tópicos. Um universo vazio fica sem percentual. A validação exige vínculo de programa para o estado mapeado. A avaliação da suficiência do vínculo é humana. Aulas, questões, habilidades isoladas e complementos não aumentam essa medida.

## 5. Revisar e publicar

Um revisor deve conseguir partir do ID de cobertura, chegar à edição e ao trecho exato e refazer a decisão sem consultar material comercial. Confira a cadeia de aplicabilidade, o sentido de cada recorte, a numeração oficial, as duplicidades conceituais e os pré-requisitos. Anote dúvidas e exclusões. Não publique um vínculo que dependa de uma lacuna em aberto.

Execute `npm run verify`, confira a quantidade de registros e revise o diff. A validação estrutural não atesta autenticidade nem interpretação. Em nova edição, reabra o original e repita as verificações antes de criar outra cobertura. Preserve o histórico da edição anterior.

## 6. Recortes de uma área compartilhada

Reexaminar todas as unidades da área, inclusive as já mapeadas. Registrar os motivos das exclusões e distinguir recorte de disciplina, interseção e união por ID. Em [Geografia](../research/enem/geografia-2026.md), 36 unidades de 48 têm recorte geográfico. As cinco sem vínculo histórico entram nesse conjunto. A união com História é 48, pois 31 unidades são comuns. A cobertura da área não mede a suficiência dos materiais ou a conclusão das outras disciplinas.

A [auditoria de Filosofia](../research/enem/filosofia-2026.md) exemplifica o uso de complementos. Quando o eixo cognitivo apenas justifica uma finalidade geral de aprendizagem, indicar seu localizador de contexto e registrar uma recomendação editorial. Não transformar o eixo em objeto nem contar esses tópicos no numerador documental. Quando houver um problema diretamente ligado ao anexo, indicar o objeto e justificar o recorte. A menção a um autor nos termos de pesquisa não constitui prescrição do Inep.

A [auditoria de Sociologia](../research/enem/sociologia-2026.md) registra uma decisão para cada uma das 48 unidades. Ao comparar disciplinas, contar separadamente unidades distintas, vínculos a tópicos e complementos pedagógicos. A união de Humanas já cobria o anexo antes da 15A. Para reproduzir, execute `python scripts/audit/enem_sociologia.py caminho/da/matriz.pdf`.

### Linguagens

Execute `python scripts/audit/enem_portugues.py caminho-do-pdf` com a [versão preservada](../research/enem/linguagens-2026.md). A [tabela editorial](../research/enem/16a-area.md) distingue o recorte central ou compartilhado do apoio. Ao integrar outra disciplina, reutilize a unidade existente e atualize sua cobertura global e os testes de união, preservando o recorte de Português.

Para Literatura, revisar os 30 focos preliminares e os 23 cruzamentos com Português na [distribuição de Linguagens](../research/enem/16d-distribuicao.md). Separar construção estética, tradição e contexto de circulação da inferência linguística. Preservar o mesmo item em ambos os recortes.

## Literatura

Execute `python scripts/audit/enem_literatura.py caminho-da-matriz.pdf`. O script reutiliza a conferência das pp. 2–4 e 14–15, confronta a segmentação histórica de 16A, os tópicos, as obras, o reuso e a triagem de Linguagens. Para recalcular a união, contar IDs distintos de objetos com origem programa. A fonte de um complemento explica o recorte e não soma cobertura.

## Artes

Executar `python scripts/audit/enem_artes.py caminho-da-matriz.pdf` e `python scripts/audit/enem_linguagens.py pasta-dos-cadernos`. A [revisão de pertinência](../research/enem/18a-area.json) conserva a classificação original e distingue apoio de programa. Validar os quatro esquemas com a suíte Python e as dependências de teste em scripts/lists/requirements-test.txt.
