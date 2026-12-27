# 07D — Implantação em produção

**27/12/2026 — Instalação interrompida antes de alterar a VPS.** O DNS aponta para o servidor correto. A conexão TLS com `vestibular.nosreme.cloud` falhou antes de uma resposta HTTP. Nenhuma versão foi instalada e o timer não está habilitado.

## Distribuição verificada

O [PR #11](https://github.com/Nosremekk/vestibular-livre/pull/11) foi integrado à main em `53950653cfe297b855c997ea63004357d1171f4b`. Os jobs verificar e publicar da [execução 39](https://github.com/Nosremekk/vestibular-livre/actions/runs/52158415954) passaram no push desse commit. A [pré-release correspondente](https://github.com/Nosremekk/vestibular-livre/releases/tag/site-53950653cfe297b855c997ea63004357d1171f4b) contém os quatro anexos esperados.

Em diretório temporário, o binário oficial Cosign 3.1.7 para Linux amd64 passou na conferência do SHA-256 fixado no [guia](../DEPLOYMENT.md). O ensaio usou uma cópia do verificador com apenas o caminho do executável ajustado. A assinatura real do manifesto passou nas verificações de identidade do workflow da main, emissor OIDC, evento push e commit. O número de execução, domínio, nome, tamanho e soma conferiram com o pacote e o anexo de checksum.

| Medida do artefato | Resultado |
| --- | --- |
| Pacote | 54.905 bytes |
| SHA-256 | `fbe5c7bd80a9aaccb319e6bc17f4625028bd32b55b38d867d347349aff2f02a7` |
| Conteúdo extraído | 788.571 bytes em 87 arquivos, incluindo 69 páginas HTML |

## Infraestrutura e impedimento

Ubuntu 24.04.5 LTS x86_64, Python 3.12.3, relógio sincronizado, Docker ativo e Compose 5.7.0. A configuração consultada declara Caddy 2 e passou em `docker compose config -q`. Não há montagem dedicada ao Vestibular Livre nesse arquivo.

O acesso ao Docker foi recusado e o sudo exige autenticação interativa. Sem confirmar o projeto ativo, overrides, montagens e procedimento de recarga, o guia exige interromper a instalação. Não houve edição de configurações, instalação de serviços, recarga ou recriação de containers.

A arquitetura prevista usa o Caddy existente com montagem somente para leitura de `publico`, link relativo `atual` e estado privado separado. O consumidor terá conta dedicada sem privilégios administrativos e código protegido. Se uma nova montagem exigir recriação, apresentar estimativa de indisponibilidade e obter autorização específica antes da intervenção.

## Resultados dos testes

| Verificação | Resultado |
| --- | --- |
| DNS | A coincide com a interface pública da VPS. Sem resposta AAAA |
| HTTP e HTTPS | HTTP 308 para a URL HTTPS correta. Falha no handshake TLS com alerta interno. Certificado e renovação pendentes |
| Conteúdo extraído | Presentes início, ENEM, Matemática, 61 páginas de tópicos, listas, favicon e HTML de erro. As 68 URLs distintas do sitemap apontam para páginas locais existentes no domínio esperado |
| PDFs | Quatro arquivos legíveis pelo Poppler, cada um com uma página e referência ao domínio oficial |
| Atualizador | 14 testes de `tests/test_atualizacao.py` passaram em isolamento. Incluem repetição, trava, retenção, ativação, recuperação e rollback automático e manual. A suíte simula rede e assinatura. A validação da pré-release acima foi real |
| Unidades | `systemd-analyze verify` aceitou os arquivos da revisão. Timer ausente no sistema |
| Continuidade | Três endereços de referência mantiveram os mesmos códigos nas duas rodadas HTTPS, dois 200 e um 403 preexistente. Não houve intervenção entre as medições |

Faltam verificar em produção a igualdade dos bytes servidos, HTTP 404, cabeçalhos, cache, compressão, downloads e navegação. Não foram testados nesta etapa reprodução de aulas, progresso local, geração de listas, gabaritos, impressão e responsividade em navegador. Sem npm no host, não se repetiu localmente `npm run verify`. A referência de build é a execução aprovada no GitHub.

## Recursos

A VPS compartilhada tinha 1 vCPU, 1,1 GiB de RAM em uso de 3,8 GiB, 2,7 GiB disponíveis e 24 GiB livres em disco. As sondas HTTPS de referência levaram de 29 a 88 ms na primeira rodada e de 18 a 27 ms na segunda. São amostras pontuais. Não houve instalação para medir espaço ocupado em produção, CPU, memória em atualização ou repouso, latência do site ou impacto após a mudança.

## Retomada e manutenção

1. Disponibilizar acesso administrativo autorizado. Revalidar a execução aprovada mais recente, conferir o inventário ativo, registrar a referência dos serviços e proteger cópias das configurações antes de editá-las.
2. Seguir o [guia de instalação](../DEPLOYMENT.md), validar Compose e Caddy, preferir recarga nativa e confirmar TLS. Executar o primeiro ciclo manual do serviço. Se a primeira sonda falhar, conferir a remoção do link novo e restaurar as configurações anteriores.
3. Só após aprovação dos testes, habilitar `vestibular-livre.timer`. A unidade prevê consulta a cada cinco minutos, com precisão de dez segundos. Conferir o próximo disparo, a ausência de reinstalação, a retenção de até cinco versões e os registros em `journalctl -u vestibular-livre.service`.
4. Para reversão após instalação, suspender o timer com `sudo systemctl disable --now vestibular-livre.timer`, esperar o serviço terminar e executar o módulo gerenciado com `--rollback` conforme o guia, sob a conta dedicada. Não trocar o link manualmente. Conferir HTTPS, conteúdo e journal antes de retomar com `sudo systemctl enable --now vestibular-livre.timer`.

## Retomada da 07D em 27/12/2026

A main permaneceu no commit verificado. A nova consulta confirmou que o timer continua ausente e que a conexão TLS do subdomínio ainda falha. Os três endereços de referência mantiveram as respostas anteriores. A validação estática das unidades systemd passou novamente.

A sessão de automação não dispõe de terminal interativo para autenticar o sudo. Foi preparado um diagnóstico local para execução pelo mantenedor em SSH, com consulta seletiva ao Docker e registro privado das montagens e da configuração ativa. A autenticação no terminal do mantenedor não concede privilégios à automação. O inventário executado pelo mantenedor confirmou Caddy 2.11.9 em execução, um arquivo Compose ativo e correspondência exata entre o Caddyfile local e o montado no container. A recarga nativa está disponível, mas a montagem pública dedicada está ausente. O mantenedor autorizou a recriação limitada ao Caddy e eventual restauração.

A configuração candidata passou em `docker compose config -q`. O único acréscimo ao Compose é a montagem pública somente para leitura. A validação na imagem ativa, os backups e a instalação administrativa ainda aguardam execução interativa. A preparação dos scripts não alterou serviços.
