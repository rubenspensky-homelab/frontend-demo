import { faro, isFaroConfigured } from '@/faro';

const allowedHttpContextKeys = ['path', 'method', 'status_code', 'duration_ms', 'request_id'] as const;

type AllowedHttpContextKey = typeof allowedHttpContextKeys[number];

export type TechnicalHttpContext = Partial<Record<AllowedHttpContextKey, string | number>>;

type RawTechnicalHttpContext = Record<string, string | number | undefined | null>;

export function sanitizePathname(value: string) {
  try {
    return new URL(value, window.location.origin).pathname || '/';
  } catch {
    return '/';
  }
}

export function sanitizeHttpContext(context: TechnicalHttpContext | RawTechnicalHttpContext) {
  const sanitized: Partial<Record<AllowedHttpContextKey, string>> = {};

  for (const key of allowedHttpContextKeys) {
    const value = context[key];

    if (value === undefined || value === null || value === '') {
      continue;
    }

    sanitized[key] = key === 'path' ? sanitizePathname(String(value)) : String(value);
  }

  return sanitized;
}

export function trackError(error: Error, context?: TechnicalHttpContext) {
  if (!isFaroConfigured) {
    return;
  }

  const sanitizedContext = context ? sanitizeHttpContext(context) : undefined;

  faro.api.pushError(error, sanitizedContext ? { context: sanitizedContext } : undefined);
}
