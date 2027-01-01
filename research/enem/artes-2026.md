# Artes — ENEM 2026

## Base e evidência

Consulta de 1º de janeiro de 2027. Ver [21 registros oficiais](18a-fontes.json) e [auditoria de Linguagens](linguagens-2026.md). O índice do Inep aponta para o edital 64 de 21 de maio de 2026. A referência do item 3.1 e o quadro de 3.2–3.3 sustentam a edição curricular. As retificações de 5 de junho, 7 de outubro e 10 de novembro atingem cronograma, atendimento, inscrição e reaplicação, sem substituir a matriz. O índice repete o destino de junho. O MEC serviu o aplicativo e duas rotas do DOU devolveram verificação de segurança. Conferimos os textos preservados, com hashes desses textos distintos dos arquivos originais.

O PDF de referência e a diagramação alternativa retornaram 503. Conferimos os dois SHA-256 preservados. Na versão de referência, p. 1, mantêm-se dominar linguagens, compreender fenômenos, enfrentar situações-problema, construir argumentação e elaborar propostas. Nas pp. 2–4, permanecem nove competências e 30 habilidades. O anexo das pp. 14–15 fornece oito grupos segmentados editorialmente em 40 unidades. C9 conserva “associando-o” onde a outra diagramação traz “associando-os”. A divergência não autoriza substituir a versão adotada.

[Mapa da área](18a-area.json). C significa central, S compartilhada, A apoio e o traço ausência de pertinência direta. O campo referencia conserva a leitura da 16A. Os campos de competências e habilidades agregam os vínculos de programa de Artes. As áreas projetadas na pertinência não representam páginas já oferecidas. A cobertura usa a união dos IDs vinculados.

- C4, H12 — interpretar a função de uma obra em relação a encomenda, trabalho artístico, lugar e recepção.
- C4, H13 — comparar escolhas formais e representações culturais sem aceitar padrões de beleza ou preconceitos como naturais.
- C4, H14 — examinar diversidade e circulação entre grupos sem supor homogeneidade interna.
- C1 (H1 e H4), C3 (H9 e H11), C5 (H15 e H16), C7 (H21 e H22) e C9 (H28–H30) apoiam leitura de recursos, participação corporal, comparação com literatura, persuasão e circulação digital. Em H11 observar adaptações e interação em cena. A análise de condicionamento, saúde e exercício fica com Educação Física. Não se criaram vínculos automáticos com língua estrangeira, norma ou coesão verbal.

Mudanças frente à 16A nos segmentos 2-1, 2-3 e 2-6, agora apoio para culturas juvenis, padrões de gênero e simbolismo do corpo. A função social da tecnologia (8-4) torna-se compartilhada por alterar circulação e acesso à arte. Nenhum desses quatro ajustes cria nova unidade. O acréscimo à união vem de 2-5 e 2-10. Permanecem fora do programa implementado 2-1 a 2-4, 2-6 a 2-9 e 2-11 a 2-13.

## Como estudar e avaliar

Partir de uma observação verificável, formular uma hipótese, confrontar legenda e contexto e rejeitar uma leitura concorrente por evidência. Em uma reprodução monocromática, não exigir identificação de cor. Em canção apresentada apenas por escrito, não deduzir timbre ou instrumentação. Em comparação, exigir evidência nas duas obras. Esses procedimentos atravessam o [roteiro](18a-topicos.md).

O tratamento explícito indica o núcleo documentado de função, recepção, estrutura musical, teatral ou coreográfica e inclusão. Os exercícios, as propriedades específicas do som e as convenções de palco são escolhas pedagógicas. Nomes, técnicas, movimentos e exemplos não constituem lista obrigatória do Inep. O panorama antigo e medieval e o contraste Renascimento/Maneirismo são complementos de leitura visual. A questão de 2022 sobre El Greco justifica o segundo sem converter o período em unidade oficial. Neoclassicismo, Romantismo e Realismo aparecem em contraste na leitura da imagem nacional. Sem cronologia exaustiva.

A leitura de uma xilogravura no cordel examina matriz, recorte e circulação. Literatura avalia a composição verbal, e Português pode avaliar o efeito da combinação de códigos. História delimita condições de produção, sem resolver sozinha uma comparação formal. Em dança, perguntar como os movimentos organizam relações, e não solicitar uma execução física. Diferenciar autoria de tema representado. O trabalho do MAHKU na Bienal e o retrato por Dalton Paula ajudam a examinar quem ocupa o espaço de exposição.

## Fontes de exemplos

O [inventário de obras](18a-obras.json) relaciona [responsáveis](18a-artistas.json) e tópicos por ID. O recorte prioriza ocorrências identificáveis na prova ou metadados institucionais específicos. Os registros incluem manifestações vivas e intérpretes. A data pode indicar o período da prática, não uma estreia. A prova é fonte para a atribuição ali apresentada, sem autenticar toda a proveniência. Os dois registros de Portinari de 2026/37 pertencem à mesma questão. Não contar autores por ocorrência.

Na próxima pesquisa, aprofundar arquitetura com plantas e percursos de Lina Bo Bardi e Oscar Niemeyer, participação com Lygia Clark, Pape e Oiticica, xilogravura com J. Borges e audiovisual com Adélia Sampaio e Glauber Rocha. Investigar representações de poder em Debret, Meirelles e Pedro Américo e comparar a apropriação modernista com autoria indígena, incluindo produções de Jaider Esbell, Denilson Baniwa e Daiara Tukano. Buscar fontes de artistas africanos situadas nos próprios contextos de produção. São hipóteses, sem ficha validada aqui. Não preencher lacunas com atribuições conjecturais.

O [registro de consultas](18a-acervos.json) inclui mais de uma rota por instituição e tentativas malsucedidas. Houve bloqueios inclusive em respostas HTTP 200. A ficha do Inhotim foi encontrada em rota diferente da inicial. Nos dois registros do Met localizamos Public Domain e Open Access. Ainda é preciso verificar o arquivo exato e a atribuição. Nenhuma reprodução foi liberada pelo projeto. Conferir separadamente original, edição, fotografia, fonograma, performance, tradução e registro audiovisual. Disponibilidade de visualização não autoriza download, hospedagem ou transformação. Observar restrições de acesso a práticas sagradas, consulta comunitária e atribuição coletiva.

## Instruções da 18B

Entregar quatro arrays JSON independentes em UTF-8. Usar os IDs de [tópicos](18a-topicos.json), preservar nomes originais e registrar data, localizador e evidência. Usar null onde admitido para dado desconhecido. Revisar cada associação pelo seu objetivo e limite. Os exemplos sintéticos válidos estão em [testes](../../tests/test_artes.py).

1. [Aulas e resoluções](18a-candidatas.schema.json). Uma publicação por ID, com URL canônica correspondente. Conferir capítulos contra descrição e duração, sem estimar marcações. Diferenciar análise conceitual de resolução. Pesquisar a partir do comando da prova e das alternativas.
2. [Obras e visitas](18a-obras.schema.json). Registrar ficha específica antes de considerar reprodução. Para visita virtual, identificar sala ou percurso. Documentar licença, atribuição, acessibilidade e restrições. Manter URL da reprodução nula sem autorização.
3. [Leituras](18a-leituras.schema.json). Priorizar textos introdutórios gratuitos em português, com edição, idioma, trecho acessível, direitos e dificuldade. Identificar materiais avançados como apoio.
4. [Manifestações audiovisuais](18a-audiovisuais.schema.json). Identificar obra, intérprete, direção, tipo de registro e fonte legítima. Distinguir análise de execução, registro de espetáculo e adaptação. Não redistribuir faixas ou letras.

Usar JSON Schema Draft 2020-12 com validação de formatos. Conferir também unicidade por ID, equivalência de URLs e relação entre duração e capítulos no recebimento. Os esquemas isolados não garantem essas invariantes. Cruzar as [19 hipóteses de reuso](18a-reuso.json) antes de criar registros. Uma contextualização de urbanização não substitui a leitura da intervenção urbana. Um texto sobre canção não confirma a execução sonora. Não confundir presença, acesso, suficiência e revisão integral.
