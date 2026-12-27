# 08A a 08C — Experiência de uso e navegação

## 08A — Diagnóstico antes das alterações

A base da revisão é `d47e85f` da main, com o PR #12 integrado. O primeiro ensaio usou o [site em produção](https://vestibular.nosreme.cloud) em Chromium, com perfis temporários. A inspeção foi técnica, sem estudo com estudantes. As imagens registram a página inteira. As alturas abaixo delimitam a primeira tela.

| Janela em pixels | Borda inferior de “Gerar lista” desde o topo | Captura em produção |
| --- | ---: | --- |
| 320 × 640 | 1.008 px | [Listas](08/antes-listas-320.png) |
| 390 × 844 | 1.008 px | [Listas](08/antes-listas-390.png) |
| 768 × 1.024 | 765 px | [Listas](08/antes-listas-768.png) |
| 1.440 × 900 | 832 px | [Listas](08/antes-listas-1440.png) |

- O formulário mostra 13 campos e botões ao abrir a página, contando `input`, `select` e `button` visíveis. Os anos precedem o assunto e ocupam duas linhas no celular. Quantidade, ordem e gabarito usam uma linha cada. A ação principal e a contagem ficam fora da primeira tela nas duas menores larguras.
- Os títulos das listas prontas usam o mesmo tamanho e peso de “Listas prontas”. A hierarquia entre seção e ações fica pouco distinta. O ícone sugere download, mas os quatro links dizem apenas “PDF” e não têm o atributo `download`.
- [Áreas de figuras planas](08/antes-topico-390.png) repete três vezes a autoria. No catálogo há 27 tópicos com mais de um material e autoria idêntica em toda a seleção. Os títulos, a ordem e as autorias de conjuntos mistos precisam ser preservados.
- A abertura de uma aula da OBMEP devolveu HTTP 200 na própria aba. A fonte curricular, os documentos oficiais e os links de prova e resposta no [resultado](08/antes-resultado-390.png) também substituem a página. Uma lista personalizada fica na memória da página, o que torna arriscado sair dela para consultar o enunciado. As setas de saída estão presentes em apenas parte desses links.

Nas quatro larguras foram exercitados o início, os quatro vestibulares, os estados de preparação, os 14 eixos e 61 controles de Matemática, a abertura por teclado de um eixo, a marcação, a recarga, o retorno à disciplina e a desmarcação. O atalho de exercícios de Áreas selecionou o tópico e os vínculos secundários. Foram conferidos os filtros, o retorno à montagem, as quatro listas prontas e a impressão de três referências com gabarito ao final. Os quatro PDFs próprios responderam HTTP 200 e foram lidos com o pypdf. Não se observou rolagem horizontal nas telas testadas. Não houve avaliação audiovisual nem alteração de materiais.
