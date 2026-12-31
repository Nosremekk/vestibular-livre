# Arquitetura

O Astro compila `src/pages/` em HTML estático. O Caddy serve a versão ativa de `dist/`. Uma instalação independente também pode usar Nginx. A geração estática permite hospedar uma cópia sem banco, autenticação, API ou processo Node permanente.

## Fluxo de dados

1. A curadoria atualiza `data/catalogo.json` seguindo o [contrato](DATA_SCHEMA.md).
2. `src/lib/catalogo.ts` define o esquema Zod e infere o tipo TypeScript estrito. Assim, a mesma definição verifica entradas externas e orienta o código. `src/lib/validate.ts` interrompe o build se o catálogo for inválido.
3. `src/lib/navegacao.ts` calcula os percursos na compilação. Para cada vestibular, usa a edição marcada com `curricular: true`. O conjunto de IDs da edição seleciona os tópicos, sem duplicar um tópico que tenha várias evidências. As disciplinas vazias ficam de fora.
4. Dentro da disciplina, os eixos seguem a ordem de primeira ocorrência no catálogo. A lista e os links anterior e próximo usam a mesma ordem, com filhos imediatamente após o pai. Um filho cujo pai não integra o mesmo grupo aparece na raiz desse grupo.
5. O Astro entrega HTML e CSS. Há módulos de navegador separados para o progresso e a montagem de listas. A validação, o catálogo completo e o cálculo de rotas ficam no build.

## Rotas e componentes

| Rota na raiz do domínio | Conteúdo |
| --- | --- |
| `/` | Vestibulares e disponibilidade |
| `/{vestibular}/` | Disciplinas da edição ou estado de preparação |
| `/{vestibular}/{disciplina}/` | Eixos expansíveis, hierarquia e progresso |
| `/{vestibular}/{disciplina}/{topico}/` | Tópico, relações, materiais, exercícios, fontes e navegação |
| `/listas/` | Listas prontas, filtros, impressão e consulta aos documentos |

Os segmentos são IDs permanentes. Por exemplo, `/enem/matematica/proporcoes/`. A edição ativa é informada no caminho de navegação. Ainda não há seletor de edições anteriores.

`layouts/Pagina.astro` reúne cabeçalho, informações do projeto, caminho contextual e rodapé. Em `components/`, `Topicos` renderiza a hierarquia, `Conclusao` separa a marcação do link, `Progresso` exibe totais, `Fontes` resolve evidências em uma seção recolhível e `Seta` sinaliza ações. O navegador controla os grupos com `details` e `summary`.

## Publicação

`src/lib/projeto.ts` lê a versão de `package.json` e valida a origem HTTPS de `data/projeto.json` para o site e a CLI. O layout fornece título, descrição, favicon e política de referência. O Astro escreve `robots.txt` ao final do build e gera o sitemap das páginas públicas apenas com origem configurada. A página `404.html` não é indexável. O servidor web a entrega com status 404.

CSS e módulos do navegador são arquivos locais com hash. `ProgressoLocal.astro` compartilha um único ponto de entrada entre controles e indicadores. A página de listas incorpora dados JSON inertes. O [empacotamento](DEPLOYMENT.md) verifica as saídas esperadas e mantém ferramentas e relatórios fora da raiz pública.

O pacote identificado pelo commit é o limite entre build e produção. O job de publicação recebe apenas a saída conferida, assina o manifesto e anexa a distribuição ao GitHub Releases. No servidor, o [consumidor](../deploy/atualizar.py) roda sob demanda pelo systemd. O estado e a configuração confiável ficam fora do volume público. O Caddy acessa um link relativo dentro da montagem somente para leitura. O [relatório 07C](reports/07c-automatic-deployment.md) descreve as garantias e os limites dessa separação.

## Listas estáticas

`src/lib/pratica.ts` projeta o catálogo validado em questões elegíveis, fontes e opções de filtro. `src/lib/banco.ts` prepara essa projeção no build. Só a página de listas recebe o JSON reduzido. Os tópicos recebem contagens e links com os parâmetros `vestibular` e `topico`. A seleção fica na memória da página. O formulário usa `details` para os temas, tópicos e ajustes. A lógica de seleção independe do estado aberto ou fechado dos grupos.

`LinkExterno.astro` renderiza as saídas estáticas. O componente e os links de prova e gabarito criados no navegador usam `novaAba` de `src/lib/links.ts` para definir alvo, isolamento e nome acessível. As rotas internas não recebem esses atributos. O link para cada PDF pronto usa `download`.

`src/lib/listas.ts` implementa a seleção e a apresentação compartilhadas por `src/scripts/listas.ts` e pelo adaptador local `scripts/lists/select.ts`. O navegador imprime a seleção via CSS. O [gerador Python](LIST_GENERATION.md) compõe PDFs fora do Astro. A pasta `public/listas/` contém apenas os PDFs prontos de referência, copiados para o build sem transformação.

## Progresso local

`src/scripts/progresso.ts` usa a chave `vestibular-livre:progresso:v1` em `localStorage`. O valor é um vetor JSON de IDs concluídos, por exemplo `["razoes","proporcoes"]`. O ID global permite compartilhar marcações entre exames. O numerador é a interseção dos concluídos com o conjunto de tópicos exibido na disciplina ou eixo. Cada tópico e subtópico conta uma vez, independentemente do pai.

A leitura descarta dados malformados. IDs desconhecidos não entram no indicador atual. O módulo relê o estado em mudanças, no retorno à página e em eventos de armazenamento de outras abas. Se a leitura ou escrita falhar, usa memória da página e exibe um aviso. Não há cookies, transmissão, conta ou sincronização entre dispositivos.

## Ampliação do catálogo

Siga o [contrato](DATA_SCHEMA.md). Registre vestibular, edição e disciplina, reutilize os IDs de tópicos aplicáveis e ligue cada tópico à edição por cobertura. Marque apenas a edição curricular vigente. A ordem do histórico não participa da escolha. Associe cada eixo à sua disciplina por ID. O mesmo rótulo pode aparecer em duas disciplinas sem compartilhar o filtro.

Siga a [curadoria de materiais](RESOURCE_CURATION.md) e preencha `materiais[].associacoes`. Na compilação, `materiaisDoTopico` filtra por ID global e ordena por prioridade local, preservando a ordem do catálogo em empates. A primeira indicação é visível. As demais ficam em **Mais aulas**, agrupadas por prioridade, com resoluções ao final. A página gera links diretos com autoria e indicação de saída. Caminhos relativos apontam para `/acervo/`. O build valida os pareceres em `revisoesMateriais`. Os estados de verificação, pareceres e justificativas ficam fora do HTML. O site não incorpora mídia nem consulta plataformas externas. Execute `npm run verify` e confira as novas rotas em `npm run preview`.

O executor nativo do Node lê os testes TypeScript em `tests/`. A verificação estática usa `@astrojs/check`, TypeScript e tipos do Node. O GitHub Actions repete o fluxo local em pushes e pedidos de alteração.

## Pesquisa

O [inventário](SOURCES.md) registra a vigência por edição. O objeto guarda a passagem oficial. A cobertura liga o objeto ao tópico canônico e qualifica as interpretações sobre habilidades. Essa direção permite reutilizar tópicos sem manter índices recíprocos. O validador calcula a cobertura sobre os objetos de cada documento após conferir o estado de revisão e os vínculos.

A conferência opcional em `scripts/audit/enem_matematica.py` compara uma cópia local com os registros da área. Os scripts `enem_fisica.py`, `enem_quimica.py` e `enem_biologia.py` no mesmo diretório recebem o caminho do PDF. Compartilham a verificação de integridade e dos descritores de Natureza em `matriz_natureza.py`. Os auditores de [História](../scripts/audit/enem_historia.py), [Geografia](../scripts/audit/enem_geografia.py), [Filosofia](../scripts/audit/enem_filosofia.py) e [Sociologia](../scripts/audit/enem_sociologia.py) usam [a mesma leitura de Humanas](../scripts/audit/matriz_humanas.py) para conferir hash, anexo, descritores e localizadores. Os roteiros e filas de pesquisa ficam fora do build público. A área dos objetos e das competências permite múltiplos recortes sem duplicar fontes. A página do ENEM mantém a lista de disciplinas. Agrupá-las por área é uma opção para revisão de navegação quando houver mais currículos. O [extrator de questões](QUESTION_CURATION.md) processa localmente provas e gabaritos do Inep. Os metadados revistos entram no catálogo. A classificação histórica não cria registros de cobertura nem rotas. Assim, as edições históricas não interferem no currículo ativo ou no progresso.

O build e os testes do site dispensam os PDFs de origem, Python, Poppler e acesso aos portais. A integração contínua também testa o gerador com arte própria.

## Diretórios reservados

Crie cada diretório quando houver o primeiro arquivo útil.

- `data/{exams,subjects,topics,resources,questions}/` para particionar o catálogo por entidade se o volume exigir. Preserve um índice central e a validação entre arquivos.
- `scripts/{import,validate}/` para futuras rotinas de importação, classificação e conferência de lotes.
- `src/types/` para contratos compartilhados que não sejam inferidos do esquema.
- `public/acervo/` para o acervo opcional descrito no [guia do acervo no Nginx](DEPLOYMENT_NGINX.md).
