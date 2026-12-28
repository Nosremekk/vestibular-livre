# Distribuição automática com Caddy e systemd

O site é estático. O GitHub compila, testa e distribui os arquivos. A VPS consulta o canal público a cada cinco minutos com um serviço de execução única. O Caddy serve apenas o diretório público ativo. O [registro da primeira instalação](reports/07d-production-deployment.md) descreve a produção ativa. O [relatório 07B](reports/07b-deployment.md) é uma fotografia anterior à implantação. O [relatório 07C](reports/07c-automatic-deployment.md) descreve o protocolo e os ensaios. O [guia Nginx](DEPLOYMENT_NGINX.md) é uma alternativa para instalações independentes. Não instale outro servidor HTTP na VPS compartilhada.

## Conferir a distribuição sem implantar

Em um clone limpo do commit em avaliação, prepare o [ambiente de build](DEPLOYMENT_NGINX.md#1-preparar-o-pacote-localmente) com GNU tar, Python 3.12 e Poppler. Ative o ambiente virtual com os requisitos de teste e execute na raiz do repositório.

```sh
set -eu
python -m scripts.lists.generate --predefinidas
python -m unittest discover -s tests -p 'test_*.py' -v
npm run verify
npm run pacote -- --distribuir
python -m deploy.conferir
```

O manifesto local usa o SHA de `HEAD` e o número de execução 1 fora do Actions. Essa conferência compara bytes com o build local. Para validar uma publicação real antes da instalação, use o Cosign da versão indicada abaixo, instalado em `/usr/local/bin/cosign`. Execute na raiz da revisão aprovada. O ensaio usa apenas downloads públicos e uma pasta temporária. Compare o SHA impresso com a execução mais recente aprovada da main.

```sh
python3 -EsB - <<'PYTHON'
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from deploy.pacote import baixar, candidato, extrair

numero, commit = candidato()
site = json.loads(Path("data/projeto.json").read_text())["site"]
with TemporaryDirectory() as tmp:
    pasta = Path(tmp)
    dados = baixar(pasta, numero, commit, site)
    arquivos = extrair(dados, pasta / "site", site)
    print(numero, commit, len(arquivos))
PYTHON
```

## Pré-condições de uma instalação futura por SSH

1. Obtenha autorização específica para acessar e modificar a VPS, o destino SSH, a chave de host esperada e a janela de manutenção. Use credenciais externas ao repositório. Não registre saídas sensíveis em issues, logs públicos ou commits.
2. Confirme a integração à main e a primeira execução bem-sucedida do workflow `verify.yml` com a pré-release `site-<SHA completo>`. Confira na página da execução que o job de publicação terminou e os quatro anexos estão visíveis. A consulta antes da primeira publicação pode encontrar uma execução antiga sem pacote.
3. Revalide DNS A e AAAA do endereço em `data/projeto.json`, acesso a HTTPS, relógio, espaço em disco, Ubuntu 24.04 x86_64, Python 3.12, systemd e acesso administrativo autorizado. A auditoria 07B encontrou NXDOMAIN. Não invente o destino do registro, nem habilite IPv6 sem confirmar a rota.
4. Faça um inventário de leitura com `docker compose ls`, `docker ps` e a inspeção seletiva de montagens do Caddy. Descubra o diretório de trabalho, arquivos Compose e overrides, projeto, serviço, imagem, usuário, Caddyfile, imports, volumes e procedimento de recarga em uso. Evite imprimir variáveis de ambiente e segredos. Registre localmente os estados HTTP e TLS dos demais domínios antes de qualquer mudança. Sem permissão para confirmar esses dados, interrompa a instalação.
5. Faça cópias protegidas dos arquivos vigentes inclusive overrides e prepare a restauração. Os caminhos e o nome do usuário abaixo são uma proposta para a nova instalação. Verifique conflitos antes de usá-los. Não substitua contas, pastas ou unidades pré-existentes sem revisar sua finalidade.

## Revisão e transferência

Em uma estação confiável, defina `REVISAO` com o SHA aprovado e `DESTINO` com um alias SSH confirmado. Revise as diferenças, especialmente workflow, atualizador, unidades e configuração do domínio. Use Bash nas duas máquinas. A instalação do atualizador é manual e separada dos pacotes de conteúdo.

```sh
git clone https://github.com/Nosremekk/vestibular-livre.git
cd vestibular-livre
git switch --detach "${REVISAO:?Informe o SHA aprovado}"
git status --short
ssh "${DESTINO:?Informe o destino autorizado}" 'umask 077 && mkdir "$HOME/entrada-vl"'
scp deploy/{atualizar.py,pacote.py,vestibular-livre.service,vestibular-livre.timer,Caddyfile.exemplo,compose.exemplo.yaml} data/projeto.json "$DESTINO:entrada-vl/"
```

Na VPS, revise o material transferido em `$HOME/entrada-vl`. Use shell Bash. Verifique ferramentas existentes antes de instalar. Bastam Python 3, certificados CA, curl e o Cosign para o consumidor. Ele não precisa de Git, npm, Docker, credenciais do GitHub ou privilégios administrativos. O administrador prepara a conta e instala o código. Nunca adicione a conta do atualizador aos grupos sudo ou docker.

```sh
set -eu
cd "$HOME/entrada-vl"
sudo useradd --system --user-group --home-dir /var/lib/vestibular-livre --no-create-home --shell /usr/sbin/nologin vestibular-livre
sudo install -d -m 0755 /opt/vestibular-livre/deploy /etc/vestibular-livre
sudo install -o root -g root -m 0644 atualizar.py pacote.py /opt/vestibular-livre/deploy/
sudo install -o root -g root -m 0644 projeto.json /etc/vestibular-livre/
sudo install -d -o vestibular-livre -g vestibular-livre -m 0750 /var/lib/vestibular-livre
sudo install -d -o vestibular-livre -g vestibular-livre -m 0755 /var/lib/vestibular-livre/publico
sudo install -o root -g root -m 0644 vestibular-livre.service vestibular-livre.timer /etc/systemd/system/
sudo systemd-analyze verify /etc/systemd/system/vestibular-livre.{service,timer}
sudo systemctl daemon-reload
```

Confira a versão e a origem do [Cosign](https://github.com/sigstore/cosign/releases/tag/v3.1.7). Para esta arquitetura, confira o digest publicado antes da instalação. Não substitua um binário compartilhado existente. Se necessário, reserve outro caminho exclusivo e adapte a referência absoluta em `deploy/pacote.py` na revisão local do administrador.

```sh
test "$(uname -m)" = x86_64
test ! -e /usr/local/bin/cosign
curl -fLsS --proto '=https' --proto-redir '=https' -o cosign-linux-amd64 \
  https://github.com/sigstore/cosign/releases/download/v3.1.7/cosign-linux-amd64
echo '51c91de4d1a42872db0067b48518175e8cb08f6c1d53c21bdc8cb1c552f53afe  cosign-linux-amd64' | sha256sum -c -
sudo install -o root -g root -m 0755 cosign-linux-amd64 /usr/local/bin/cosign
sudo -H -u vestibular-livre /usr/local/bin/cosign version
```

Permita saída HTTPS para a API pública e os downloads do GitHub, serviços de confiança do Sigstore e o domínio do site. O relógio deve estar sincronizado. A soma do binário pressupõe confiança nessa revisão do projeto. Preserve a verificação TLS e as verificações de identidade.

## Caddy e Docker Compose

- Compare o [fragmento Compose](../deploy/compose.exemplo.yaml) com o projeto real. Acrescente somente a nova entrada à lista de volumes do serviço confirmado. Monte a pasta **pai** `publico` em modo somente leitura. O link `atual` é relativo a ela. Montar apenas o destino do link fixaria a versão inicial. O estado privado e o cache do Cosign ficam fora da montagem.
- Obtenha o nome DNS a partir da cópia confirmada de `projeto.json`. Renderize o [fragmento Caddy](../deploy/Caddyfile.exemplo) antes de incluí-lo no arquivo ou import já adotado. Não substitua os demais blocos nem a configuração global.

```sh
dominio=$(python3 -c 'import json,urllib.parse; print(urllib.parse.urlsplit(json.load(open("projeto.json"))["site"]).hostname)')
sed "s/^DOMINIO /$dominio /" Caddyfile.exemplo > site.caddy
```

- Com os argumentos reais de projeto e arquivos, valide `docker compose config -q` e inspecione a configuração mesclada em ambiente privado. Compare com a anterior. Valide o Caddyfile completo com `caddy validate --config CAMINHO_CONFIRMADO --adapter caddyfile` usando a imagem e os módulos em uso antes de ativar. Não presuma que o container já vê um arquivo novo do host.
- Se o volume já for visível, prefira a recarga nativa do Caddy. Uma nova montagem pode exigir recriar o serviço compartilhado. Confirme separadamente a autorização e a tolerância à interrupção. Se autorizado, limite a operação ao serviço identificado com `docker compose up -d --no-deps NOME_CONFIRMADO`, preservando os mesmos argumentos do projeto. Nunca use `down`, limpeza de volumes ou recriação global.
- Teste os outros domínios e os certificados após a alteração. Antes da primeira ativação, a raiz pode devolver 404. Confirme o redirecionamento, a emissão de certificado válido e a acessibilidade do domínio por HTTPS a partir da própria VPS. A sonda do atualizador exige o corpo estático exato, sem autenticação adicional, transformação pelo proxy ou redirecionamento.

## Primeiro ciclo, operação e reversão

```sh
sudo systemctl start vestibular-livre.service
sudo journalctl -u vestibular-livre.service -n 50 --no-pager
sudo readlink /var/lib/vestibular-livre/publico/atual
curl -sSI "http://$dominio/listas/"
for rota in / /enem/matematica/ /listas/ /listas/funcoes.pdf /sitemap.xml /favicon.svg; do
  curl -fsSI "https://$dominio$rota"
done
test "$(curl -sS -o /dev/null -w '%{http_code}' "https://$dominio/inexistente/")" = 404
```

Confira se o link aponta ao commit esperado. Valide currículo, links, progresso, geração de listas, gabaritos e impressão no navegador. Reconfira a saúde dos demais projetos. **Somente após sucesso**, habilite o timer.

```sh
sudo systemctl enable --now vestibular-livre.timer
systemctl list-timers vestibular-livre.timer
sudo journalctl -fu vestibular-livre.service
```

Para suspender, use `sudo systemctl disable --now vestibular-livre.timer` e espere o término de qualquer execução. Confira `systemctl show -p ActiveState vestibular-livre.service`. Não mate um serviço em ativação. Para recuperar a versão anterior, use a mesma trava e o mesmo estado do atualizador.

```sh
cd /opt/vestibular-livre
sudo -H -u vestibular-livre /usr/bin/python3 -EsB -m deploy.atualizar --rollback
```

Pode-se passar o SHA completo de uma das versões válidas após `--rollback`. Não use `ativar.sh` ou altere o link diretamente em uma instalação gerenciada. A reversão preserva o maior número de execução já aceito. O timer ignora execuções anteriores e a versão revertida. Mantenha o timer suspenso durante a investigação. Para retomar, habilite-o novamente. Corrija uma versão rejeitada em um novo commit revisado. Se a falha for apenas de infraestrutura, corrija a causa antes de publicar outra execução por novo commit. Não contorne assinatura ou integridade.

Na primeira ativação sem versão anterior, uma falha de saúde remove o link novo. Restaure as cópias do Caddyfile e do Compose conforme o plano acordado, valide, recarregue ou recrie apenas o serviço autorizado e confira os demais domínios. Se o processo for interrompido durante a troca, a próxima execução recupera o último estado confirmado antes de buscar outro pacote.

## Mudanças futuras

Edite o domínio somente em `data/projeto.json`, regenere os PDFs, revise o build e coordene DNS, Caddy e atualização da cópia local protegida do JSON antes de retomar o timer. Suspender a automação é obrigatório durante essa troca. Para alterar o consumidor ou as unidades, revise e instale os arquivos manualmente a partir da nova revisão aprovada e repita a validação do systemd. O pacote nunca atualiza o próprio consumidor.

## Retirada por expiração ou revogação

O limite de validade no empacotamento bloqueia builds futuros. Ele não desativa o PDF já servido. O atualizador verifica a procedência do pacote e pode restaurar uma versão válida tecnicamente, mas sem direitos vigentes. Não há remoção automática por licença. Antes de liberar um integral, exigir permissão compatível com histórico Git público, cópias independentes e permanência dos artefatos. Se houver obrigação de apagar todas as cópias, manter a referência. A retirada abaixo exige responsável autorizado e não foi executada na 08I.

1. Manter calendário de vencimentos com responsável e aviso antecipado. Identificar todas as listas que incluem o item, URLs, hashes, pacotes, versões implantadas e canais afetados. Na revogação urgente, solicitar ao operador bloqueio imediato das rotas exatas no domínio e suspensão temporária do timer durante a contenção. Não interromper outros sites.
2. Remover simultaneamente a aprovação e o PDF integral em PR, preservando a referência. Validar, publicar nova versão assinada e ativar por procedimento autorizado. Confirmar por GET sem cache que o arquivo integral não é entregue (404 ou 410), que os links sumiram e que a referência e o gabarito continuam disponíveis. Invalidar caches controlados e conferir variantes de URL.
3. Identificar todas as versões locais afetadas, inclusive a anterior e a de recuperação. Impedir reversão para elas e retirar cópias servíveis com autorização. Manter o bloqueio por caminho até validar também um destino seguro de rollback. Não confiar apenas na retenção de cinco versões. Retomar o timer somente após confirmar o estado seguro.
4. Conferir GitHub Releases por commit, artefatos do Actions, tags, histórico e eventuais espelhos. Solicitar a retirada dos pacotes afetados aos responsáveis conforme permissões e imutabilidade. Não substituir ativos assinados nem reescrever o histórico. Acionar suporte da plataforma e assessoria jurídica se necessário. Registrar protocolo, horários, respostas HTTP, hashes e pendências sem dados pessoais. Downloads, caches de terceiros e clones podem persistir.
