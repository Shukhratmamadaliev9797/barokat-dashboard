#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

PROFILE="${1:-stable}"

PROJECTS=()
PORTS=()
USE_STREAM_OUTPUT="true"

case "$PROFILE" in
  stable)
    PROJECTS=(shell main-warehouse pos core-settings)
    PORTS=(4200 4202 4205 4208 4214 4215)
    USE_STREAM_OUTPUT="true"
    ;;
  all|dev)
    PROJECTS=(shell main-warehouse clients suppliers workers core-settings pos branch-pos branch-movements branch-inventory branch-inspection branches online-shop inspection)
    PORTS=(4200 4201 4202 4203 4204 4205 4206 4207 4208 4209 4210 4211 4212 4213 4214 4215)
    USE_STREAM_OUTPUT="false"
    ;;
  *)
    echo "-> Noto'g'ri profil: $PROFILE"
    echo "-> Ruxsat etilgan qiymatlar: stable | all"
    exit 1
    ;;
esac

LOCK_FILE=".nx/dev-${PROFILE}.lock"

if [ -f "$LOCK_FILE" ]; then
  PREV_PID="$(cat "$LOCK_FILE" 2>/dev/null || true)"
  if [ -n "$PREV_PID" ] && kill -0 "$PREV_PID" 2>/dev/null; then
    echo "-> dev:stable allaqachon ishlayapti (PID: $PREV_PID)."
    echo "-> Ikkinchi nusxa ochilmadi."
    exit 0
  fi
fi

mkdir -p .nx
echo $$ > "$LOCK_FILE"
cleanup_lock() {
  rm -f "$LOCK_FILE"
}
trap cleanup_lock EXIT INT TERM

echo "-> Stale frontend dev processlar to'xtatilmoqda..."
pkill -9 -f 'frontend/node_modules/.bin/nx run-many -t dev' >/dev/null 2>&1 || true
pkill -9 -f 'frontend/node_modules/.bin/vite' >/dev/null 2>&1 || true
pkill -9 -f 'nx run core-settings:dev' >/dev/null 2>&1 || true
pkill -9 -f 'nx run shell:dev' >/dev/null 2>&1 || true
pkill -9 -f 'nx run main-warehouse:dev' >/dev/null 2>&1 || true
pkill -9 -f 'nx run pos:dev' >/dev/null 2>&1 || true

echo "-> Kerakli portlar bo'shatilmoqda..."
for p in "${PORTS[@]}"; do
  PIDS="$(lsof -tiTCP:$p -sTCP:LISTEN 2>/dev/null || true)"
  if [ -n "$PIDS" ]; then
    kill -9 $PIDS >/dev/null 2>&1 || true
  fi
done

echo "-> Nx daemon reset..."
npx nx reset >/dev/null

echo "-> Selective Vite cache tozalash..."
rm -rf node_modules/.vite/apps/shell
rm -rf node_modules/.vite/apps/warehouse/main-warehouse
rm -rf node_modules/.vite/apps/warehouse/pos
rm -rf node_modules/.vite/apps/warehouse/inspection
rm -rf node_modules/.vite/apps/branch/branch-inspection
rm -rf node_modules/.vite/apps/core-settings
rm -rf node_modules/__mf__virtual
find apps -type d -name ".__mf__temp" -prune -exec rm -rf {} +

echo "-> Dev serverlar ishga tushirilmoqda (profil: $PROFILE)..."
if [ "$USE_STREAM_OUTPUT" = "true" ]; then
  NX_DAEMON=false NX_PLUGIN_NO_TIMEOUTS=true npx nx run-many -t dev -p "${PROJECTS[@]}" --outputStyle=stream
else
  NX_DAEMON=false NX_PLUGIN_NO_TIMEOUTS=true npx nx run-many -t dev -p "${PROJECTS[@]}"
fi
