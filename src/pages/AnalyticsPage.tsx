import { Panel } from '@/components/ui/Panel';
import { appConfig } from '@/core/config';

export function AnalyticsPage() {
  return (
    <>
      <Panel
        title="Umami Analytics Dashboard"
        kicker="Analytics"
        className="analytics-panel"
        actions={
          appConfig.umamiDashboardUrl ? (
            <a className="text-link" href={appConfig.umamiDashboardUrl} target="_blank" rel="noreferrer">
              Open Umami dashboard
            </a>
          ) : null
        }
      >
        <p className="panel-copy">
          This embedded Umami dashboard shows product analytics for the demo, including page views,
          visitors, sessions, referrers, browsers, countries, and devices.
        </p>
        {appConfig.umamiDashboardUrl ? (
          <div className="umami-frame-wrap">
            <iframe
              className="umami-frame"
              src={appConfig.umamiDashboardUrl}
              title="Umami product analytics dashboard"
              loading="lazy"
            />
          </div>
        ) : (
          <p className="analytics-note">Set VITE_UMAMI_DASHBOARD_URL to embed the Umami dashboard.</p>
        )}
      </Panel>

      <Panel
        title="Grafana Frontend Observability"
        kicker="Observability"
        className="analytics-panel grafana-panel"
        actions={
          appConfig.grafanaDashboardUrl ? (
            <a className="text-link" href={appConfig.grafanaDashboardUrl} target="_blank" rel="noreferrer">
              Open Grafana dashboard
            </a>
          ) : null
        }
      >
        <p className="panel-copy">
          This embedded Grafana dashboard shows the technical health of the frontend telemetry sent
          through Grafana Faro. Umami owns product analytics; Grafana focuses on errors,
          performance, Web Vitals, and traces.
        </p>
        <div className="grafana-summary-grid" aria-label="Grafana dashboard coverage">
          <article>
            <strong>Telemetry flow</strong>
            <p>Confirms whether the frontend is sending telemetry to the collector.</p>
          </article>
          <article>
            <strong>Error volume</strong>
            <p>Shows how many frontend errors occurred and how often they happen.</p>
          </article>
          <article>
            <strong>Web Vitals</strong>
            <p>Highlights poor LCP, INP, CLS, FCP, or TTFB signals.</p>
          </article>
          <article>
            <strong>Frontend speed</strong>
            <p>Tracks how fast or slow the frontend loads and becomes interactive.</p>
          </article>
          <article>
            <strong>Error locations</strong>
            <p>Identifies which pages produce the most frontend errors.</p>
          </article>
          <article>
            <strong>JavaScript failures</strong>
            <p>Surfaces the most common JavaScript error types.</p>
          </article>
        </div>
        {appConfig.grafanaDashboardUrl ? (
          <div className="grafana-frame-wrap">
            <iframe
              className="grafana-frame"
              src={appConfig.grafanaDashboardUrl}
              title="Grafana frontend observability dashboard"
              loading="lazy"
            />
          </div>
        ) : (
          <p className="analytics-note">Set VITE_GRAFANA_DASHBOARD_URL to embed the Grafana dashboard.</p>
        )}
      </Panel>
    </>
  );
}
