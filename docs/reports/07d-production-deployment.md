# 07D — Implantação em produção

Em 27/12/2026, o [Vestibular Livre](https://vestibular.nosreme.cloud) entrou em produção por HTTPS. A versão ativa é a pré-release assinada `site-53950653cfe297b855c997ea63004357d1171f4b`, execução 39. O timer está habilitado.

## Distribuição verificada

O [PR #11](https://github.com/Nosremekk/vestibular-livre/pull/11) foi integrado à main em `53950653cfe297b855c997ea63004357d1171f4b`. Os jobs verificar e publicar da [execução 39](https://github.com/Nosremekk/vestibular-livre/actions/runs/52158415954) passaram no push desse commit. A [pré-release correspondente](https://github.com/Nosremekk/vestibular-livre/releases/tag/site-53950653cfe297b855c997ea63004357d1171f4b) contém os quatro anexos esperados.

Em diretório temporário, o binário oficial Cosign 3.1.7 para Linux amd64 passou na conferência do SHA-256 fixado no [guia](../DEPLOYMENT.md). O ensaio usou uma cópia do verificador com apenas o caminho do executável ajustado. A assinatura real do manifesto passou nas verificações de identidade do workflow da main, emissor OIDC, evento push e commit. O número de execução, domínio, nome, tamanho e soma conferiram com o pacote e o anexo de checksum.

| Medida do artefato | Resultado |
| --- | --- |
| Pacote | 54.905 bytes |
| SHA-256 | `fbe5c7bd80a9aaccb319e6bc17f4625028bd32b55b38d867d347349aff2f02a7` |
| Conteúdo extraído | 788.571 bytes em 87 arquivos, incluindo 69 páginas HTML |


## Instalação e continuidade

Em Ubuntu 24.04 LTS com Docker Compose e Caddy 2.11.9, o inventário confirmou a correspondência entre o Caddyfile do host e o montado. Após backups privados e validações de Compose, Caddy e systemd, somente o Caddy foi recriado com autorização específica para acrescentar a montagem pública somente para leitura. A primeira conferência terminou em três segundos após iniciar a recriação. Essa janela não mede precisamente a indisponibilidade.

Os quatro endereços de referência mantiveram três respostas 200 e uma 403 preexistente antes e depois. Na última amostra, responderam em 18 a 22 ms a partir da VPS. As sondas não comprovam disponibilidade ininterrupta.

O código administrativo fica separado do estado privado. A conta do serviço pertence exclusivamente ao próprio grupo. O primeiro ciclo autenticou a distribuição e ativou o link relativo `publico/atual` para o commit esperado. O segundo ciclo registrou ausência de atualização elegível e preservou o inode do link.

## DNS, HTTPS e testes em produção

- O registro A corresponde à VPS. Não foi observado AAAA. O Caddy gerencia HTTPS automático. A cadeia foi aceita, o nome confere e o certificado Let's Encrypt observado vence em 27/03/2027. A renovação ainda não ocorreu.
- HTTP redirecionou com 308 preservando a rota. A página inicial respondeu 200 em cerca de 19 ms em uma amostra local. A rota inexistente devolveu 404, o conteúdo personalizado e `no-store`.
- Duas conferências via HTTPS compararam com sucesso os 87 arquivos com os bytes extraídos da distribuição autenticada, incluindo início, ENEM, Matemática, 61 tópicos, listas, quatro PDFs, favicon e sitemap. O sitemap tem 68 destinos distintos. Os PDFs são legíveis pelo Poppler e incluem o domínio oficial.
- Confirmados gzip e revalidação no HTML, cache imutável de um ano nos recursos com hash, CSP e proteção contra detecção indevida de tipo. O HTML dos tópicos contém 151 vínculos a 140 URLs de videoaulas. Não foi verificada a reprodução externa.
- Passaram 14 testes isolados do atualizador, incluindo exclusão mútua, retenção, repetição e reversões. A suíte simula rede e assinatura. Não se provocou falha em produção.
- Sem navegador disponível nesta sessão, ficaram pendentes os testes interativos de progresso, filtros, geração de listas, gabaritos, impressão e responsividade em produção. O build foi verificado na CI. Não se repetiu `npm run verify` na VPS.

## Automação e consumo

O timer persistente foi habilitado após a validação inicial. O disparo automático das 19h55min01s UTC terminou com código zero e o próximo foi agendado para 20h UTC. A consulta ocorre a cada cinco minutos, com precisão configurada de dez segundos. O serviço de execução única fica inativo entre consultas. A próxima integração real permitirá observar a substituição da primeira versão por uma nova, sem publicação artificial.

| Medida | Resultado |
| --- | --- |
| Estado, cache do consumidor e conteúdo instalado | 1,4 MiB |
| Código administrativo e Cosign | 28 KiB e 141 MiB, respectivamente |
| Consulta automática sem nova publicação | Cerca de 0,159 s de CPU e pico observado de 12,8 MiB, amostrados no cgroup do serviço |
| VPS compartilhada antes e depois | 1 vCPU, 1,1 GiB de RAM em uso nas duas amostras, disco livre de 24 para 23 GiB em valores arredondados |

As medidas da instalação excluem backups e cópias de preparação. A variação global do disco não pode ser atribuída ao site. O systemd não reteve CPU e memória do primeiro ciclo de instalação. A amostra da consulta periódica não representa uma instalação completa. O Caddy é compartilhado e não há processo de aplicação permanente dedicado ao site.

## Operação e rollback

Consultar o histórico com `sudo journalctl -u vestibular-livre.service -n 50` e a agenda com `systemctl list-timers vestibular-livre.timer`. A retenção está limitada a cinco versões válidas. O pacote não atualiza o próprio consumidor.

1. Suspender com `sudo systemctl disable --now vestibular-livre.timer` e esperar o serviço terminar.
2. Seguir o [procedimento de reversão](../DEPLOYMENT.md#primeiro-ciclo-operação-e-reversão) com o módulo gerenciado e `--rollback`, sob a conta dedicada, preservando a trava e o estado. Não editar o link manualmente.
3. Conferir HTTPS, conteúdo, logs e demais serviços antes de retomar com `sudo systemctl enable --now vestibular-livre.timer`.

A primeira publicação ainda não tem antecessora local. Se for preciso desfazer a implantação inicial, usar os backups protegidos da configuração, validar e coordenar a intervenção no Caddy compartilhado. Para versões posteriores, falhas na sonda de ativação acionam a reversão automática.
