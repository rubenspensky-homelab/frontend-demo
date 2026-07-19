import { Link } from 'react-router-dom';
import { Panel } from '@/components/ui/Panel';

export function NotFoundPage() {
  return (
    <Panel title="Page Not Found" kicker="404">
      <p className="panel-copy">This route is not part of the template scaffold.</p>
      <Link className="text-link" to="/">Return home</Link>
    </Panel>
  );
}
