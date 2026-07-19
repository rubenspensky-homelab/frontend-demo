import type { PropsWithChildren, ReactNode } from 'react';

type PanelProps = PropsWithChildren<{
  title: string;
  kicker?: string;
  actions?: ReactNode;
  className?: string;
}>;

export function Panel({ title, kicker, actions, className = '', children }: PanelProps) {
  return (
    <section className={`panel ${className}`.trim()}>
      {kicker ? <p className="section-kicker">{kicker}</p> : null}
      <div className="panel-heading">
        <h2>{title}</h2>
        {actions ? <div className="panel-actions">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}
