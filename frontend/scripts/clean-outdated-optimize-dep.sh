#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "-> Nx cache reset..."
npx nx reset

echo "-> Vite/Nx cache folders removing..."
rm -rf node_modules/.vite
rm -rf node_modules/__mf__virtual
rm -rf .nx/cache
rm -rf .nx/workspace-data

# Remove per-app vite caches if they exist
find apps -type d -name ".vite" -prune -exec rm -rf {} +
find apps -type d -name ".__mf__temp" -prune -exec rm -rf {} +

echo "-> Done. Endi dev serverlarni qayta ishga tushiring."
