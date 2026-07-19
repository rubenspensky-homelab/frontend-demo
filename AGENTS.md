# Repository Instructions

## App Shape

- Single Vite React TypeScript app, not a monorepo.
- Runtime entrypoint is `src/main.tsx`; route definitions are in `src/routes.tsx`; shell/navigation telemetry lives in `src/components/layout/AppShell.tsx`.
- Pages live in `src/pages/`; shared UI/layout components live in `src/components/`; env/config, auth, telemetry, and API client code live in `src/core/`.
- Use the `@/` alias for imports from `src` when adding app code.

## Commands

- Install from the committed lockfile with `npm install` for local work; Docker uses `npm ci`.
- Dev server: `npm run dev` (`vite --host 0.0.0.0`).
- Production verification: `npm run build`; this runs `tsc --noEmit --incremental false` before `vite build`.
- Tests: `npm run test`; focused test example: `npm run test -- src/core/config.test.ts`.
- Lint/format checks: `npm run lint` and `npm run format:check`.
- Preview built output: `npm run preview`.

## Environment And Integrations

- Env vars are read only from `VITE_*` values in `src/core/config.ts`; keep URLs configurable and do not hardcode environment-specific collector/API/auth URLs in source.
- `.env.example` points `VITE_API_BASE_URL` at `https://ts-backend-demo.rubenspensky.com`; browser calls still require that backend to allow the frontend origin with CORS.
- OIDC is optional. `src/main.tsx` wraps the app in `AuthProvider` only when `VITE_OIDC_AUTHORITY` and `VITE_OIDC_CLIENT_ID` are set.
- The API client in `src/core/api/client.ts` adds `Accept: application/json`, `X-Request-ID`, and a bearer token from `react-oidc-context` localStorage when available.
- Never put client secrets in this frontend; OIDC config must remain public-client only.

## Telemetry

- Grafana Faro setup is in `src/faro.ts`; keep app name/version aligned with `package.json` unless intentionally changing release identity.
- Faro endpoint is configured only by `VITE_FARO_URL`; Umami only by `VITE_UMAMI_SCRIPT_URL` plus UUID `VITE_UMAMI_WEBSITE_ID`.
- Existing signals include page load/navigation, OIDC login/logout, API request success/failure, demo events/logs, handled errors, and unhandled promise rejections.
- `Simulate slow API request` is a synthetic `setTimeout` event, not a real `fetch`; do not assume it creates a Tempo HTTP span.
- Chat token metadata is demo/client-side telemetry only; never use frontend-provided token values for billing, quotas, or security decisions.

## API Playground

- `/api` contains live backend presets for public, protected, validation-error, unauthorized, and server-error routes; keep examples consistent with `https://ts-backend-demo.rubenspensky.com/openapi.json`.
- Protected presets should return `401` without a valid OIDC token and `200` when the configured provider supplies a usable access token.

## Validation Notes

- After telemetry changes, run `npm run build` and test in a browser with `VITE_FARO_URL` set; DevTools should show requests to `/collect`.
- Tempo traces depend on Alloy forwarding Faro trace data to Tempo; validate page reload/navigation traces separately from custom event logs.
- Docker build output is static Vite files served by nginx; `nginx.conf` uses `try_files ... /index.html` for SPA routing.

## Generated Files

- Do not commit `node_modules/`, `dist/`, `.env.local`, `.env.*.local`, `*.tsbuildinfo`, `coverage/`, or `test-results/`; they are ignored intentionally.
