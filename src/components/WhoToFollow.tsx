import type { User } from "../types";
import { WhoToFollowItem } from "./WhoToFollowItem";
import "./WhoToFollow.css";

interface WhoToFollowProps {
  users: User[];
  followingIds: string[];
  onToggleFollow: (userId: string) => void;
}

export function WhoToFollow({ users, followingIds, onToggleFollow }: WhoToFollowProps) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <div className="suggestions__header">
        <div className="suggestions__title-row">
          <h2 id="suggestions-title" className="suggestions__title">Qui suivre</h2>
          <span className="suggestions__badge">
            {followingIds.length} {followingIds.length <= 1 ? "suivi" : "suivis"}
          </span>
        </div>
        <p className="suggestions__count">
          Vous suivez {followingIds.length} {followingIds.length <= 1 ? "compte" : "comptes"}
        </p>
      </div>

      {users.length === 0 ? (
        <p className="suggestions__empty">
          D'autres membres apparaîtront ici dès qu'ils publieront dans le fil.
        </p>
      ) : (
        <ul className="suggestions__list">
          {users.map((user) => (
            <WhoToFollowItem
              key={user.id}
              user={user}
              following={followingIds.includes(user.id)}
              onToggleFollow={() => onToggleFollow(user.id)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
