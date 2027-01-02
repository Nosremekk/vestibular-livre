# Contrato do catálogo

O [catálogo](../data/catalogo.json) reúne entidades globais. O [esquema executável](../src/lib/catalogo.ts) tipa e valida os registros. Cada ID é único na coleção, permanente, em minúsculas ASCII com dígitos e hífens entre segmentos. Não derive IDs da posição na lista. Mantenha o ciclo em identificadores de edição e evidências. Um tópico mantém o mesmo ID em exames diferentes.

## Entidades

| Coleção | Responsabilidade |
| --- | --- |
| vestibulares | Identidade do exame |
| edicoes | Ciclo associado a um vestibular |
| documentos | Título, órgão, edição, URL e metadados de consulta |
| competencias | Código, síntese da competência e fonte |
| habilidades | Código, síntese, competência e fonte |
| objetos | Expressão oficial, grupo, fonte e estado da revisão |
| disciplinas | Áreas de estudo reutilizáveis |
| eixos | Agrupamentos pedagógicos com ID permanente, nome e disciplina |
| topicos | Disciplina, eixo editorial, nome, pai opcional e requisitos pedagógicos |
| cobertura | Evidência para um tópico de uma edição e possíveis associações a habilidades |
| materiais | Publicação, autoria, verificação, direitos e associações aos tópicos |
| revisoesMateriais | Parecer sobre o conjunto de videoaulas e playlists de um tópico |
| questoes | Número, páginas da prova e classificação editorial |
| gabaritos | Questão, situação, alternativa se válida e fonte do mesmo caderno |
| listas | Nome e sequência ordenada de IDs de questões |

## Edições e disciplinas

O campo opcional `edicoes[].curricular` recebe true em no máximo uma edição por exame e exige cobertura. Omitir nas demais. Sem essa marca, o vestibular fica em preparação. A ordem do JSON não define a vigência.

`topicos[].eixo` referencia `eixos[].id` da mesma disciplina. Os nomes continuam editáveis. Não recalcular IDs ao alterar títulos. O tópico conserva seu ID original nas rotas e no progresso. Cada objeto exige exatamente um escopo. Use `disciplina` nos anexos disciplinares anteriores, com correspondência exata ao tópico. Para anexo compartilhado, use `area` no objeto e na disciplina. O objeto exige competência da mesma área no documento. Os vínculos da disciplina com área só aceitam habilidades dessa área.

A revisão global do objeto considera todas as disciplinas. Com filtro disciplinar, `coberturaDocumental` inclui no denominador os objetos próprios e os comuns à área. Somente vínculos de programa com tópicos da disciplina contam no numerador. Sem filtro, cada objeto conta uma vez mesmo que haja vários recortes.

`competencias[].area` identifica a área da matriz. Habilidades herdam a área pela competência. O código é único por documento e área dentro de cada coleção, permitindo H1 e C1 em distintas áreas. Física, Química e Biologia compartilham os mesmos descritores de Natureza. Preserve esse conjunto nas expansões. A interpretação de vínculos continua em cobertura.

## Inventários de Biologia

O [roteiro 11A](../research/enem/11a-topicos.json) estende o formato de 10A. Cada referência inclui `documento` e `tratamento`. O vetor `reutilizacao` identifica possíveis materiais já cadastrados por ID e motivo. Vazio indica ausência de hipótese nesta revisão. Esses dados são insumos de pesquisa e ficam fora do site.

A entrega externa pode seguir o [esquema de candidatas](../research/enem/11a-candidatas.schema.json). Agrupe as associações de cada vídeo pelo ID do YouTube. Use `null` para metadados desconhecidos, data ISO para a consulta e segundos inteiros para posições documentadas. Sem capítulos identificados, envie um vetor vazio. Separe identificação da publicação, reprodução e revisão integral. Registre a evidência, o escopo e a prioridade proposta antes da avaliação de suficiência.

O [original 11B](../research/enem/11b-candidatas-biologia.json) é imutável. As [decisões 11C.1](../research/enem/11c1-decisoes.json) usam `youtubeId` para cruzar o vídeo e `topico` para distinguir as associações. A decisão global é `aprovada` quando houver ao menos um vínculo aceito. Apenas estes vínculos têm `prioridade` e vão para o catálogo. O campo `material` aponta ao ID permanente ou vale `null` na ausência de aprovação. A decisão editorial não altera os estados de verificação.

Na triagem posterior, confira manualmente os IDs de tópico contra o roteiro, a correspondência do ID de vídeo com a URL e a unicidade em todo o catálogo. O esquema de pesquisa não efetua esse cruzamento nem autoriza publicação.

O [recorte da 11A](../research/enem/11a-questoes.json) preserva a triagem inicial. O [inventário da 11D](../research/enem/11d-questoes.json) deriva das fichas anuais vigentes e do catálogo. `principalGlobal` mantém o tópico central da questão. `focoBiologia` é o primeiro tópico de Biologia na ordem principal e secundários, ou `null` sem vínculo. Os demais formam `apoiosBiologia`. `elegivelBiologia` requer vínculo e gabarito válido. Quando a classificação global não justifica um vínculo local, o parecer pode vir de `pendenciaBiologia` na ficha anual. `estadoNoCatalogo` preserva classificações de outras disciplinas. O motivo de triagem não atribui tópico. Consulte a [auditoria de Biologia](../research/enem/biologia-2026.md) para reprodução.

## Inventário de pesquisa de Química

O [roteiro de 10A](../research/enem/10a-topicos.json) é um arquivo de pesquisa portátil fora do build. Cada linha lógica contém `id`, `nome`, `eixo` (ID e nome), `pai` opcional, `requisitos` (IDs) e `objetos` (ID, grupo, nome e localizador na matriz de 2026). Esses dados devem coincidir com o catálogo. Os testes conferem a correspondência. Em `escopo`, `conceitos`, `ambiguidades` (texto ou nulo) e `buscas`, registre a orientação editorial para selecionar aulas. Os termos não são prescrições oficiais nem materiais aprovados. A [auditoria](../research/enem/quimica-2026.md#reprodução-da-auditoria) explica como gerar o Markdown.

O [inventário 10B](../research/enem/10b-fontes-externas.json) mantém em `triagem` os recortes por tópico, inclusive candidatos não selecionados. Cada ID do YouTube aparece uma vez em `videos`, com a decisão editorial. O campo `pesquisaExterna` indica a presença na pesquisa recebida, `origem` registra a página de conferência quando disponível e `material` referencia o catálogo quando adotado. As associações publicadas e os capítulos ficam no catálogo. Consulte `leituras` para artigos adotados e `outrasReferencias` para fontes adicionais não usadas.

O [complemento 10C.1](../research/enem/10c1-fontes.json) preserva a decisão anterior e registra a nova por vídeo e tópico. A prioridade em `decisao` e o ID em `material` indicam adoção. `reserva` indica que o recorte não acrescentou o necessário. `revisao` retém a candidata para análise de adequação. Para evidências externas sem data da busca, a data registra o recebimento e a análise documental.

## Materiais

Artigos e PDFs externos são leituras independentes. Registre a publicação original e o método de leitura, sem estado de reprodução. Somente vídeos e playlists entram no parecer de suficiência audiovisual.

Cada registro tem `id`, `nome` da publicação, `tipo`, `autor` (pessoa, canal ou instituição), `endereco`, `direitos`, bloco de `verificacao` e `associacoes`. Informe `fonte` quando houver documento oficial. O endereço admite HTTP(S) ou caminho relativo de PDF sob o acervo. Para `videoaula` e `playlist`, exija `plataforma` e link HTTPS para a publicação. Endereços são únicos, sem credenciais. Fragmentos que identificam aulas diferentes no mesmo módulo são significativos. A apresentação em nova aba é definida pela interface. Mantenha a autoria de cada registro mesmo quando a página agrupar autores iguais.

A coleção estava vazia antes da Etapa 04A. A antiga lista de IDs `materiais[].topicos` deu lugar a uma ou mais associações com `topico`, `prioridade` e `justificativa` pedagógica. Cada par material e tópico é único. Cada tópico admite no máximo um material `principal`, seguido de `alternativa`, `complementar` e `resolucao` (prática com questões resolvidas). Um mesmo material pode ter prioridades distintas por tópico. Os vínculos são independentes de `cobertura`.

Para uma videoaula direta do YouTube use o endereço canônico `https://www.youtube.com/watch?v=ID` com o identificador original de 11 caracteres. Em cada associação, `capitulos` é opcional. Se presente, contém um ou mais pares de `nome` e `inicioSegundos` (inteiro não negativo, em ordem estritamente crescente no vínculo). A página gera um link por capítulo com `&t=289s` para um início em 00:04:49, por exemplo. Sem capítulos, usa o destino original. O mesmo trecho pode ser pertinente a outros tópicos. A contagem de materiais usa IDs distintos.

Na revisão 04A.1, a antiga data de consulta foi preservada em `verificacao.data`. O bloco distingue quatro campos.

| Campo | Regra |
| --- | --- |
| `data` | Data da consulta ou da pesquisa externa documentada em AAAA-MM-DD. |
| `publicacao` | `confirmada` indica conferência documental na origem. Para vídeo com evidência externa qualificada use `documentada-externamente` com `reproducao` pendente e método `referencia-externa` ou `capitulos`. |
| `reproducao` | Obrigatória só para videoaula e playlist. Use `pendente` ou `confirmada` conforme o teste real de reprodução. |
| `metodo` | Evidência usada no parecer. Escolha `referencia-externa` (parecer a partir de referência documentada), `descricao`, `capitulos`, `transcricao`, `trecho` ou `integral`. Os dois últimos exigem reprodução confirmada para vídeo. |

`revisoesMateriais` contém exatamente uma entrada por tópico com vídeo ou playlist. O `id` é o próprio ID do tópico. Registre `suficiencia` e `justificativa` sobre o conjunto, sem repetir o parecer em cada vínculo. A [metodologia](RESOURCE_CURATION.md) distingue `pendente`, `parcial`, `prevista` e `confirmada`. Atualize o parecer quando mudar o conjunto. Remova a entrada ao retirar o último vídeo ou playlist. A revisão independe do progresso do estudante e da cobertura curricular.

## Procedência

Uma fonte curricular exige `documento` e `localizador`. A edição do objeto é obtida por `fonte.documento → documentos.edicao`. Cadastre um documento por edição mesmo se o órgão reutilizar a URL. Para provas, identifique a versão do caderno no título.

Em `documentos`, registre `consulta` em AAAA-MM-DD. Inclua `publicacao`, `versao` e `sha256` quando conhecidos. O hash identifica os bytes consultados e não comprova vigência. O bloco opcional `aplicabilidade` indica o ato que remete ao documento, item, URL, publicação e retificações com data, URL e itens afetados. A data do edital pertence ao ato. Não a use como publicação da matriz.

## Índice histórico de questões

Informe `edicoes[].ano` como inteiro de quatro dígitos nas edições com caderno. O filtro considera esse valor, independentemente do formato do nome.

- `documentos.caderno` identifica `tipo` (prova ou gabarito), `modalidade` (regular), `dia` (inteiro positivo), `numero`, `cor` e `retificacoes`. Cada tipo tem um único documento de referência por edição, modalidade e dia. Os cadernos exigem `sha256` e URL HTTPS sem credenciais ou fragmento. Para o ENEM, a origem obrigatória é `https://download.inep.gov.br`. A edição remete ao vestibular.
- `questoes.id` segue o padrão `{edicao}-{modalidade}-dia{dia}-{cor}-{numero da questão}`, por exemplo `enem-2026-regular-dia2-azul-136`. O campo `numero` é inteiro positivo. A fonte indica `documento` da prova e `paginas` físicas consecutivas, contando a capa como 1. Inclua a página do texto de apoio quando ele anteceder o cabeçalho. O link abre na primeira página necessária.
- `classificacao` exige `justificativa`. Com `estado` igual a `classificada`, informe `principal`, `secundarios` (pode ser vazio) e, se necessário, `ambiguidade`. Use IDs existentes e distintos. Em `pendente`, explique a lacuna sem atribuir tópicos. O estado indica uma decisão editorial, sem certificação pelo Inep.
- Em `gabaritos`, `questao` aponta para o item e `id` acrescenta `-gabarito` ao ID dele. Há exatamente um registro por questão. A fonte informa `documento` e `pagina` no gabarito do mesmo caderno e edição. Com `situacao` igual a `valida`, `resposta` exige uma letra de A a E. Em `anulada`, esse campo é proibido. A situação independe da classificação.

Consulte a [metodologia de curadoria](QUESTION_CURATION.md) para conferir os PDFs. Uma ocorrência histórica no índice não gera automaticamente uma associação em `cobertura`.

### Triagem de Natureza e Humanas

Cada arquivo `research/enem/09c-ANO.json` (Natureza) ou `research/enem/12d-ANO.json` (Humanas) indexa os pareceres pelo ID permanente. O campo `disciplinas` contém rótulos de triagem, sem criar entidades curriculares. Duas ou mais entradas indicam interdisciplinaridade. `motivo` identifica a operação exigida. A ausência de parecer indica triagem pendente no extrator.

Em `revisao`, `aguardando-curriculo` registra a espera por outra disciplina e `ambigua` registra uma correspondência temática insuficiente. Ambas mantêm `classificacao.estado` pendente. Uma ficha `classificada` identifica tópico disponível, mesmo que uma segunda disciplina ainda aguarde currículo. Somente o catálogo validado e o gabarito oficial determinam a elegibilidade. Anulações conservam a triagem e não entram nas listas.

Em 10D, `pendenciaQuimica` na ficha anual registra a lacuna específica quando o item já é elegível por Física, mas não há fundamento para vinculá-lo a Química. A [distribuição por edição, eixo e tópico](../research/enem/10d-questoes.md) identifica o primeiro vínculo químico e distingue sua posição no filtro global. O site continua usando apenas os tópicos do catálogo.

## Listas e comentários

`listas[]` exige `id`, `nome` e `questoes` com um ou mais IDs distintos na ordem de apresentação. Cada questão deve estar classificada e ter gabarito válido. Se `disciplina` estiver presente na lista, a disciplina deve existir e cada item deve ter pelo menos um tópico dela, principal ou secundário. A ordem global dos tópicos é preservada. Listas sem esse campo mantêm o assunto principal. Títulos de assuntos, documentos, números e respostas são resolvidos pelo ID durante a geração. Listas personalizadas não alteram o catálogo.

Apenas gabaritos válidos admitem `resolucao`, um objeto opcional com `texto` original e `estado` entre `gerada`, `revisada` e `aprovada`. Somente o último estado permite exibição. O [guia de listas](LIST_GENERATION.md) descreve a revisão e o manifesto de recortes, mantido separadamente.

## Relações e revisão

- Um objeto `mapeado` exige ao menos um vínculo de programa. Um objeto `pendente` exige justificativa e não admite esse vínculo até a revisão. Preserve os pendentes no denominador.
- Para `origem: programa`, informe `objeto`. Obtenha a fonte por esse ID. `tratamento: explicito` identifica conteúdo nomeado no original. `desdobramento` exige justificativa editorial e delimita uma parte do objeto. Não atribua ao órgão a organização escolhida.
- Para `prova`, informe fonte e localização da questão efetivamente consultada. Para `complementar`, justifique a recomendação. Ambas as origens ficam fora do cálculo documental.
- Cada entrada de `cobertura.habilidades` aponta para um ID de habilidade e registra `natureza: interpretativa` e `motivo`. O descritor possui fonte própria. A relação oficial entre habilidade e competência fica em `habilidades.competencia`. Use uma lista vazia quando faltar respaldo para relacionar o tópico.
- O eixo e o pai são classificações pedagógicas. Cada requisito registra `topico` e `motivo` definidos pelo projeto. Requisitos são orientações de estudo de acesso livre.

## Migração da Etapa 02A

Os IDs foram preservados. As fontes de programa passaram dos vínculos aos objetos. As listas de IDs de habilidades e requisitos passaram a guardar relações justificadas. Para consultar os tópicos de um objeto, filtre `cobertura` por `origem === 'programa'` e pelo ID do objeto. O par objeto e tópico é único. O mesmo tópico pode aparecer em vários objetos sem uma lista recíproca.

`npm run validate` confere o formato, os IDs, as referências, as edições, as evidências e os estados de revisão. Verifica ciclos de hierarquia e pré-requisitos em separado. A [metodologia](CURRICULUM_AUDIT.md) orienta a conferência de granularidade, sentido e completude.

## Revisões de resoluções e listas integrais

Em `gabaritos[].resolucao`, a alternativa calculada `resposta` deve coincidir com a oficial. Pode faltar apenas em rascunhos legados. Para `revisada`, exija também `revisaoMatematica`, referência ao parecer independente. Para `aprovada`, exija ainda `aprovacaoEditorial`, referência distinta. Usar identificadores públicos sem dados pessoais. A validação não comprova a identidade dos revisores. Ao editar o raciocínio ou alterar a fonte, retornar a gerada, retirar pareceres anteriores e repetir a revisão.

O índice de distribuição `data/integrais.json` começa vazio, separado do catálogo. Cada ID de lista aponta para a sequência de questões, o hash do PDF e a data limite de uso conforme o [procedimento de promoção](LIST_GENERATION.md). As evidências jurídicas permanecem privadas.

## Pesquisa de História

O [inventário 12A](../research/enem/12a-topicos.json) mantém os campos de 11A. Em cada tópico, `interdisciplinaridade` identifica diálogos possíveis, `possibilidade` indica o tipo de recurso que poderia ser compartilhado e `reutilizacao` aponta hipóteses concretas por ID. Esses campos não ativam outras disciplinas nem publicam materiais.

O [esquema 12A](../research/enem/12a-candidatas.schema.json) exige título e canal documentados. Sem esses dados, aguarde identificação antes do envio. Use `null` para professor ou instituição desconhecidos, `[]` para capítulos ausentes. Título indexado ou traduzido exige ressalva na evidência. Uma entrada por vídeo, com escopo, prioridade e capítulos por associação. Na recepção, além do esquema, cruzar cada tópico com o inventário, o ID com a URL, verificar duplicidades e registrar o que foi efetivamente consultado.

O [lote original 12B](../research/enem/12b-candidatas-historia.json) mantém os metadados indexados. Em [12C](../research/enem/12c-decisoes.json), `youtubeId` liga a decisão à candidata. Cada associação tem parecer próprio. A aprovação de pelo menos uma associação gera um único `material`. Nos demais casos, o campo é nulo. O catálogo conserva apenas as associações aprovadas. A justificativa de suficiência pertence ao conjunto do tópico.

## Pesquisa de Geografia

O [roteiro 13A](../research/enem/13a-topicos.json) usa os mesmos campos de História. O [esquema de candidatas](../research/enem/13a-candidatas.schema.json) muda o prefixo do tópico para `geografia-`. Conferir ainda a existência do ID, a unicidade por vídeo, a correspondência de `youtubeId` com `urlOficial` e a origem de cada marca temporal. As sugestões em `reutilizacao` não criam associações.

A [fila de questões](../research/enem/13a-questoes.json) é um retrato da triagem 12D. `estadoNoCatalogo` registra a situação global naquele momento. `revisaoGeografia` permanece pendente inclusive quando a questão já está classificada em História. `gabarito` referencia o ID existente. A fila não alimenta filtros de prática.

As [decisões de curadoria](../research/enem/13c-decisoes.json) correspondem à pesquisa pelo `youtubeId`. A lista `associacoes` mantém a ordem da proposta. O campo `adicionais` separa vínculos editoriais documentados fora dela. A decisão por publicação é positiva se pelo menos um vínculo foi aceito, inclusive em outro recorte. O ID original fica em `material` ou nulo se não selecionado.

Nos [pareceres 13D](../research/enem/13d-questoes.json), `principal` designa o primeiro tema de Geografia e `principalNoCatalogo` o principal global. Quando este é de História, os temas geográficos entram em `secundarios` no catálogo. `elegivelComSecundarios` indica a disponibilidade no filtro ampliado de Geografia. O parecer é um registro de pesquisa. Só o catálogo alimenta o gerador.

## Pesquisa de Filosofia

O [roteiro 14A](../research/enem/14a-topicos.json) conserva a estrutura do roteiro de Geografia. Os tópicos de programa trazem os objetos, a justificativa de cada desdobramento e as habilidades interpretativas. Um tópico de origem `complementar` tem `objetos` vazio e registra em `complemento` a justificativa e a fonte de contexto. O campo `reutilizacao` referencia materiais já cadastrados por ID, com nome e motivo para revisão.

O [esquema de retorno](../research/enem/14a-candidatas.schema.json) reserva o prefixo `filosofia-`. Conferir a existência dos tópicos e a correspondência de `youtubeId` com a URL, evitando repetir o mesmo vídeo. Usar `null` para autoria nominal ou instituição desconhecida e uma lista vazia de capítulos na ausência de marcadores documentados. Cada início é medido em segundos na associação.

A [fila 14A](../research/enem/14a-questoes.json) é um retrato anterior à classificação de Filosofia. `fonte` e `fonteGabarito` localizam prova e chave no catálogo. `estadoNoCatalogo` e `revisaoFilosofia` são independentes. `relacaoPossivel` e `ambiguidade` orientam a análise posterior e não alimentam os filtros.

Nos [pareceres 14D](../research/enem/14d-questoes.json) vale a mesma distinção entre tema local e global da 13D. A pendência de um recorte não apaga temas das demais disciplinas. Em [14C](../research/enem/14c-decisoes.json), `coincidencia` identifica um registro preexistente mesmo se rejeitado para o novo recorte. Só uma decisão aprovada preenche `material`.

## Pesquisa de Sociologia

O [roteiro 15A](../research/enem/15a-topicos.json) mantém o formato da 14A. O [esquema](../research/enem/15a-candidatas.schema.json) aceita várias associações por vídeo. Validar cada ID `sociologia-*` contra o roteiro e conferir a unicidade do ID do YouTube e sua correspondência com a URL, além da validação estrutural. Registrar capítulos documentados por associação em segundos ou usar uma lista vazia. Professor e instituição desconhecidos admitem `null`.

Na [fila 15A](../research/enem/15a-questoes.json), `elegivelGlobal` descreve a prática anterior à classificação de Sociologia. O campo `pareceresAnteriores` conserva a decisão por disciplina. O valor pendente de `revisaoSociologia` não altera a resposta oficial nem os tópicos já classificados. A fila é um retrato de pesquisa, fora do build.

Os [pareceres 15D](../research/enem/15d-questoes.json) usam `estado` e `principal` para o recorte local. `principalNoCatalogo` pode continuar em outra disciplina mesmo sem tema de Sociologia aceito. Para confrontar a fila original, o auditor desconsidera apenas os vínculos novos de Sociologia. Os testes da área conferem os vínculos atuais contra as decisões individuais.

## Opção estrangeira

Para o ENEM do primeiro dia, as posições 1 a 5 exigem o campo `idioma` e sufixo correspondente (`-ingles` ou `-espanhol`). A chave de gabarito referencia o ID completo. As demais posições mantêm o formato sem idioma. Um índice por ano e número perde uma das duas versões.

### Pesquisa de Literatura

Os arquivos 17A ficam fora do catálogo público. Em [tópicos](../research/enem/17a-topicos.json), objetos de complementos indicam afinidade, sem gerar associação de programa. Em [questões](../research/enem/17a-questoes.json), estado e principal são herdados da 16D. Usar papelLiteratura e propostaLiteratura para a fila de revisão, sem tratar esses campos como elegibilidade.

A [decisão 17D](../research/enem/17d-questoes.json) registra o resultado da fila. A classificação pública continua no registro único da questão. O tipo livro aparece com as leituras, inclusive quando o tópico também tem vídeos.

## Artes e pesquisa externa

O campo opcional `objetivo` de tópico é uma frase exibida após o título. A rota continua derivada do ID. Metadados de pesquisa e permissões permanecem nos [inventários externos](../research/enem/artes-2026.md). As referências de autoria em 18A incluem povos e grupos. O campo cobertura da matriz 18A informa as disciplinas com vínculo de programa. Não somar vínculos para contar unidades.

Em 18C, `obra` identifica a ficha externa de obra ou acervo e `audiovisual` identifica um registro para observação, separado de `videoaula`. Ambos usam associações por tópico. Registros audiovisuais seguem os controles de plataforma, reprodução e URL canônica dos vídeos. A instituição identifica a fonte da ficha, sem transferência de autoria ou licença.
