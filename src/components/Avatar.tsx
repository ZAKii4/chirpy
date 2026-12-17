import type { User } from "../types";
import "./Avatar.css";

interface AvatarProps {
  user: User;
  size?: number;
}

function getToneIndex(seed: string): number {
  let sum = 0;
  for (let i = 0; i < seed.length; i += 1) {
    sum += seed.charCodeAt(i);
  }
  return sum % 5;
}

export function Avatar({ user, size = 46 }: AvatarProps) {
  const initials = user.displayName
    .trim()
    .split(/\s+/)
    .map((word) => word[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const tone = getToneIndex(user.username);

  return (
    <span
      className={`avatar avatar--initials avatar--tone-${tone}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.37) }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
