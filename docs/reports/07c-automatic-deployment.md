# 07C — Distribuição e atualização automática

## Base e limites

A revisão inicial foi `c5a20cf` da main, incluindo a [auditoria 07B](07b-deployment.md). O [procedimento de instalação](../DEPLOYMENT.md) parte de um servidor com Ubuntu 24.04, systemd, Docker Compose e Caddy 2. Nenhum caminho, usuário ou nome de serviço do Compose foi obtido por acesso à VPS nesta etapa. Os valores dos exemplos são propostas. A instalação e a primeira carga dependem de autorização separada.

O endereço em [data/projeto.json](../../data/projeto.json) alimenta o site e o gerador de PDFs. A beta passou a ter sitemap, URLs canônicas e endereço nos quatro PDFs. A página 404 fica fora do mapa. Nenhuma alteração no currículo, nas aulas ou no desenho das páginas foi necessária.

## Recuperação após a desconexão

Antes de reconstruir qualquer arquivo, conferi a árvore, os commits locais e as referências remotas. A branch local `distribuicao/07c-atualizacao-automatica` tinha o commit `991dc95` sobre a main `c5a20cf`. O domínio, os quatro PDFs, o workflow, o empacotador e os sete arquivos novos de implantação foram preservados. Não havia branch remota nem PR da 07C. A escrita de `tests/test_atualizacao.py` foi interrompida. O arquivo não estava no disco nem no Git. Não é possível determinar se chegou a ser criado. Essa foi a única ausência identificada em relação aos comandos de implementação. Os rascunhos do guia e do relatório estavam disponíveis fora da árvore e ainda não tinham sido gravados no repositório. A reconstrução dos testes parte deste registro, sem atribuir resultados à execução interrompida.

## Escolha do canal

| Mecanismo | Avaliação para esta instalação |
| --- | --- |
| [Artifacts do Actions](https://docs.github.com/actions/concepts/workflows-and-actions/workflow-artifacts) | Adequados ao transporte temporário entre jobs. Expiram e exigem autenticação para baixar pelo fluxo normal. |
| [GitHub Pages](https://docs.github.com/pages) | Outro serviço de hospedagem. A VPS precisa de um pacote versionado e verificável. |
| [GitHub Releases](https://docs.github.com/repositories/releasing-projects-on-github/about-releases) | Anexos públicos com nome estável por commit, sem chave de acesso na VPS. Pré-releases mantêm as versões de distribuição separadas das versões finais. |
| Git ou imagem OCI | O primeiro traz o conteúdo do repositório e ainda exige o build. O segundo acrescenta uma imagem e permissões de runtime desnecessárias para arquivos estáticos. |

A solução usa Releases e assinatura de manifesto com [Cosign e OIDC](https://docs.sigstore.dev/cosign/signing/signing_with_blobs/). Não requer serviços comerciais, segredo de assinatura permanente ou conexão SSH de entrada a partir do Actions. Os limites de uso dos serviços públicos continuam aplicáveis.

## Publicação e confiança

1. O [workflow](../../.github/workflows/verify.yml) testa pull requests sem publicar. Instala as dependências, gera os PDFs antes do build, executa testes do Python e do site e confere o conteúdo da distribuição. Apenas um push na main do repositório oficial, após sucesso dessas verificações, pode publicar.
2. O job de distribuição é serializado pela [fila de concorrência](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency). O limite documentado de `queue: max` é de cem pendências. Não há ponteiro mutável para a última versão. O consumidor usa a execução aprovada de maior número, independentemente da ordem de conclusão. A publicação deve permanecer associada ao mesmo workflow e a main deve impedir force push e exigir revisão, especialmente de mudanças no workflow.
3. O job privilegiado não faz checkout. Recebe a saída do job anterior, confere o manifesto e obtém uma identidade efêmera do GitHub para assinatura no Sigstore. Antes de enviar os anexos, confere a assinatura com as mesmas restrições de identidade do consumidor. Só esse job recebe `contents: write` e `id-token: write`. A pré-release `site-<sha>` contém o arquivo `vestibular-livre-<sha>.tar.gz`, o arquivo de soma, `manifesto.json` e `manifesto.sigstore.json`. O fluxo não sobrescreve uma pré-release pública existente.
4. **Autenticidade.** O consumidor exige o certificado Sigstore com emissor do GitHub Actions, identidade exata do repositório, arquivo de workflow e ref main, evento push e SHA esperado. O Cosign local valida a assinatura do manifesto e o bundle usando as raízes de confiança do Sigstore. O número da execução e o SHA devem coincidir com a API do GitHub. O domínio também precisa coincidir com a configuração instalada pelo administrador.
5. **Integridade.** O manifesto autenticado vincula tamanho, nome e SHA-256 do pacote. A soma avulsa precisa coincidir com o valor assinado. Trocar o arquivo e a soma avulsa não basta para obter uma distribuição aceita. A proteção não substitui revisão do código integrado, segurança das contas, do runner e da infraestrutura de confiança.

## Consumidor

O timer usa uma janela de cinco minutos. Cada consulta de rotina lê a API pública de execuções do workflow. Isso representa aproximadamente 12 consultas por hora, compartilhando a cota pública com outros clientes do mesmo endereço de saída. O bloqueio exclusivo local também cobre reversões. Uma versão instalada, rejeitada ou anterior ao maior número aceito não dispara outra ativação. O serviço bloqueia o commit após três falhas de transporte dos anexos. Uma assinatura recusada, inclusive por erro do verificador, ou um pacote inválido bloqueiam o commit já na primeira falha. Uma versão rejeitada exige investigação. Novos commits podem avançar normalmente.

O consumidor admite até 8 MiB de arquivo compactado, 32 MiB após expansão, 1.024 arquivos e 4 MiB por arquivo. Inspeciona registros USTAR, rejeita links, caminhos indevidos, duplicatas, arquivos inesperados e referências ausentes. Cria arquivos regulares, sem preservar permissões executáveis. Os scripts do site destinam-se ao navegador. O serviço não executa nenhum arquivo do pacote nem instala código na VPS.

A extração é temporária e ocorre na mesma árvore de armazenamento. O registro de troca pendente precede a alteração atômica de `atual`. A conferência usa HTTPS sem redirecionamento e compara os corpos da página inicial, Matemática, listas, um PDF e sitemap com as somas locais. Em caso de falha, restaura a versão anterior, repete a conferência e bloqueia o commit recusado. Uma interrupção durante a ativação aciona recuperação no ciclo seguinte. O histórico local mantém no máximo cinco versões válidas, protegendo a ativa e a anterior. Não confundir essa rotação com exclusão das pré-releases públicas.

## Validação local

- Instalação com `npm ci` e requisitos de teste fixados. Regeneração das quatro listas sem diferenças em relação a `991dc95`. O comando `npm run verify` aprovou os 35 testes, sem erros, avisos ou sugestões do Astro. O build produziu 69 páginas, incluindo a 404. As 68 rotas indexáveis conferiram com os endereços canônicos e o sitemap. Também foram conferidos links internos, metadados, robots e domínio nos PDFs.
- Os 20 testes do Python passaram, incluindo seis de listas e 14 de distribuição. Os testes do atualizador usam arquivos e trocas de link reais em pastas temporárias. Simulam API, downloads, retorno do Cosign e HTTPS. Cobrem execução inválida, instalação válida, versão repetida, ordem de execução, trava concorrente, procedência, redirecionamentos, manifesto, tamanho, checksum, pacote corrompido, expansão excessiva, arquivos indevidos, travessia, links, retomada, limite de tentativas, retenção e reversões automática e manual. Uma reversão manual recusa versões locais adulteradas.
- `npm run pacote` e `npm run pacote -- --distribuir` geraram o mesmo conteúdo com 87 arquivos públicos, 788.571 bytes antes da compressão e 54.905 bytes compactados neste ambiente. O comando `python -m deploy.conferir` comparou todas as somas com o build. Em cópia isolada, uma origem HTTP inválida impediu o build antes da geração da distribuição. O empacotador também recusou um SHA de execução divergente.
- Conferi na API pública do GitHub os cinco commits fixados das Actions e a identificação da execução da main. Com os comandos Bash do workflow e `gh` simulado, conferi os argumentos de criação da pré-release, tag, alvo, quatro anexos, recusa de manifesto alterado e preservação de publicação existente. O actionlint 1.7.12 ainda não reconheceu a opção documentada `queue: max`. Não apontou outro problema.
- O Cosign 3.1.7 verificou o arquivo de somas da própria distribuição e um [exemplo assinado por GitHub Actions](https://github.com/goreleaser/goreleaser/releases/tag/v2.20.7). O segundo ensaio usou `checksums.txt` e seu bundle, certificado de `release.yml` da tag, evento push e SHA `e30a3e02f04f0ee596546ab8b78932ee714721b7`. A alteração isolada de identidade, emissor, evento, SHA ou conteúdo causou rejeição nos cinco casos. A função `autenticar` aceitou o controle com a identidade do exemplo configurada em memória e recusou o mesmo bundle com a identidade exigida pelo Vestibular Livre.
- Chromium acessou o Caddy local em 320, 390 e 1440 pixels. Foram conferidos largura, teclado, persistência de progresso ao navegar, seleção e filtros, impressão, destinos e gabaritos das 220 questões elegíveis, listas prontas, PDFs e contagens das 61 páginas de tópicos. A validação dos links oficiais comparou destinos com o catálogo. A reprodução externa das videoaulas ficou fora deste ensaio.

O ensaio local utilizou Caddy 2.6.2 com configuração temporária e certificado de teste. Uma primeira versão do modelo revalidava também os recursos com hash. A separação dos seletores corrigiu o cache. O modelo final devolveu 200 para o início e o PDF, 404 para caminho ausente e cache de um ano nos recursos com hash. A mesclagem do fragmento de Compose com um projeto de teste preservou um segundo volume somente leitura. As unidades foram verificadas com `systemd-analyze` em busca de unidades isolada, sem iniciar o timer.

## Verificação do pull request

A [execução do GitHub Actions](https://github.com/Nosremekk/vestibular-livre/actions/runs/52158058502) do [PR #11](https://github.com/Nosremekk/vestibular-livre/pull/11) aceitou o workflow com `queue: max`. Na revisão `b451b1d`, o job `verificar` concluiu com sucesso, inclusive a geração dos PDFs, os testes, o build e a conferência do pacote. O GitHub marcou o envio do artefato e o job `publicar` como `skipped`. Nenhuma tag ou pré-release foi criada. A concorrência entre publicações na main continua sem ensaio real.

## Pendências antes da implantação

A integração disponível não permitiu consultar as políticas administrativas do Actions (HTTP 403). Confirme as permissões para publicar e emitir tokens OIDC e as proteções da main. A primeira pré-release assinada pelo GitHub só pode ser verificada após um push integrado à main. Permanecem pendentes a confirmação do DNS, certificado público, acesso administrativo, compatibilidade com a imagem real do Caddy, montagens, janela de manutenção, continuidade dos outros serviços e instalação autorizada. Não houve acesso à VPS, alteração do DNS, emissão de certificado público ou merge automático.
