# Geração de listas de exercícios

## Uso no site

Abra `/listas/` ou siga o link em **Exercícios** na página de um tópico. O atalho seleciona o vestibular e o tópico, inclui vínculos secundários e ajusta a quantidade para o total disponível. A página geral começa com todos os anos, apenas tópicos principais e até dez itens. Escolha **Temas** para filtrar por eixo ou **Tópicos** para restringir o recorte. **Mais filtros** reúne anos, inclusão de tópicos secundários, quantidade, ordem e gabarito. Marque anos consecutivos para um intervalo ou combine anos avulsos. **Limpar filtros** aparece quando a seleção difere do padrão.

Combine Matemática, Física, Química, Biologia, História, Geografia, Filosofia e Sociologia marcando as disciplinas desejadas. Para incluir em Sociologia os itens compartilhados com História, Geografia e Filosofia, em Filosofia ou Geografia os itens com tema principal de História, em Biologia os de Química ou em Química os de Física, marque **Incluir tópicos secundários**. Eixo, tópico e disciplina precisam corresponder ao mesmo vínculo. Um item com vários vínculos selecionados entra uma só vez. A triagem de Natureza e Humanas não habilita disciplinas sem tópicos classificados.

Nos [cinco PDFs de Sociologia](reports/15e-listas-sociologia.md), o campo opcional `listas[].disciplina` orienta a escolha do assunto no PDF e na visualização. Para as listas personalizadas, vale o primeiro tópico do item compatível com os filtros ativos de disciplina, eixo e tópico. Assim, 2026/50 pode exibir o recorte de etnocentrismo em Sociologia e o de fontes em História. O assunto principal prevalece quando ambos atendem ao filtro.

Confira o total antes de gerar. **Voltar às listas** preserva os filtros durante a consulta. A geração não modifica o progresso. Escolha **Sem gabarito** para excluir as respostas inclusive da impressão. Se solicitar gabarito, ele aparece ao final da impressão mesmo recolhido na tela. A paginação e os rodapés do navegador dependem do suporte a CSS de impressão. Use A4 e desative os cabeçalhos automáticos do navegador se duplicarem informações.

Nas listas prontas, o título abre a seleção na página. **Baixar PDF** salva o arquivo referencial com gabarito. Provas e gabaritos oficiais abrem em outra aba para manter a lista disponível. Sem JavaScript, os PDFs e os links para provas e gabaritos continuam disponíveis. Em 2026, as questões 46 a 50 de Humanas abrem no texto comum da página 20, com os comandos na 21. As referências incluem caderno, número original e página física para leitores que ignoram `#page=`. É preciso acessar os documentos oficiais para ler os enunciados.

## Instalação local

Execute na raiz do repositório com Node.js 24 e npm conforme o [README](../README.md). A CLI Python chama o Node localmente para reutilizar o seletor TypeScript e o validador Zod. Não inicia Astro nem requer uma compilação do site. Após instalar as dependências, a geração é local e dispensa serviços externos.

```sh
npm ci
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r scripts/lists/requirements.txt
python -m scripts.lists.generate --help
```

O ambiente testado usa Python 3.12. As versões ficam fixadas nos arquivos de requisitos. As licenças abaixo foram consultadas nas distribuições dos pacotes.

| Dependência | Função | Licença |
| --- | --- | --- |
| ReportLab 4.4.9 | Composição, links, tabelas e paginação | BSD de três cláusulas |
| Pillow 13.0.0 | Recortes PNG em memória e suporte de imagem do ReportLab | MIT-CMU |
| charset-normalizer 3.5.2 | Dependência do ReportLab | MIT |
| Poppler, utilitário pdftoppm | Renderização local para o modo integral e seus testes | GPL, com componentes sob outras licenças |
| pypdf 7.4.2 | Leitura independente dos PDFs nos testes | BSD de três cláusulas |

Instale o Poppler da distribuição para os testes e os recortes. No Debian ou Ubuntu, use `sudo apt-get install poppler-utils`. Confira `pdftoppm -v` e a configuração de fontes se houver avisos de renderização. O projeto não distribui os executáveis. A geração por referência dispensa o Poppler.

## Comandos

```sh
python -m scripts.lists.generate --predefinidas
python -m scripts.lists.generate --lista quimica-organica --saida output/lists/organica.pdf
python -m scripts.lists.generate --lista geometria-plana --saida output/lists/geometria.pdf
python -m scripts.lists.generate --vestibulares enem --disciplinas matematica \
  --eixos matematica-probabilidade matematica-estatistica --anos 2022 2024-2026 --quantidade 12 \
  --ordem aleatoria --secundarios --gabarito simples --saida output/lists/dados.pdf
python -m scripts.lists.generate --topicos areas proporcoes --ordem cronologica \
  --modo integral --gabarito comentado --saida output/lists/revisao.pdf
```

- `--predefinidas` gera os PDFs públicos de referência com gabarito simples em `public/listas/`. Para ensaiar, use `--saida` com outro diretório. `--lista` escolhe uma sequência pelo ID. As duas opções usam a ordem editorial do catálogo e excluem filtros adicionais.
- A seleção personalizada aceita vários valores separados por espaços. Use IDs de vestibulares, disciplinas e tópicos e IDs de eixo. Nomes legados só são aceitos quando inequívocos entre as opções elegíveis selecionadas. Sem quantidade, a CLI inclui todos os resultados. Sem caminho, grava `output/lists/lista.pdf`. Evite reutilizar o caminho de um arquivo que deseja preservar.
- O relatório local `*.revisao.json` associa número sequencial, ID, modo efetivo e motivo da referência. Fica ao lado do PDF ou em `output/revisao/` para o lote público. Os relatórios e os arquivos locais de pesquisa ficam fora do Git.

## Seleção compartilhada

O [contrato](DATA_SCHEMA.md) exige uma resposta oficial por questão válida. O build e a CLI filtram anulações e pendências antes de oferecer vestibulares e disciplinas. O índice histórico é preservado. `src/lib/listas.ts` percorre uma vez as questões elegíveis, combinando alternativas dentro de cada filtro e exigindo todos os filtros aplicáveis. Eixo, disciplina e tópico precisam coincidir no mesmo vínculo. Por padrão vale apenas o principal. Com secundários, basta um vínculo compatível. O assunto exibido continua sendo o principal.

Sem eixos ou tópicos marcados, todos participam. Desmarcar todos os vestibulares, disciplinas ou anos na página zera a seleção. Filtros incompatíveis não geram lista. A ordem cronológica crescente desempata por vestibular, número original e ID. O sorteio embaralha sem reposição antes de limitar a quantidade. O limite nunca repete questões para completar o pedido. O resumo registra os exames e anos efetivamente representados.

`scripts/lists/select.ts` recebe os filtros em JSON pela entrada padrão e devolve listas ordenadas com fontes e respostas já associadas por ID. `scripts/lists/generate.py` controla a execução e os relatórios. `scripts/lists/render_pdf.py` numera a seleção e acrescenta o gabarito uma única vez, após o último item.

## Composição e direitos

O modelo usa A4, margem lateral de 48 pontos, cor de destaque do site, fontes padrão de PDF e rodapé numerado. As constantes visuais estão em `visual.py` e as regras de impressão em `src/styles/listas.css`. Defina `site` em `data/projeto.json` somente com uma URL pública confirmada. Em uma instalação independente sem origem definida, use `null` para omitir o endereço. Regenere os PDFs e o site após alterar a configuração.

Por padrão, cada item é referencial. Para usar `--modo integral`, aplique antes a [política de conteúdo](CONTENT_POLICY.md). O gerador exige autorização individual, inventário completo e revisão humana. Não interpreta licenças nem infere se falta uma figura. A responsabilidade pela aprovação inclui comparar a página original com todos os recortes e confirmar legibilidade, créditos, ordem e direitos de terceiros.

1. Guarde a fonte conferida em `assets/questions/fontes/<sha256>.pdf` ou indique a pasta com `--fontes`. O nome deve usar o hash da prova no catálogo.
2. Em `assets/questions/<id>/manifesto.json` (raiz configurável com `--acervo`), registre `questao` com o ID permanente, `sha256`, `reproducao`, `fundamento`, `revisao`, `integra` e o vetor ordenado `elementos`. A liberação exige `reproducao` igual a `autorizada`, fundamento documentado, `revisao` igual a `aprovada` e `integra` igual a `true`.
3. Cada elemento exige `tipo`, `pagina`, `regiao`, `credito`, `reproducao` e `fundamento` próprios. Informe os limites em pontos PDF como `[esquerda, topo, direita, base]` a partir do canto superior esquerdo da página renderizada. Use `enunciado`, `apoio`, `alternativas`, `imagem`, `grafico`, `tabela`, `formula` e `creditos` na ordem de leitura. Tipos podem se repetir. Inclua todas as páginas do item, o enunciado e as alternativas.
4. `scripts/questions/extract.py` confere identidade, autorizações, páginas e SHA-256. Renderiza a 216 dpi e recorta as regiões em memória, sem OCR ou reconstrução. A composição preserva proporções e mantém cada bloco junto ao crédito. Regiões que exigiriam redução abaixo de 80% precisam de nova divisão manual. Em caso de falha, todo o item volta ao modo referencial e o relatório registra a pendência.
5. Confira o resultado impresso e os vínculos antes de distribuir. Mantenha os originais e manifestos fora da árvore pública. Os testes em `tests/test_lists.py` incluem um manifesto funcional com arte própria, fórmula, tabela e gráfico em duas páginas. Nenhum recorte de prova acompanha o projeto.

## Respostas e revisão

O parâmetro `--gabarito` aceita `sem`, `simples` (padrão) e `comentado`. O comentário requer consulta ao enunciado, raciocínio original, cálculos, conclusão e registro de ambiguidades pertinentes. A redação inicial recebe estado `gerada`. Uma pessoa deve resolver o item de forma independente, conferir a fonte, as hipóteses e a alternativa e registrar a revisão antes de mudar para `revisada`. A aprovação editorial exige revisão matemática favorável, clareza e direitos conferidos.

Os dois comentários iniciais de 2026 e a [amostra dos 14 eixos](reports/08fgh.md) são rascunhos gerados com assistência de IA. Nenhum comentário está aprovado. O site só oferece a opção comentada quando houver aprovação. Para cada item sem texto aprovado, a saída comentada usa apenas a alternativa oficial.

## Conferência e ampliação

```sh
python -m pip install -r scripts/lists/requirements-test.txt
python -m unittest discover -s tests -p 'test_*.py' -v
npm run verify
```

Para publicar uma nova lista, registre uma sequência de IDs únicos em `listas`, regenere as predefinidas e confira os arquivos antes do build. O teste compara textos e destinos dos links publicados com a seleção atual. Renderize também as páginas e examine margens, quebras, números, recortes e gabarito.

Para outro vestibular, siga a [curadoria](QUESTION_CURATION.md), confira as origens oficiais e registre edição com ano, par de documentos, questões, classificação e gabaritos. A interface deriva as opções dos itens elegíveis. Outros formatos de caderno e de resposta podem exigir extensão do contrato e testes. A lógica de seleção não interpreta siglas nem decompõe IDs.

A hospedagem é estática. A página não executa Python nem armazena combinações personalizadas. Uma futura geração sob demanda poderia receber os mesmos filtros, revalidar o catálogo e invocar a composição em ambiente isolado, sem aceitar caminhos de arquivos do cliente.

Consulte o [plano para PDFs integrais autorizados](reports/08f-plano.md) antes de propor mudanças na distribuição.

## Lotes e distribuição de integrais

Com o ambiente de testes configurado, execute na raiz.

```sh
python -m scripts.lists.lote --agrupar eixos
python -m scripts.lists.lote --agrupar topicos --vestibulares enem --secundarios
PYTHONPATH=. python tests/demonstrar.py
```

Os lotes locais saem em `output/lotes`. O agrupamento usa apenas questões elegíveis e omite grupos vazios. Aceita vários IDs em `--vestibulares`. Sem filtro, combina todas as origens elegíveis. Por padrão só conta o tema principal. Com secundários, um item pode aparecer em listas distintas, nunca duas vezes na mesma. Use pastas de trabalho limpas para não confundir saídas de execuções anteriores. A demonstração escreve somente em docs/reports.

### Revisão e promoção

1. Aplicar a [triagem de direitos](reports/08e-direitos.md). Além do manifesto local, em cada elemento e na questão informar `canais` (lista de permissões dentre `local`, `site`, `releases`) e `ate` (último dia válido em AAAA-MM-DD). Registrar um limite de revalidação mesmo para autorizações sem termo. Exigir alcance para GitHub público, espelhos e redistribuição antes de permitir Releases.
2. Para produção em lote, adicionar `--integral` ao agrupamento. Para uma lista predefinida, executar `python -m scripts.lists.lote --lista ID`. Usar `--acervo` e `--fontes` para insumos privados alternativos. Cada PDF é temporário até passar a conferência de ordem, IDs e integridade. Um item referencial invalida o documento inteiro. A CLI antiga de diagnóstico aceita fallback local.
3. Comparar visualmente as regiões em sequência, inclusive colunas, margens, alternativas e créditos. Para uma fotografia, usar o tipo imagem. Para blocos grandes, dividir apenas entre regiões completas sem cortar texto, fórmula ou imagem. Reprovar omissões, sobreposições ou perda de legibilidade mesmo que o manifesto passe. Verificar sequência do gabarito e registrar pareceres privados.
4. Somente após aprovação explícita de uma predefinida, registrar em `data/integrais.json` uma chave igual ao ID da lista, com `questoes` na ordem exata, `sha256` do PDF inspecionado e `ate` igual ao menor limite dos componentes e itens. Executar `python -m scripts.lists.lote --publicar ID` no mesmo ambiente. A operação local recompõe e compara antes de mover para `public/listas/ID-integral.pdf`. Não envia arquivos à rede. Mudanças de versões das ferramentas podem mudar o hash e exigir nova inspeção.
5. Revisar em PR o registro e somente o PDF autorizado. O build estático oferece o download adicional. O empacotamento exige IDs, validade UTC e hash. Dados privados ficam fora do repositório. A aprovação vazia mantém apenas referências. Em caso de retirada, remover registro e PDF, revisar versões antigas, caches e possíveis reversões. Um build bloqueado não remove cópias em circulação. Antecipar a retirada antes do vencimento.

O pacote assinado atual suporta até 8 MiB comprimidos, 32 MiB expandidos, 4 MiB por arquivo e 1.024 entradas. Medir os lotes, publicar apenas listas selecionadas e dividir em volumes predefinidos com gabarito próprio. Se o conjunto superar o teto global, separar futuramente os volumes em pacotes estáticos por hash com manifesto assinado e atualização compatível no consumidor antes de mudar o produtor. Nenhum serviço novo na VPS.

## Português

As oito listas usam 64 IDs distintos. O filtro TypeScript aceita uma opção de idioma por seleção e conserva o núcleo comum. Sem opção, exclui as duas variantes estrangeiras. Enquanto aguardam currículo, ambas ficam fora da prática. Antes da futura liberação, expor a escolha na interface e no gerador Python e imprimir o idioma junto ao número.

As [cinco listas de Literatura](../research/enem/17e-listas.md) incluem questões compartilhadas. Na seleção manual, habilitar “Incluir tópicos secundários” em Mais filtros para alcançar esses itens. O gabarito acompanha a ordem da seleção e cada ID entra uma vez.

As [listas de Artes](reports/18cde-artes.md) usam o modo referencial. As reproduções necessárias à interpretação permanecem nos cadernos oficiais. O filtro secundário inclui os vínculos com Português sem repetir questões.
