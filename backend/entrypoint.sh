#!/bin/sh
set -e

resolve_entrypoint() {
  for candidate in "$@"; do
    if [ -f "$candidate" ]; then
      echo "$candidate"
      return 0
    fi
  done

  return 1
}

case "${APP_NAME}" in
  app)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/app/main.js \
      dist/apps/app/apps/src/main.js)"
    ;;
  gateway)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/gateway/main.js \
      dist/apps/gateway/apps/gateway/src/main.js)"
    ;;
  main-warehouse)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/main-warehouse/apps/microservices/warehouse/main-warehouse/src/main.js \
      dist/apps/microservices/warehouse/main-warehouse/main.js \
      dist/apps/main-warehouse/apps/microservices/warehouse/main-warehouse/src/main.js)"
    ;;
  clients)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/clients/apps/microservices/warehouse/clients/src/main.js \
      dist/apps/microservices/warehouse/clients/main.js \
      dist/apps/clients/apps/microservices/warehouse/clients/src/main.js)"
    ;;
  workers)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/workers/apps/microservices/warehouse/workers/src/main.js \
      dist/apps/microservices/warehouse/workers/main.js \
      dist/apps/workers/apps/microservices/warehouse/workers/src/main.js)"
    ;;
  pos)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/pos/apps/microservices/warehouse/pos/src/main.js \
      dist/apps/microservices/warehouse/pos/main.js \
      dist/apps/pos/apps/microservices/warehouse/pos/src/main.js)"
    ;;
  branch)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/branch/apps/microservices/warehouse/branch/src/main.js \
      dist/apps/microservices/warehouse/branch/main.js \
      dist/apps/branch/apps/microservices/warehouse/branch/src/main.js)"
    ;;
  online-shop)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/online-shop/apps/microservices/warehouse/online-shop/src/main.js \
      dist/apps/microservices/warehouse/online-shop/main.js \
      dist/apps/online-shop/apps/microservices/warehouse/online-shop/src/main.js)"
    ;;
  inspection)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/inspection/apps/microservices/warehouse/inspection/src/main.js \
      dist/apps/microservices/warehouse/inspection/main.js \
      dist/apps/inspection/apps/microservices/warehouse/inspection/src/main.js)"
    ;;
  suppliers)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/suppliers/apps/microservices/warehouse/suppliers/src/main.js \
      dist/apps/microservices/warehouse/suppliers/main.js \
      dist/apps/suppliers/apps/microservices/warehouse/suppliers/src/main.js)"
    ;;
  branch-pos)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/branch/branch-pos/apps/microservices/branch/branch-pos/src/main.js \
      dist/apps/microservices/branch/branch-pos/main.js \
      dist/apps/branch-pos/apps/microservices/branch/branch-pos/src/main.js)"
    ;;
  core-settings)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/warehouse/core-settings/apps/microservices/warehouse/core-settings/src/main.js \
      dist/apps/microservices/warehouse/core-settings/main.js \
      dist/apps/core-settings/apps/microservices/warehouse/core-settings/src/main.js)"
    ;;
  branch-movements)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/branch/branch-movements/apps/microservices/branch/branch-movements/src/main.js \
      dist/apps/microservices/branch/branch-movements/main.js \
      dist/apps/branch-movements/apps/microservices/branch/branch-movements/src/main.js)"
    ;;
  branch-user)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/branch/branch-user/apps/microservices/branch/branch-user/src/main.js \
      dist/apps/microservices/branch/branch-user/main.js \
      dist/apps/branch-user/apps/microservices/branch/branch-user/src/main.js)"
    ;;
  branch-inventory)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/branch/branch-inventory/apps/microservices/branch/branch-inventory/src/main.js \
      dist/apps/microservices/branch/branch-inventory/main.js \
      dist/apps/branch-inventory/apps/microservices/branch/branch-inventory/src/main.js)"
    ;;
  branch-inspection)
    ENTRYPOINT_PATH="$(resolve_entrypoint \
      dist/apps/microservices/branch/branch-inspection/apps/microservices/branch/branch-inspection/src/main.js \
      dist/apps/microservices/branch/branch-inspection/main.js \
      dist/apps/branch-inspection/apps/microservices/branch/branch-inspection/src/main.js)"
    ;;
  *)
    echo "Unknown APP_NAME: ${APP_NAME}" >&2
    exit 1
    ;;
esac

if [ -z "${ENTRYPOINT_PATH}" ]; then
  echo "Unable to locate compiled entrypoint for APP_NAME=${APP_NAME}" >&2
  exit 1
fi

exec node "${ENTRYPOINT_PATH}"
