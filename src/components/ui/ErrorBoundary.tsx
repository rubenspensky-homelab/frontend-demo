import type { PropsWithChildren, ReactNode } from 'react';
import { Component } from 'react';
import { trackError } from '@/core/telemetry';

type ErrorBoundaryProps = PropsWithChildren<{
  fallback?: ReactNode;
}>;

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    trackError(error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <div className="crash-panel">The app hit an unexpected error.</div>;
    }

    return this.props.children;
  }
}
