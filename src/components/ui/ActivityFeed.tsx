export type Activity = {
  id: string;
  label: string;
  detail: string;
  time: string;
};

type ActivityFeedProps = {
  activities: Activity[];
  emptyLabel: string;
};

export function ActivityFeed({ activities, emptyLabel }: ActivityFeedProps) {
  if (activities.length === 0) {
    return <p className="empty">{emptyLabel}</p>;
  }

  return (
    <ul className="activity-feed">
      {activities.map((activity) => (
        <li key={activity.id}>
          <strong>{activity.label}</strong>
          <span>{activity.detail}</span>
          <time>{activity.time}</time>
        </li>
      ))}
    </ul>
  );
}
