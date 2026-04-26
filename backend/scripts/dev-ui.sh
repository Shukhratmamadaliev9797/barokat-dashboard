#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PID_FILE="$ROOT_DIR/.logs/dev/.dev-ui.pid"
RAW_LOG="$ROOT_DIR/.logs/dev/.runner.log"

mkdir -p "$ROOT_DIR/.logs/dev"

cleanup() {
  if [ -f "$PID_FILE" ]; then
    DEV_PID="$(cat "$PID_FILE" || true)"
    if [ -n "${DEV_PID:-}" ] && kill -0 "$DEV_PID" >/dev/null 2>&1; then
      # Stop the whole process group to avoid orphaned nest watchers.
      kill -INT -- "-$DEV_PID" >/dev/null 2>&1 || kill -INT "$DEV_PID" >/dev/null 2>&1 || true
      sleep 1
      kill -9 -- "-$DEV_PID" >/dev/null 2>&1 || kill -9 "$DEV_PID" >/dev/null 2>&1 || true
    fi
    rm -f "$PID_FILE"
  fi
}

trap cleanup EXIT INT TERM

cd "$ROOT_DIR"

if [ -f "$PID_FILE" ]; then
  OLD_PID="$(cat "$PID_FILE" || true)"
  if [ -n "${OLD_PID:-}" ] && kill -0 "$OLD_PID" >/dev/null 2>&1; then
    echo "Backend dev allaqachon ishlayapti (PID: $OLD_PID)."
  else
    rm -f "$PID_FILE"
  fi
fi

if [ ! -f "$PID_FILE" ]; then
  echo "Backend service'lar ishga tushirilmoqda..."
  # Clear stale listeners before starting a fresh dev-ui session.
  bash "$ROOT_DIR/scripts/clean-dev-ports.sh" >/dev/null 2>&1 || true
  npm run dev >"$RAW_LOG" 2>&1 &
  echo $! >"$PID_FILE"
  sleep 2
fi

bash "$ROOT_DIR/scripts/logs-ui.sh"
