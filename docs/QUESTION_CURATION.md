# Curadoria de questões

O [índice histórico](../research/enem/questoes.md) registra onde localizar cada item e como a equipe o relaciona aos tópicos. O [contrato](DATA_SCHEMA.md) define os campos. A prova e o gabarito são fontes distintas. A classificação é editorial e não altera a matriz ou a cobertura de programa.

## Seleção dos documentos

1. Abra a edição no [acervo de provas e gabaritos do Inep](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/). Procure o dia correspondente à área na aplicação regular impressa nacional. Exclua aplicações regionais, digitais, reaplicações, PPL e versões adaptadas.
2. Use um único caderno de referência por edição, modalidade e dia. De 2022 a 2026, usamos o 7 azul no segundo dia e conferimos o 1 azul no primeiro. Confira o cabeçalho da seção, a capa, os rodapés, a área, a faixa numérica e o cabeçalho do gabarito. Uma cor diferente pode reordenar itens. Não faça uma segunda importação por cor nem associe números de cadernos diferentes sem uma correspondência oficial.
3. Salve o par em diretório temporário fora do repositório com os nomes originais. Registre os endereços dos links efetivamente publicados, data e SHA-256. Confira retificações no acervo. Se o conteúdo mudar, interrompa a atualização, compare as versões e documente a alteração antes de substituir o hash.
4. Só inclua código de item após confirmar a correspondência oficial. O número impresso e o ID interno não são códigos do Inep. Não houve necessidade de consultar microdados para construir este índice. Não importe registros de participantes.

## Extração local

Use Python 3.10 ou superior e `pdftotext` do Poppler. Na raiz do projeto, indique o diretório que contém o par de PDFs. O exemplo confere uma edição já catalogada.

```sh
ano=2026
pasta=/tmp/enem
python3 scripts/audit/questoes_enem.py "$ano" \
  "$pasta/${ano}_PV_impresso_D2_CD7.pdf" \
  "$pasta/${ano}_GB_impresso_D2_CD7.pdf" \
  --conferir data/catalogo.json > "$pasta/$ano.json"
```

Para uma edição nova, omita `--conferir data/catalogo.json` na primeira leitura. A saída JSON temporária contém os hashes, a edição, os números, os localizadores e o gabarito. O script não grava no catálogo. Uma falha produz código de saída diferente de zero. Descarte saídas incompletas.

- O extrator lê da capa a faixa de cada área. No recorte 2022–2026, `--area matematica` (padrão) usa 136–180 e `--area natureza` usa 91–135. Localiza cabeçalhos mesmo com letras espaçadas. Usa a ordem dos números porque a extração por linha intercala colunas.
- `inicio` e `fimExclusivo` usam página física do PDF, linha e coluna do texto em modo layout, a partir de 1. O próximo cabeçalho delimita o fim lógico. Na transição entre áreas, o primeiro cabeçalho seguinte delimita o último item da área anterior. No fim do caderno vale a contracapa. As coordenadas não servem para recortar texto linearmente. Mudanças de coluna podem fazer a linha diminuir na mesma página.
- O leitor percorre os pares número e resposta nas duas colunas e retém somente a faixa solicitada. Vincule por número. Nunca complete uma lacuna por cálculo. Preserve a anulação sem alternativa, inclusive quando a questão admitir classificação temática.
- Cabeçalhos ou respostas ausentes ou repetidos dentro da faixa e saltos de páginas exigem investigação. Confira a capa visualmente mesmo com extração bem-sucedida. Em 2023 o ano da prova não aparece na camada de texto.
- Abra as páginas originais e confira todos os limites, as duas colunas, figuras, tabelas, fórmulas, unidades e alternativas. No segundo dia auditado cada questão coube numa página. O modo de conferência compara o par de hashes, números, páginas, situação e resposta com o catálogo. Para um novo formato ou item em várias páginas, revise o extrator e os testes antes de importar.

## Triagem de Ciências da Natureza

Para a leitura exploratória troque `--conferir data/catalogo.json` por `--area natureza`. A saída é temporária. Cada ID inicia com triagem pendente. Opcionalmente forneça `--pareceres CAMINHO_JSON`, um objeto indexado pelo ID permanente. Cada valor contém `disciplinas` com um ou mais códigos distintos entre fisica, quimica e biologia, e `motivo` com a justificativa. Um código marca triagem disciplinar e vários marcam interdisciplinar. Não classificar pelo assunto superficial ou pela posição. Conferir o conhecimento necessário lendo o original. Não gravar a estrutura de triagem no catálogo. Após revisão futura, usar um tópico principal e os secundários essenciais na mesma questão, sem repetir o ID. O modo de conferência integral requer que toda a faixa esteja catalogada.

## Classificação e revisão

Escolha o tópico mais específico que descreve a operação decisiva. Por exemplo, se o gráfico fornece os dados para calcular a mediana, priorize mediana. Registre análise de dados como secundária apenas quando a construção da série também exigir uma decisão relevante. Um cálculo incidental não basta.

Registre a ação matemática em uma frase própria. Se duas leituras forem razoáveis, explique a escolha em `ambiguidade`. Quando a taxonomia não sustentar uma escolha, mantenha o item pendente com justificativa e sem tópicos. Classificar uma anulada descreve a tarefa, sem propor resposta ou motivo oficial. Não atribua habilidade, dificuldade ou nota TRI por inferência.

Para incorporar um lote, reutilize ou crie a edição, identifique o par de documentos e registre as questões e os gabaritos. Não acrescente vínculos a `cobertura` por causa do índice. Conte separadamente os itens impressos, as anulações e as pendências. Atualize o relatório anual e a distribuição dos principais. Compare a coluna do PDF com a transcrição ordenada e atualize o teste de regressão apenas após essa conferência. Execute novamente o script com `--conferir` e rode `npm run verify`. Na revisão do PR, uma segunda pessoa deve conferir os vínculos, sobretudo anulações, escolhas ambíguas e pendências.

## Direitos e localização

Use a URL da prova com o fragmento `#page=N` e indique ano, caderno e número para leitores que ignoram o fragmento. O índice não incorpora os PDFs, textos, alternativas ou ilustrações. A publicação no acervo não resolve os direitos das obras citadas. Para eventual hospedagem na VPS, verifique a autorização ou outra base jurídica para o documento e os elementos de terceiros, preserve créditos e condições e arquive os comprovantes fora do Git. Use o [acervo separado](DEPLOYMENT_NGINX.md#acervo-autorizado) somente depois dessa análise. Em caso de dúvida, mantenha o link institucional conforme a [política de conteúdo](CONTENT_POLICY.md).

## Reconferência de Natureza em 09C

Os [pareceres anuais](reports/09c-questoes-fisica.md) preservam a triagem fora do catálogo. Para confrontar as duas áreas com os documentos oficiais já identificados, use uma pasta temporária com os dez PDFs do caderno 7. Na raiz do projeto, execute em Bash com a variável `pasta` definida.

```sh
set -e
for ano in 2022 2023 2024 2025 2026; do
  prova="$pasta/${ano}_PV_impresso_D2_CD7.pdf"
  chave="$pasta/${ano}_GB_impresso_D2_CD7.pdf"
  for area in matematica natureza; do
    args=()
    if [ "$area" = natureza ]; then
      args=(--pareceres "research/enem/09c-$ano.json")
    fi
    python scripts/audit/questoes_enem.py "$ano" "$prova" "$chave" \
      --area "$area" "${args[@]}" --conferir data/catalogo.json > "$pasta/$ano-$area.json"
  done
done
```

Compare a classificação com a operação necessária, confira a leitura gráfica e registre divergências. Para uma disciplina futura, revise o parecer e edite a classificação do mesmo ID. Se dois conhecimentos forem indispensáveis, selecione um principal e mantenha os demais como secundários. Não duplique gabaritos, questões ou documentos.

## Revisão de uma disciplina em itens compartilhados

Na [revisão de Química](../research/enem/10d-questoes.md), cruzamos a triagem por ID com as questões e gabaritos do catálogo. Preserve os rótulos de triagem mesmo se o conteúdo de uma disciplina ainda não justificar vínculo temático. Atualize o estado de revisão no inventário anual.

1. Releia o enunciado no caderno conferido, as representações necessárias e o comando. Identifique a operação central e compare com o escopo curricular do tópico. Um contexto científico ou uma informação já fornecida não bastam para classificar.
2. Respeite o principal já fundamentado. Acrescente o foco da outra disciplina como primeiro secundário dela e, depois, eventuais apoios indispensáveis. Preserve os vínculos anteriores. Se faltar um recorte adequado, registre a lacuna sem apagar a classificação válida.
3. Conte separadamente itens com principal na disciplina, itens acessíveis apenas com secundários e itens ainda sem vínculo. Confira a união por ID, as anulações e a seleção com outras disciplinas. Os totais por eixo com secundários não são aditivos.

Na [revisão de Biologia](reports/11d-questoes-biologia.md), a coincidência de número em edições diferentes revelou um erro de triagem. Se o original contradisser o tema anotado, registrar edição, página, operação exigida e correção. Manter a fotografia anterior da pesquisa e atualizar a ficha anual, o vínculo do mesmo ID e as distribuições afetadas. Para regenerar o recorte vigente, execute `python scripts/audit/enem_biologia.py /caminho/matriz_referencia.pdf --gerar` e revise o diff. Compare o [inventário](../research/enem/11d-questoes.json) com a [distribuição](../research/enem/11d-distribuicao.md), contando cada ID uma vez por filtro.

## Ciências Humanas no primeiro dia

O [inventário dos cadernos](../research/enem/12a-cadernos.json) preserva URL, data, SHA-256 e faixa do azul 1 regular nacional por ano. Confira esses hashes antes de reaproveitar os arquivos. No primeiro dia há opções de língua estrangeira com numeração repetida, redação e Linguagens. Restrinja a leitura ao intervalo de Humanas identificado pela capa. No segundo dia, Natureza antecede Matemática. Não filtrar futuros documentos pelo ano e tipo sem o dia.

```sh
ano=2026
pasta=/caminho/dos/originais
python scripts/audit/questoes_enem.py "$ano" \
  "$pasta/${ano}_PV_impresso_D1_CD1.pdf" \
  "$pasta/${ano}_GB_impresso_D1_CD1.pdf" --area humanas \
  --pareceres "research/enem/12d-$ano.json" --conferir data/catalogo.json
```

A saída temporária inclui somente metadados e chave por item. Para 2026, as questões 46 a 50 começam na página 21 e dependem do texto comum na 20. O extrator registra `paginaApoio` quando reconhece “Texto para as Questões de … a …”. Confira também visualmente. O link começa na primeira página necessária. O indicador `paginasIniciais` do inventário registra as páginas onde começam a primeira e a última questão da faixa. Antes de importar, revisar visualmente limites, colunas, imagens e fontes. A identificação do ano em texto de capa é incompleta em 2023.

Na [triagem de Humanas](../research/enem/12d-questoes.md), registrar por ID o comando, o conhecimento indispensável e a operação requerida. Uma fonte antiga pode exigir interpretação espacial ou argumentativa sem depender de contexto histórico adicional. Distinguir mudança no tempo e crítica documental, produção do espaço, análise de argumentos e conceitos, relações sociais e instituições. Justificar a escolha com a operação usada para descartar distratores. Não deduzir uma habilidade oficial do assunto.

O parâmetro opcional `--pareceres` aceita por ID `disciplinas` e `motivo`. Usar os rótulos de triagem `historia`, `geografia`, `filosofia` e `sociologia`, sem criar currículos. Exigir justificativa para cada disciplina indispensável. Sem evidência, deixar o item pendente. Conservar um único ID, documento e gabarito por item, com pareceres locais de espera curricular ou ambiguidade. Na classificação futura, preservar os vínculos anteriores, deduplicar por ID e manter pendências e anulações fora da prática correspondente.

A [revisão geográfica](../research/enem/13d-distribuicao.md) distingue o uso de um mapa como suporte do domínio de leitura espacial pedido na resposta. Registrar o primeiro tema local mesmo quando a classificação anterior tem precedência no catálogo. Ao conferir o banco, comparar os pareceres por ID com o recorte inicial, sem recalcular retroativamente o estado daquela fila.

### Leitura de argumentos em Filosofia

Identifique a distinção ou inferência necessária para escolher a alternativa e confronte-a com o escopo do tópico. O nome do autor e o contexto histórico isolados são insuficientes. Nos [pareceres 14D](../research/enem/14d-distribuicao.md), o recorte filosófico pode entrar como secundário sem reescrever a justificativa de História. Preserve no inventário os limites de tradução e as simplificações das alternativas, mesmo quando a chave oficial é inequívoca.

### Triagem de Sociologia

Usar a [fila 15A](../research/enem/15a-questoes.json) e os [casos de fronteira](../research/enem/sociologia-2026.md#banco-de-humanas). Reconstituir a operação necessária para justificar a alternativa oficial. Procurar mecanismos de socialização, ação coletiva, regulação ou distribuição de recursos. Distinguir uma relação social exigida pela resposta de uma simples menção a grupos ou instituições. Preservar vínculos válidos das outras disciplinas e contar a união por ID.

Na [revisão 15D](../research/enem/15d-distribuicao.md), os pareceres distinguem uma pendência local da elegibilidade global. Em 2024/66 o planejamento familiar é objeto de debate histórico. Esse contexto por si só não demonstra que o item avalie a divisão do trabalho de cuidado.

## Linguagens

Execute `python scripts/audit/enem_linguagens.py DIRETORIO` com os dez arquivos listados em [cadernos](../research/enem/12a-cadernos.json). Confira hashes, cabeçalho, colunas e textos comuns. Preserve a posição inicial do apoio no link. Separe necessidade de imagem de permissão para reproduzi-la. No [inventário](../research/enem/16d-questoes.json), o comando e a operação de leitura prevalecem sobre a mera presença de um poema, anúncio ou fotografia.

## Leitura literária

Um poema como suporte não basta para classificar o item em Literatura. Documentar a operação exigida sobre voz, forma, tradição ou contexto. Preservar Português como principal quando o comando privilegia a leitura linguística e registrar a contribuição literária demonstrável como secundária. Ver [revisão de Literatura](../research/enem/17d-questoes.json).

## Artes

A [revisão 18D](../research/enem/18d-questoes.json) mantém a proposta e a classificação anterior ao lado da decisão final. Identificar a operação solicitada pelo comando. A mera presença de uma imagem ou letra não estabelece foco em Artes. Consultar a [distribuição](../research/enem/18d-distribuicao.md).
