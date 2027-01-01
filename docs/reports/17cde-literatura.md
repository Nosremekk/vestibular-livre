# Literatura no ENEM — etapas 17C, 17D e 17E

Base 12a1633, após a integração do PR #40. Literatura está pronta para prática referencial no MVP. A prioridade de revisão são os 23 tópicos de cobertura parcial.

## 17C — Materiais

A [auditoria](17a-literatura.md) permanece válida para o recorte implementado. São 23 de 23 unidades centrais ou compartilhadas, 27 de 40 na união com Português, 14 eixos e 81 tópicos. A contagem documental independe de haver uma aula suficiente.

Preservamos os cinco originais da pesquisa. Consultar [método](../../research/enem/17b-relatorio.md), [cobertura inicial](../../research/enem/17b-cobertura.md), [guia](../../research/enem/17b-guia-leituras.md), [vídeos](../../research/enem/17b-candidatas-literatura.json) e [leituras](../../research/enem/17b-leituras-literatura.json). Conferimos os esquemas, IDs e vínculos. A decisão considera escopo, nível e finalidade de cada indicação. Uma resolução isolada não substitui uma introdução.

Tipo | Recebidas | Novas | Reutilizadas | Pendentes | Rejeitadas | Vínculos publicados
---|---:|---:|---:|---:|---:|---:
Vídeos | 260 | 213 | 6 | 11 | 30 | 226
Leituras | 77 | 52 | 0 | 23 | 2 | 88

Das 272 propostas audiovisuais, mantivemos vínculos para os 81 tópicos. Há 72 com principal, 29 com resolução e 69 com leitura. Cinco vídeos vieram de Português e um de História. As decisões valem para cada uso. Por exemplo, a definição de microconto serve como complemento, mas não demonstra por si só como interpretar a elipse narrativa. Na Semana de Arte Moderna, a contextualização histórica precisa ser combinada com leitura estética.

Suficiência prevista em 58 tópicos e parcial em 23. Nenhuma reprodução ou revisão audiovisual integral confirmada nesta rodada. Os títulos de apresentação podem resumir o índice externo. Idioma, disponibilidade gratuita atual e precisão da exposição dependem de conferência humana. A presença de vídeos nos 81 tópicos não elimina lacunas em recepção, memória, poesia, oralidade e circulação digital.

Das 77 consultas de leitura, 68 retornaram HTTP 200, três 403, três 404, duas 503 e uma ficou sem resposta HTTP. Uma página acessível pode exibir apenas o registro da obra. Selecionamos 21 obras, oito excertos, 19 estudos críticos e quatro introduções. Acesso parcial e diferenças de edição exigem atenção ao localizador. Mantemos links externos, sem republicar textos, inferir autorização sobre a edição ou estabelecer leituras obrigatórias.

- [Decisões individuais](../../research/enem/17c-decisoes.json) e [distribuição por canal e limites de reuso](../../research/enem/17c-reuso.md)
- [Pareceres por tópico](../../research/enem/17c-materiais.md) e [indicadores por eixo](../../research/enem/17c-eixos.json)

## 17D — Questões

A triagem dos 200 itens comuns na 17A deixou 144 sem proposta e 56 para decisão. Cruzamos os comandos da fila com o procedimento de leitura, os localizadores e os gabaritos. Mantivemos as 50 alternativas de língua estrangeira separadas por idioma. Não houve nova importação.

Ano | Principal | Compartilhada com Português | Apenas Português na fila
---|---:|---:|---:
2022 | 7 | 4 | 1
2023 | 6 | 5 | 1
2024 | 5 | 5 | 2
2025 | 6 | 3 | 1
2026 | 6 | 3 | 1

A cantiga de 2023/22 e a transformação do mito em 2025/37 justificam leitura secundária. Nos seis descartes, o suporte literário não exige análise estética para responder. Os itens 2024/18 e 2025/41 continuam pendentes. As 124 questões de Português e 50 de Literatura somam 154 IDs elegíveis em Linguagens, pois 20 são compartilhados. Ver [decisões](../../research/enem/17d-questoes.json) e [distribuição completa](../../research/enem/17d-distribuicao.md).

## 17E — Uso e preservação

As [cinco listas](../../research/enem/17e-listas.md) cobrem 40 itens sem repetição entre elas. Cada PDF A4 contém apenas referências e gabarito ao final. Para incluir os 20 itens compartilhados na seleção manual, marcar “Incluir tópicos secundários”. Livros agora aparecem na seção de leitura. A regra para a última disciplina na tela estreita conta apenas rótulos, excluindo a legenda do grupo.

Indicador | Antes | Depois
---|---:|---:
Disciplinas | 10 | 10
Eixos | 160 | 160
Tópicos | 812 | 812
Unidades | 381 | 381
Vídeos | 1418 | 1631
Leituras | 65 | 117
Questões | 925 | 925
Elegíveis únicas | 766 | 796
Listas | 44 | 49
Páginas | 829 | 829
Arquivos públicos | 887 | 892
Pacote em bytes | 572836 | 611174

Comparação estrutural com a base confirmou os gabaritos, IDs, currículos e 44 listas anteriores. Apenas seis materiais anteriores ganharam vínculos e 50 questões receberam alterações de classificação. Nenhum ajuste em produção.

## Verificação local

- npm run verify passou com 94 testes, zero erros no Astro e build estático. Os 41 testes Python passaram. Auditorias das dez disciplinas, conferência documental dos bancos, empacotamento e validação local pelo atualizador concluídos.
- Chromium em 320, 390, 768 e 1440 px, teclado, texto a 200%, progresso entre abas e após recarga, capítulos, links externos e geração de lista. Em 320 × 640 o botão termina em 635 px. Downloads dos 49 PDFs e impressão virtual. Renderização e inspeção das cinco páginas novas.
- [Listas em 320 px](17cde/listas-320.png), [leitura em 390 px](17cde/leitura-390.png), [navegação em 768 px](17cde/narrativa-768.png), [aulas em 1440 px](17cde/semana-1440.png) e [demais capturas](17cde/).
