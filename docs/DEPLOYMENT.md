# Hospedagem independente

## Compilação

Em uma máquina de desenvolvimento ou integração com Git, Node 24.14+ da linha 24 e npm 11, clone o projeto conforme o README. Na raiz execute `npm ci` e `npm run verify`. Confira a saída com `npm run preview`. Transfira somente o conteúdo gerado em `dist/` para um diretório novo na VPS, por exemplo `/var/www/vestibular-livre/v1/`. Conceda ao Nginx leitura dos arquivos e acesso aos diretórios.

## Domínio e Nginx

Em Debian ou Ubuntu, execute `sudo apt update` e depois `sudo apt install nginx certbot python3-certbot-nginx`. Aponte o registro A do domínio para o servidor e configure AAAA apenas se houver IPv6 funcional. Libere TCP 80 e 443.

Crie o primeiro link com `sudo ln -s /var/www/vestibular-livre/v1 /var/www/vestibular-livre/atual`. Em `/etc/nginx/sites-available/vestibular-livre`, substitua o domínio de exemplo.

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name estudos.example.org;
    root /var/www/vestibular-livre/atual;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

Ative o site uma vez e valide a configuração. Substitua o domínio também no Certbot.

```sh
sudo ln -s /etc/nginx/sites-available/vestibular-livre /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx --redirect -d estudos.example.org
sudo certbot renew --dry-run
```

Confira a página e os estilos via HTTPS, o redirecionamento HTTP e o retorno 404 em uma rota inexistente. Verifique a renovação automática no agendador do sistema.

## Acervo e atualizações

Para PDFs autorizados, coloque arquivos em `public/acervo/` antes do build. Esse diretório é ignorado pelo Git e copiado para `dist/acervo/`. Use caminhos relativos a essa pasta no catálogo. Para grandes volumes, publique em armazenamento independente e informe URLs HTTPS absolutas nos registros. Confira as permissões antes de cada publicação.

Para atualizar, use `git pull --ff-only` em uma cópia limpa, repita a instalação e as verificações e envie o novo build a uma pasta versionada. Troque o link com `sudo ln -sfnT /var/www/vestibular-livre/v2 /var/www/vestibular-livre/atual`. Confira o site novamente. Para reverter, aponte o link para a versão anterior.
