#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$ROOT_DIR"
echo "-> Local frontend dev processlarini to'xtirishga urinilmoqda..."
pkill -9 -f 'frontend/node_modules/.bin/vite' >/dev/null 2>&1 || true
pkill -9 -f 'frontend/node_modules/.bin/nx run-many -t dev' >/dev/null 2>&1 || true
pkill -9 -f 'nx run shell:dev' >/dev/null 2>&1 || true
pkill -9 -f 'nx run online-shop:dev' >/dev/null 2>&1 || true

echo "-> Docker frontend + backend to'liq qayta ishga tushirilmoqda..."
docker compose up -d

echo "-> Frontend URL: http://localhost:8000"
echo "-> Backend URL: http://localhost:9000"
