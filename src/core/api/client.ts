import { getAccessToken } from '@/core/auth';
import { appConfig, isApiConfigured } from '@/core/config';
import { sanitizePathname, trackError } from '@/core/telemetry';

export class ApiError extends Error {
  status: number;
  requestId?: string;

  constructor(message: string, status: number, requestId?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.requestId = requestId;
  }
}

export function createRequestId() {
  return crypto.randomUUID();
}

export function joinApiUrl(path: string) {
  if (!isApiConfigured) {
    throw new Error('VITE_API_BASE_URL is not configured.');
  }

  return `${appConfig.apiBaseUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

type ApiRequestOptions = RequestInit & {
  parseAs?: 'json' | 'text' | 'response';
  accessToken?: string;
};

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}) {
  const requestId = createRequestId();
  const token = options.accessToken ?? getAccessToken();
  const startedAt = performance.now();
  const parseAs = options.parseAs ?? 'json';
  const method = options.method ?? 'GET';
  const telemetryPath = sanitizePathname(path);

  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');
  headers.set('X-Request-ID', requestId);

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  try {
    const response = await fetch(joinApiUrl(path), {
      ...options,
      headers,
    });

    const durationMs = Math.round(performance.now() - startedAt);
    const responseBody = await parseResponseBody(response, parseAs);

    if (!response.ok) {
      const error = new ApiError(`API request failed with status ${response.status}.`, response.status, requestId);
      trackError(error, {
        path: telemetryPath,
        method,
        status_code: response.status,
        duration_ms: durationMs,
        request_id: requestId,
      });
      throw error;
    }

    return responseBody as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    const wrappedError = error instanceof Error ? error : new Error(String(error));
    trackError(wrappedError, {
      path: telemetryPath,
      method,
      duration_ms: Math.round(performance.now() - startedAt),
      request_id: requestId,
    });
    throw wrappedError;
  }
}

async function parseResponseBody(response: Response, parseAs: 'json' | 'text' | 'response') {
  if (parseAs === 'response') {
    return response;
  }

  if (parseAs === 'text') {
    return response.text();
  }

  const contentType = response.headers.get('content-type') ?? '';

  if (!contentType.includes('application/json')) {
    return response.text();
  }

  return response.json();
}
