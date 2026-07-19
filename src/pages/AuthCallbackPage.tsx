import { Panel } from '@/components/ui/Panel';

export function AuthCallbackPage() {
  return (
    <Panel title="Completing Login" kicker="Auth">
      <p className="empty">Finishing the OpenID Connect redirect flow...</p>
    </Panel>
  );
}
