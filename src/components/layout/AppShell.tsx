import { NavLink, Outlet } from 'react-router-dom';
import { AuthPanel } from '@/components/layout/AuthPanel';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
  appConfig,
  isApiConfigured,
  isFaroConfigured,
  isOidcConfigured,
  isUmamiConfigured,
  isUmamiWebsiteIdValid,
} from '@/core/config';

export function AppShell() {
  return (
    <main className="shell theme-template">
      <section className="hero">
        <p className="eyebrow">React Demo + OIDC + API + Observability</p>
        <h1>Instrumented Frontend Demo</h1>
        <p className="lede">
          A production-shaped React demo with OIDC login, protected API calls, Umami analytics,
          Grafana Faro telemetry, and embedded dashboards.
        </p>
        <div className="status-row">
          <StatusBadge ready={isFaroConfigured} readyLabel="Faro endpoint configured from VITE_FARO_URL" warningLabel="Set VITE_FARO_URL to send telemetry" />
          <StatusBadge
            ready={isUmamiConfigured}
            readyLabel="Umami analytics configured from VITE_UMAMI_*"
            warningLabel={
              appConfig.umamiWebsiteId && !isUmamiWebsiteIdValid
                ? 'VITE_UMAMI_WEBSITE_ID must be the UUID from Umami, not the site name'
                : 'Set VITE_UMAMI_SCRIPT_URL and a UUID VITE_UMAMI_WEBSITE_ID to enable analytics'
            }
          />
          <StatusBadge ready={isApiConfigured} readyLabel="API base URL configured from VITE_API_BASE_URL" warningLabel="Set VITE_API_BASE_URL to enable API integrations" />
          <StatusBadge ready={isOidcConfigured} readyLabel="OIDC provider configured from VITE_OIDC_*" warningLabel="Set VITE_OIDC_AUTHORITY and VITE_OIDC_CLIENT_ID to enable login" />
        </div>
        <nav className="nav-tabs" aria-label="Primary">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/api">API</NavLink>
          <NavLink to="/analytics">Dashboards</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
      </section>

      {isOidcConfigured ? <AuthPanel /> : null}

      <section className="template-meta">
        <span>{appConfig.appName}</span>
        <span>v{appConfig.appVersion}</span>
        <span>{import.meta.env.MODE}</span>
      </section>

      <Outlet />
    </main>
  );
}
