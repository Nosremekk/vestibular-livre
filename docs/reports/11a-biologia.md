# 11A — Auditoria curricular de Biologia do ENEM 2026

Biologia está disponível no build em `/enem/biologia/`, com acesso livre aos 119 tópicos. O [PR #26](https://github.com/Nosremekk/vestibular-livre/pull/26) foi integrado à `main` em `23fb376`, base da comparação.

## Resultado documental

A [auditoria detalhada](../../research/enem/biologia-2026.md) registra as fontes, a segmentação por frase, os critérios por grupo e as fronteiras com Física e Química. O item 3.1 do Edital nº 64 e três retificações foram consultados no MEC Normas. O servidor da matriz respondeu HTTP 503. O PDF oficial preservado passou pela verificação de SHA-256 antes da análise das páginas 8–10 e 20–21.

| Medida | Biologia |
| --- | ---: |
| Grupos documentais do anexo 3.3 | 6 |
| Unidades mapeadas / inventariadas | 71 / 71 |
| Cobertura documental | 100% |
| Eixos pedagógicos | 24 |
| Tópicos de primeiro nível / subtópicos | 98 / 21 |
| Pré-requisitos indicativos | 21 |
| Vínculos explícitos / desdobramentos editoriais | 85 / 73 |
| Associações interpretativas a habilidades | 30 |

As 158 relações de programa permitem dividir objetos amplos e tratar mais de um objeto no mesmo tópico. Por exemplo, o estudo de enzimas relaciona a bioquímica das estruturas celulares ao metabolismo. Há 62 tópicos com vínculos exclusivamente explícitos, 48 com desdobramentos e nove com ambos. Usamos 19 habilidades distintas entre as 30 da área, sem duplicar as oito competências. A cobertura documental não mede suficiência pedagógica, nem confirma aprovação humana.

## Entrega para pesquisa externa

- [Roteiro Markdown](../../research/enem/11a-topicos.md) e [JSON por tópico](../../research/enem/11a-topicos.json) com objetivo, conceitos, posição na hierarquia, pré-requisitos, localizadores, termos de pesquisa e ressalvas.
- [Formato de retorno para candidatas](../../research/enem/11a-candidatas.schema.json) e [regras de conferência](../DATA_SCHEMA.md#inventários-de-biologia). Verificar 12 possíveis reaproveitamentos antes de buscar alternativas. Não foram cadastradas aulas, leituras ou associações de materiais.
- [Inventário preliminar de questões](../../research/enem/11a-questoes.json) com 86 dos 225 itens de Natureza de 2022–2026, sendo 78 exclusivos e oito em comum com Química. Sete compartilhados já estão classificados em Química. A questão 107 de 2024 permanece pendente e a 123 de 2025 continua anulada. Não houve importação, classificação temática ou criação de listas de Biologia.

## Estado consolidado

| Indicador | Base #26 | 11A |
| --- | ---: | ---: |
| Disciplinas | 3 | 4 |
| Eixos | 50 | 74 |
| Unidades documentais | 222 | 293 |
| Tópicos, incluindo filhos | 236 | 355 |
| Videoaulas únicas | 487 | 487 |
| Leituras | 30 | 30 |
| Questões catalogadas | 450 | 450 |
| Questões únicas para prática | 361 | 361 |
| Listas referenciais predefinidas | 12 | 12 |
| Páginas estáticas | 246 | 366 |
| Arquivos públicos | 272 | 392 |
| Soma dos arquivos em bytes | 3.196.615 | 4.377.982 |
| Pacote local compactado em bytes | 173.787 | 221.584 |

A comparação estrutural com o catálogo de `23fb376` confirmou o mesmo conjunto de coleções e a igualdade de todos os registros anteriores, inclusive ordem, IDs, gabaritos, capítulos e estados de revisão. Somente `disciplinas`, `eixos`, `objetos`, `topicos` e `cobertura` receberam acréscimos. Não houve mudanças nos componentes, estilos, persistência, filtros, permissões de reprodução, dependências ou distribuição.

## Verificações locais

- Os quatro scripts em `scripts/audit/` conferiram 33 unidades de Matemática, 87 de Física, 102 de Química e 71 de Biologia. A [conferência de Biologia](../../scripts/audit/enem_biologia.py) trata a quebra da frase 6-4 entre páginas.
- `npm run verify` passou com 53 testes TypeScript, verificação do Astro, validação referencial, unicidade, ciclos e build. Os testes comparam o roteiro ao currículo e preservam os filtros interdisciplinares sem duplicação.
- `python -m scripts.lists.generate --predefinidas` regenerou os 12 PDFs sem diferenças no Git. `python -m unittest discover -s tests -p 'test_*.py' -v` passou com 34 testes.
- Os 119 HTMLs de tópicos contêm nome, localizadores e estados sem materiais e sem exercícios. No Chromium local, [o ensaio de navegação](../../tests/experiencia.py) percorreu as páginas, verificou atributos dos links e testou teclado, listas, impressão, gabaritos, progresso e downloads. Os destinos externos foram simulados para conferir a abertura em nova aba e o isolamento da origem.
- Nas quatro larguras abaixo, foi possível expandir e recolher grupos, marcar um tópico, recarregar a página, abrir a fonte e desmarcar o tópico sem perder o progresso das outras disciplinas. Não se observou rolagem horizontal nos fluxos de Biologia com texto a 100% e 200%. A verificação de teclado e largura não equivale a uma auditoria completa de acessibilidade.
- `npm run pacote -- --distribuir` e `python -m deploy.conferir` passaram com os limites atuais, incluindo 1.024 arquivos e 8 MiB compactados. A medição é local e pode variar com a ferramenta de compactação. Assinatura e distribuição reais dependem da integração à main. Nenhuma publicação manual, implantação ou alteração na VPS.

## Capturas do build local

| Largura | ENEM | Biologia | Fotossíntese |
| ---: | --- | --- | --- |
| 320 px | [Disciplinas](11a/enem-320.png) | [Eixos](11a/eixos-320.png) | [Fonte](11a/fonte-320.png) |
| 390 px | [Disciplinas](11a/enem-390.png) | [Eixos](11a/eixos-390.png) | [Fonte](11a/fonte-390.png) |
| 768 px | [Disciplinas](11a/enem-768.png) | [Eixos](11a/eixos-768.png) | [Fonte](11a/fonte-768.png) |
| 1440 px | [Disciplinas](11a/enem-1440.png) | [Eixos](11a/eixos-1440.png) | [Fonte](11a/fonte-1440.png) |
