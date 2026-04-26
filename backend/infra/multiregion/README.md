# Multi‑Region Strategy

## Goals
- Survive a regional outage
- Reduce latency for global users
- Maintain data consistency

## Baseline architecture (active‑passive)
- Primary region handles all writes.
- Secondary region has warm standby services and read replicas.
- DNS failover shifts traffic to secondary during outage.

## Next‑level architecture (active‑active)
- Global traffic manager routes to closest region.
- Data replication uses logical replication or multi‑master (with strong conflict strategy).
- Stateless services scale independently per region.

## Key decisions
- **RPO/RTO targets:** define acceptable data loss + downtime.
- **DB strategy:** single‑primary with replicas vs multi‑primary.
- **Cache strategy:** regional caches with eventual consistency.
- **Secrets + config:** replicated and rotated per region.

## Failover plan
1. Detect outage (SLO alerts).
2. Promote replica / switch DNS.
3. Run smoke tests.
4. Communicate status.

## Runbooks
- Regular failover drill (quarterly).
- Automated rollback plan.
