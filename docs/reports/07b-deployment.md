# 07B — Auditoria de pré-implantação do Vestibular Livre

Em 27 de dezembro de 2026, **o site ainda não estava publicado em `vestibular.nosreme.cloud`**. A auditoria foi somente de leitura. A infraestrutura tem capacidade para o conteúdo estático estimado. A implantação depende de autorização e da configuração do DNS.

## Revisão auditada

A `main` apontava para [fe4562b](https://github.com/Nosremekk/vestibular-livre/commit/fe4562b1dbaeaa845babec52c908663d3566d76c), integração do [PR #9](https://github.com/Nosremekk/vestibular-livre/pull/9). A [beta](../BETA.md) está documentada como `v0.1.0-beta.1`. Não foi encontrada uma tag Git com esse nome. Nenhum commit foi implantado.

## Infraestrutura e consumo antes da implantação

O servidor utiliza Ubuntu 24.04 LTS em x86_64, systemd e Docker Compose. O Caddy 2 já atende tráfego público HTTP e HTTPS e serve conteúdo estático por volumes somente para leitura. O acesso disponível permitiu consultar a configuração, mas não inventariar os containers ativos pelo Docker.

| Recurso | Medição do servidor inteiro |
| --- | --- |
| CPU | 1 vCPU, cerca de 11,4% de atividade em uma amostra de 3 segundos, excluindo tempo ocioso e espera por E/S |
| Memória | 3,8 GiB totais, 1,1 GiB usados e 2,8 GiB disponíveis, com arredondamento |
| Disco | 48 GiB totais, 25 GiB usados e 24 GiB disponíveis, com arredondamento |

A amostra curta não representa o consumo de pico. Ainda não há medição atribuível ao Vestibular Livre. A beta sem domínio registrou 775.892 bytes em 86 arquivos. Será preciso medir novamente o pacote, o espaço ocupado pelas versões e o uso de CPU e memória durante uma atualização e sob tráfego.

## DNS, HTTPS e resultado da publicação

Os dois servidores DNS autoritativos responderam `NXDOMAIN` para a consulta A do subdomínio. A consulta AAAA também não encontrou o nome. O domínio principal resolveu normalmente. Um nome aleatório não resolveu, sem indício de wildcard geral.

Será necessário criar o registro A de `vestibular` no painel DNS, apontando para o destino público confirmado pelo mantenedor. O endereço permanece fora deste relatório. Não houve emissão de certificado nesta etapa. HTTPS, renovação e redirecionamento do subdomínio seguem sem validação.

## Arquitetura proposta

Reutilizar o Caddy com um bloco exclusivo para o subdomínio e um volume somente para leitura contendo `versoes/<commit>/` e o link `atual`. Servir somente o conteúdo público gerado pelo Astro. Usar compressão, revalidação de HTML e PDFs, cache prolongado para recursos com hash e página personalizada com status 404.

O campo `site` em [data/projeto.json](../../data/projeto.json) ainda está nulo. Após autorização, configurar o endereço oficial nessa fonte, regenerar os PDFs e conferir metadados, URLs canônicas e sitemap. O servidor dispensa processos permanentes de Node.js e Python para servir o site.

## Atualizações automáticas

O [workflow atual](../../.github/workflows/verify.yml) executa verificações, build, empacotamento e testes Python. **A entrega automática à VPS ainda não existe.**

1. No GitHub Actions, gerar os PDFs antes do build final e condicionar a publicação ao sucesso de todos os testes em um push na `main`. Excluir pull requests e outras branches da publicação.
2. Distribuir pacote, SHA-256 e identificação do commit. Definir como comprovar a origem em uma execução aprovada. A soma isolada só permite conferir a integridade em relação ao manifesto recebido.
3. Na VPS, consultar o canal a cada cinco minutos por timer do systemd, com usuário dedicado, bloqueio exclusivo e registro no journal. Ignorar a versão já ativa.
4. Validar origem, integridade, limites de tamanho, arquivos permitidos e caminhos antes de extrair em área temporária. Rejeitar links e conferir os arquivos obrigatórios.
5. Ativar atomicamente, testar a resposta HTTPS e o conteúdo esperado e manter até cinco versões válidas, protegendo a ativa e a anterior.

## Procedimento de rollback previsto

Antes da troca, registrar o destino de `atual`. Se a validação inicial falhar, manter a versão ativa. Se os testes após a troca falharem, usar o [script de ativação](../../deploy/ativar.sh) para restaurar o commit anterior, repetir as verificações e registrar a falha. Bloquear novas tentativas do commit rejeitado até revisão.

Para reversão manual, pausar o timer, aguardar o término de qualquer atualização e obter o mesmo bloqueio exclusivo. Conferir a versão anterior e executar `ativar.sh <raiz-da-instalacao> <commit-anterior>`. Verificar a página inicial, Matemática, listas e PDFs antes de retomar o timer. Na primeira publicação não há versão anterior. Nesse caso, restaurar a configuração anterior do Caddy se a entrada em produção falhar. O procedimento ainda precisa de ensaio isolado.

## Testes e pendências

| Verificação | Resultado |
| --- | --- |
| Revisão da main e [CI correspondente](https://github.com/Nosremekk/vestibular-livre/actions/runs/52128681158) | Execução aprovada no GitHub. Sem nova execução local de npm run verify |
| DNS do subdomínio | NXDOMAIN |
| HTTPS existente na infraestrutura | Resposta com certificado válido no domínio principal |
| Build com domínio e quatro PDFs regenerados | Pendente |
| HTTPS do subdomínio, redirecionamento, cache, compressão, cabeçalhos e 404 | Pendentes |
| Início, ENEM, Matemática, tópicos, listas, downloads, favicon e sitemap | Pendentes |
| Geração personalizada, impressão e persistência do progresso | Pendentes de teste em navegador |
| Atualização, pacote inválido, concorrência, retenção e rollback | Pendentes de ensaio |
| Continuidade dos serviços existentes | Referência inicial coletada. Repetir após a mudança |

A nova montagem pode exigir recriação do container compartilhado e causar breve indisponibilidade. Antes de qualquer mudança, confirmar volumes ativos e acesso administrativo, avaliar alternativas, preparar restauração e validar a configuração candidata. A autorização de implantação permanece pendente.
