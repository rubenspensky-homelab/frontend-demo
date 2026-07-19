import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '@/App';

vi.mock('react-oidc-context', () => ({
  useAuth: () => ({
    isLoading: false,
    error: undefined,
    user: undefined,
    isAuthenticated: false,
    signinRedirect: vi.fn(),
    signoutRedirect: vi.fn(),
  }),
}));

describe('App', () => {
  it('renders the template shell', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /instrumented frontend demo/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /primary/i })).toHaveTextContent('API');
  });
});
