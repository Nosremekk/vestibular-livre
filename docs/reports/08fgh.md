# 08F–08H — Listas e banco de Matemática

Revisão de 28/12/2026 a partir de 65e7106, após integração dos PRs 15 e 16.

## 08F — Demonstrações

[Uma questão em duas páginas](ensaio-1-integral.pdf) · [Duas origens simuladas em três páginas](ensaio-2-integral.pdf)

![Páginas A4 renderizadas com Poppler, na ordem dos dois exemplos](08f-paginas.png)

As demonstrações usam desenhos e dados próprios fora do catálogo, duas colunas de origem e duas páginas por item. As cinco páginas renderizadas foram examinadas visualmente. A expressão quadrática, tabela, quadrado, pontos do gráfico e opções estão inteiros. O gabarito aparece na última página, com B no primeiro arquivo e B, C no segundo. Não se usou fotografia de terceiros. O teste de imagem usa desenho rasterizado pelo mesmo caminho de recorte.

Foram gerados localmente 14 PDFs por eixo e 42 por tópico principal com itens elegíveis. Os lotes temáticos não foram publicados. Os quatro PDFs públicos originais foram regenerados por referência. Não há aprovação para distribuir itens reais integrais. A área de [aprovações](../../data/integrais.json) está vazia. Ver [comandos, direitos e capacidade](../LIST_GENERATION.md).

## 08G — Pedido de revisão independente

Para cada item abaixo, resolver primeiro pelo caderno 7 azul regular, sem consultar o rascunho. Comparar em seguida com a chave oficial e com a resolução no [catálogo](../../data/catalogo.json). Registrar método, cálculo, hipóteses, resposta, eventuais divergências e referência do parecer matemático antes de solicitar aprovação editorial separada. A fonte por ano, página e gabarito consta no [índice](../../research/enem/questoes.md).

| Eixo | Ano | Questão | Página | Chave | Ponto de controle |
| --- | --- | --- | --- | --- | --- |
| Aritmética | 2025 | 146 | 19 | B | Centésimos de segundo |
| Razão e proporcionalidade | 2026 | 149 | 19 | A | Unidade da taxa média |
| Matemática financeira | 2024 | 143 | 18 | D | A resposta usa margem sobre vendas. Sobre custo, o resultado seria diferente. |
| Sequências e progressões | 2024 | 142 | 18 | A | Dezenove duplicações |
| Análise combinatória | 2022 | 142 | 19 | B | Conjunto vazio de opcionais e arredondamento para cima |
| Geometria plana | 2024 | 145 | 18 | D | Diferença entre áreas |
| Geometria espacial | 2026 | 150 | 19 | A | Exclusão das duas faces coladas |
| Grandezas e medidas | 2025 | 148 | 20 | C | Conversão das cinco escalas |
| Trigonometria | 2025 | 160 | 24 | E | Distância entre assíntotas e sinal do deslocamento |
| Estatística | 2026 | 169 | 25 | B | Médias iguais e dispersão máxima |
| Probabilidade | 2026 | 148 | 19 | B | Percentual condicional e grupos disjuntos |
| Funções | 2025 | 145 | 19 | D | Decrescimento sem supor taxa constante |
| Álgebra | 2026 | 152 | 20 | D | Preços unitários e total dos dois sabores |
| Geometria analítica | 2026 | 151 | 19 | B | Escolha da normal orientada para dentro do quadrado |

As 14 soluções geradas com assistência de IA coincidem com a chave, sem revisão independente concluída. Com os dois rascunhos anteriores, há 16 geradas e zero aprovadas. Nenhuma foi incorporada às listas públicas.

## 08H — Reconferência documental

Foram usados os dez PDFs de pesquisa locais do Inep, sem nova busca por retificações posteriores. Para cada ano de 2022 a 2026 foi executado o comando abaixo, substituindo ANO e os caminhos pelos correspondentes no índice. Os hashes de prova e gabarito coincidiram. A extração concordou nos números, páginas iniciais, páginas dos gabaritos, situações e alternativas.

```sh
python scripts/audit/questoes_enem.py ANO PROVA.pdf GABARITO.pdf --conferir data/catalogo.json
```

| Ano | Itens | Anulada em Matemática | Elegíveis |
| --- | ---: | --- | ---: |
| 2022 | 45 | 157 | 44 |
| 2023 | 45 | 164 | 44 |
| 2024 | 45 | Nenhuma | 45 |
| 2025 | 45 | 174 | 43 |
| 2026 | 45 | 159 | 44 |

A conferência das 225 identidades não encontrou colisões nem duplicidade de posição dentro do caderno. Há 221 respostas válidas, 224 classificações e 220 itens de prática. Não se verificou equivalência semântica entre provas distintas. A triagem temática agrupou os registros por assunto principal e examinou a operação indicada nas justificativas. A releitura visual foi dirigida à amostra, à pendência e às nove ambiguidades, sem nova resolução integral dos 225 itens.

- **2025, 151, página 21.** Os campos dão 2, 08, 109 e 0, formando 2081090, alternativa D. O zero inicial do setor é significativo. Concatenar campos de largura fixa não requer contar possibilidades nem operar numericamente. Manter pendente sem mudar o ID.
- **2022, 157, 168 e 176.** Na anulada a comissão é afim por trechos. Na 168 os giros relativos sustentam ângulos. Na 176 a comparação de percursos em coordenadas admite reflexão ou distâncias, preservando relações métricas como apoio.
- **2023, 140, 164 e 174.** A 140 pondera frequências e também exige mediana e moda. Na anulada 164, imunização não mede diretamente exposição. Na 174 o par fila e posição corresponde a localização por duas referências, por analogia editorial.
- **2025, 161.** Inverter o percurso na malha sustenta plano cartesiano, sem pressupor eixos numéricos impressos.
- **2026, 159 e 172.** Na anulada 159, total pela média e ordenação pela mediana são operações distintas. Na 172 a projeção requer reconstruir a pilha tridimensional. Manter figuras espaciais. Não se infere causa oficial de anulação.

### Viabilidade de 2009 a 2021

A expansão é viável por lotes após localizar cada par oficial e conferir retificações. São até 13 edições anuais, sem estimativa fechada de itens. Testar primeiro um exemplar de cada padrão de diagramação. Identificar dia, faixa numérica, cor e modalidade pela capa, inclusive nos anos anteriores à mudança de calendário de 2017. Distinguir aplicações extras, provas digitais e versões canceladas. Separar adaptadores para PDFs sem camada textual, conferir visualmente os localizadores e cruzar cada chave antes de admitir IDs. Não houve importação ou validação documental dessas edições.

## Verificações locais

23 testes Python e 37 testes Node passaram. A verificação Astro concluiu o build de 69 páginas. A conferência de distribuição aceitou 87 arquivos públicos. O SHA-256 do pacote permaneceu igual ao da rodada anterior. A assinatura e o atualizador foram preservados. Não houve implantação.
