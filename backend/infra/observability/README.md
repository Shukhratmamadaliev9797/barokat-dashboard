# SLO Dashboards + Alerting

This folder contains baseline Prometheus alert rules and Grafana dashboard notes.

## SLO targets (baseline)
- Availability: 99.9% for gateway and app services.
- Latency: p95 < 800ms for core endpoints.
- Error rate: <1% per 5 minutes.

## Requirements
- Prometheus scraping OTEL metrics (via collector or direct OTLP->Prom).
- Grafana for dashboards.

## Files
- `alerts.yaml`: example Prometheus alert rules.
- `dashboards.md`: dashboard checklist and panels.
- `otel-collector.yaml`: OTEL collector deployment + service.
- `service-monitor.yaml`: Prometheus Operator ServiceMonitor for OTEL metrics.

## Next steps
1. Deploy Prometheus + Grafana (or use managed).
2. Deploy `otel-collector.yaml` and `service-monitor.yaml`.
3. Set `OTEL_EXPORTER_OTLP_ENDPOINT=http://otel-collector.smart-city.svc.cluster.local:4318`.
3. Import dashboard and verify SLO panels.
