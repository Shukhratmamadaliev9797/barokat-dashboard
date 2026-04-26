#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$ROOT_DIR"

echo "-> Docker backend servislar hot-dev CORS bilan ishga tushirilmoqda..."
docker compose -f docker-compose.yml -f docker-compose.hotdev.yml up -d \
  postgres \
  gateway \
  app \
  main-warehouse \
  clients \
  workers \
  pos \
  branch \
  online-shop \
  inspection \
  suppliers \
  branch-pos \
  core-settings \
  branch-movements \
  branch-user \
  branch-inventory

echo "-> Docker frontend containerlari to'xtatilmoqda..."
docker compose stop \
  shell \
  frontend-main-warehouse \
  frontend-clients \
  frontend-workers \
  frontend-pos \
  frontend-branches \
  frontend-online-shop \
  frontend-inspection \
  frontend-suppliers \
  frontend-branch-pos \
  frontend-branch-movements \
  frontend-branch-inventory \
  frontend-core-settings \
  frontend-branch-user >/dev/null || true

echo "-> Frontend hot-reload rejimi ishga tushirilmoqda (all profile)..."
echo "-> Frontend URL: http://localhost:4200"
echo "-> Backend URL: http://localhost:9000"
cd "$ROOT_DIR/frontend"
npm run dev -- all
