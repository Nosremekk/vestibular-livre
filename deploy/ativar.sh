#!/bin/sh
# Troca local do link da versão. Execute no servidor somente após validar o pacote.
set -eu
base=${1:?Informe a raiz da instalação}
versao=${2:?Informe o nome do diretório da versão}
case "$versao" in
  ''|.*|*[!a-zA-Z0-9._-]*) echo "Versão inválida" >&2; exit 1 ;;
esac
cd "$base"
destino="versoes/$versao"
for item in index.html 404.html listas/index.html enem/matematica/index.html robots.txt; do
  if [ ! -s "$destino/$item" ]; then
    echo "Versão incompleta em $destino/$item" >&2
    exit 1
  fi
done
if [ -e atual ] && [ ! -L atual ]; then
  echo "O caminho atual não é um link simbólico" >&2
  exit 1
fi
if [ -L atual ]; then
  printf 'Anterior: %s\n' "$(readlink atual)"
fi
temporario=".ativar-$$"
ln -s "$destino" "$temporario"
mv -Tf "$temporario" atual
printf 'Ativa: %s\n' "$(readlink atual)"
