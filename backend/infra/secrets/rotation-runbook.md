# Rotation Runbook

## Before rotation
- Confirm all services read secrets from `smart-city-secrets` only.
- Ensure External Secrets Operator is healthy.
- Confirm readiness/liveness endpoints are stable.

## Rotate JWT secrets
1. Rotate `JWT_SECRET` and `JWT_REFRESH_SECRET` in secrets manager.
2. Wait for ExternalSecret refresh to update k8s secret.
3. Roll deployments or restart pods to reload env.
4. Verify login + refresh flows.

## Rotate internal service secret
1. Rotate `INTERNAL_SERVICE_SECRET`.
2. Ensure gateway and services restart together.
3. Verify internal routes via gateway.

## Rotate DB password
1. Change DB password in database.
2. Update secrets manager.
3. Wait for sync and restart pods.
4. Verify DB connectivity.
