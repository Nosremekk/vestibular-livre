# 11D — Revisão de Biologia, ENEM 2022–2026

A [distribuição](../../research/enem/11d-distribuicao.md) reúne as 86 decisões, com edição, disciplina, página, link oficial, alternativa ou anulação, tópicos, justificativa e ressalvas. As tabelas por ano abrangem os 24 eixos e os 119 tópicos, inclusive os sem questões. O [JSON vigente](../../research/enem/11d-questoes.json) projeta os 85 itens que permaneceram na triagem de Biologia. Preservamos o [recorte inicial](../../research/enem/11a-questoes.json) para comparação.

## Evidências

A revisão confrontou os 225 itens de Natureza com as fichas disciplinares anuais e o catálogo da base `a5c2e6a`. A disciplina da triagem é um dado de pesquisa. Um item sem classificação no catálogo não possui automaticamente uma disciplina curricular.

Usamos as cópias locais dos cinco cadernos regulares nacionais impressos do Inep, dia 2, caderno 7 azul, e os cinco gabaritos correspondentes. O [procedimento de conferência](../QUESTION_CURATION.md) recalculou os dez SHA-256 e reconciliou números, localizadores, chaves e anulações de Matemática e Natureza. Não houve nova verificação remota. Os pareceres consideraram a leitura dos itens e o exame das representações gráficas necessárias. São avaliações editoriais sujeitas a revisão humana. A classificação não mede dificuldade nem concede licença de reprodução.

## Correção de edição

A triagem inicial registrava 78 exclusivos e oito compartilhados com Química. A [questão 103 de 2024, página 5](https://download.inep.gov.br/enem/provas_e_gabaritos/2024_PV_impresso_D2_CD7.pdf#page=5), exige distinguir convecção no aquecimento de água. O [gabarito E](https://download.inep.gov.br/enem/provas_e_gabaritos/2024_GB_impresso_D2_CD7.pdf#page=1) foi preservado. O tema do tubo polínico corresponde à [103 de 2023](https://download.inep.gov.br/enem/provas_e_gabaritos/2023_PV_impresso_D2_CD7.pdf#page=4). Corrigimos a ficha de 2024 e associamos o ID até então pendente a `fisica-transferencia`. Ficaram 77 exclusivos de Biologia e oito compartilhados.

| Destino dos 86 originais | Itens |
|---|---:|
| Principal de Biologia, elegíveis | 71 |
| Principal de Química com apoio de Biologia, elegíveis nas duas | 4 |
| Apenas Química na prática | 3 |
| Corrigido para Física | 1 |
| Anulado, com tema histórico | 1 |
| Sem classificação suficiente | 6 |

- Em 2023/127, 2024/105, 2024/113 e 2026/102, o tema principal de Química foi mantido. Os vínculos secundários permitem buscar os itens por respiração, lipídios ou ciclos da matéria, conforme o caso.
- Em 2022/129, 2023/129 e 2025/105 bastam, respectivamente, protonação, afinidade química e solubilidade. Em 2024/107 o ácido já está dado e a pergunta exige localizar a secreção digestiva. A triagem compartilhada permanece nos quatro casos.
- 2025/123 permanece anulada, sem resposta e fora das listas, com vínculo histórico de fotossíntese.
- Seguem pendentes 2022/102 (transcrição reversa), 2022/122 (coagulação), 2023/92 (ferro e anemia), 2024/117 (comunicação reprodutiva), 2025/102 (segurança alimentar) e 2025/112 (vitamina A e visão). Antes de mudar o currículo, revisar se o recorte documental sustenta a operação exigida.

## Contagem de prática

Biologia chega a 75 questões com secundários, em 59 tópicos. Os outros 60 não têm questão elegível. A soma dos filtros individuais com secundários é 441 (220 de Matemática, 75 de Física, 71 de Química e 75 de Biologia). Quatro itens de Física e quatro de Biologia também aparecem em Química. A união por ID contém **433 itens**. Dos 450 registros, sete são anulados e dez continuam sem classificação global.

[Ensaios e listas](11e-listas-biologia.md)
