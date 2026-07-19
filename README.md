# Instrumented Frontend Demo

Production-shaped Vite + React + TypeScript demo with OIDC login, protected backend API calls, product analytics, and frontend observability.

## What It Demonstrates

- OIDC login with a public frontend client.
- Public and protected API calls against a live backend.
- `Authorization: Bearer` injection from the active OIDC session.
- `X-Request-ID` correlation for backend calls.
- Umami product analytics for page views, visitors, sessions, browsers, countries, devices, and referrers.
- Grafana Faro technical observability for frontend errors, Web Vitals, performance, console `warn/error`, and fetch/XHR traces.
- Embedded Umami and Grafana dashboards under `/analytics`.
- Privacy guardrails that keep tokens, user identifiers, headers, cookies, bodies, query params, and hash fragments out of Faro telemetry.

## Demo Script

1. Open the app and review the environment badges.
2. Login with OIDC from the authentication panel.
3. Open `/api` and run public endpoints.
4. Run protected endpoints such as `/me` or `/auth/test` after login.
5. Trigger a frontend error from Home.
6. Open `/analytics` to review Umami analytics and Grafana observability dashboards.
7. Open `/settings` to confirm all environment integrations are configured.

## Structure

```text
src/
  components/
    layout/        App shell and authentication panel
    ui/            Shared presentational components
  core/
    api/           API client, request IDs, auth header injection
    auth.ts        OIDC configuration and token fallback helper
    config.ts      VITE_* environment configuration
    telemetry.ts   Faro error helper and allowlisted technical context
  demo/            Demo data used by pages
  pages/           Route-level pages
  test/            Vitest setup
```

## Environment Files

Vite loads mode-specific files automatically.

```sh
npm run dev
```

Uses `.env.development.local` for local development.

```sh
npm run build
```

Uses `.env.production` for production builds.

Supported variables:

```sh
VITE_FARO_URL=https://telemetry.example.com/collect
VITE_GRAFANA_DASHBOARD_URL=https://grafana.example.com/public-dashboards/example
VITE_UMAMI_DASHBOARD_URL=https://umami.example.com/share/example
VITE_UMAMI_SCRIPT_URL=https://umami.example.com/script.js
VITE_UMAMI_WEBSITE_ID=00000000-0000-4000-8000-000000000000
VITE_API_BASE_URL=https://ts-backend-demo.rubenspensky.com
VITE_OIDC_AUTHORITY=https://auth.example.com/application/o/frontend-demo/
VITE_OIDC_CLIENT_ID=frontend-demo
VITE_OIDC_REDIRECT_URI=http://localhost:5173/auth/callback
VITE_OIDC_POST_LOGOUT_REDIRECT_URI=http://localhost:5173/
VITE_OIDC_SCOPE=openid profile email
```

Only `VITE_*` variables are exposed to the browser. Do not put client secrets, private API keys, passwords, or refresh tokens in this frontend.

## Development

```sh
npm install
npm run dev
```

Useful commands:

```sh
npm run lint
npm run test
npm run build
npm run preview
npm run format:check
```

## API Integration

Use `src/core/api/client.ts` for frontend API calls. It provides:

- normalized base URL handling
- `Accept: application/json`
- `X-Request-ID`
- active OIDC access token injection when provided by `react-oidc-context`
- localStorage token fallback for non-React callers
- normalized `ApiError` objects without response bodies
- Faro error reporting with allowlisted technical context only

Protected presets should return `401` without login and `200` when the configured OIDC provider supplies a backend-valid access token.

## Observability Split

Umami owns product analytics:

- page views
- visitors
- sessions
- navigation analytics
- browsers
- countries
- devices
- referrers

Grafana Faro owns technical observability:

- Web Vitals: LCP, INP, CLS, FCP, TTFB
- frontend errors
- uncaught exceptions
- unhandled promise rejections
- console `warn/error`
- frontend traces
- real fetch/XHR traces
- minimal HTTP context: pathname, method, status code, duration, request ID

Faro intentionally does not collect product behavior events such as login events, page view events, click events, chat events, or custom analytics events.

## Privacy Guardrails

Faro telemetry is sanitized to avoid exporting:

- user IDs, names, emails, usernames, or profile subjects
- access tokens or refresh tokens
- `Authorization` headers
- cookies
- request bodies
- response bodies
- query parameters
- hash fragments

URLs are reduced to pathnames before being attached to technical context.

## Docker

Build the production image:

```sh
docker build -t frontend-telemetry-demo .
```

Run it locally:

```sh
docker run --rm -p 8080:80 frontend-telemetry-demo
```

The Docker image serves static Vite output with nginx and supports SPA routing.

## Validation

1. `npm run lint`
2. `npm run test`
3. `npm run build`
4. `npm run preview`
5. Login with OIDC and run `/me` from `/api`.
6. Trigger a frontend error and confirm Grafana receives it.
7. Open `/analytics` and confirm Umami and Grafana dashboards render.
