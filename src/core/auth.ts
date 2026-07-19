import type { AuthProviderProps } from 'react-oidc-context';
import { appConfig, isOidcConfigured } from '@/core/config';

export { isOidcConfigured };

export const oidcConfig: AuthProviderProps = {
  authority: appConfig.oidcAuthority,
  client_id: appConfig.oidcClientId,
  redirect_uri: appConfig.oidcRedirectUri,
  post_logout_redirect_uri: appConfig.oidcPostLogoutRedirectUri,
  response_type: 'code',
  scope: appConfig.oidcScope,
  loadUserInfo: true,
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname === '/auth/callback' ? '/' : window.location.href);
  },
};

type StoredOidcUser = {
  access_token?: string;
  expires_at?: number;
};

export function getAccessToken() {
  if (!isOidcConfigured) {
    return undefined;
  }

  const storedUser = localStorage.getItem(`oidc.user:${appConfig.oidcAuthority}:${appConfig.oidcClientId}`);

  if (!storedUser) {
    return undefined;
  }

  try {
    const parsed = JSON.parse(storedUser) as StoredOidcUser;

    if (parsed.expires_at && parsed.expires_at <= Math.floor(Date.now() / 1000)) {
      return undefined;
    }

    return parsed.access_token;
  } catch {
    return undefined;
  }
}
