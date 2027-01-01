# Curadoria de videoaulas e playlists

## Triagem e seleção

1. Delimite os IDs de tópico por disciplina e eixo no [catálogo](../data/catalogo.json). Leia os requisitos e identifique qual parte do tópico o estudante precisa compreender.
2. Pesquise nos canais dos professores e nos acervos institucionais. Prefira português brasileiro, explicações autônomas e exemplos adequados ao ensino médio. Aulas de revisão de anos anteriores são úteis quando desenvolvem um fundamento necessário.
3. Descarte publicidade sem aula, acesso pago obrigatório, cópias sem procedência, problemas matemáticos identificados e recortes sem relação clara com o tópico. Popularidade e exclusividade comercial não são critérios de seleção.
4. Abra a publicação original sem login. Confira título, autoria, plataforma, URL específica, acesso gratuito e data. Em módulos, teste o fragmento que leva ao vídeo correto. Em playlists, verifique a sequência e a disponibilidade das aulas necessárias. Registre duração somente quando informada e útil.

## Evidências de revisão

Registre os [estados estruturados](DATA_SCHEMA.md#materiais) no catálogo e detalhe no relatório as fontes consultadas e limitações comuns à rodada.

- **Publicação.** Página pública do responsável, com a aula identificável e seu controle ou reprodutor. Uma página inicial, um resultado de busca ou um código HTTP isolado são insuficientes.
- **Adequação pedagógica.** Leia a descrição substantiva, capítulos ou transcrição, ou assista à aula. Anote qual evidência sustenta o vínculo e os limites do recorte. Confira exemplos e correção matemática até onde o material consultado permitir. Um título isolado é insuficiente.
- **Reprodução e acessibilidade.** Quando possível, teste o início da reprodução sem conta, a leitura móvel, legendas e transcrição. Distinga a abertura da página, a reprodução de um trecho e a revisão integral. Documente restrições de rede e verificações pendentes.

Exija identificação documental da publicação e evidência pedagógica. Quando o acesso direto estiver bloqueado, aplique o procedimento de pesquisa externa abaixo. Se faltar uma dessas condições, mantenha a candidata pendente apenas em `research/`. Uma restrição local ao reprodutor deve constar na revisão mesmo quando a instituição apresenta a aula e documenta seu conteúdo. Confirme uma suspeita de remoção, bloqueio ao público ou exigência de assinatura na fonte. Suspenda a indicação ao comprovar a indisponibilidade pública. Um bloqueio da rede de consulta mantém a reprodução pendente.

## Decisão por tópico

Escolha uma aula `principal` como ponto de partida. Use `alternativa` para outra explicação do mesmo conteúdo e `complementar` para uma abordagem que acrescente uma operação, aplicação ou recorte distinto. Use `resolucao` para aulas com resolução de questões explicitamente documentada. A prioridade vale para cada vínculo. Não adote cotas. Se o objetivo exigir várias operações ou casos distintos, compare com uma aula abrangente ou playlist específica. Aceite mais aulas quando cada uma cobrir uma necessidade identificada. Justifique o conjunto e ordene os complementos no catálogo. Um tópico superior pode funcionar como índice quando os subtópicos já organizam a aprendizagem.

### Suficiência do conjunto

Defina o que o estudante deve conseguir fazer e compare com as evidências de todas as aulas vinculadas. Examine também os subtópicos quando o objetivo for integrador. Registre o recorte e qualquer lacuna, sem atribuir à aula o que só consta no título do módulo.

| Estado | Decisão editorial |
| --- | --- |
| `pendente` | Ainda falta avaliar o conjunto. |
| `parcial` | Há uma lacuna identificada no objetivo. Especifique o que falta. |
| `prevista` | As evidências disponíveis contemplam o recorte proposto, sujeito a conferência audiovisual. |
| `confirmada` | Após revisão integral de todas as aulas vinculadas, o revisor confirmou explicações corretas e suficientes para o objetivo. |

A reprodução confirmada significa que o vídeo começou a tocar sem conta ou assinatura. O método `integral` exige assistir ao conteúdo completo. O validador rejeita suficiência confirmada se algum vídeo vinculado ainda não teve revisão integral. A decisão pedagógica exige conferência humana. Reavalie o conjunto ao substituir ou retirar links.

Compare URLs, IDs do vídeo na publicação, títulos e autoria para identificar versões da mesma aula. Reutilize o registro e acrescente o vínculo conforme o [contrato](DATA_SCHEMA.md). Siga a [política de direitos](CONTENT_POLICY.md). Use apenas links diretos, sem cópia da mídia, incorporação ou parâmetros de rastreamento. Não presuma que a licença do portal cobre vídeos de terceiros.

Quando o responsável publica um vídeo do YouTube em página própria, confira o título, a descrição, o identificador do player e a autoria institucional. Prefira o endereço específico efetivamente consultado. Registre no inventário o ID do vídeo para comparar páginas diferentes e evitar duplicações. Diferencie o provedor do vídeo da página de acesso e explicite o critério da contagem. A identificação do player não confirma a reprodução.

## Revisão e manutenção

No pull request, indique o recorte, links, data, método, justificativas, recusas e pendências. Outro colaborador deve abrir os links, conferir as evidências, testar o que ficou pendente quando tiver acesso e revisar por amostragem a correspondência entre explicações e tópicos. Execute `npm run verify` e confira telas com e sem materiais, teclado, progresso e requisições de rede. Confira também se a publicação abre em nova aba e preserva o tópico de origem. O build valida dados localmente e não testa a disponibilidade externa.

Ao receber relato de falha, confira o link sem login e procure a mesma publicação na fonte original. Para indisponibilidade transitória, registre data e motivo para nova consulta. Se o endereço mudou, atualize-o preservando o ID. Se a aula saiu do ar, retire a indicação, registre a decisão e submeta uma substituta ao mesmo processo, com novo ID se for outra aula. Revise todos os vínculos afetados.

Calcule a cobertura de videoaulas dividindo o número de IDs distintos do recorte com ao menos uma indicação pelo total de IDs do recorte. Informe separadamente quantos tópicos têm publicação conferida na origem e quantos dependem apenas de pesquisa externa. Conte aulas únicas e associações separadamente. A presença de um link não mede domínio, suficiência pedagógica, reprodução ou [cobertura documental](CURRICULUM_AUDIT.md).

Para trocar uma página por um link de vídeo, confronte o identificador do player com o da publicação, preserve a origem e confira o destino separadamente. Veja a [conferência de 40 vínculos](reports/08d1-curadoria.md).

### Destino direto documentado pela instituição

Para novas indicações com acesso restrito ao YouTube, aceite como evidência de publicação a página do responsável com o vídeo individual ou o índice oficial do programa educacional com título, resumo substantivo e link individual. Registre a instituição como fonte editorial quando não houver crédito individual. Preserve no [inventário de Física](../research/enem/09b-fontes.json) o ID permanente, o endereço de origem e o ID exato do vídeo, inclusive maiúsculas e sinais. Use o destino direto sem parâmetros de playlist ou rastreamento. Verifique o ID no reprodutor ou no endereço fornecido pela instituição. Uma listagem apenas com títulos continua insuficiente.

Nesse caso, a confirmação documental vale para a publicação institucional. O destino externo, o acesso sem conta e a reprodução exigem conferência separada. Registre a reprodução como pendente até o teste. Ao revisar, compare o título e o responsável com o inventário, teste áudio, imagens, fórmulas e exemplos, e documente o resultado antes de alterar a suficiência.

### Pesquisa externa fornecida pelo mantenedor

Aceite provisoriamente uma indicação de pesquisa identificada e datada quando houver autor, URL individual, identificador, recorte pedagógico e procedência da avaliação. Registre em inventário a ligação entre material, vídeo e fonte da pesquisa. Preserve o nome funcional informado e justifique o vínculo no catálogo. Mantenha fora do catálogo resultados genéricos, IDs conflitantes ou indicações sem fundamento para o tema.

Use `documentada-externamente` e diferencie o resumo recebido dos capítulos transcritos da descrição. Não atribua exemplos, duração ou resultados de aprendizagem além do recorte documentado. Os capítulos são atalhos por tópico, sem multiplicar a contagem de vídeos. Avalie separadamente os subtópicos e a necessidade de uma aula específica. Veja o [inventário 09D](../research/enem/09d-fontes.json).

Na conferência posterior, valide autoria, ID, nome, horário e condições de acesso na origem antes de promover a publicação a `confirmada`. Teste reprodução separadamente e só registre revisão integral após assistir a todo o conteúdo. Corrija horários ou suspenda destinos divergentes. Reavalie as prioridades e o parecer do tópico.

Para pesquisas que agrupam vários IDs por assunto, preserve a linha original no inventário e decida por publicação. Um resumo coletivo não comprova quais exemplos aparecem em cada aula. Se faltar autoria, mantenha o ID em pesquisa até identificar o canal ou encontrar a página original. Em caso de sobreposição com outra disciplina, reutilize o registro e avalie o recorte em cada vínculo. Veja as [decisões de Química](../research/enem/10b-topicos.md).

Registre como leitura o texto que preencher parte da lacuna, sem elevar o parecer audiovisual por esse motivo. Em Química, trate demonstrações experimentais como observação didática. Evite indicações para execução doméstica de procedimentos perigosos. Verifique o nível das referências industriais antes de recomendar uma introdução.

### Complementos de pesquisa

Quando o mantenedor recuperar metadados, preserve o inventário da rodada anterior e confronte cada ID com o catálogo antes de criar um registro. No [complemento 10C.1](../research/enem/10c1-fontes.json), a nova decisão vale para o tópico indicado. Para capítulos, registre o início em segundos na associação correspondente. Para uma candidata com autoria esclarecida, registre separadamente se o recorte acrescenta conteúdo, se é redundante ou se ainda requer avaliação de nível e segurança. A identificação do canal por si só não muda a suficiência.

### Decisão por associação em pesquisas externas

Na [revisão de Biologia](reports/11c1-curadoria-biologia.md), cada vínculo recebeu um parecer próprio. Confronte o escopo indexado com a operação exigida no roteiro curricular. Não atribua ao vídeo um assunto que só aparece nos termos usados na busca. Um resultado traduzido pode orientar um rótulo funcional em português. Preserve a forma indexada e a autoria declarada na pesquisa. Se houver apenas o nome do canal, use o canal como crédito sem inferir quem apresentou a aula.

O mesmo vídeo pode ser adequado para um tópico e insuficientemente documentado para outro. Preserve as decisões recusadas e pendentes na pesquisa e publique apenas os vínculos aceitos. Uma leitura pode suprir parte da lacuna de estudo sem mudar a suficiência audiovisual. Em saúde, priorize a compreensão conceitual e as fontes públicas. Reserve conteúdos que envolvam intervenções de emergência para revisão especializada.

## Critérios historiográficos para Humanas

- Documentar formação e experiência docente quando disponíveis. Conferir a adequação da linguagem e o trabalho com fontes no ensino médio. Reputação, audiência ou alinhamento político presumido não decidem inclusão ou recusa.
- Identificar autor, época, público, lugar de produção e finalidade de fontes escritas, visuais, materiais e orais. Distinguir o que o vestígio permite observar, a inferência do historiador e a interpretação proposta em aula.
- Verificar cronologia, diversidade regional, sujeitos históricos e mudanças no sentido das categorias. Evitar projetar Estados, fronteiras, identidades ou direitos atuais sobre outros contextos. Recusar explicações deterministas ou que apaguem a atuação dos grupos estudados.
- Em controvérsias, registrar tese, evidências, bibliografia historiográfica, objeções e limites do consenso. Buscar perspectivas pertinentes, inclusive dos grupos afetados. Alegações sem base documental e negação de fatos demonstrados não recebem peso equivalente por mera simetria.
- Registrar no parecer os trechos ou capítulos sustentados pelas fontes, possíveis anacronismos, lacunas e divergências. Se os metadados não permitirem julgar o tratamento de uma controvérsia, reservar para revisão antes de indicar.

Na [curadoria de História](../research/enem/12c-materiais.md), os títulos sustentam a escolha de recortes para estudo. Antes de confirmar suficiência, conferir como a aula utiliza documentos, contextualiza sujeitos e distingue interpretações historiográficas. A fala de uma instituição sobre sua própria trajetória também é uma fonte situada. Registrar a perspectiva e confrontá-la com outras evidências.

## Geografia e dados variáveis

Na [pesquisa de Geografia](../research/enem/13a-topicos.md), registre o trecho que sustenta o objetivo espacial. Identifique autor do mapa, título, fonte, data, área, legenda e escala pertinente. Verifique projeção e unidade quando afetarem a conclusão. Em disputas territoriais, distinga fronteira reconhecida, reivindicação e controle efetivo. Informe o critério da representação e confronte documentos de procedências distintas.

| Uso da informação | Evidência e manutenção |
| --- | --- |
| Fundamento conceitual | Verificar definição, mecanismo e limites do modelo. Rever se a metodologia ou a referência curricular mudar. |
| Exemplo histórico | Datar o acontecimento e usar a malha territorial da época. Conservar a data quando a série for atualizada. |
| Conjuntura | Registrar a data de corte e a fonte primária. Reconferir antes de publicar, após mudança relevante e a cada edição. Em caso de dúvida, restringir ao contexto datado. |
| Indicador | Registrar instituição, tabela ou relatório, URL, período de referência, publicação, consulta, unidade, base territorial e denominador. Conferir revisões quando sair a próxima edição da série. Não concatenar séries com critérios incompatíveis. |

Canais oficiais para a verificação futura, sem ingestão automática de dados ou inclusão de materiais nesta etapa:

- [IBGE](https://www.ibge.gov.br/) e [SIDRA](https://sidra.ibge.gov.br/) para população, migrações, regiões, indústria e agropecuária. Conferir o período censitário, amostragem e mudanças de limites.
- [INPE](https://terrabrasilis.dpi.inpe.br/) para monitoramento ambiental. Distinguir alertas de desmatamento de estimativas anuais consolidadas.
- [ANA](https://www.gov.br/ana/pt-br) para bacias, disponibilidade e usos da água. Identificar estação, intervalo e unidade das vazões.
- [EPE](https://www.epe.gov.br/) para o Balanço Energético Nacional. Separar ano de publicação de ano-base e matriz elétrica de energética.
- [Ipea](https://www.ipea.gov.br/) e [Comex Stat](https://comexstat.mdic.gov.br/) para desigualdades, desenvolvimento regional e comércio. Distinguir valores nominais, reais e volume físico.
- [ONU](https://data.un.org/) e [Banco Mundial](https://data.worldbank.org/) para comparações internacionais. Conferir definição de país, cobertura e datas. Para geopolítica, consultar os [documentos da ONU](https://docs.un.org/) e datar resoluções e acordos.

Se o conceito continua válido e o dado envelheceu, delimite o exemplo no parecer. Se a conclusão depende de um dado apresentado como atual e já superado, suspenda a indicação até revisão. Registrar a decisão na pesquisa e reaplicar os mesmos critérios aos capítulos reaproveitados.

A [avaliação 13C](../research/enem/13c-materiais.md) registra o que foi possível inferir sobre cada conjunto e o que precisa de conferência. Um vídeo pode ser aproveitado em outro recorte sem alterar a proposta original. Documente o vínculo adicional e preserve o ID da publicação, como no [caso da cidade industrial](../research/enem/13c-reuso.md). Uma leitura sem vídeo não recebe parecer de suficiência audiovisual.

## Filosofia e leitura de argumentos

Para cada associação da [pesquisa 14B](../research/enem/14b-candidatas-filosofia.json), indique a passagem, descrição ou capítulo que sustenta o escopo. Registre o problema, uma tese e as razões apresentadas. Se apenas o título estiver disponível, mantenha a dúvida sobre profundidade. A identificação da publicação não comprova reprodução, gratuidade atual nem revisão integral.

- Situar a obra, o período e o interlocutor. Registrar edição, tradução e página ou divisão da obra quando houver citação. Distinguir paráfrase, citação, personagem e autor. Não apresentar uma frase sem fonte como prova de uma posição.
- Verificar se a aula distingue opinião, premissas, conclusão e objeções. Expor uma teoria não equivale a aderir a ela. Avaliar a fidelidade da exposição pelo argumento reconstruído, independentemente da preferência do apresentador.
- Identificar leituras concorrentes e o que as fontes sustentam. Explicitar disputas relevantes, como a função da catarse, sem conferir igual peso a leituras sem evidência. Evitar a uniformização de tradições culturais e conceitos anacrônicos.
- Recusar simplificações que alterem uma tese, como reduzir estoicismo a ausência de sentimentos ou falseabilidade a falsidade. Restringir uma associação a um capítulo documentado quando o restante da aula não atender ao objetivo. Registrar dúvidas antes de propor uma aula principal.

Os [pareceres 14C](../research/enem/14c-materiais.md) separam o papel didático da aula da suficiência do conjunto. Ao reavaliar uma publicação indexada, verificar o argumento na fala ou na transcrição, registrar a fonte e eventuais marcas temporais e rever a prioridade. A indicação externa de um objetivo de busca não prova que o vídeo o desenvolve.

## Sociologia e evidência empírica

Para cada hipótese do [roteiro 15A](../research/enem/15a-topicos.md), identificar o argumento, o contexto e o que sustentaria ou limitaria a explicação. Separar descrição, interpretação teórica e juízo de valor. Avaliar a fidelidade às fontes independentemente da posição política atribuída ao docente. Comparar leituras divergentes pela qualidade das evidências e explicitar o que permanece em disputa.

Conferir se a aula distingue regulação insuficiente de ausência de leis em Durkheim, posição nas relações de produção de faixa de renda em Marx e tipo ideal de modelo moral em Weber. Identificar os desenvolvimentos posteriores de cada tradição. Tratar cultura como repertório aprendido e compartilhado, sem hierarquizar grupos por escolaridade. Na formação brasileira, situar autores, fontes, críticas e experiências dos sujeitos históricos, sobretudo ao discutir racismo e exclusão.

Para afirmações quantitativas, seguir a [política de indicadores](../research/enem/sociologia-2026.md#indicadores-e-atualização). Comparar dimensões de desigualdade além da renda e exigir um mecanismo e exame de alternativas antes de aceitar uma afirmação causal.

Na [curadoria 15C](../research/enem/15c-materiais.md), entrevistas e reportagens funcionam como estudos de caso. A presença de um caso não garante uma introdução à teoria. Ao rever o material sobre racismo ambiental, confrontar o gráfico com a correção informada na descrição antes de citar o dado. Para indicadores da PNAD, conferir a população de referência, o período e a definição usada no momento da divulgação.

## Leitura contextualizada

Nas [decisões de Português](../research/enem/16c-decisoes.json), avaliar cada associação separadamente. Uma resolução pode ilustrar uma inferência sem constituir introdução. Procurar justificativas de descarte das alternativas, adequação de registro e efeitos das escolhas linguísticas. Conferir marcas temporais na descrição antes de dirigir a um capítulo. Preservar os títulos indexados no inventário e usar rótulos descritivos quando a forma original for incerta.

### Literatura

Para a 17B usar os esquemas separados de [aulas](../research/enem/17a-candidatas.schema.json) e [leituras](../research/enem/17a-leituras.schema.json). Exigir que o exemplo explique como um recurso produz sentido. Distinguir análise de resumo de enredo. Antes de sugerir leitura, registrar o acesso e as condições da edição, inclusive tradução e paratextos.

## Literatura

Conferir o recorte de cada associação. Uma resolução de Português pode mostrar um procedimento sem ensinar a análise da obra. Para leituras, distinguir obra, excerto, introdução e crítica, identificar a edição e limitar a indicação ao trecho acessível. A resposta HTTP não comprova acesso integral. Consultar as [decisões por vínculo](../research/enem/17c-decisoes.json) e os [limites de reutilização](../research/enem/17c-reuso.md).

## Artes

Na [pesquisa em quatro frentes](../research/enem/artes-2026.md), separar criação, execução, registro e reprodução digital. Para cada camada, distinguir possibilidade de consulta, inclusão e redistribuição. Conservar limitações de uso e mediação da comunidade. Na dúvida, manter o vínculo em pesquisa.

As [decisões de Artes](../research/enem/18c-decisoes.json) seguem a ordem dos lotes de aulas, obras, leituras e audiovisuais. A decisão de cada vínculo prevalece. Se a mesma URL já atende o mesmo tópico, rejeitar a repetição conserva o vínculo inicial. A prioridade principal identifica a melhor entrada disponível, mesmo quando a suficiência é parcial. Consultar os [critérios de revisão](../research/enem/18c-materiais.md).
