# Read Replicas + Partitioning Strategy

## Read replicas
Use TypeORM replication to separate write and read connections.

Env variables:
- DB_REPLICA_HOSTS: comma-separated hostnames (e.g., replica1,replica2)
- DB_REPLICA_PORT: port for replicas (default 5432)
- DB_REPLICA_USER / DB_REPLICA_PASSWORD / DB_REPLICA_DB (optional overrides)

If DB_REPLICA_HOSTS is empty, the app uses a single primary connection.

## Partitioning (Postgres)
Use declarative partitioning for large tables (time-based or tenant-based):
- Example candidates: audit logs, events, metrics, large time-series.
- Create parent table with partition key, then monthly partitions.
- Add indexes per partition.

### Example (time-based)
```
CREATE TABLE audit_log (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL,
  ...
) PARTITION BY RANGE (created_at);

CREATE TABLE audit_log_2026_01 PARTITION OF audit_log
FOR VALUES FROM ('2026-01-01') TO ('2026-02-01');
```

## Operational notes
- Route all writes to primary.
- Reads can use replicas (TypeORM will route SELECTs to replicas automatically).
- Monitor replication lag; fallback to primary if lag exceeds SLA.
