import {
  ConsoleInstrumentation,
  CSPInstrumentation,
  ErrorsInstrumentation,
  faro,
  initializeFaro,
  LogLevel,
  PerformanceInstrumentation,
  WebVitalsInstrumentation,
} from '@grafana/faro-web-sdk';
import { TracingInstrumentation } from '@grafana/faro-web-tracing';
import { appConfig, isFaroConfigured } from '@/core/config';

export { faro, isFaroConfigured };

const sensitiveKeyPattern = /authorization|cookie|token|body|email|user|username|profile|sub/i;
const pathKeyPattern = /url|path|target|route|href/i;

function pathnameOnly(value: string) {
  try {
    return new URL(value, window.location.origin).pathname || '/';
  } catch {
    return value.includes('?') || value.includes('#') ? value.split(/[?#]/)[0] || '/' : value;
  }
}

function sanitizePayload(value: unknown, parentKey = ''): unknown {
  if (typeof value === 'string') {
    return pathKeyPattern.test(parentKey) ? pathnameOnly(value) : value;
  }

  if (Array.isArray(value)) {
    return value
      .filter((item) => {
        if (!item || typeof item !== 'object' || !('key' in item)) {
          return true;
        }

        return !sensitiveKeyPattern.test(String(item.key));
      })
      .map((item) => sanitizePayload(item, parentKey));
  }

  if (!value || typeof value !== 'object') {
    return value;
  }

  const record = value as Record<string, unknown>;
  const sanitized: Record<string, unknown> = {};
  const telemetryAttributeKey = typeof record.key === 'string' ? record.key : '';

  for (const [key, itemValue] of Object.entries(record)) {
    if (sensitiveKeyPattern.test(key)) {
      continue;
    }

    if (key === 'stringValue' && pathKeyPattern.test(telemetryAttributeKey)) {
      sanitized[key] = pathnameOnly(String(itemValue));
      continue;
    }

    if (key === 'value' && pathKeyPattern.test(telemetryAttributeKey)) {
      sanitized[key] = sanitizePayload(itemValue, telemetryAttributeKey);
      continue;
    }

    sanitized[key] = sanitizePayload(itemValue, key);
  }

  return sanitized;
}

if (isFaroConfigured) {
  initializeFaro({
    url: appConfig.faroUrl,
    app: {
      name: appConfig.appName,
      version: appConfig.appVersion,
      environment: import.meta.env.MODE,
    },
    consoleInstrumentation: {
      disabledLevels: [LogLevel.TRACE, LogLevel.DEBUG, LogLevel.INFO, LogLevel.LOG],
    },
    instrumentations: [
      new PerformanceInstrumentation(),
      new ErrorsInstrumentation(),
      new WebVitalsInstrumentation(),
      new CSPInstrumentation(),
      new ConsoleInstrumentation(),
      new TracingInstrumentation(),
    ],
    beforeSend: (item) => {
      if (item.type === 'event') {
        return null;
      }

      return {
        ...item,
        meta: {
          app: item.meta.app,
          sdk: item.meta.sdk,
          page: item.meta.page?.url ? { url: pathnameOnly(item.meta.page.url) } : undefined,
        },
        payload: sanitizePayload(item.payload) as typeof item.payload,
      };
    },
  });

  window.addEventListener('unhandledrejection', (event) => {
    faro.api.pushError(event.reason instanceof Error ? event.reason : new Error(String(event.reason)));
  });
}
