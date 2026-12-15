import type { User } from "../types";
import { WhoToFollowItem } from "./WhoToFollowItem";
import "./WhoToFollow.css";

interface WhoToFollowProps {
  users: User[];
}

export function WhoToFollow({ users }: WhoToFollowProps) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <h2 id="suggestions-title" className="suggestions__title">Qui suivre</h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <WhoToFollowItem key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}
