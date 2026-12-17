#!/usr/bin/env bash
# Uso: ./tools/set-domain.sh https://www.tudominio.com
# Sustituye el marcador https://TU-DOMINIO.com en canonical, Open Graph, JSON-LD, sitemap y robots.
set -euo pipefail
[ $# -eq 1 ] || { echo "Uso: $0 https://www.tudominio.com"; exit 1; }
URL="${1%/}"
cd "$(dirname "$0")/.."
sed -i "s#https://TU-DOMINIO.com#${URL}#g" index.html sitemap.xml robots.txt
echo "Dominio configurado: ${URL}"
