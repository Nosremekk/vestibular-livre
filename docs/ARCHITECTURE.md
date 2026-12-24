# Arquitetura

O Astro compila `src/pages/` em HTML estático. O Nginx serve `dist/`. A página provisória não envia JavaScript de aplicação. A geração estática permite hospedar uma cópia sem banco, autenticação, API ou processo Node permanente.

## Fluxo de dados

1. A curadoria atualiza `data/catalogo.json` seguindo o [contrato](DATA_SCHEMA.md).
2. `src/lib/catalogo.ts` define o esquema Zod e infere o tipo TypeScript estrito. Assim, a mesma definição verifica entradas externas e orienta o código. `src/lib/validate.ts` interrompe o build se o catálogo for inválido.
3. Quando houver conteúdo revisado, as páginas devem consumir registros validados durante a compilação. Componentes receberão dados por propriedades. A apresentação fica em Astro e CSS puro.
4. Interações futuras usarão JavaScript nativo. Para progresso, guardar apenas IDs e estado em uma chave versionada de `localStorage`. Prever limpeza, armazenamento bloqueado e perda dos dados ao trocar de navegador. Não transmitir progresso ou adicionar rastreadores.

O executor nativo do Node lê os testes TypeScript em `tests/`. A verificação estática usa `@astrojs/check`, TypeScript e tipos do Node. O GitHub Actions repete o fluxo local em pushes e pedidos de alteração.

## Pesquisa

Os registros em [research](SOURCES.md) guardam o inventário por exame e edição e as decisões de interpretação. Apenas os dados validados do catálogo integram o fluxo de compilação.

## Diretórios reservados

Crie cada diretório quando houver o primeiro arquivo útil.

- `data/{exams,subjects,topics,resources,questions}/` para particionar o catálogo por entidade se o volume exigir. Preserve um índice central e a validação entre arquivos.
- `scripts/{audit,import,validate}/` para futuras rotinas Python 3 de auditoria, importação, classificação e conferência de lotes.
- `src/components/` e `src/layouts/` para elementos e estruturas recorrentes. `src/types/` para contratos compartilhados que não sejam inferidos do esquema.
- `public/` para arquivos servidos sem transformação, inclusive o acervo opcional descrito no [guia de implantação](DEPLOYMENT.md).
