import { diag, DiagConsoleLogger, DiagLogLevel } from '@opentelemetry/api';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { OTLPMetricExporter } from '@opentelemetry/exporter-metrics-otlp-http';
import { Resource } from '@opentelemetry/resources';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';
import { PeriodicExportingMetricReader } from '@opentelemetry/sdk-metrics';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';

let sdk: NodeSDK | null = null;

export async function initOtel(serviceName: string): Promise<void> {
  const enabled = (process.env.OTEL_ENABLED ?? 'false').toLowerCase() === 'true';
  if (!enabled) return;

  const logLevelRaw = (process.env.OTEL_LOG_LEVEL ?? 'error').toLowerCase();
  const logLevel =
    logLevelRaw === 'debug'
      ? DiagLogLevel.DEBUG
      : logLevelRaw === 'info'
        ? DiagLogLevel.INFO
        : DiagLogLevel.ERROR;

  diag.setLogger(new DiagConsoleLogger(), logLevel);

  const resource = new Resource({
    [SemanticResourceAttributes.SERVICE_NAME]: serviceName,
  });

  const traceExporter = new OTLPTraceExporter({
    url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT,
  });

  const metricExporter = new OTLPMetricExporter({
    url: process.env.OTEL_METRICS_ENDPOINT ?? process.env.OTEL_EXPORTER_OTLP_ENDPOINT,
  });

  const metricReader = new PeriodicExportingMetricReader({
    exporter: metricExporter,
    exportIntervalMillis: Number(process.env.OTEL_METRICS_EXPORT_INTERVAL_MS ?? 60000),
  });

  sdk = new NodeSDK({
    traceExporter,
    metricReader,
    resource,
    instrumentations: [
      new HttpInstrumentation({
        requestHook: (span, request) => {
          const headers = getRequestHeaders(request);
          const requestId = readHeader(headers, 'x-request-id');
          if (requestId) span.setAttribute('http.request_id', requestId);
        },
      }),
    ],
  });

  await Promise.resolve(sdk.start());
}

export async function shutdownOtel(): Promise<void> {
  if (sdk) {
    await sdk.shutdown();
    sdk = null;
  }
}

type HeaderMap = Record<string, string | string[] | undefined>;

function getRequestHeaders(request: unknown): HeaderMap {
  if (request && typeof request === 'object' && 'headers' in request) {
    return (request as { headers?: HeaderMap }).headers ?? {};
  }
  return {};
}

function readHeader(headers: HeaderMap, name: string): string | undefined {
  const key = name.toLowerCase();
  for (const [headerName, value] of Object.entries(headers)) {
    if (headerName.toLowerCase() !== key) continue;
    if (Array.isArray(value)) return value[0];
    if (typeof value === 'string') return value;
  }
  return undefined;
}
