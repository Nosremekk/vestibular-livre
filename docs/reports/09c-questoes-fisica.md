# 09C — Banco de Ciências da Natureza e prática de Física

Base f7f6243, após o PR #20. Levantamento em 28/12/2026. As propostas de 09B.1 e 09C são independentes. A primeira complementa materiais e a segunda acrescenta questões ao mesmo catálogo.

## Inventário

Aplicação regular impressa nacional, dia 2, caderno 7 azul. Itens 91 a 135 em cada ano. Cada arquivo abaixo liga o parecer editorial à questão e ao gabarito pelo ID permanente.

| Ano | Inventário | Com Física | Classificadas em Física | Elegíveis | Anulações da área |
|---|---:|---:|---:|---:|---|
| 2022 | [45](../../research/enem/09c-2022.json) | 15 | 15 | 15 | Nenhuma |
| 2023 | [45](../../research/enem/09c-2023.json) | 17 | 16 | 16 | Nenhuma |
| 2024 | [45](../../research/enem/09c-2024.json) | 16 | 16 | 15 | 129 |
| 2025 | [45](../../research/enem/09c-2025.json) | 15 | 15 | 14 | 123 e 132 |
| 2026 | [45](../../research/enem/09c-2026.json) | 16 | 13 | 13 | Nenhuma |
| Total | 225 | 79 | 75 | 73 | 3 |

[Distribuição anual, por eixo e tópico principal](../../research/enem/09c-distribuicao.md). As categorias exclusivas somam 72 de Física, 60 de Química e 78 de Biologia. Outros 15 são interdisciplinares, sete deles com Física. Nenhum ficou sem triagem. Dos 150 itens sem tópico, 146 aguardam currículo e quatro têm correspondência ambígua. A anulação de 2025/123 está entre os que aguardam currículo. As outras duas têm classificação de Física. Nenhuma anulada recebe letra ou entra na prática.

## Fontes e decisão editorial

Os [dez documentos no catálogo](../../data/catalogo.json) são os mesmos de Matemática. As cópias oficiais locais passaram pela [reconferência](../QUESTION_CURATION.md#reconferência-de-natureza-em-09c) de SHA-256, faixa, numeração, páginas e respostas nas duas áreas. As capas e colunas dos gabaritos foram inspecionadas. A nova consulta às URLs do Inep recuperou os cinco gabaritos e as provas de 2022 e 2023 com hashes idênticos. As provas de 2024 a 2026 retornaram HTTP 503 no ambiente. Para elas usamos os PDFs do Inep preservados na pesquisa anterior e validados pelo hash cadastrado. Não há confirmação de disponibilidade atual desses três downloads.

Primeira revisão automatizada a partir das páginas renderizadas, incluindo figuras e alternativas, com apoio do texto extraído. A classificação é editorial, sujeita a revisão humana independente. Nenhuma inferência de TRI ou habilidade oficial. São 43 tópicos principais distintos, sem alteração da taxonomia.

- A 2024/92 exige combinar semirreações, apesar de envolver eletricidade. A 2025/125 precisa da equação dos gases antes da estequiometria e admite os dois rótulos. Só o vínculo curricular de Física entra na prática.
- A 2022/111 usa sazonalidade da insolação, um recorte das variações climáticas. A 2025/118 usa força por área sobre piso sólido. A 2023/108 aborda indução pelo campo variável e a 2024/99 aplica Doppler. Rever esses encaixes em eventual refinamento curricular.
- Ficaram sem tópico 2023/93 e 2026/106, sobre geração nuclear e fontes energéticas, 2026/132, sobre espalhamento luminoso, e 2026/134, sobre continuidade no escoamento. Não equiparamos fissão a interação da luz com a matéria nem vazão a pressão estática.

## Prática e preservação

O catálogo passa de 225 para 450 itens e de 220 para 293 elegíveis. A comparação estrutural com a base confirmou a preservação dos 61 tópicos, 33 objetos, 181 aulas, 225 questões, gabaritos, resoluções e quatro listas de Matemática. Os quatro PDFs anteriores não mudaram. Não houve alteração do armazenamento local.

As quatro listas novas contêm oito itens cada. Foram renderizadas e inspecionadas todas as páginas, uma folha A4 por arquivo. Cabeçalho com domínio oficial, localizadores, numeração e gabarito ao final. Os testes comparam as alternativas na ordem da lista e os destinos dos links. Mantido o modo referencial, sem autorizações integrais presumidas.

- [Mecânica](../../public/listas/fisica-mecanica.pdf)
- [Termologia e termodinâmica](../../public/listas/fisica-termologia.pdf)
- [Ondulatória e óptica](../../public/listas/fisica-ondas.pdf)
- [Eletricidade](../../public/listas/fisica-eletricidade.pdf)

## Verificações

- 27 testes Python, 42 testes do Node, Astro sem diagnósticos e 153 páginas geradas. Conferência local do pacote de 175 arquivos e 111.229 bytes compactados pelo validador do atualizador. Sem mudança de limites ou acesso à VPS.
- Também aplicamos os dados, o componente e os testes de 09B.1 em uma cópia temporária de 09C. Os testes Python, a verificação do site e o empacotamento passaram juntos, com 114.275 bytes compactados. Nenhuma distribuição publicada.
- Chromium local em [320](09c/320.png), [390](09c/390.png), [768](09c/768.png) e [1440 px](09c/1440.png). Capturas da seleção de Física. O ensaio em `tests/experiencia.py` verificou largura, links e isolamento em nova aba com destinos externos simulados, impressão, respostas dos 293 itens, filtros, teclado, persistência e os oito downloads.
- Conferência adicional de estado vazio em Pascal e navegação de circuitos para a lista com secundários. Seleção exclusiva de Física, eletrodinâmica, circuitos e 2026 retornou 95 e 112. A marcação do tópico persistiu sem alterar a outra disciplina. Não houve transbordamento nas telas de circuitos, seleção e resultado com fonte raiz a 150% e 200%.
