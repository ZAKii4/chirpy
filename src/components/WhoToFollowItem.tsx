import type { User } from "../types";
import { Avatar } from "./Avatar";
import "./WhoToFollowItem.css";

interface WhoToFollowItemProps {
  user: User;
}

export function WhoToFollowItem({ user }: WhoToFollowItemProps) {
  return (
    <li className="who-to-follow__item">
      <Avatar user={user} size={40} />
      <div>
        <strong>{user.displayName}</strong>
        <div>@{user.username}</div>
      </div>
      <button type="button">Suivre</button>
    </li>
  );
}
