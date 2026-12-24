# Regras permanentes de design

## Identidade

Adote uma linguagem editorial minimalista, sóbria e funcional, próxima de uma biblioteca digital. Use hierarquia tipográfica, alinhamento e espaço em branco para organizar a leitura. Preserve identidade própria. Não copie o Facul.dev nem reproduza a aparência genérica de interfaces geradas por IA.

São proibidos emojis, gradientes decorativos, glassmorphism, neon, sombras exageradas, animações decorativas e imagens de mero enfeite. Evite cartões desnecessários e excesso de bordas arredondadas.

## Texto

Cada elemento deve informar, orientar uma ação ou permitir navegação. Escreva em português brasileiro e reduza o texto ao mínimo que preserve compreensão e acessibilidade.

Não reformule títulos em subtítulos, repita informações em descrições ou acrescente slogans promocionais e frases motivacionais genéricas. Não crie introduções automáticas para cada página ou seções explicando funções evidentes. Proíba badges, etiquetas e numeração puramente decorativos.

Por exemplo, após o título “Matemática”, apresente diretamente os conteúdos. Em estados vazios, informe apenas o que está indisponível ou a próxima ação útil.

## Implementação e revisão

- Centralize cores, espaçamentos, tamanhos tipográficos e bordas em `src/styles/tokens.css`. Mantenha reset e tipografia separados, importados por `global.css`.
- Use CSS puro e estilos isolados pelo Astro para regras locais. Evite estilos inline e valores arbitrários repetidos.
- Use HTML semântico, ordem lógica de títulos, rótulos claros e foco visível. Não dependa apenas de cor para comunicar estado.
- Verifique navegação por teclado, contraste WCAG AA, zoom de 200% e leitura a partir de 320 px sem rolagem horizontal da página.
