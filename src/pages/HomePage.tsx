import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ActivityFeed, type Activity } from '@/components/ui/ActivityFeed';
import { Panel } from '@/components/ui/Panel';
import { trackError } from '@/core/telemetry';
import { demoChecklist } from '@/demo/demoChecklist';

function createActivity(label: string, detail: string): Activity {
  return {
    id: crypto.randomUUID(),
    label,
    detail,
    time: new Date().toLocaleTimeString(),
  };
}

export function HomePage() {
  const [activities, setActivities] = useState<Activity[]>([]);

  const recordActivity = (label: string, detail: string) => {
    setActivities((current) => [createActivity(label, detail), ...current.slice(0, 5)]);
  };

  const simulateFrontendError = () => {
    try {
      throw new Error('Demo frontend error from the telemetry button');
    } catch (error) {
      trackError(error instanceof Error ? error : new Error(String(error)));
      recordActivity('Frontend error sent', 'Captured with the telemetry helper.');
    }
  };

  const simulateUnhandledRejection = () => {
    void Promise.reject(new Error('Demo unhandled promise rejection'));
    recordActivity('Unhandled rejection triggered', 'Global unhandledrejection listener will report it.');
  };

  return (
    <>
      <Panel title="Core Template Features" kicker="Platform" className="feature-panel">
        <div className="feature-grid">
          <article>
            <strong>Login</strong>
            <p>OIDC is wired as a public client and exposes an access token for protected API calls.</p>
          </article>
          <article>
            <strong>API</strong>
            <p>Backend requests include <code>X-Request-ID</code>, optional bearer auth, and safe error handling.</p>
          </article>
          <article>
            <strong>Dashboards</strong>
            <p>Umami shows product analytics while Grafana shows Faro observability and Web Vitals.</p>
          </article>
        </div>
      </Panel>

      <Panel title="Demo Control Center" kicker="Guided Flow">
        <p className="panel-copy">
          Follow this path to validate the full frontend platform demo end to end: authentication,
          protected API calls, product analytics, technical observability, and privacy guardrails.
        </p>
        <div className="demo-checklist">
          {demoChecklist.map((item, index) => (
            <article key={item.label}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.label}</strong>
              <p>{item.detail}</p>
              <Link className="text-link" to={item.to}>{item.cta}</Link>
            </article>
          ))}
        </div>
      </Panel>

      <Panel title="Architecture At A Glance" kicker="System Map">
        <div className="architecture-grid">
          <article>
            <strong>Browser</strong>
            <p>React + Vite app loads environment-specific configuration at build time.</p>
          </article>
          <article>
            <strong>OIDC</strong>
            <p>Login uses authorization code flow and keeps client secrets out of the frontend.</p>
          </article>
          <article>
            <strong>Backend API</strong>
            <p>Public routes work unauthenticated; protected routes require the active access token.</p>
          </article>
          <article>
            <strong>Umami</strong>
            <p>Owns product analytics such as page views, visitors, sessions, devices, and referrers.</p>
          </article>
          <article>
            <strong>Grafana Faro</strong>
            <p>Owns frontend errors, Web Vitals, performance, console warn/error, and traces.</p>
          </article>
          <article>
            <strong>Grafana Dashboard</strong>
            <p>Visualizes whether telemetry is flowing and where frontend issues happen.</p>
          </article>
        </div>
      </Panel>

      <Panel title="Technical Observability" kicker="Grafana Faro">
        <p className="panel-copy">
          Faro is limited to frontend errors, unhandled promise rejections, Web Vitals,
          performance, and real fetch/XHR traces. Product analytics live in Umami.
        </p>
        <div className="actions">
          <button type="button" onClick={simulateFrontendError}>Simulate frontend error</button>
          <button type="button" onClick={simulateUnhandledRejection}>Simulate unhandled rejection</button>
        </div>
      </Panel>

      <Panel title="Recent Activity" kicker="Feedback" className="activity-panel">
        <ActivityFeed activities={activities} emptyLabel="Trigger a technical failure to see local feedback." />
      </Panel>

      <Panel title="Faro Privacy Guardrails" kicker="Safety">
        <ul className="plain-list privacy-list">
          <li>No access tokens, refresh tokens, Authorization headers, or cookies are sent to Faro.</li>
          <li>No user IDs, names, emails, profile subjects, request bodies, or response bodies are sent to Faro.</li>
          <li>HTTP context is allowlisted to pathname, method, status code, duration, and request ID.</li>
          <li>Query parameters and hash fragments are stripped before technical context is exported.</li>
        </ul>
      </Panel>
    </>
  );
}
