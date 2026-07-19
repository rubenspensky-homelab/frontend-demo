import { Panel } from '@/components/ui/Panel';
import {
  appConfig,
  isApiConfigured,
  isFaroConfigured,
  isOidcConfigured,
  isUmamiConfigured,
  isUmamiWebsiteIdValid,
} from '@/core/config';

function readinessLabel(ready: boolean) {
  return ready ? 'Ready' : 'Not configured';
}

export function SettingsPage() {
  const checks = [
    {
      label: 'Faro collector',
      value: appConfig.faroUrl,
      ready: isFaroConfigured,
      detail: 'Required for frontend observability signals and Grafana dashboards.',
    },
    {
      label: 'Grafana dashboard',
      value: appConfig.grafanaDashboardUrl,
      ready: Boolean(appConfig.grafanaDashboardUrl),
      detail: 'Embedded dashboard for Faro errors, Web Vitals, traces, and performance.',
    },
    {
      label: 'Umami script',
      value: appConfig.umamiScriptUrl,
      ready: isUmamiConfigured,
      detail: 'Required for product analytics collection.',
    },
    {
      label: 'Umami dashboard',
      value: appConfig.umamiDashboardUrl,
      ready: Boolean(appConfig.umamiDashboardUrl),
      detail: 'Embedded dashboard for product analytics review.',
    },
    {
      label: 'API base URL',
      value: appConfig.apiBaseUrl,
      ready: isApiConfigured,
      detail: 'Backend target used by the API playground.',
    },
    {
      label: 'OIDC provider',
      value: appConfig.oidcAuthority,
      ready: isOidcConfigured,
      detail: 'Public-client login provider for protected API requests.',
    },
  ];

  return (
    <>
      <Panel title="Environment Health" kicker="Configuration">
        <p className="panel-copy">
          These checks show whether the demo can exercise login, backend integration, product
          analytics, and technical observability in the current build.
        </p>
        <div className="health-grid">
          {checks.map((check) => (
            <article className={check.ready ? 'health-card health-card-ready' : 'health-card'} key={check.label}>
              <div className="health-card-header">
                <strong>{check.label}</strong>
                <span>{readinessLabel(check.ready)}</span>
              </div>
              <p>{check.detail}</p>
              <code>{check.value || 'Not configured'}</code>
            </article>
          ))}
        </div>
      </Panel>

      <Panel title="Build Configuration" kicker="Environment">
        <div className="settings-grid">
          <div>
            <strong>App name</strong>
            <p>{appConfig.appName}</p>
          </div>
          <div>
            <strong>Version</strong>
            <p>{appConfig.appVersion}</p>
          </div>
          <div>
            <strong>Mode</strong>
            <p>{import.meta.env.MODE}</p>
          </div>
          <div>
            <strong>OIDC redirect URI</strong>
            <p>{appConfig.oidcRedirectUri}</p>
          </div>
          <div>
            <strong>Umami website ID</strong>
            <p>
              {appConfig.umamiWebsiteId
                ? `${appConfig.umamiWebsiteId}${isUmamiWebsiteIdValid ? '' : ' (invalid UUID)'}`
                : 'Not configured'}
            </p>
          </div>
          <div>
            <strong>Umami status</strong>
            <p>{isUmamiConfigured ? 'Enabled' : 'Disabled until script URL and UUID website ID are configured'}</p>
          </div>
          <div>
            <strong>API base URL</strong>
            <p>{appConfig.apiBaseUrl || 'Not configured'}</p>
          </div>
          <div>
            <strong>OIDC authority</strong>
            <p>{appConfig.oidcAuthority || 'Not configured'}</p>
          </div>
          <div>
            <strong>OIDC scope</strong>
            <p>{appConfig.oidcScope}</p>
          </div>
        </div>
      </Panel>

      <Panel title="Demo Script" kicker="How To Present">
        <ul className="plain-list">
          <li>Start at Home and explain the split between Umami analytics and Grafana observability.</li>
          <li>Login with OIDC, then run public and protected API presets from the API page.</li>
          <li>Trigger a frontend error from Home and confirm it appears in Grafana.</li>
          <li>Open Dashboards to show Umami product analytics and Grafana technical telemetry.</li>
        </ul>
      </Panel>
    </>
  );
}
