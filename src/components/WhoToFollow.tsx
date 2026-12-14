import type { User } from "../types";
import { WhoToFollowItem } from "./WhoToFollowItem";
import "./WhoToFollow.css";

interface WhoToFollowProps {
  users: User[];
}

export function WhoToFollow({ users }: WhoToFollowProps) {
  return (
    <section className="who-to-follow">
      <h2>Qui suivre</h2>
      <ul>
        {users.map((user) => (
          <WhoToFollowItem key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}