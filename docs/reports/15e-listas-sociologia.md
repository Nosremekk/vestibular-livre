# 15E — Listas de Sociologia

Os cinco PDFs reúnem 40 questões diferentes, oito por lista. Nenhuma delas aparecia nas 31 listas anteriores. O número do caderno e a página levam à fonte original. O gabarito oficial acompanha a ordem da lista, ao final. Não há reprodução de textos ou figuras das provas.

| Lista em PDF | O que comparar |
|---|---|
| [Cultura, mídia e pertencimento](../../public/listas/sociologia-cultura.pdf) | Recepção de bens culturais, hierarquias de gosto, práticas religiosas e modos de representar outros povos. |
| [Trabalho, tecnologia e organização coletiva](../../public/listas/sociologia-trabalho.pdf) | Mediação de relações por tecnologia, transformação das tarefas, autoridade no trabalho e organização operária. |
| [Desigualdades, gênero e relações raciais](../../public/listas/sociologia-desigualdades.pdf) | Privações materiais, distinções de posição, violência e discriminação. |
| [Cidadania, representação e poder](../../public/listas/sociologia-participacao.pdf) | Participação nas decisões, reconhecimento público, inclusão e administração do Estado. |
| [Território, recursos e mobilização social](../../public/listas/sociologia-territorio.pdf) | Participação comunitária nas disputas por terra, moradia, controle de conhecimentos e gestão dos recursos. |

## Verificação editorial e técnica

Na primeira renderização, algumas referências exibiam apenas o assunto da disciplina principal. A lista agora declara a disciplina em que a questão será estudada. O gerador e o navegador mostram o primeiro tópico que atende ao recorte. O validador rejeita uma lista com questão fora da disciplina declarada. Não há substituição do vínculo principal global. Consulte a [distribuição](../../research/enem/15d-distribuicao.md).

Depois de gerar com `python -m scripts.lists.generate --predefinidas`, renderizamos as cinco páginas em Poppler. As cinco folhas A4 exibem título, domínio, numeração, assunto, página, oito respostas e rodapé sem corte observado. Em 2026/50 o link aponta à primeira das duas páginas, para incluir a fonte comum. Os testes em Python comparam sequência, alternativas, URLs da prova e da chave, limites dos links e posição do gabarito. A impressão física e a disponibilidade remota atual dos PDFs do Inep não foram verificadas.
