# Disaster Recovery (Backups + Restore Drills)

## Goals
- Automated backups
- Verified restore drills
- Clear RPO/RTO targets

## Baseline policy
- Nightly full backups
- 30-day retention
- Quarterly restore drill

## Backup workflow (Postgres)
- Use `pg_dump` for logical backups (schema + data)
- Store backups in object storage with lifecycle policy

## Restore drill
1. Restore to a staging database
2. Run smoke tests
3. Validate application start

## Scripts
Use the scripts in `scripts/dr` for local testing. In production, run them in a secured CI job or ops environment.
