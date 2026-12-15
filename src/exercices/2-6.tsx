interface BadgeProps {
  count: number;
}

function Badge({ count }: BadgeProps) {
  return <span>{count}</span>;
}

interface NotificationsProps {
  count: number;
}

export function Notifications({ count }: NotificationsProps) {
  // `count > 0` est un vrai booléen : jamais de « 0 » affiché
  return <div>{count > 0 && <Badge count={count} />}</div>;
}
