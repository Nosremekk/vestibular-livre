# Implantação estática com Nginx

Este procedimento prepara uma VPS Linux com GNU tar e coreutils. Execute as etapas remotas somente depois de obter autorização, confirmar o domínio e revisar a configuração existente. Preserve outros serviços. Nenhum comando abaixo publica uma release no GitHub.

## 1. Preparar o pacote localmente

Escolha o SHA completo de uma revisão aprovada. Trabalhe em um clone limpo com Node.js 24.14 ou posterior da linha 24, npm 11, Python 3.12, Poppler e Git.

```sh
git clone https://github.com/Nosremekk/vestibular-livre.git
cd vestibular-livre
git switch --detach "${REVISAO:?Informe o SHA aprovado}"
npm ci
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r scripts/lists/requirements-test.txt
```

Edite `data/projeto.json` **antes de gerar**. O campo `site` aceita a origem pública HTTPS na raiz do domínio, em minúsculas, sem credenciais, porta, caminho ou consulta. Mantenha `null` enquanto o endereço estiver indefinido. Nessa condição o pacote funciona sem URLs canônicas, sitemap ou endereço nos PDFs. Com domínio confirmado, gere novamente os PDFs e o site. Confira o endereço nos dois formatos.

```sh
set -eu
npm run check
npm test
python -m scripts.lists.generate --predefinidas
python -m unittest discover -s tests -p 'test_*.py' -v
npm run verify
npm run pacote
pacote="vestibular-livre-v$(node -p "require('./package.json').version").tar.gz"
(cd output && sha256sum -c "$pacote.sha256" && tar -tzf "$pacote")
```

O [empacotador](../scripts/empacotar.ts) valida rotas, metadados, referências locais, compatibilidade com a política de segurança e o sitemap quando aplicável. Ele admite o HTML esperado, CSS e JavaScript do Astro com hash, favicon, regras de indexação e PDFs predefinidos. Recusa links simbólicos e arquivos inesperados. O arquivo em `output/` contém os arquivos de `dist/` diretamente na raiz, com modo 0644 e identificadores de proprietário normalizados. O manifesto SHA-256 é separado. Registre a revisão, o hash e a data da operação fora da pasta pública.

## 2. Preparar o servidor e transferir

Use uma conta de implantação sem privilégios de administração do Nginx. Prepare previamente `/var/www/vestibular-livre/versoes` e o diretório privado `$HOME/entrada` dessa conta. O servidor web precisa apenas de leitura e travessia na árvore pública. Não dê permissão de escrita ao processo do Nginx. Use um destino SSH configurado localmente, com chave do servidor verificada.

```sh
scp "output/$pacote" "output/$pacote.sha256" deploy/ativar.sh \
  deploy/vestibular-livre.conf "${DESTINO:?Informe o destino SSH}:entrada/"
```

Na VPS, confira também o hash por um canal confiável. A soma enviada com o pacote permite detectar corrupção durante a transferência. Extraia somente pacotes de procedência confirmada.

```sh
set -eu
cd "$HOME/entrada"
base=/var/www/vestibular-livre
pacote=vestibular-livre-v0.1.0-beta.1.tar.gz
sha256sum -c "$pacote.sha256"
tar -tzf "$pacote"
versao="${pacote%.tar.gz}-$(date -u +%Y%m%dT%H%M%SZ)"
umask 022
mkdir "$base/versoes/$versao"
tar -xzf "$pacote" --no-same-owner -C "$base/versoes/$versao"
anterior=$(readlink "$base/atual" || true)
printf 'Versão anterior %s\n' "$anterior"
sh ativar.sh "$base" "$versao"
```

Guarde o valor de `anterior` antes de encerrar a sessão. O [script](../deploy/ativar.sh) confere arquivos essenciais e troca o link `atual` por renomeação no mesmo diretório. Uma pasta existente chamada `atual` não será substituída. Execute uma implantação por vez. Nas atualizações de conteúdo, o Nginx continua em execução.

## 3. Configurar domínio, certificado e Nginx

Aponte o registro A e, somente com IPv6 funcional, o AAAA. Libere as portas 80 e 443. Verifique a configuração ativa, eventuais proxies e os certificados existentes antes de habilitar qualquer bloco novo. O [modelo](../deploy/vestibular-livre.conf) pressupõe os tipos MIME padrão carregados pelo Nginx no contexto `http`. Substitua todas as ocorrências de `DOMINIO` pelo nome DNS confirmado, sem o protocolo. Adapte os caminhos dos certificados e os listeners IPv6 ao ambiente.

Em uma instalação nova em Debian ou Ubuntu com Nginx e Certbot, prepare `/var/www/acme` para o desafio HTTP. Se ainda não houver certificado, habilite inicialmente apenas o bloco da porta 80 do modelo para esse domínio. Confira o atendimento de `/.well-known/acme-challenge/`. Valide antes de cada recarga.

```sh
sudo nginx -t && sudo systemctl reload nginx
sudo certbot certonly --webroot -w /var/www/acme -d "${DOMINIO:?Informe o nome DNS}"
```

Depois, habilite o modelo completo como configuração dedicada em `/etc/nginx/sites-available/`, incluída uma única vez por `sites-enabled/`. O bloco `map` deve ficar fora dos blocos `server`. Confira os caminhos emitidos pelo Certbot e a renovação agendada, incluindo a recarga do Nginx após renovação. Não copie as chaves para o projeto.

```sh
sudo nginx -t && sudo systemctl reload nginx
sudo certbot renew --dry-run
```

O modelo redireciona HTTP para HTTPS com 308, preserva o caminho e a consulta, devolve o HTML próprio com status 404 e usa gzip. HTML, robots e sitemap exigem revalidação. Recursos com hash podem ficar em cache por um ano, PDFs por uma hora e o favicon por um dia. A política de segurança permite recursos da própria origem, bloqueia incorporação, objetos e scripts inline. Mantenha esses cabeçalhos inclusive nos erros. O modelo desativa o registro de acessos HTTPS. Confira também logs de erro, proxies e retenção de dados do provedor.

## 4. Conferir e reverter

```sh
url="https://${DOMINIO:?Informe o nome DNS}"
curl -sSI "http://$DOMINIO/listas/?topico=areas"
for caminho in / /enem/matematica/ /listas/ /listas/funcoes.pdf /robots.txt /sitemap.xml; do
  curl -fsSI "$url$caminho"
done
test "$(curl -sS -o /dev/null -w '%{http_code}' "$url/rota-inexistente/")" = 404
```

Confira redirecionamento, certificado, cache, tipos MIME e cabeçalhos. Abra uma aula, marque e desmarque um tópico após recarregar, gere uma lista e imprima com e sem respostas. Confirme o PDF, sua paginação e os links oficiais. A mudança de domínio ou de HTTP para HTTPS cria outra origem de armazenamento no navegador.

Se houver falha e uma versão anterior válida, execute na VPS e repita a conferência.

```sh
cd "$HOME/entrada"
test -n "${anterior:?Consulte a versão anterior registrada}"
sh ativar.sh "$base" "${anterior##*/}"
```

Guarde a versão anterior até validar a nova. A primeira publicação não dispõe de versão anterior. Nesse caso, não libere o tráfego antes de verificar a instalação. Restaure separadamente a configuração anterior do Nginx se ela também tiver mudado.

## Acervo autorizado

Os quatro PDFs de listas são referenciais. Para um PDF de reprodução autorizada, siga a [política de conteúdo](CONTENT_POLICY.md). O modelo serve `/acervo/` a partir de `/var/www/vestibular-livre/compartilhado/acervo/`. Só aceita PDFs com segmentos de letras ASCII, números, hífen ou sublinhado. Transfira e confira o arquivo separadamente antes de publicar o link. Não deixe comprovantes, originais de pesquisa ou material privado nessa pasta. Para ensaio local, `public/acervo/` é ignorado pelo Git. Use um clone limpo para empacotar. Uma hospedagem independente também pode ser indicada por URL HTTPS no catálogo.
