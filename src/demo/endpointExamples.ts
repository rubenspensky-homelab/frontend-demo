export type EndpointExample = {
  id: string;
  label: string;
  path: string;
  access: 'public' | 'protected';
  expected: string;
  detail: string;
};

export const endpointExamples: EndpointExample[] = [
  {
    id: 'health',
    label: 'Health check',
    path: '/health',
    access: 'public',
    expected: '200',
    detail: 'Liveness probe for the backend service.',
  },
  {
    id: 'ready',
    label: 'Readiness check',
    path: '/ready',
    access: 'public',
    expected: '200',
    detail: 'Operational readiness and dependency checks.',
  },
  {
    id: 'demo-user',
    label: 'Public demo user',
    path: '/demo/users/alice',
    access: 'public',
    expected: '200',
    detail: 'Unauthenticated demo resource lookup.',
  },
  {
    id: 'bad-request',
    label: 'Validation error',
    path: '/demo/users/!',
    access: 'public',
    expected: '400',
    detail: 'Invalid path parameter returns normalized validation details.',
  },
  {
    id: 'server-error',
    label: 'Backend error',
    path: '/demo/error',
    access: 'public',
    expected: '500',
    detail: 'Intentional server error with a backend request ID.',
  },
  {
    id: 'me',
    label: 'Authenticated user',
    path: '/me',
    access: 'protected',
    expected: '200 / 401',
    detail: 'Returns the OIDC user when signed in, otherwise unauthorized.',
  },
  {
    id: 'auth-test',
    label: 'Auth test',
    path: '/auth/test',
    access: 'protected',
    expected: '200 / 401',
    detail: 'Protected OAuth test route for token validation.',
  },
  {
    id: 'protected-user',
    label: 'Protected demo user',
    path: '/demo/protected/users/alice',
    access: 'protected',
    expected: '200 / 401',
    detail: 'Demo user endpoint requiring a bearer token.',
  },
];
