#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

BACKEND_PORTS=(
  5000
  6004 6005 6006 6007 6008 6009
  6010 6011 6012 6013 6014 6015 6016 6017
  7000
)

echo "-> Backend dev processlarni to'xtatish..."
pkill -9 -f 'backend/scripts/start-dev.js' >/dev/null 2>&1 || true
pkill -9 -f 'node_modules/.bin/nest start .* --watch' >/dev/null 2>&1 || true
pkill -9 -f 'dist/apps/gateway/apps/gateway/src/main' >/dev/null 2>&1 || true

echo "-> Backend portlarni bo'shatish..."
for p in "${BACKEND_PORTS[@]}"; do
  PIDS="$(lsof -tiTCP:"$p" -sTCP:LISTEN 2>/dev/null || true)"
  if [ -n "$PIDS" ]; then
    kill -9 $PIDS >/dev/null 2>&1 || true
  fi
done

echo "-> Qolgan band portlar (bo'sh bo'lishi kerak):"
for p in "${BACKEND_PORTS[@]}"; do
  if lsof -tiTCP:"$p" -sTCP:LISTEN >/dev/null 2>&1; then
    echo "BUSY $p"
  fi
done
