type StatusBadgeProps = {
  ready: boolean;
  readyLabel: string;
  warningLabel: string;
};

export function StatusBadge({ ready, readyLabel, warningLabel }: StatusBadgeProps) {
  return <div className={ready ? 'status status-ready' : 'status status-warning'}>{ready ? readyLabel : warningLabel}</div>;
}
