# Curadoria de videoaulas e playlists

## Triagem e seleção

1. Delimite os IDs de tópico por disciplina e eixo no [catálogo](../data/catalogo.json). Leia os requisitos e identifique qual parte do tópico o estudante precisa compreender.
2. Pesquise nos canais dos professores e nos acervos institucionais. Prefira português brasileiro, explicações autônomas e exemplos adequados ao ensino médio. Aulas de revisão de anos anteriores são úteis quando desenvolvem um fundamento necessário.
3. Descarte publicidade sem aula, acesso pago obrigatório, cópias sem procedência, problemas matemáticos identificados e recortes sem relação clara com o tópico. Popularidade e exclusividade comercial não são critérios de seleção.
4. Abra a publicação original sem login. Confira título, autoria, plataforma, URL específica, acesso gratuito e data. Em módulos, teste o fragmento que leva ao vídeo correto. Em playlists, verifique a sequência e a disponibilidade das aulas necessárias. Registre duração somente quando informada e útil.

## Evidências de revisão

Registre separadamente no relatório de pesquisa o que foi possível conferir.

- **Publicação.** Página pública do responsável, com a aula identificável e seu controle ou reprodutor. Uma página inicial, um resultado de busca ou um código HTTP isolado são insuficientes.
- **Adequação pedagógica.** Leia a descrição substantiva, capítulos ou transcrição, ou assista à aula. Anote qual evidência sustenta o vínculo e os limites do recorte. Confira exemplos e correção matemática até onde o material consultado permitir. Um título isolado é insuficiente.
- **Reprodução e acessibilidade.** Quando possível, teste o início da reprodução sem conta, a leitura móvel, legendas e transcrição. Distinga a abertura da página, a reprodução de um trecho e a revisão integral. Documente restrições de rede e verificações pendentes.

Inclua no catálogo somente publicações confirmadas com evidência pedagógica. Se faltar uma dessas condições, mantenha a candidata pendente apenas em `research/`. Uma restrição local ao reprodutor deve constar na revisão mesmo quando a instituição apresenta a aula e documenta seu conteúdo. Se houver indicação de remoção, bloqueio ao público ou exigência de assinatura, suspenda o link até esclarecer o caso.

## Decisão por tópico

Escolha uma aula `principal` como ponto de partida. Use `alternativa` para outra explicação do mesmo conteúdo e `complementar` para uma abordagem que acrescente uma operação, aplicação ou recorte distinto. Justifique cada vínculo e evite mais de duas indicações sem uma necessidade específica. Permita somente um complemento quando faltar uma introdução adequada.

Compare URLs, IDs do vídeo na publicação, títulos e autoria para identificar versões da mesma aula. Reutilize o registro e acrescente o vínculo conforme o [contrato](DATA_SCHEMA.md). Siga a [política de direitos](CONTENT_POLICY.md). Use apenas links diretos, sem cópia da mídia, incorporação ou parâmetros de rastreamento. Não presuma que a licença do portal cobre vídeos de terceiros.

## Revisão e manutenção

No pull request, indique o recorte, links, data, método, justificativas, recusas e pendências. Outro colaborador deve abrir os links, conferir as evidências, testar o que ficou pendente quando tiver acesso e revisar por amostragem a correspondência entre explicações e tópicos. Execute `npm run verify` e confira telas com e sem materiais, teclado, progresso e requisições de rede. O build valida dados localmente e não testa a disponibilidade externa.

Ao receber relato de falha, confira o link sem login e procure a mesma publicação na fonte original. Para indisponibilidade transitória, registre data e motivo para nova consulta. Se o endereço mudou, atualize-o preservando o ID. Se a aula saiu do ar, retire a indicação, registre a decisão e submeta uma substituta ao mesmo processo, com novo ID se for outra aula. Revise todos os vínculos afetados.

Calcule a cobertura de videoaulas dividindo o número de IDs distintos do recorte com ao menos uma publicação verificada pelo total de IDs do recorte. Conte aulas únicas e associações separadamente. A presença de um link não mede domínio, suficiência pedagógica, reprodução ou [cobertura documental](CURRICULUM_AUDIT.md).
