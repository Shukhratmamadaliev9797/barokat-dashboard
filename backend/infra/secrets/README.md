# Secrets Manager + Rotation

Goal: remove static secrets from k8s manifests and rotate them automatically.

## Recommended approach
Use a secrets manager (AWS Secrets Manager, Azure Key Vault, GCP Secret Manager, or HashiCorp Vault) and sync into Kubernetes using External Secrets Operator.

### What to store
- DB_PASSWORD
- JWT_SECRET
- JWT_REFRESH_SECRET
- SWAGGER_USER
- SWAGGER_PASSWORD
- INTERNAL_SERVICE_SECRET
- OTEL_EXPORTER_OTLP_ENDPOINT (if sensitive)

## Rotation policy (baseline)
- JWT_*: rotate every 90 days.
- INTERNAL_SERVICE_SECRET: rotate every 30 days.
- DB_PASSWORD: rotate every 90 days (requires coordinated DB change).
- SWAGGER_PASSWORD: rotate every 90 days.

## Implementation steps
1. Install External Secrets Operator in the cluster.
2. Create a ClusterSecretStore for your provider.
3. Create an ExternalSecret to sync required keys.
4. Keep `infra/k8s/base/secret-common.yaml` empty (managed by ExternalSecret).
5. Roll pods to load updated secrets on rotation.

See `external-secret.yaml` in this folder for a working template.
