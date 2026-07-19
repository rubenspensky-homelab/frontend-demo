import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider } from 'react-oidc-context';
import { App } from './App';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { isOidcConfigured, oidcConfig } from '@/core/auth';
import './index.css';
import './faro';
import './umami';

const app = isOidcConfigured ? (
  <AuthProvider {...oidcConfig}>
    <App />
  </AuthProvider>
) : (
  <App />
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      {app}
    </ErrorBoundary>
  </React.StrictMode>,
);
