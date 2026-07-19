import { useState } from 'react';
import { useAuth } from 'react-oidc-context';
import { Panel } from '@/components/ui/Panel';
import { ApiError, apiRequest } from '@/core/api/client';
import { isApiConfigured } from '@/core/config';
import { endpointExamples } from '@/demo/endpointExamples';

type ApiState = {
  status: 'idle' | 'loading' | 'success' | 'error';
  responseText: string;
  path?: string;
  statusCode?: number;
  requestId?: string;
};

type ErrorNotification = {
  title: string;
  detail: string;
  requestId?: string;
};

const initialState: ApiState = {
  status: 'idle',
  responseText: '',
};

export function ApiPlaygroundPage() {
  const auth = useAuth();
  const [path, setPath] = useState('/health');
  const [state, setState] = useState<ApiState>(initialState);
  const [activeExampleId, setActiveExampleId] = useState<string>();
  const [errorNotification, setErrorNotification] = useState<ErrorNotification>();
  const hasAccessToken = Boolean(auth.user?.access_token);

  const runRequest = async (requestPath = path, exampleId?: string) => {
    setPath(requestPath);
    setActiveExampleId(exampleId);
    setState({ status: 'loading', responseText: '', path: requestPath });

    try {
      const response = await apiRequest<unknown>(requestPath, {
        parseAs: 'json',
        accessToken: auth.user?.access_token,
      });
      setErrorNotification(undefined);
      setState({
        status: 'success',
        path: requestPath,
        responseText: JSON.stringify(response, null, 2),
      });
    } catch (error) {
      const detail = error instanceof ApiError
        ? JSON.stringify({ status: error.status, path: requestPath, requestId: error.requestId }, null, 2)
        : error instanceof Error
          ? error.message
          : String(error);

      setErrorNotification({
        title: error instanceof ApiError ? `HTTP ${error.status} request failed` : 'Request failed',
        detail: requestPath,
        requestId: error instanceof ApiError ? error.requestId : undefined,
      });

      setState({
        status: 'error',
        path: requestPath,
        statusCode: error instanceof ApiError ? error.status : undefined,
        requestId: error instanceof ApiError ? error.requestId : undefined,
        responseText: detail,
      });
    } finally {
      setActiveExampleId(undefined);
    }
  };

  return (
    <>
      {errorNotification ? (
        <div className="notification-stage" role="presentation">
          <section className="notification-card notification-error" role="alert" aria-live="assertive">
            <p className="notification-kicker">System notification</p>
            <h2>{errorNotification.title}</h2>
            <p>{errorNotification.detail}</p>
            {errorNotification.requestId ? <code>request {errorNotification.requestId}</code> : null}
            <button type="button" onClick={() => setErrorNotification(undefined)}>
              Acknowledge
            </button>
          </section>
        </div>
      ) : null}

      <Panel title="API Integration Playground" kicker="Integrations">
        <p className="panel-copy">
          Use <code>src/core/api/client.ts</code> for authenticated requests, telemetry, request IDs,
          and normalized error handling.
        </p>
        <p className="api-auth-status">
          {hasAccessToken
            ? 'OIDC access token is available; protected requests will include an Authorization header.'
            : 'No OIDC access token is available; protected requests are expected to return 401.'}
        </p>
        <div className="endpoint-grid" aria-label="API endpoint examples">
          {endpointExamples.map((example) => (
            <article className="endpoint-card" key={example.id}>
              <div className="endpoint-card-header">
                <strong>{example.label}</strong>
                <span>{example.access === 'protected' ? 'AUTH' : 'PUBLIC'}</span>
              </div>
              <code>{example.path}</code>
              <p>{example.detail}</p>
              <div className="endpoint-card-footer">
                <span>EXPECT {example.expected}</span>
                <button type="button" onClick={() => runRequest(example.path, example.id)} disabled={!isApiConfigured || state.status === 'loading'}>
                  {activeExampleId === example.id ? 'Running...' : 'Run'}
                </button>
              </div>
            </article>
          ))}
        </div>
        <label className="field">
          <span>Custom request path</span>
          <input type="text" value={path} onChange={(event) => setPath(event.target.value)} placeholder="/health" />
        </label>
        <div className="inline-actions">
          <button type="button" onClick={() => runRequest()} disabled={!isApiConfigured || state.status === 'loading'}>
            {state.status === 'loading' ? 'Calling API...' : 'Send GET request'}
          </button>
          {!isApiConfigured ? <p className="empty">Set <code>VITE_API_BASE_URL</code> to enable requests.</p> : null}
        </div>
      </Panel>

      <Panel title="Response" kicker="Diagnostics" className={`response-panel response-panel-${state.status}`}>
        <div className="response-status" role={state.status === 'error' ? 'alert' : 'status'} aria-live="polite">
          <strong>
            {state.status === 'error'
              ? '[ERR] Request failed'
              : state.status === 'success'
                ? '[OK] Request completed'
                : state.status === 'loading'
                  ? '[RUN] Request in flight'
                  : '[IDLE] No request sent'}
          </strong>
          {state.path ? <span>{state.path}</span> : null}
          {state.statusCode ? <span>HTTP {state.statusCode}</span> : null}
          {state.requestId ? <span>request {state.requestId}</span> : null}
        </div>
        {state.responseText ? <pre>{state.responseText}</pre> : <p className="empty">No request has been sent yet.</p>}
      </Panel>
    </>
  );
}
