import { describe, expect, it } from 'vitest';
import { sanitizeHttpContext, sanitizePathname } from '@/core/telemetry';

describe('sanitizePathname', () => {
  it('keeps only the pathname from relative paths', () => {
    expect(sanitizePathname('/api/users?email=user@example.com#profile')).toBe('/api/users');
  });

  it('keeps only the pathname from absolute URLs', () => {
    expect(sanitizePathname('https://api.example.com/orders/123?token=secret')).toBe('/orders/123');
  });

  it('falls back to root for invalid paths', () => {
    expect(sanitizePathname('http://%')).toBe('/');
  });
});

describe('sanitizeHttpContext', () => {
  it('keeps only technical allowlisted keys', () => {
    const sanitized = sanitizeHttpContext({
      path: '/api/users?email=user@example.com#profile',
      method: 'POST',
      status_code: 500,
      duration_ms: 42,
      request_id: 'request-123',
      user_id: 'user-123',
    } as Record<string, string | number>);

    expect(sanitized).toEqual({
      path: '/api/users',
      method: 'POST',
      status_code: '500',
      duration_ms: '42',
      request_id: 'request-123',
    });
    expect('user_id' in sanitized).toBe(false);
  });
});
