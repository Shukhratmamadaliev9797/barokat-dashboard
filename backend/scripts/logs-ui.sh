#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOG_DIR="$ROOT_DIR/.logs/dev"

if ! command -v fzf >/dev/null 2>&1; then
  echo "fzf topilmadi. O'rnatish: brew install fzf"
  exit 1
fi

if [ ! -d "$LOG_DIR" ]; then
  echo "Log papkasi topilmadi: $LOG_DIR"
  echo "Avval backend service'larni ishga tushiring: npm run dev"
  exit 1
fi

while true; do
  SERVICES="$(
    find "$LOG_DIR" -maxdepth 1 -type f -name '*.log' \
      -exec basename {} .log \; | sort
  )"

  if [ -z "$SERVICES" ]; then
    echo "Hozircha service loglar yo'q. Kutilyapti..."
    sleep 1
    continue
  fi

  SELECTED="$(
    printf '%s\n' "$SERVICES" | \
      fzf \
        --ansi \
        --no-mouse \
        --height=100% \
        --layout=reverse \
        --border \
        --prompt='backend service > ' \
        --header='↑↓ bilan tanlang, o''ng panelda live log. ENTER: full log, ESC: chiqish' \
        --preview "tail -n 300 -f '$LOG_DIR'/{}.log" \
        --preview-window='right:70%:border-left'
  )" || exit 0

  clear
  echo "[$SELECTED] live log (Ctrl+C bosib ro'yxatga qaytasiz)"
  echo
  tail -n 300 -f "$LOG_DIR/$SELECTED.log" || true
done
