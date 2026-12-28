# 09B — Curadoria de videoaulas de Física do ENEM

Consulta em 28/12/2026. Base do trabalho em `main` após o merge do PR #19 (`e4baf32`). Os 17 eixos têm ao menos uma indicação. Dos 83 tópicos, **70 têm material (84,34%)**. Há 65 com aula principal e cinco apenas com complementos. A cobertura curricular documental permanece em 87/87 objetos.

## Evidência e limites

| Indicador | Resultado |
|---|---:|
| Publicações individuais identificadas e selecionadas | 103 |
| Selecionadas com descrição pedagógica consultada | 103 |
| Reprodução confirmada | 0 |
| Reprodução pendente | 103 |
| Revisão audiovisual integral | 0 |
| Vínculos com tópicos | 131 |
| Tópicos com suficiência prevista | 44 |
| Tópicos com suficiência parcial | 26 |
| Tópicos com suficiência confirmada | 0 |
| Tópicos sem indicação | 13 |

Os totais de publicações contam IDs de vídeo distintos admitidos. Candidatas fora do catálogo estão na [triagem](../../research/enem/09b-triagem.md), incluindo os 13 links sugeridos e outras cinco referências da SBF. Os 131 vínculos incluem 65 principais, quatro alternativas, 61 complementos e uma resolução. Uma mesma publicação pode cumprir funções diferentes.

O [inventário](../../research/enem/09b-fontes.json) permite cruzar cada material do catálogo com a origem e o ID do destino. Foram consultadas sem login as páginas e o índice institucional, com resposta HTTP 200. Não foram consultadas diretamente as páginas de destino do YouTube por restrição do proxy. Não há confirmação independente de reprodução gratuita, legendas, disponibilidade atual ou correção integral das explicações.

- **Brasil Escola, 63**. Conferência do título na página, descrição de VideoObject e coincidência do identificador com o player ativo. No SI, o título visível é uma versão curta do título estruturado.
- **Sedu-ES, sete**. Conferência do resumo e do parâmetro de vídeo no documento EscoLAR, páginas 1 e 2. A instituição identifica o programa editorial. Os nomes individuais dos docentes não estão indicados na tabela.
- **EstudoEmCasa e RTP, 33**. Conferência de objetivos, procedência e reprodutor individual da atividade. O português europeu está sinalizado pela origem. Conferir com estudantes termos como “impulsão” para empuxo e “gravítica” para gravitacional. Em aulas com atividades de apoio, confirmar o que é explicado no próprio vídeo.

## Suficiência por eixo

Cada tópico recebe um único parecer considerando o conjunto. [Decisões, códigos e lacunas por tópico](../../research/enem/09b-topicos.md). A avaliação é documental e segue a [metodologia](../RESOURCE_CURATION.md).

| Eixo | Total | Prevista | Parcial | Sem aula |
|---|---:|---:|---:|---:|
| Grandezas e medidas | 7 | 3 | 4 | 0 |
| Cinemática | 5 | 5 | 0 | 0 |
| Dinâmica | 7 | 4 | 2 | 1 |
| Impulso e quantidade de movimento | 4 | 1 | 1 | 2 |
| Estática | 4 | 1 | 1 | 2 |
| Hidrostática | 4 | 1 | 0 | 3 |
| Trabalho, energia e potência | 6 | 5 | 0 | 1 |
| Gravitação | 4 | 1 | 2 | 1 |
| Termologia | 9 | 6 | 3 | 0 |
| Termodinâmica | 4 | 2 | 1 | 1 |
| Ondulatória | 7 | 4 | 2 | 1 |
| Acústica | 1 | 1 | 0 | 0 |
| Óptica | 3 | 2 | 1 | 0 |
| Eletrostática | 6 | 2 | 3 | 1 |
| Eletrodinâmica | 8 | 5 | 3 | 0 |
| Magnetismo | 3 | 1 | 2 | 0 |
| Radiação | 1 | 0 | 1 | 0 |
| Total | 83 | 44 | 26 | 13 |

Priorizar hidrostática, equilíbrio estático e conservação do momento na próxima busca. O teorema do impulso não basta para ensinar colisões. A análise de flutuação não substitui Stevin ou Pascal. Em óptica, a descrição experimental permite vincular espelhos e lentes, mas ainda falta especificar os instrumentos estudados.

## Verificações locais

- Comparação estrutural com a base, retirando exclusivamente os registros acrescentados às duas coleções de materiais. Nenhuma alteração nas demais coleções ou nos registros anteriores, incluindo 61 tópicos, 181 aulas de Matemática e 225 questões. Para inspecionar a inserção no JSON sem o realinhamento das questões pelo Git, usar `git diff --minimal e4baf32 -- data/catalogo.json`.
- Validação dos 103 IDs distintos e comparação com os identificadores disponíveis nos inventários anteriores. Teste de correspondência entre destino, origem, materiais e tópicos revisados.
- PDFs predefinidos gerados, 26 testes Python e 41 testes TypeScript aprovados. `npm run verify` sem erros, avisos ou sugestões do Astro, 153 páginas geradas. Pacote local conferido por `python -m deploy.conferir`, 171 arquivos, 98.489 bytes compactados, abaixo de 8 MiB. Sem mudanças na distribuição ou na VPS.
- Chromium local em 390 px nos 83 tópicos e em 320 e 1440 px em Pascal, Newton, circuitos, espelhos e gravitação. Conferidos links do catálogo, estado vazio, abertura de **Mais aulas** por teclado, ausência de rolagem horizontal, de iframes e de requisições HTTPS na navegação. Clique em link externo abriu nova aba com rede interceptada. Confirmados atributos de isolamento, permanência da marcação de unidades após recarga e contadores independentes no ENEM.
- Inspeção visual de Leis de Newton com a seção expandida em [320 px](09b/320.png), [390 px](09b/390.png) e [1440 px](09b/1440.png). Nenhum player ou estilo novo. A única alteração na apresentação foi atualizar a descrição HTML da página inicial.
