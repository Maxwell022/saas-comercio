#!/bin/bash
# Executado pela imagem do MySQL apenas na primeira inicialização (volume vazio).
# Aplica todas as migrations e depois todos os seeds.
set -euo pipefail

# Os arquivos começam com DDMMAAAA: ordena pela data real (AAAAMMDD) e depois pelo nome.
list_sql() {
  local file name
  for file in "$1"/*.sql; do
    [ -e "$file" ] || continue
    name=$(basename "$file")
    printf '%s\t%s\n' "${name:4:4}${name:2:2}${name:0:2}" "$file"
  done | LC_ALL=C sort | cut -f2-
}

# Arquivos do mesmo dia não têm ordem definida entre si, e as tabelas filhas podem
# vir antes de "Usuarios"; por isso a checagem de FK fica desligada só nesta carga.
run_dir() {
  local file
  while IFS= read -r file; do
    echo "[init] $file"
    MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -u root \
      --default-character-set=utf8mb4 \
      --init-command="SET SESSION foreign_key_checks=0" \
      "$MYSQL_DATABASE" < "$file"
  done < <(list_sql "$1")
}

run_dir /database/migrations
run_dir /database/seeds
