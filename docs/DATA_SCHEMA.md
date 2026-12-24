# Contrato do catálogo

O arquivo [catalogo.json](../data/catalogo.json) contém coleções globais. O [esquema executável](../src/lib/catalogo.ts) define campos e tipos. Cada ID é único na coleção, permanente, em minúsculas ASCII com dígitos e hífens entre segmentos. Use nomes estáveis e inclua o ciclo no ID de uma edição. Nunca reutilize IDs removidos ou derive referências da posição na lista.

| Coleção | Relações e significado |
| --- | --- |
| vestibulares | Sigla e nome de exibição |
| edicoes | Ciclo identificado por nome e referência a vestibular |
| disciplinas | Áreas compartilhadas por todos os exames |
| topicos | Disciplina, pai opcional para subtópicos e lista de IDs de pré-requisitos |
| competencias | Nome e fonte oficial |
| habilidades | Competência associada e fonte oficial |
| documentos | Título, órgão emissor, edição e URL oficial |
| cobertura | Associação de tópico, edição, habilidades e origem da evidência |
| materiais | Nome, tipo, endereço, direitos, tópicos e fonte quando oficial |
| questoes | Número no caderno, tópicos e fonte que identifica a prova |
| gabaritos | Questão, resposta publicada e fonte do gabarito na mesma edição |
| listas | Nome e sequência ordenada de IDs de questões |

## Evidência

Uma fonte aponta para `documento` e inclui `localizador` com página, seção ou item sempre que disponível. O documento fornece edição, órgão e endereço eletrônico. Identifique a versão do caderno no título do documento. Mantenha uma referência por edição mesmo quando o órgão reutilizar a mesma URL.

Registre cada vínculo curricular em `cobertura`. Use `programa` para previsão explícita, `prova` para ocorrência observada e `complementar` para recomendação editorial justificada. As duas primeiras exigem fonte da edição. Uma ocorrência isolada não comprova previsão no programa. Registre evidências distintas em vínculos próprios, mantendo um único tópico.

Uma videoaula é um material de tipo `videoaula`. Reutilize o mesmo registro em vários tópicos pelo vetor `topicos`. O endereço aceita URL HTTP(S) ou caminho relativo de PDF sob o acervo. Informe direitos e vincule a fonte ao cadastrar material oficial.

## Limites e verificações da auditoria

`npm run validate` verifica formato, IDs únicos, referências, evidência obrigatória e coerência de edição entre cobertura, habilidade e competência. A hierarquia e os pré-requisitos são verificados em separado para detectar ciclos indiretos. Uma relação de inclusão não determina a ordem de estudo.

O esquema não possui uma coleção de objetos de conhecimento, uma cadeia de versões documentais ou um campo específico para a autoria de cada associação. Para a [auditoria experimental](CURRICULUM_AUDIT.md), guarde a expressão oficial em `fonte.localizador` e a análise de aplicabilidade, o desdobramento e a natureza editorial das relações no relatório por edição, indexado pelos IDs. Uma fonte de cobertura identifica a passagem que sustenta o tópico. O ato que torna essa passagem aplicável deve ser citado no relatório.

A revisão humana continua responsável pela validade documental, pela correspondência semântica das habilidades e pela identificação de tópicos equivalentes com nomes distintos. Não crie um novo ID para representar um sinônimo.
