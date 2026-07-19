import { describe, expect, it } from 'vitest';
import { isUuid, normalizeBaseUrl } from '@/core/config';

describe('normalizeBaseUrl', () => {
  it('removes trailing slashes', () => {
    expect(normalizeBaseUrl('https://api.example.com///')).toBe('https://api.example.com');
  });

  it('returns empty string for undefined values', () => {
    expect(normalizeBaseUrl()).toBe('');
  });
});

describe('isUuid', () => {
  it('accepts Umami website UUIDs', () => {
    expect(isUuid('123e4567-e89b-42d3-a456-426614174000')).toBe(true);
  });

  it('rejects website slugs', () => {
    expect(isUuid('frontend-demo')).toBe(false);
  });
});
