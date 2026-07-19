import packageJson from '../../package.json';

export function normalizeBaseUrl(value?: string) {
  return value ? value.trim().replace(/\/+$/, '') : '';
}

export function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

const faroUrl = import.meta.env.VITE_FARO_URL?.trim() ?? '';
const grafanaDashboardUrl = import.meta.env.VITE_GRAFANA_DASHBOARD_URL?.trim() ?? '';
const umamiDashboardUrl = import.meta.env.VITE_UMAMI_DASHBOARD_URL?.trim() ?? '';
const umamiScriptUrl = import.meta.env.VITE_UMAMI_SCRIPT_URL?.trim() ?? '';
const umamiWebsiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim() ?? '';
const apiBaseUrl = normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL);
const oidcAuthority = import.meta.env.VITE_OIDC_AUTHORITY?.trim() ?? '';
const oidcClientId = import.meta.env.VITE_OIDC_CLIENT_ID?.trim() ?? '';
const oidcRedirectUri = import.meta.env.VITE_OIDC_REDIRECT_URI ?? `${window.location.origin}/auth/callback`;
const oidcPostLogoutRedirectUri = import.meta.env.VITE_OIDC_POST_LOGOUT_REDIRECT_URI ?? window.location.origin;
const oidcScope = import.meta.env.VITE_OIDC_SCOPE ?? 'openid profile email';

export const appConfig = {
  appName: packageJson.name,
  appVersion: packageJson.version,
  faroUrl,
  grafanaDashboardUrl,
  umamiDashboardUrl,
  umamiScriptUrl,
  umamiWebsiteId,
  apiBaseUrl,
  oidcAuthority,
  oidcClientId,
  oidcRedirectUri,
  oidcPostLogoutRedirectUri,
  oidcScope,
} as const;

export const isFaroConfigured = Boolean(appConfig.faroUrl);
export const isUmamiWebsiteIdValid = isUuid(appConfig.umamiWebsiteId);
export const isUmamiConfigured = Boolean(appConfig.umamiScriptUrl && isUmamiWebsiteIdValid);
export const isApiConfigured = Boolean(appConfig.apiBaseUrl);
export const isOidcConfigured = Boolean(appConfig.oidcAuthority && appConfig.oidcClientId);
