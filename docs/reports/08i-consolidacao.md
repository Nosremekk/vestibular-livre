# 08I — Consolidação de Matemática

Em 28/12/2026, a base examinada foi [979addd](https://github.com/Nosremekk/vestibular-livre/commit/979addd4b69e999b42d7953ec224e06fb6034412), integração do [PR 17](https://github.com/Nosremekk/vestibular-livre/pull/17) à main. Os 16 resultados coincidem com os gabaritos. Não há aprovação humana ou editorial.

## Segunda avaliação automatizada

Nesta rodada foram localizados os IDs e renderizadas as dez páginas pertinentes dos originais regulares do Inep, segundo dia, caderno azul 7. As respostas foram recalculadas e registradas localmente antes de reabrir os textos das soluções e conferir os gabaritos. A sessão já continha o histórico da produção dos rascunhos. A verificação usa cálculos novos, mas não foi cega nem equivale a outro avaliador humano. Não se atribuiu parecer humano ao sistema.

O extrator executado com `--conferir data/catalogo.json` para os cinco pares de documentos locais de 2022–2026 confirmou hashes, localizadores, respostas e anulações. A coluna final compara com o texto anterior e registra ajustes efetuados. As letras na coluna central foram obtidas na segunda avaliação e coincidem com a chave oficial.

| [Ano](../../research/enem/questoes.md) / questão / página | Conferência matemática e letra | Comparação e decisão |
| --- | --- | --- |
| 2026 / 140 / 17 | 44, 44, 48, 52, 56, 62. Média central 50. C | Cálculo correto. Explicitei a ordenação e registrei a resposta estruturada. |
| 2026 / 144 / 18 | 91 quartos de polegada equivalem a 22,75. B | A soma do inteiro com a fração está correta. Completei a resposta estruturada. |
| 2026 / 148 / 19 | Em cada cem pessoas, o modelo dá 18 AB+ e 8 O negativo. Soma 26%. B | Correto. Usa a proporção Rh dentro de cada grupo, sem precisar supor independência. Mantido. |
| 2026 / 149 / 19 | Mb/s significa volume dividido por tempo. A | A unidade determina a ordem da razão. Mantido. |
| 2026 / 150 / 19 | Dez arestas implicam base pentagonal. Sobram duas séries de cinco faces laterais e uma base. A | Equivale a retirar duas faces da soma. Mantido. |
| 2026 / 151 / 19 | B geométrico em (3,1) e D em (5,7) dão centro (4,4) e raio ao quadrado 40/4. Alternativa B | Correto. Acrescentei a prova do raio mínimo pela diagonal e a expansão até a alternativa. |
| 2026 / 152 / 20 | Os preços 30 e 40 satisfazem ambas as vendas. Restam 400 para dez pizzas, total 14. D | Eliminação correta. Vinculei cada variável ao sabor. |
| 2026 / 169 / 25 | Média zero. Variâncias ponderadas 0, 1, 0,5, 0,3 e 0,675. B | O argumento pelo máximo é válido. Explicitei a ponderação e o vínculo com o critério de popularidade. |
| 2025 / 145 / 19 | A frequência cai de t1 a t2 e se estabiliza. D | Não há proporcionalidade linear necessária. Identifiquei a grandeza no texto. |
| 2025 / 146 / 19 | 1.000 menos 958 centésimos resulta em 0,42 s. B | Casas decimais corretas. Mantido. |
| 2025 / 148 / 20 | Em metros, 9, 15, 30, 21 e 20. Máximo no terceiro. C | O cálculo original em centímetros é equivalente. Mantido. |
| 2025 / 160 / 24 | Distância entre polos 2π. Ramo crescente, fator 1/2 e centro (2,5, 30). E | Explicitei os polos e uma escolha de fase. A periodicidade permite fases equivalentes. |
| 2024 / 142 / 18 | Partindo de três, 19 duplicações dão 1.572.864. A | Expoente correto. Acrescentei o valor numérico. |
| 2024 / 143 / 18 | Receita 500 × 130 − 450 × 65 = 35.750. Lucro adicional 15.600. Margem de 60% sobre vendas dá R$ 52 por pessoa. D | Ambiguidade real na base do lucro. Sobre custo, o gasto seria R$ 83,20, ausente das opções. Explicitei ambas as leituras. Prioridade para revisão humana. |
| 2024 / 145 / 18 | Decomposição da diferença em 5 × 75 + 105 × 7 = 1.110 m². D | Confirma a subtração das áreas. Mantido. |
| 2022 / 142 / 19 | 1 + 3 + 3 + 1 conjuntos de opcionais. Teto de 1.000/112 igual a nove. B | Correto, incluindo nenhum opcional. Mantido. |

**Próximo controle.** Um revisor humano deve usar o [índice dos originais](../../research/enem/questoes.md) antes de consultar esta tabela. Resolver, verificar pressupostos, registrar parecer próprio e só então marcar revisada. O mantenedor deve conferir clareza, direitos, símbolos no PDF e registrar aprovação editorial separada conforme o [contrato](../DATA_SCHEMA.md). Os 16 textos permanecem em estado gerada. Não há comentários publicados para estudantes.

## PDFs e direitos

Inspeção das cinco páginas dos [dois exemplos próprios](08fgh.md) por nova renderização Poppler e leitura com pypdf. Formato A4, cabeçalho e domínio corretos, rodapé numerado, margens sem cortes visíveis. Os eixos e os pontos discretos representam os quadrados de 0 a 4. A tabela, a fórmula e os desenhos levam a 9 e 16 cm², com as três opções preservadas. O gabarito aparece uma única vez no final, B no primeiro e B, C no segundo. A segunda questão atravessa páginas, sem perder a referência. Há espaço livre na primeira página e repetição do crédito por região. As regiões rasterizadas não oferecem por si mesmas uma versão acessível por leitor de tela.

As origens A e B são simuladas. O seletor admite exames combinados nos testes, sem comprovação com dois vestibulares reais. Não se testaram fotografias de terceiros nem impressão física. O novo teste protege dimensões, número de imagens, identificação e gabarito final.

A [auditoria jurídica](08e-direitos.md) continua sem autorização integral individual. A validade bloqueia pacotes futuros, sem retirar um arquivo em circulação. O [procedimento de retirada](../DEPLOYMENT.md#retirada-por-expiração-ou-revogação) cobre contenção, restauração, Releases e cópias. Nenhum arquivo foi removido ou publicado em produção nesta rodada.

## Produção

A [execução da main](https://github.com/Nosremekk/vestibular-livre/actions/runs/52196338406) concluiu verificação e publicação. A [pré-release 54](https://github.com/Nosremekk/vestibular-livre/releases/tag/site-979addd4b69e999b42d7953ec224e06fb6034412) teve a assinatura do manifesto validada por Cosign 3.1.7 com identidade do workflow verify.yml da main, emissor OIDC do GitHub Actions, evento push e SHA completo. SHA-256 do pacote de 60.612 bytes conferido em relação ao manifesto.

Os 87 arquivos baixados de [produção](https://vestibular.nosreme.cloud/) coincidiram byte a byte com o pacote. A [versão anterior](https://github.com/Nosremekk/vestibular-livre/releases/tag/site-65e710681837424a08121652e943c33166ce9322) tem o mesmo hash `1b68024a60d948240d195971e0cba7717a72f078e5b29cc290ae0e435bacdea8`. Confirma-se a distribuição automática e a equivalência do conteúdo servido. A confirmação do commit ativo exige evidência do link na VPS ou do journal. Não houve acesso ao timer nem alteração do servidor.

![Produção em larguras de 320, 390 e 1440 pixels](08i-producao.png)

Em Chromium com perfis temporários, nas larguras de 320, 390, 768 e 1440 pixels, passaram os percursos pela inicial, estados em preparação, ENEM, disciplina, tópico e listas. Conferidos 61 controles e 14 grupos, sem excesso horizontal nas telas testadas. Marcação por espaço, recarga, indicador na disciplina e desmarcação funcionaram. A lista contextual de áreas conservou o tópico e os secundários. O formulário geral partiu de 220 itens. Ao excluir um ano e pedir três, foram exibidas três questões e três respostas. Retorno preservou quantidade e foco. A impressão pelo Chromium incluiu gabarito final. As quatro predefinidas abriram com oito itens cada e os quatro PDFs responderam 200 com gabarito. Um download efetivo de geometria plana foi conferido.

Em 320 pixels, Enter abriu Mais aulas com três indicações extras. A principal e uma adicional abriram abas distintas da OBMEP com opener nulo. Foram verificados rótulos dos campos visíveis e navegação por teclado nos percursos descritos. Não houve certificação WCAG, teste com leitor de tela ou reprodução audiovisual. Permanecem 181 indicações, 54 pareceres de suficiência prevista e sete parciais, sem revisão integral confirmada.

## Expansão e qualidade

24 testes Python e 37 Node aprovados, Astro sem erros, 69 páginas e pacote validado pelo verificador local. A arquitetura é reutilizável no recorte atual. Antes de expandir, separar o agrupamento de eixos por disciplina e parametrizar o extrator. Recomenda-se Física como próximo piloto pela possibilidade de validar unidades, gráficos e fórmulas sem introduzir respostas discursivas. Seguir o [procedimento de expansão](../EXPANSION.md). Nenhuma disciplina nova ou edição de 2009–2021 foi cadastrada.
