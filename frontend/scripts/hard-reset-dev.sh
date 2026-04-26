#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "-> Frontend dev processlarni to'xtatish..."
pkill -9 -f 'frontend/node_modules/.bin/nx run-many -t dev' >/dev/null 2>&1 || true
pkill -9 -f 'frontend/node_modules/.bin/cross-env NX_DAEMON=false NX_PLUGIN_NO_TIMEOUTS=true nx run-many -t dev' >/dev/null 2>&1 || true
pkill -9 -f 'frontend/node_modules/.bin/vite' >/dev/null 2>&1 || true
pkill -9 -f 'node_modules/nx/src/project-graph/plugins/isolation/plugin-worker' >/dev/null 2>&1 || true

echo "-> Frontend portlarni bo'shatish (4200-4215)..."
for p in 4200 4201 4202 4203 4204 4205 4206 4207 4208 4209 4210 4211 4212 4213 4214 4215; do
  PIDS="$(lsof -tiTCP:$p -sTCP:LISTEN 2>/dev/null || true)"
  if [ -n "$PIDS" ]; then
    kill -9 $PIDS >/dev/null 2>&1 || true
  fi
done

echo "-> Cache tozalash..."
bash scripts/clean-outdated-optimize-dep.sh

echo "-> Tayyor. Endi ishga tushiring: npm run dev:stable"
