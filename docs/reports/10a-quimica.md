# 10A — Currículo de Química do ENEM

Em 28/12/2026, confirmamos o [PR #23](https://github.com/Nosremekk/vestibular-livre/pull/23) integrado à main em `15401d9`. Química está disponível no build em `/enem/quimica/`, com progresso individual e fontes por tópico.

## Entregas para revisão

- [Auditoria documental, decisões pedagógicas e relações interdisciplinares](../../research/enem/quimica-2026.md)
- [Roteiro para pesquisar aulas por tópico](../../research/enem/10a-topicos.md) e [inventário portátil JSON](../../research/enem/10a-topicos.json)
- [Conferência da seção 3.2](../../scripts/audit/enem_quimica.py)

O índice do Inep e o MEC Normas sustentam o ENEM regular de 2026. As três retificações consultadas preservam o item 3.1 do edital nº 64. A matriz retornou HTTP 503. A cópia local do PDF oficial coincide com o SHA-256 cadastrado. Não foi possível conferir eventuais diferenças no arquivo remoto.

| Recorte de Química | Resultado |
| --- | ---: |
| Grupos oficiais | 10 |
| Unidades documentais inventariadas / mapeadas | 102 / 102 |
| Cobertura documental do anexo 3.2 | 100% |
| Eixos pedagógicos | 19 |
| Tópicos principais / subtópicos | 72 / 20 |
| Total de páginas de tópicos | 92 |
| Pré-requisitos orientativos | 40 |
| Vínculos explícitos / desdobramentos editoriais | 88 / 30 |
| Competências / habilidades compartilhadas de Natureza | 8 / 30 |
| Vínculos interpretativos / habilidades distintas utilizadas | 25 / 10 |

As 102 unidades seguem a pontuação da matriz, sem numeração individual do Inep. O percentual mede o mapeamento documental. Ainda não há indicação de aula ou exercício de Química. A revisão pedagógica independente permanece aberta.

## Integridade e continuidade

A comparação registro a registro com a base confirmou a preservação dos 144 tópicos anteriores, 31 eixos, 120 objetos, 162 vínculos, 356 vídeos com seus capítulos, dez leituras, 450 questões com gabaritos e resoluções, oito listas e todos os documentos e descritores. O catálogo agora tem 236 tópicos em 50 eixos. A prática segue com 220 questões de Matemática e 74 de Física.

Dos 225 itens compartilhados de Natureza, 75 envolvem Química na triagem. Os itens 93 de 2023 e 106 de 2026 têm referências possíveis no estudo de fontes de energia. O item 134 de 2026 segue com a lacuna de escoamento. Nenhum item foi importado ou reclassificado. A próxima pesquisa deve comparar o escopo dos tópicos com as evidências de cada publicação antes de sugerir vínculos.

## Testes e distribuição

- Os três scripts de auditoria conferiram 33, 87 e 102 unidades de Matemática, Física e Química no mesmo PDF. Não houve duplicação de descritores. O roteiro reproduz IDs, requisitos, ordem de navegação, grupos e objetos do catálogo.
- `npm run verify` passou com 48 testes, validação do catálogo, verificação de tipos e build de 246 páginas. Os 30 testes Python passaram. As oito listas referenciais foram regeneradas sem alterações.
- Chromium local nas quatro larguras abaixo. Testamos teclado, eixos, fontes, foco, estados vazios, marcação e desmarcação independentes nas três disciplinas após recarga. Conferimos a largura com texto a 200% no ENEM, na disciplina com grupos abertos e em Fissão e fusão nuclear. Conferimos os títulos, localizadores e estados sem aulas e questões nos 92 HTMLs. Também passaram filtros, gabaritos, impressão e oito downloads em `tests/experiencia.py`. Destinos externos simulados para verificar a nova aba e o isolamento. Sem auditoria WCAG completa.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` validaram o pacote local com **153.056 bytes** compactados e 268 arquivos públicos. Maior arquivo de 141.684 bytes. Sem alteração de dependências, limites, direitos, assinatura ou atualizador. O PR verifica o pacote sem publicar. A assinatura e instalação reais dependem de integração posterior. Não houve acesso à VPS.

## Capturas do build local

| Largura | ENEM | Química | Fissão e fusão nuclear |
| ---: | --- | --- | --- |
| 320 px | [Disciplinas](10a/enem-320.png) | [Eixos](10a/eixos-320.png) | [Fonte](10a/fonte-320.png) |
| 390 px | [Disciplinas](10a/enem-390.png) | [Eixos](10a/eixos-390.png) | [Fonte](10a/fonte-390.png) |
| 768 px | [Disciplinas](10a/enem-768.png) | [Eixos](10a/eixos-768.png) | [Fonte](10a/fonte-768.png) |
| 1440 px | [Disciplinas](10a/enem-1440.png) | [Eixos](10a/eixos-1440.png) | [Fonte](10a/fonte-1440.png) |
