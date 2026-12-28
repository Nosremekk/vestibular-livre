# 08D — Curadoria de Matemática do ENEM

A base é `af73d6d` da main, após a integração do PR #13. Consulte a [revisão dos 61 tópicos](../../research/enem/08d-topicos.md) para o recorte, as indicações individuais, os motivos e as limitações. O [inventário das publicações](../../research/enem/08d-publicacoes.md) registra autoria, URL e identificador.

## Resultado

- **181 videoaulas**, com 140 preservadas, 41 novas e nenhuma substituição ou retirada. As 43 novas associações acrescentam 17 alternativas, 16 complementos e 10 vínculos de resolução a 41 tópicos. Há 194 associações no total. A prioridade pertence ao vínculo, o que permite reutilizar uma publicação entre tópicos e exames.
- **40 registros na plataforma YouTube**, publicados pelo Brasil Escola e verificados na página própria do canal. Os links levam à página original conferida com o vídeo incorporado. Nenhum link direto de visualização no YouTube foi validado. O total por plataforma não soma novamente os players do YouTube usados pela OBMEP ou pelo EstudoEmCasa. A outra inclusão é a resolução de uma questão do ENEM sobre áreas por Bruno Vianna na OBMEP.
- **181 publicações identificadas, 0 reproduções confirmadas, 0 revisões audiovisuais integrais.** A avaliação considera descrições, exemplos anunciados, progressão e pertinência curricular. Ritmo, acessibilidade, correção de cada passagem, ausência de restrição no player e disponibilidade contínua ainda exigem conferência.
- **54 tópicos com suficiência prevista, 7 parciais e 0 confirmados.** Os 61 têm materiais. Há 59 indicações principais. Operações em conjuntos numéricos organiza subtópicos e simetria espacial dispõe somente de apoio parcial. A interface preserva o título “Materiais” nesses casos.

## Conferência e triagem

Em 27 e 28/12/2026 UTC foram consultadas páginas públicas sem conta ou assinatura. Os 43 módulos da OBMEP e 14 recursos portugueses anteriores responderam HTTP 200 sem mudança de destino. Na OBMEP, a conferência cruzou fragmento, título, crédito do módulo e chamada do controle de vídeo com o ID da aula. A grafia em HTML de 2º na aula v229 foi normalizada para a comparação. Nos recursos portugueses foram encontrados título, crédito e iframe. Não houve evidência de remoção, troca de autoria, novo pagamento ou redirecionamento inadequado nas páginas selecionadas. A conferência não detecta um vídeo privado dentro de um player inacessível. As datas históricas foram preservadas no catálogo.

No [Brasil Escola](https://brasilescola.uol.com.br/videos/matematica.htm), foram conferidos título visível, descrição, identificador do player e metadados VideoObject. Os 40 IDs são distintos, sem coincidências com os IDs de incorporação encontrados nas páginas anteriores. O crédito é institucional porque as páginas não identificaram sistematicamente os docentes. A indicação de uma resolução exige evidência de exercício efetivamente proposto para resolução na descrição. Uma revisão sobre como um assunto aparece no exame pode ser complementar. A [prova de 2019 comentada](https://brasilescola.uol.com.br/videos/enem-2019-resolucao-questoes-prova-matematica.htm) não entrou por falta de localizadores por assunto. Evitou-se empilhar aulas semelhantes, por exemplo duas revisões gerais de probabilidade.

### Canais e playlists pendentes

O ambiente recusou conexões ao YouTube (HTTP 403 no túnel). Isso afetou [Ferretto](https://www.youtube.com/@professorferretto), [Matemática Rio](https://www.youtube.com/channel/UCjIPRjJZtGhzWD2LrEKOHMA), [Equaciona](https://www.youtube.com/channel/UCZLyNRqqp2MeFuwuZdbGDJw) e a busca da Khan Academy Brasil. O [portal da Khan](https://pt.khanacademy.org/math) apresentou verificação de cliente. A [página de Ferretto](https://www.professorferretto.com.br/) direcionou ao curso gratuito com cadastro. Esses recursos não foram incluídos.

O [site da Gis](https://giscomgiz.com.br/video-aulas/) identificou [Matemática do Zero](https://www.youtube.com/playlist?list=PLGyv8aUrOlzA9TMA1KtVt_QBWmNZ1KPKY), [Ensino Médio](https://www.youtube.com/watch?v=rDEJDS5zJ3U&list=PLGyv8aUrOlzC-G_Vr88nnTDY-Y5zX46vA) e [ENEM 2025](https://www.youtube.com/playlist?list=PLGyv8aUrOlzB76mu-Em4JaCFaR2dnccKH). Sem acesso à sequência e aos exemplos, as três ficam como candidatas. A diversificação entre professores independentes permanece limitada.

## Sete lacunas

| Tópico | Evidência e decisão |
| --- | --- |
| Simetria plana | [Simetrias](https://estudoemcasaapoia.dge.mec.pt/recurso/simetrias) trata de propriedades de figuras. [Rotação no GeoGebra](https://estudoemcasaapoia.dge.mec.pt/recurso/rotacao-de-uma-figura-no-geogebra) propõe atividade interativa. Nenhuma descrição confirmou uma videoaula sobre reconhecimento de simetria rotacional. |
| Simetria espacial | Reflexão de pontos em um plano não cobre a identificação de planos e eixos de simetria de sólidos. A busca por simetria de sólidos retornou material sobre figuras planas. |
| Desvios | O estudo de medidas agregadas não demonstra o cálculo individual com sinal. Falta comparar observações abaixo e acima da média. |
| Variância | A [nova aula](https://brasilescola.uol.com.br/videos/variancia-e-desvio-padrao.htm) acrescenta prática. Nem ela nem a [outra candidata](https://estudoemcasaapoia.dge.mec.pt/recurso/variancia-e-desvio-padrao) explicitam o cálculo manual e a interpretação da média dos quadrados dos desvios. |
| Funções racionais | [Domínio de uma algébrica](https://brasilescola.uol.com.br/videos/dominio-de-uma-algebrica.htm) não explicita valores excluídos do domínio antes de cancelar fatores comuns. |
| Paralelismo | A [aula sobre retas paralelas aos eixos](https://estudoemcasaapoia.dge.mec.pt/recurso/retas-paralelas-aos-eixos-coordenados) trata do espaço. A nova aula sobre equações da reta não comprova o caso vertical no plano. |
| Perpendicularidade | [Inclinação e perpendicularidade](https://estudoemcasaapoia.dge.mec.pt/recurso/inclinacao-de-uma-reta-no-plano-retas-perpendiculares-no-plano) não confirma o par vertical e horizontal. O produto dos coeficientes angulares não se aplica quando um deles é indefinido. |

## Distribuição

| Eixo | Tópicos | Novas | Total | Parciais |
| --- | --- | --- | --- | --- |
| Aritmética | 8 | 5 | 27 | 0 |
| Razão e proporcionalidade | 5 | 3 | 10 | 0 |
| Matemática financeira | 2 | 2 | 5 | 0 |
| Sequências e progressões | 2 | 2 | 9 | 0 |
| Análise combinatória | 1 | 1 | 5 | 0 |
| Geometria plana | 10 | 8 | 31 | 1 |
| Geometria espacial | 3 | 1 | 11 | 1 |
| Grandezas e medidas | 3 | 3 | 9 | 0 |
| Trigonometria | 3 | 2 | 12 | 0 |
| Estatística | 7 | 4 | 17 | 2 |
| Probabilidade | 1 | 2 | 7 | 0 |
| Funções | 8 | 5 | 22 | 1 |
| Álgebra | 3 | 1 | 11 | 0 |
| Geometria analítica | 5 | 2 | 11 | 2 |

Contagens de publicações únicas dentro de cada eixo. Uma aula pode servir a mais de um tópico.

| Crédito | Plataforma | Publicações |
| --- | --- | --- |
| Brasil Escola | YouTube | 40 |
| Sandro Vinicius | Portal da OBMEP | 18 |
| Gustavo Adolfo | Portal da OBMEP | 18 |
| Maurício Carvalho | Portal da OBMEP | 15 |
| #EstudoEmCasa e RTP | #EstudoEmCasa@ | 11 |
| Fabio Henrique | Portal da OBMEP | 10 |
| Bruno Vianna | Portal da OBMEP | 10 |
| Kity Guedes | Portal da OBMEP | 9 |
| Josimar Silva | Portal da OBMEP | 8 |
| Marcos Paulo | Portal da OBMEP | 8 |
| Eduardo Corrêa | Portal da OBMEP | 7 |
| Vander Martins | Portal da OBMEP | 7 |
| Sandro Vinícius | Portal da OBMEP | 6 |
| Marcos Paulo / Maurício Carvalho | Portal da OBMEP | 4 |
| Priscilla Guez Rabelo Amaral | Portal da OBMEP | 4 |
| #EstudoEmCasa@ | #EstudoEmCasa@ | 3 |
| Fábio Henrique | Portal da OBMEP | 1 |
| Marcelo Hilário | Portal da OBMEP | 1 |
| Cristiano Marcell | Portal da OBMEP | 1 |

As grafias de autoria seguem os créditos das fontes, inclusive variações de acentuação. As linhas não representam uma contagem de pessoas distintas.

## Verificação local

- `npm run verify` passou com 36 testes, 69 páginas e sem diagnósticos do Astro. Os 20 testes do Python passaram. A comparação com a base preservou os 140 registros originais.
- Chromium local em 320, 390, 768 e 1440 px. Em quatro tópicos por largura, uma aula ficou visível inicialmente. Após abrir “Mais aulas” pelo teclado quando disponível, a contagem bateu com o catálogo sem rolagem horizontal. O [ensaio de navegação](../../tests/experiencia.py) conferiu o progresso, o isolamento das abas, a impressão, os filtros, os gabaritos e os downloads. As abas externas usam respostas simuladas nesse ensaio.
- Capturas de [simetria espacial](08d/simetria-espacial320.png), [progressões](08d/progressoes320.png), [variância](08d/variancia390.png) e [áreas](08d/areas1440.png). O tópico com um único material não mostra o controle de expansão.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` validaram 87 arquivos, 953.393 bytes descompactados, 60.612 compactados e 98.747 no maior arquivo. O pacote permanece dentro dos limites atuais. Sem alterações na VPS, nos PDFs, no índice de questões ou no mecanismo de distribuição.
