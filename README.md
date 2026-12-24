# Vestibular Livre

Projeto brasileiro gratuito e de código aberto para organizar materiais de estudo já disponíveis na internet. O objetivo é ajudar estudantes a identificar o que estudar e encontrar a publicação original de cada recurso.

## Estado do projeto

A página pública é provisória. A Etapa 02A contém uma [amostra de nove tópicos de Matemática do ENEM 2026](research/enem/2026.md) no catálogo, com evidências e decisões pedagógicas. A [metodologia](docs/CURRICULUM_AUDIT.md) orienta a revisão. O [inventário dos quatro exames](docs/SOURCES.md) registra pendências de acesso da FUVEST e de verificação das bases da UNESP. A cobertura integral, as trilhas, as aulas, as questões e o progresso local continuam no [roteiro](docs/ROADMAP.md).

## Desenvolvimento local

Use Git, Node.js 24 LTS a partir de 24.14 e npm 11. O Astro gera HTML e CSS estáticos. TypeScript estrito e Zod validam o modelo e as entradas JSON. Os testes usam o executor do Node. Python 3 será usado em scripts futuros.

```sh
git clone https://github.com/Nosremekk/vestibular-livre.git
cd vestibular-livre
npm ci
npm run dev
```

Abra o endereço indicado pelo Astro. Execute os comandos na raiz do projeto.

| Comando | Finalidade |
| --- | --- |
| `npm run check` | Verificar TypeScript e arquivos Astro |
| `npm run validate` | Conferir o catálogo e suas referências |
| `npm test` | Executar os testes do modelo |
| `npm run build` | Validar os dados e gerar `dist/` |
| `npm run preview` | Servir o último build localmente |
| `npm run verify` | Executar as verificações da integração contínua e gerar o build |

## Hospedagem e colaboração

Sirva o conteúdo de `dist/` na raiz de um domínio. Consulte o [guia de Nginx e HTTPS](docs/DEPLOYMENT.md). O servidor de produção dispensa Node.js.

Leia a [arquitetura](docs/ARCHITECTURE.md) e o [guia de contribuição](CONTRIBUTING.md). Para falhas de segurança, siga [SECURITY.md](SECURITY.md).

A [licença MIT](LICENSE) cobre o código e a documentação própria. Os materiais educacionais têm direitos específicos, conforme a [política de conteúdo](docs/CONTENT_POLICY.md).
