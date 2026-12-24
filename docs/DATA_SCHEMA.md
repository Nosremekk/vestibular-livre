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

`npm run validate` verifica formato, unicidade, referências e regras básicas de evidência. A revisão humana confere páginas, permissões, duplicidade semântica, coerência entre habilidades e edições e ciclos indiretos de pré-requisitos.
