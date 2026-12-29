# Biologia do ENEM 2026

## Versão utilizada

Em 28/12/2026, a [legislação do Inep](https://www.gov.br/inep/pt-br/centrais-de-conteudo/legislacao/enem/2026) e o [Edital nº 64, item 3.1](https://mecnormas.mec.gov.br/pesquisa/detalhar/11900) confirmaram a referência da edição regular. Os textos consultados no MEC Normas coincidiram com os preservados em 10A. As retificações de [junho](https://mecnormas.mec.gov.br/pesquisa/detalhar/12113), [outubro](https://mecnormas.mec.gov.br/pesquisa/detalhar/15620) e [novembro](https://mecnormas.mec.gov.br/pesquisa/detalhar/15959) alteram cronograma e atendimentos, inscrição automática e reaplicação, respectivamente. Nenhuma muda a remissão à matriz. Consulte o [registro documental da edição](2026.md#inventário-e-aplicabilidade).

O endereço da [matriz indicada pelo edital](https://download.inep.gov.br/download/enem/matriz_referencia.pdf) respondeu HTTP 503. A auditoria usou o PDF oficial preservado, após conferir o SHA-256 de `enem-2026-matriz` no catálogo.

```text
6b56d523ccb85f74f7ed33e0cd679f3dd178ed6f13a5b0948bcfdfe8964ce6a1
```

A conferência identifica a cópia usada. A resposta do servidor não permite atestar se o arquivo remoto mudou.

## Segmentação

No anexo 3.3, cada marcador inicia um grupo. Cada frase terminada por ponto constitui uma unidade de conferência. Conservamos a grafia do PDF e as enumerações internas, inclusive as separadas por ponto e vírgula. Os índices de grupo e frase em `enem-2026-bio-G-F` são localizadores editoriais. O Inep não publicou uma lista de 71 códigos. Na unidade 6-4, o início da frase sobre doenças está na página 20 e a continuação, com prevenção e profilaxia, na 21.

| Grupo do anexo | Páginas do PDF | Frases mapeadas / inventariadas | Vínculos de programa |
| --- | --- | ---: | ---: |
| 1. Moléculas, células e tecidos | 20 | 15/15 | 39 |
| 2. Hereditariedade e diversidade da vida | 20 | 10/10 | 19 |
| 3. Identidade dos seres vivos | 20 | 11/11 | 46 |
| 4. Ecologia e ciências ambientais | 20 | 17/17 | 25 |
| 5. Origem e evolução da vida | 20 | 7/7 | 9 |
| 6. Qualidade de vida das populações humanas | 20–21 | 11/11 | 20 |
| **Total** | | **71/71** | **158** |

A cobertura mede IDs distintos mapeados sobre o inventário. Um tópico pode atender parte de uma frase e vários tópicos podem completá-la juntos. O [roteiro tópico a tópico](11a-topicos.md) apresenta o trecho de origem, o objetivo de estudo, o tipo de vínculo e seus limites. O [catálogo](../../data/catalogo.json) registra os motivos de desdobramentos, pré-requisitos e aproximações com habilidades.

## Critérios pedagógicos

- **Moléculas, células e tecidos.** A unidade 1-3 dá base à seleção editorial de componentes celulares. A 1-5 nomeia fotossíntese e respiração. Fermentação é um contraste pedagógico ligado ao metabolismo geral de 1-4. A divisão celular de 1-2 foi desdobrada em ciclo, mitose e meiose. Os tecidos de 1-9 aparecem em Histologia animal e Botânica.
- **Hereditariedade.** A transmissão de características em 2-1 orienta segregação, interação gênica e leitura de genealogias. Evitamos identificar dominância com frequência. A unidade 2-5 está repartida entre genética dos grupos sanguíneos e imunologia de transplantes e autoimunidade. Aconselhamento genético tem enfoque em risco e limites da informação.
- **Identidade e diversidade.** Anatomia, fisiologia e embriologia humanas aparecem juntas em 3-9. Separamos regulação do organismo, funções dos sistemas e desenvolvimento. A comparação entre grupos animais e vegetais em 3-5, 3-7 e 3-8 privilegia evolução, forma e adaptação. A matriz não prescreve uma lista de filos nem o número de reinos. A sistemática molecular liga 3-5 a 3-11.
- **Ambiente.** A comunidade de 4-4 exige tratar teia alimentar e sucessão até o conceito de clímax. A matéria circula e a energia flui. Os exemplos de água, carbono, oxigênio e nitrogênio em 4-7 são recortes. A unidade 4-12 abrange clima, perda de vegetação, erosão e poluição dos três meios. A legislação de 4-17 inclui água, florestas, unidades de conservação e biodiversidade.
- **História e evolução.** Separamos hipóteses de origem e transformações das espécies. Lamarck exemplifica a discussão pré-darwinista. Darwin e síntese moderna têm menção própria. A seleção artificial contempla consequências tanto para ambientes quanto para populações humanas.
- **Vida em sociedade.** Incluímos indicadores de desenvolvimento, violência, segurança pública e cidadania. Parasitologia cruza interação ecológica e prevenção. Os exemplos de doenças brasileiras são editoriais. A terminologia atual de IST explicita a possibilidade de infecção assintomática. Segurança e saúde são tratadas conceitualmente.
- **Ordem de estudo.** Há 98 tópicos de primeiro nível e 21 subtópicos. Parentesco indica agrupamento. Os 21 pré-requisitos são sugestões funcionais, como reconhecer níveis tróficos antes de interpretar pirâmides de energia. Não há bloqueios nem dependências obrigatórias entre disciplinas.

## Competências e habilidades

As páginas 8–10 permitem conferir a distribuição oficial das 30 habilidades nas oito competências da área. O PDF não fornece uma tabela de correspondência entre essas habilidades e os tópicos de estudo. Os 30 vínculos propostos empregam 19 habilidades distintas e são interpretativos. Os demais descritores permanecem disponíveis no catálogo comum.

| Competência | Habilidades associadas | Fundamentação e limites |
| --- | --- | --- |
| C1 | H2, H3, H4 | Aplicações biotecnológicas, explicações históricas e intervenção ambiental. H1 trata de ondas e oscilações. |
| C2 | Nenhuma | H5–H7 exigem tarefas de circuitos, leitura técnica ou comparação de produtos que o recorte não pressupõe. |
| C3 | H8–H12 | Uso de recursos, fluxos e ciclos, transporte de contaminantes, ética e conflitos ambientais. |
| C4 | H13–H16 | Herança, padrões fisiológicos, interpretação de evidências e evolução. |
| C5 | H17–H19 | Gráficos e indicadores, tecnologias ambientais e avaliação da recuperação de áreas. |
| C6 | H22 | A relação entre UV e neoplasias permite discutir efeitos biológicos da radiação. H20, H21 e H23 pedem abordagens físicas ou avaliações energéticas adicionais. |
| C7 | Nenhuma | H24–H27 requerem raciocínio químico específico. A afinidade entre temas não basta para atribuí-las. |
| C8 | H28–H30 | Adaptações e distribuição, limites de evidências genéticas, imunização e saneamento. |

## Fronteiras entre disciplinas

| Tema | Objetivo biológico | Condição para reaproveitar conteúdo |
| --- | --- | --- |
| Carboidratos, lipídios e proteínas | Explicar reservas, membranas, estrutura e função celular. | Conferir em Química se a composição é ligada à função. |
| Enzimas e ácidos nucleicos | Interpretar atividade enzimática e fluxo de informação. | A catálise química ajuda na primeira tarefa. Não foi identificado equivalente específico para DNA e RNA. |
| Metabolismo energético | Distinguir fotossíntese, respiração e fermentação por transformações e transferência energética. | Avaliar fermentação de Química. Aulas gerais de energia não bastam para os demais processos. |
| Ciclos e poluição | Relacionar organismos, reservatórios, teias e efeitos da contaminação. | O ciclo físico da água e as transformações de contaminantes são bases possíveis. Verificar o papel dos seres vivos. |
| Radiações | Avaliar risco ambiental no contexto das neoplasias. | A interação física com a matéria precisa de contexto sobre danos celulares. |

O [JSON para pesquisa](11a-topicos.json) indica 12 materiais já existentes a examinar. Cada hipótese tem um ID e uma pergunta de escopo. Não houve alteração em materiais, prioridade ou revisão.

## Recorte de questões para revisão futura

O [inventário](11a-questoes.json) cruza as fichas anuais da triagem 09C com os 225 itens únicos de Natureza no catálogo. Os motivos vêm das fichas anteriores. As chaves apontam para o gabarito já cadastrado.

| Ano | Somente Biologia | Também Química | Total | Anuladas |
| --- | ---: | ---: | ---: | ---: |
| 2022 | 16 | 1 | 17 | 0 |
| 2023 | 15 | 2 | 17 | 0 |
| 2024 | 16 | 3 | 19 | 0 |
| 2025 | 16 | 1 | 17 | 1 |
| 2026 | 15 | 1 | 16 | 0 |
| **Total** | **78** | **8** | **86** | **1** |

A questão 123 de 2025 permanece anulada. Dos oito itens compartilhados, sete já têm classificação em Química. A questão 107 de 2024 permanece pendente e exige distinguir condicionantes de acidez da fisiologia digestiva. O estado no catálogo diz respeito à questão global. Nenhum dos 86 itens recebeu classificação de Biologia.

Na futura leitura dos originais, verificar se há suporte suficiente para casos de transcrição reversa, micronúcleos, micronutrientes ligados à visão e comportamento reprodutivo. Esses recortes aparecem na triagem e não têm tópico autônomo. Conferir o raciocínio central antes de usar um tópico amplo ou propor novo desdobramento. Manter um único ID nas intersecções, inclusive em questões que combinem solubilidade com vida aquática ou combustão com fotossíntese.

## Reprodução da conferência

Na raiz do projeto, com Python e Poppler (`pdftotext`), forneça o original citado no edital.

```sh
python scripts/audit/enem_biologia.py /caminho/matriz_referencia.pdf
npm run verify
python -m unittest discover -s tests -p 'test_*.py' -v
```

O script rejeita um hash divergente, verifica a numeração e os pares de competência e habilidade e compara grupo, frase, ordem, localização, ID e mapeamento. Confere também o Markdown e o recorte de questões. Após revisar o JSON e as fontes, use `--gerar` para atualizar esses dois derivados. Os testes cotejam o roteiro com a navegação. A revisão pedagógica independente permanece necessária.
