# Etapa 17A — Literatura no ENEM 2026

Base f09ea731e7258e6a0edc05416301db03a0bc8adc do [PR 39](https://github.com/Nosremekk/vestibular-livre/pull/39), ainda aberto durante a preparação. Revisar o intervalo a partir dessa base. Integrar Português antes desta etapa. A mensagem recebida foi interrompida no início da seção 12 e retomada na 14. Mantivemos os componentes existentes e a convenção de arquivos da pesquisa externa.

## Resultado da auditoria

A [fundamentação](../../research/enem/literatura-2026.md) registra versões, restrições de rede, competência 9, objetivos de leitura, limites da periodização e direitos. O [inventário](../../research/enem/17a-area.json) reconcilia as 40 unidades com a 16A, sem duplicar documentos ou descritores. Confirmadas 10 centrais, 13 compartilhadas, quatro de apoio e 13 fora do recorte. Literatura cobre 23/23 pertinentes, equivalentes a 57,5% da área. Português cobre 16. A interseção de 12 deixa 11 acréscimos (3-2 a 3-6, 4-1 a 4-5 e 4-8). A união chega a 27/40 (67,5%). O estado de mapeamento dessas 11 unidades mudou. A redação das fontes e os IDs não mudaram.

Das nove competências e 30 habilidades mantidas, o roteiro relaciona seis competências e dez habilidades. H15 trata da condição histórica (33 vínculos), H16 da construção formal (76) e H17 da atualização de valores (cinco). Uma tarefa pode reunir mais de uma. H13 e H14 apoiam relações artísticas e diversidade. H18, H22, H23, H26 e H29 permitem ler composição, perspectivas, interlocução, registro e suporte. As associações são interpretações pedagógicas.

## Percurso

81 tópicos principais em 14 eixos. Nenhum subtópico dependente. As 18 relações de pré-requisito orientam sem bloquear navegação. Cinco temas explícitos, 71 desdobramentos e cinco complementos comparativos. Os nomes de escritores e títulos exemplificam tarefas de leitura. Não há lista obrigatória.

Eixo | Tópicos | Pré-requisitos
---|---:|---:
Fundamentos da leitura literária | 5 | 2
Gêneros e formas | 7 | 1
Construção da narrativa | 8 | 4
Leitura da poesia | 7 | 1
Tradição e circulação atlântica | 6 | 2
Escrita e poder na América portuguesa | 6 | 1
Romantismo e formação nacional | 7 | 1
Realismo e poéticas do fim do século XIX | 5 | 1
República e rupturas modernistas | 5 | 1
Poesia e ficção dos anos 1930 e 1940 | 4 | 1
Escritas a partir de 1945 | 5 | 2
Literatura contemporânea | 5 | 1
Autoria, memória e pertencimento | 5 | 0
Oralidade e outras artes | 6 | 0

## Entradas para a 17B

- [Roteiro Markdown](../../research/enem/17a-topicos.md) e [dados completos](../../research/enem/17a-topicos.json).
- [Esquema audiovisual](../../research/enem/17a-candidatas.schema.json) e [esquema de leituras](../../research/enem/17a-leituras.schema.json).
- [48 exemplos de obras ou conjuntos textuais, 46 autores](../../research/enem/17a-obras.json). Sete entradas têm fonte específica registrada. Para as outras 41, o endereço de busca não comprova disponibilidade. Conferir datas, edição e direitos com o acervo. Os dois originais de Machado têm caminhos institucionais de consulta documentados.
- [15 possibilidades de reuso](../../research/enem/17a-reuso.json), após varredura dos metadados dos 1.483 recursos. O apoio de Português, História, Filosofia, Sociologia e Geografia não substitui a leitura de uma passagem. Sem avaliação audiovisual integral, inclusão de material ou alteração de associações.

## Triagem para a 17D

[Revisão preliminar](../../research/enem/17a-questoes.json) das 200 posições comuns com base no comando, gabarito e justificativa da 16D. As 50 variantes de língua estrangeira permanecem fora desse recorte. Distinguir texto de apoio de operação necessária. Os casos de lirismo na prosa (2022/40 e 2024/32) permitem investigar efeitos da voz sem reclassificar o gênero como poema.

Edição | Principal | Compartilhada | Rever possível omissão | Sem proposta
---|---:|---:|---:|---:
2022 |7|5|0|28
2023 |6|5|1|28
2024 |5|6|1|28
2025 |6|3|1|30
2026 |6|4|0|30
Total |30|23|3|144

Reexaminar a cantiga como transmissão de memória em 2023/22, a organização da crônica em 2024/20 e a transformação do mito em 2025/37. Em 2023/14 o texto de Rosa já estava entre os compartilhados. Os dois casos indefinidos pertencem aos 144 sem proposta. Em 2024/18 o comando privilegia determinantes sociais da saúde. Em 2025/41 a relação entre bancos indígenas e herança cultural sugere Artes. Permanecem indefinidos publicamente. Nenhum item foi liberado ou copiado.

## Preservação e testes

Da base ao build desta etapa, disciplinas passaram de 9 a 10, eixos de 146 a 160, tópicos de 731 a 812, páginas de 747 a 829, arquivos públicos de 805 a 887 e tamanho compactado de 539.643 a 572.836 bytes no pacote local. Permanecem 381 unidades inventariadas, 1.418 videoaulas, 65 leituras, 925 questões, 766 elegíveis e 44 listas. Comparação estrutural com a base preservou todos os registros anteriores, salvo atualização do estado documental descrita acima.

- npm run verify, 92 testes TypeScript, build estático, validações de vínculos e ciclos. Suíte Python com 41 testes aprovados usando Poppler do sistema. A primeira execução com o intermediário de pdftoppm do ambiente produziu avisos em dois testes de composição. Nenhuma verificação foi retirada.
- Auditorias das dez disciplinas, conferência das provas e gabaritos preservados e validação do pacote por deploy.conferir. Os esquemas passaram na validação Draft 2020-12 e nos exemplos locais positivos e negativos. O padrão de prefixo requer ainda cruzar IDs com o roteiro.
- Chromium sobre build local, navegação por teclado, progresso independente, sincronização entre abas e recarga. Eixos, páginas sem material ou prática, títulos longos, links de pré-requisitos, fontes e largura com texto a 200%. Fluxos de filtros, impressão e gabaritos nas quatro larguras. Amostra de rotas, sem rastreamento integral das 829 páginas. Sem ensaio na VPS.

## Capturas

Largura | ENEM | Eixo | Tópico | Pré-requisito
---|---|---|---|---
320 | [Disciplinas](17a/enem-320.png) | [Narrativa](17a/narrativa-320.png) | [Foco](17a/foco-320.png) | [Antropofagia](17a/requisitos-320.png)
390 | [Disciplinas](17a/enem-390.png) | [Narrativa](17a/narrativa-390.png) | [Foco](17a/foco-390.png) | [Antropofagia](17a/requisitos-390.png)
768 | [Disciplinas](17a/enem-768.png) | [Narrativa](17a/narrativa-768.png) | [Foco](17a/foco-768.png) | [Antropofagia](17a/requisitos-768.png)
1440 | [Disciplinas](17a/enem-1440.png) | [Narrativa](17a/narrativa-1440.png) | [Foco](17a/foco-1440.png) | [Antropofagia](17a/requisitos-1440.png)
