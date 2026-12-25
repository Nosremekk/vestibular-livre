# Vestibular Livre

Projeto brasileiro gratuito e de código aberto para organizar materiais de estudo já disponíveis na internet. O objetivo é ajudar estudantes a identificar o que estudar e encontrar a publicação original de cada recurso.

## Estado do projeto

A [auditoria de Matemática do ENEM 2026](research/enem/2026.md) mapeou as 33 unidades identificadas no anexo da matriz para 61 tópicos e subtópicos. O catálogo registra as sete competências e as trinta habilidades da área. A cobertura mede a documentação curricular. A interface permite navegar pelo currículo e marcar tópicos concluídos no navegador. Ainda não há questões cadastradas.

A [curadoria inicial](research/enem/videoaulas-04a.md) reúne 25 videoaulas em 15 tópicos de Aritmética, Razão e proporcionalidade e Matemática financeira. Os links levam às publicações das instituições. A [revisão de suficiência](research/enem/videoaulas-04a.md#suficiência-por-tópico) identificou lacunas em quatro tópicos. Os pareceres usam as descrições das instituições. A reprodução e a revisão integral permanecem pendentes.

Consulte a [metodologia](docs/CURRICULUM_AUDIT.md), o [inventário dos quatro exames](docs/SOURCES.md) e o [roteiro](docs/ROADMAP.md). A conferência opcional do PDF está descrita no relatório da auditoria.

## Desenvolvimento local

Use Git, Node.js 24 LTS a partir de 24.14 e npm 11. O Astro gera HTML e CSS estáticos. TypeScript estrito e Zod validam o modelo e as entradas JSON. Os testes usam o executor do Node. A conferência opcional da matriz usa Python 3 e pdftotext (Poppler).

```sh
git clone https://github.com/Nosremekk/vestibular-livre.git
cd vestibular-livre
npm ci
npm run dev
```

Abra o endereço indicado pelo Astro e siga **ENEM → Matemática**. Abra um eixo, marque a caixa de um tópico e recarregue para conferir o progresso. Abra **Operações com números inteiros** para conferir as aulas e **Sequências numéricas** para ver um tópico sem material.

Para visualizar a versão estática, execute `npm run build` e depois `npm run preview`. Use o endereço impresso no terminal. Desenvolvimento e prévia normalmente usam portas diferentes e, nesse caso, mantêm históricos separados. Consulte as [rotas e instruções para incluir conteúdo](docs/ARCHITECTURE.md).

Execute os comandos na raiz do projeto.

| Comando | Finalidade |
| --- | --- |
| `npm run check` | Verificar TypeScript e arquivos Astro |
| `npm run validate` | Conferir o catálogo e suas referências |
| `npm test` | Testar o catálogo e a navegação |
| `npm run build` | Validar os dados e gerar `dist/` |
| `npm run preview` | Servir o último build localmente |
| `npm run verify` | Executar as verificações da integração contínua e gerar o build |

## Hospedagem e colaboração

Sirva o conteúdo de `dist/` na raiz de um domínio. Consulte o [guia de Nginx e HTTPS](docs/DEPLOYMENT.md). O servidor de produção dispensa Node.js.

Leia a [arquitetura](docs/ARCHITECTURE.md) e o [guia de contribuição](CONTRIBUTING.md). Para falhas de segurança, siga [SECURITY.md](SECURITY.md).

A [licença MIT](LICENSE) cobre o código e a documentação própria. Os materiais educacionais têm direitos específicos, conforme a [política de conteúdo](docs/CONTENT_POLICY.md).
