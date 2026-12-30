# 13E — Listas de Geografia

Cada lista traz oito referências a itens válidos com principal de Geografia. São 40 IDs distintos entre as cinco. A ordem é pedagógica, sem atribuição de dificuldade. A [distribuição](../../research/enem/13d-distribuicao.md) inclui os itens adicionais para listas personalizadas.

PDF | Critério de seleção
---|---
[Mapas, imagens e geotecnologias](../../public/listas/geografia-mapas.pdf) | Da simbologia e escala à leitura de padrões geológicos, atmosféricos e estratégicos. Quatro aplicações de mapas temáticos complementam os quatro itens centrados em cartografia e imagens.
[Relevo, clima, solos e águas](../../public/listas/geografia-fisica.pdf) | Dinâmica interna, alteração das rochas, formação e manejo de solos, chuvas, escoamento e costa.
[População, cidades e território](../../public/listas/geografia-populacao.pdf) | Fecundidade e deslocamentos, ocupação urbana, desigualdade, vínculos afetivos e temperatura local.
[Produção, comércio e geopolítica](../../public/listas/geografia-economia.pdf) | Redes produtivas, circulação, tarifas, integração, poder de decisão e rotas estratégicas.
[Recursos naturais, energia e ambiente](../../public/listas/geografia-ambiente.pdf) | Manejo, clima, disponibilidade de energia, insumos e resíduos ao longo da vida útil das tecnologias.

## Reprodução e conferência

Executar `python -m scripts.lists.generate --predefinidas` no ambiente do [gerador](../LIST_GENERATION.md). Os 22 arquivos anteriores foram reproduzidos sem diferenças. Cada novo PDF ocupa uma página A4 com 16 links, oito para as páginas de prova e oito para os gabaritos oficiais. A renderização das cinco páginas foi inspecionada. Cabeçalho, endereço, identificação, paginação e gabarito final estão legíveis, sem cortes. O teste `test_publicacoes` compara textos, ordem, respostas e destinos com a seleção. Os arquivos permanecem referenciais, sem reprodução de enunciados, mapas ou alternativas.
