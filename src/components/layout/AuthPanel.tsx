import { useAuth } from 'react-oidc-context';
import { Panel } from '@/components/ui/Panel';

function firstNonEmptyClaim(...values: Array<string | undefined>) {
  return values.find((value) => value?.trim())?.trim();
}

export function AuthPanel() {
  const auth = useAuth();
  const profile = auth.user?.profile;
  const displayName = firstNonEmptyClaim(
    profile?.name,
    profile?.preferred_username,
    profile?.email,
    profile?.sub,
  ) ?? 'authenticated user';
  const hasAccessToken = Boolean(auth.user?.access_token);

  const login = () => {
    void auth.signinRedirect();
  };

  const logout = () => {
    void auth.signoutRedirect();
  };

  if (auth.isLoading) {
    return (
      <Panel title="OIDC Authentication" className="auth-panel auth-panel-loading">
        <p className="empty">Checking authentication state...</p>
      </Panel>
    );
  }

  if (auth.error) {
    return (
      <Panel title="OIDC Authentication" className="auth-panel auth-panel-error">
        <p>{auth.error.message}</p>
        <button type="button" onClick={login}>Try login again</button>
      </Panel>
    );
  }

  return (
    <Panel
      title="OIDC Authentication"
      className="auth-panel"
      actions={auth.isAuthenticated ? <button type="button" onClick={logout}>Logout</button> : <button type="button" onClick={login}>Login with OIDC</button>}
    >
      {auth.isAuthenticated ? (
        <p>
          Signed in as <strong>{displayName}</strong>.{' '}
          <span>{hasAccessToken ? 'Access token available for protected API calls.' : 'No access token is available for protected API calls.'}</span>
        </p>
      ) : (
        <p>Sign in through the configured OpenID Connect provider.</p>
      )}
    </Panel>
  );
}
