export const demoChecklist = [
  {
    label: 'Confirm configuration',
    detail: 'Use Settings to verify API, OIDC, Umami, Faro, and dashboard URLs.',
    cta: 'Open Settings',
    to: '/settings',
  },
  {
    label: 'Sign in with OIDC',
    detail: 'Authenticate once so protected API calls can include a bearer token.',
    cta: 'Use Login Panel',
    to: '/',
  },
  {
    label: 'Call the backend API',
    detail: 'Run public and protected endpoints, then inspect request IDs and responses.',
    cta: 'Open API',
    to: '/api',
  },
  {
    label: 'Trigger frontend failures',
    detail: 'Send handled errors and unhandled promise rejections to Grafana Faro.',
    cta: 'Trigger Below',
    to: '/',
  },
  {
    label: 'Review dashboards',
    detail: 'Use Umami for product analytics and Grafana for technical observability.',
    cta: 'Open Dashboards',
    to: '/analytics',
  },
];
