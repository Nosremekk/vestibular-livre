# Artes no ENEM — 18C, 18D e 18E

Base 77f72c8, após o PR 42. Os [quatro lotes de 18B](https://github.com/Nosremekk/vestibular-livre/tree/f53bd9b4fd5efeb46f3d134bf97c0956578d098e/research/enem) foram preservados byte a byte e conferidos com os esquemas da [18A](18a-artes.md). Há 396 registros, 371 URLs distintas e 461 propostas de associação. Quinze endereços de registros audiovisuais também constam entre as aulas e dez de leituras constam entre as obras.

## 18C — seleção documental

Lote | Recebidos | Novos | Reutilizados | Pendentes | Rejeitados
---|---:|---:|---:|---:|---:
[Aulas](../../research/enem/18b-candidatas-artes.json) |185|151|6|8|20
[Obras](../../research/enem/18b-obras-artes.json) |54|48|0|6|0
[Leituras](../../research/enem/18b-leituras-artes.json) |107|75|1|19|12
[Audiovisuais](../../research/enem/18b-audiovisuais-artes.json) |50|27|0|7|16
Total |396|301|7|40|48

As [decisões por associação](../../research/enem/18c-decisoes.json) registram 361 vínculos incorporados, 44 pendentes e 56 rejeitados. Um registro reaproveitado pode fornecer novos recortes. Rejeições incluem repetições entre lotes. Preservamos os [IDs de origem](../../research/enem/18c-reuso.md). Nas fichas de Retirantes e MAHKU, usamos a URL sem parâmetros após conferir a resposta. O campo http registra o código da consulta de 1º de janeiro de 2027 nas obras e leituras, com 000 para tentativa sem resposta HTTP. A resposta do servidor não atesta a acessibilidade de todo o conteúdo.

A avaliação confronta os escopos descritos com o roteiro. Priorizamos análises de exemplos e adequação ao ensino médio. Entre os [70 pareceres](../../research/enem/18c-materiais.md), 20 preveem suficiência pela combinação de explicação e aplicação. Outros 50 são parciais. Todos têm videoaula. Há 69 aulas principais, 16 alternativas, duas resoluções (design e arte conceitual) e 274 complementos de diferentes tipos. Em comparação de obras, a leitura formal serve de apoio. As duas resoluções sugeridas não comprovam confronto entre obras. Priorizar essa lacuna e a ampliação de resoluções.

As publicações do YouTube têm evidência externa. Nenhuma nova reprodução, gratuidade atual, legenda ou revisão integral foi confirmada. Os títulos de exibição podem ser editoriais. Obras, registros e leituras abrem nas fontes externas. Não incorporamos imagens, áudio, letras ou filmes. Acesso para consulta não autoriza redistribuição. Respeitar as restrições comunitárias das fichas, inclusive em usos de objetos rituais.

## 18D — prática

O [inventário dos 200 itens comuns](../../research/enem/18d-questoes.json) conserva a classificação anterior, a fundamentação e a decisão final. A [distribuição](../../research/enem/18d-distribuicao.md) discrimina 24 focos principais e dois secundários (2022/10 e 2023/37). Com os secundários marcados, Artes oferece 26 itens. A união de Português, Literatura e Artes tem 178. Os 50 itens de línguas estrangeiras seguem separados.

Na prova azul de 2025, questão 41, a alternativa B relaciona a forma animal dos bancos indígenas a uma mudança de função. A questão 18 de 2024 permanece fora de Artes. Uma imagem como suporte não basta para inferir análise estética. Gabaritos e localizadores permanecem inalterados.

## 18E — listas referenciais

O gerador Python distribui os 24 focos principais em três PDFs A4 de oito itens distintos. Consultar o caderno original para ver as obras. O gabarito encerra a página.

- [Forma, espaço e experimentação](../../public/listas/artes-forma.pdf)
- [Memória, autoria e representação](../../public/listas/artes-cultura.pdf)
- [Música, dança e práticas culturais](../../public/listas/artes-praticas.pdf)

## Preservação e validação

Indicador | Antes | Depois
---|---:|---:
Disciplinas / eixos / tópicos |11 / 173 / 882|11 / 173 / 882
Unidades documentais |381|381
Videoaulas / leituras |1631 / 117|1782 / 192
Fichas de obras / registros audiovisuais separados |0 / 0|48 / 27
Questões / elegíveis únicas |925 / 796|925 / 820
Listas |49|52
Páginas / arquivos públicos |900 / 963|900 / 966
Pacote em bytes |639975|674060

Artes conserva 14 de 14 unidades pertinentes, com 29 de 40 na união de Linguagens. Comparação estrutural com a base para currículos, materiais anteriores, questões, gabaritos e listas. Os 49 PDFs anteriores permaneceram idênticos após regeneração.

Auditorias das onze disciplinas, conferência dos cinco pares de cadernos e gabaritos de Linguagens e dos demais bancos. A suíte Python passou nos 43 testes, incluindo os quatro lotes reais. O verificador TypeScript passou nos 98 testes. O atualizador local aceitou o pacote. Os três PDFs novos foram renderizados e inspecionados.

[Capturas do Chromium](18cde/) em 320 × 640, 390 × 844, 768 × 1024 e 1440 × 900. Navegação pelo ENEM até Artes, seleção de eixo, teclado, persistência e sincronização em artes-social, expansão dos complementos, listagem e abertura da lista de forma. Conferimos largura a 100% e 200% nos recortes capturados e atributos dos links externos. A simulação de abertura em nova aba no ensaio geral não verifica os provedores. Sem teste com leitor de tela.

- [Eixos](18cde/eixos-390.png)
- [Materiais](18cde/leitura-1440.png)
- [Manifestação cultural](18cde/ritual-768.png)
- [Filtros no celular](18cde/listas-320.png)
