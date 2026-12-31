# Procedimento de expansão

A interface, os IDs globais, o progresso e o seletor permitem reutilização. Antes de cadastrar outra disciplina, validar um recorte vertical em branch e manter os testes da disciplina anterior.

1. **Currículo.** Aplicar a [auditoria](CURRICULUM_AUDIT.md) a documentos oficiais vigentes e retificações. Registrar versão, hash e localizadores. Separar objeto oficial de desdobramento editorial, tema complementar e incidência histórica. Reutilizar tópicos e ligar a edição por cobertura. Conferir ciclos, contagens e pendências por objeto.
2. **Aulas.** Aplicar a [curadoria](RESOURCE_CURATION.md). Confirmar origem, autoria, gratuidade, capítulos e acessibilidade. Registrar reprodução e suficiência separadamente. Reutilizar o material por associação com prioridade local. Manter candidato incerto fora da interface. O [roteiro de Biologia](../research/enem/11a-topicos.md) e o [formato de candidatas](../research/enem/11a-candidatas.schema.json) permitem separar a pesquisa externa da decisão de cadastro.
3. **Índice.** Seguir a [política de questões](QUESTION_CURATION.md). Identificar aplicação, edição, dia e caderno de referência. Conferir hashes, páginas, figuras, numeração, anulações e chave oficial. Indexar somente metadados e fontes. Não duplicar cores.
4. **Classificação.** Justificar o conhecimento indispensável e os secundários. Submeter ambiguidades a outra leitura. Preservar pendentes e anuladas no histórico, fora da prática. Questões interdisciplinares continuam com um ID.
5. **Resoluções.** Resolver a partir do original antes de comparar alternativas e pareceres. Registrar hipóteses, unidades, divergências e método de verificação. Aplicar o [contrato de revisão](DATA_SCHEMA.md). Exigir revisão humana e aprovação editorial separadas.
6. **Listas.** Conferir filtros cruzados por disciplina, eixo, tópico, exame e ano, deduplicação, numeração e chave final. Começar por referências. Para integrais seguir [aprovação por componente](LIST_GENERATION.md) e testar retirada antes da primeira publicação.
7. **Entrega.** Conferir IDs e regressões, gerar predefinidas, executar o [fluxo completo](DEPLOYMENT.md), testar teclado, telas estreitas, impressão, títulos, fontes e progresso independente em todas as disciplinas. Após revisão e integração autorizada, conferir execução da main, manifesto assinado, hashes e saúde pública. Não inferir execução do timer apenas pelo HTML.

## O que precisa de adaptação

- A edição marcada como curricular rege a navegação. Os lotes usam IDs de eixo, inclusive para nomes iguais em disciplinas distintas. Preservar a marca de vigência ao acrescentar históricas.
- O extrator reconhece pela capa as faixas de Matemática e Natureza no segundo dia (azul 7) e de Humanas no primeiro (azul 1). Novos formatos exigem conferir identificação, intervalos, colunas e localizadores. Não copiar o catálogo, as rotas ou a lógica de progresso. O validador aceita uma referência por edição, modalidade, dia e tipo, respostas A–E ou anulação. Provas discursivas, cadernos alternativos e opções de língua exigem contrato e testes próprios.
- O compositor recorta regiões e a camada textual usa fontes PDF básicas. Validar símbolos, notação científica e quebras antes de liberar comentários. A seleção combinada foi testada com outra origem simulada. Ainda não há segundo vestibular real indexado.

## Matemática de 2009 a 2021

Planejar 13 inventários anuais no [acervo do Inep](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/), sem supor 45 itens válidos por ano. Separar inicialmente 2009–2016 e 2017–2021 pela reorganização dos dias, depois subdividir conforme as capas, diagramação e gabaritos efetivos. Conferir a aplicação válida de 2009 e distinguir ano da edição e data de aplicação, sobretudo em 2020. Excluir PPL, reaplicações, digital e versões especiais.

Testar uma prova e chave por padrão antes do lote. Registrar hashes e retificações, criar amostras de regressão de metadados e revisar páginas sem camada textual manualmente. Cruzar código oficial quando disponível, localizar republicações, verificar figuras e comparar totais com o caderno. Integrar por edição com relatório de divergências e prova de que a edição curricular ativa e os IDs publicados foram preservados. Nenhum documento histórico foi importado nesta etapa.

## Reutilização dos itens de Natureza

Os [225 itens de Natureza](../research/enem/09c-distribuicao.md) já apontam para os cinco pares de prova e gabarito. Para uma nova disciplina, filtre os pareceres anuais pelo rótulo em `disciplinas`, inclusive nas fichas já classificadas. Use o ID para localizar o registro em `questoes`. Só após a auditoria curricular associe tópicos, conforme a [metodologia](QUESTION_CURATION.md). Mantenha os pareceres de cada área no inventário se os estados de revisão divergirem. O estado global indica se já existe uma classificação utilizável.

Na primeira classificação fora de Física, generalize a asserção de prefixo em `tests/test_natureza.py` para conferir a disciplina real de cada tópico contra a triagem. Atualize os totais de regressão, confira filtros com e sem secundários e preserve a unicidade da resposta por questão. Sem classificação suficiente, mantenha o item fora das listas da respectiva disciplina.

## Ciências Humanas

Reutilizar a área `ciencias-humanas`, os seis descritores de competência, as 30 habilidades e os 48 objetos do anexo 4. Verificar os recortes de [História](../research/enem/historia-2026.md) e [Geografia](../research/enem/geografia-2026.md). Em [Filosofia](../research/enem/filosofia-2026.md) e [Sociologia](../research/enem/sociologia-2026.md), distinguir os complementos sem objeto dos vínculos de programa. A existência de um vínculo histórico não dispensa a revisão do escopo para outra disciplina. Para uma nova abordagem, criar apenas o tópico disciplinar necessário e o vínculo ao objeto existente. Ao mapear uma reserva, atualizar seu estado e retirar a justificativa de pendência. Manter a cobertura independente de cada disciplina e reconferir o recorte de História.

Para reproduzir a [fila de Sociologia](../research/enem/15a-questoes.json), filtre os [pareceres de Humanas](../research/enem/12d-questoes.md) de 2022 a 2026 por presença do rótulo em `disciplinas`. Inclua os já utilizáveis em História, [Geografia](../research/enem/13d-questoes.json) e [Filosofia](../research/enem/14d-questoes.json). Revise a operação exigida e mantenha os vínculos válidos quando houver outro tópico aplicável. Não reimporte documentos nem gabaritos. A [fila da 13A](../research/enem/13a-questoes.json) preserva o estado anterior à classificação de Geografia. Ao efetivar novos vínculos, mantenha esse retrato e compare a evolução por ID. Em `tests/test_humanas.py`, preserve a conferência das disciplinas da triagem e reconcilie os estados históricos com os novos pareceres. Verifique a união de filtros por ID com secundários habilitados.
