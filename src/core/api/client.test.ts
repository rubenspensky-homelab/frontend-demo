import { describe, expect, it } from 'vitest';
import { ApiError, createRequestId } from '@/core/api/client';

describe('api client helpers', () => {
  it('creates request ids', () => {
    expect(createRequestId()).toHaveLength(36);
  });

  it('does not expose response bodies on API errors', () => {
    const error = new ApiError('Request failed.', 500, 'request-123');

    expect(error.status).toBe(500);
    expect(error.requestId).toBe('request-123');
    expect('responseBody' in error).toBe(false);
  });
});
