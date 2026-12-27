# Auditoria da v0.1.0-beta.1

A base foi a revisão `fea359f` da main, com o PR #8 integrado. A beta mantém 33 objetos mapeados, 61 tópicos em 14 eixos e 225 questões com seus gabaritos. Das 220 questões elegíveis, todas são de Matemática do ENEM. Quatro anuladas e a questão 151 de 2025, pendente de classificação, permanecem no índice. Os demais exames estão em preparação.

## Conferência funcional

- A conferência do HTML comparou os 61 tópicos, a navegação anterior e seguinte e 151 vínculos de materiais com o catálogo. A consulta das 43 páginas de módulos da OBMEP e 14 páginas do Estudo em Casa confirmou 140 publicações por título, autoria e controle ou reprodutor identificado. A reprodução audiovisual e a revisão integral permanecem pendentes. A suficiência é prevista em 54 tópicos e parcial em sete, segundo a [curadoria](../research/enem/videoaulas-04b.md).
- Os três destinos do GitHub responderam e os 11 PDFs do Inep conferiram com os hashes existentes. A matriz e os gabaritos de 2022 e 2023 exigiram nova tentativa após HTTP 503. Os resultados refletem a consulta de dezembro de 2026.
- O Chromium percorreu 68 rotas e uma rota inexistente em 320, 390 e 1440 px. Houve inspeção visual de telas representativas e conferência automática da largura. Foram testados teclado, estados vazios, armazenamento inválido ou indisponível, persistência, filtros, sorteio, respostas e impressão. Sem JavaScript, os indicadores de progresso agora ficam ocultos e os PDFs continuam acessíveis.
- A4 e gabarito ao final foram conferidos na impressão de 8 e 220 questões. O Python regenerou os quatro PDFs referenciais. Não há autorização integral confirmada para os itens, nem comentário aprovado.
- O Nginx 1.26.3 foi ensaiado localmente em portas de teste, com certificado temporário. Foram conferidos redirecionamento, HTTPS, 404, cache, compressão e acesso ao acervo de teste. A troca de versões e a reversão foram ensaiadas em diretórios locais. A validação de DNS, certificado público, IPv6 e infraestrutura real depende da instalação autorizada.

## Desempenho e segurança

O build sem domínio ocupa 775.892 bytes em 86 arquivos, ante 899.714 bytes na base local. Inclui 6.472 bytes de JavaScript, 14.703 de CSS e 28.240 de PDFs. Os estilos compartilhados são externos ao HTML e reutilizáveis entre páginas. Nenhuma requisição a terceiros foi observada ao percorrer as páginas antes de abrir links externos.

Medianas de cinco navegações em contextos novos do Chromium, com HTTPS e gzip no Nginx local. O tempo corresponde a `loadEventEnd` desde o início da navegação. Esses números não estimam a latência de uma VPS ou rede móvel.

| Página | Mediana |
| --- | ---: |
| Início | 69 ms |
| ENEM | 113 ms |
| Matemática | 103 ms |
| Áreas de figuras planas | 90 ms |
| Listas | 109 ms |

A auditoria inicial do npm apontou cinco entradas na cadeia do SVGO. Os ajustes em `overrides` atualizam os seletores transitivos de build. Reavalie-os ao atualizar o SVGO. O pypdf foi atualizado para 7.4.2 nos testes e o número de página passou a ser conferido pela posição do rodapé. Após os ajustes, `npm audit` e `pip-audit` dos requisitos fixados não apontaram vulnerabilidades conhecidas. A revisão do pacote e dos arquivos versionados não identificou credenciais nem dados privados de mantenedores. O pacote exclui configurações, originais de pesquisa e arquivos de desenvolvimento.

O [procedimento manual da beta](DEPLOYMENT_NGINX.md) inclui a configuração do domínio. Uma cópia de teste com origem reservada gerou 68 endereços canônicos, sitemap e URL nos PDFs. O pacote original da 07A omitia esses endereços. A [07C](reports/07c-automatic-deployment.md) configurou a origem oficial.
