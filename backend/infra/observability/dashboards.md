# Dashboard Checklist

## Core panels
- Request rate (RPS) per service
- Error rate (5xx) per service
- p50/p95/p99 latency per service
- Saturation (CPU, memory, DB connections)
- Gateway rate limits triggered
- Cache hit ratio

## Tracing panels
- Trace volume
- Top slow endpoints
- Error traces

## SLO panels
- Availability (99.9%)
- Latency budget burn (p95 < 800ms)

## Notes
Ensure OpenTelemetry metrics are exported into Prometheus-compatible series.
Map job labels to service names: gateway, app.
