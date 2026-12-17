import { Link } from "react-router";
import type { User } from "../types";
import { Avatar } from "./Avatar";
import { CheckIcon } from "./icons";

interface WhoToFollowItemProps {
  user: User;
  following: boolean;
  onToggleFollow: () => void;
}

export function WhoToFollowItem({ user, following, onToggleFollow }: WhoToFollowItemProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={42} />
      <div className="user-row__meta">
        <Link to={`/profile/${user.username}`} className="user-row__name">
          {user.displayName}
        </Link>
        <span className="user-row__handle">@{user.username}</span>
        {user.bio !== "" && <p className="user-row__bio">{user.bio}</p>}
      </div>
      <button
        type="button"
        className="btn btn--outline btn--sm user-row__btn"
        aria-pressed={following}
        onClick={onToggleFollow}
      >
        {following ? (
          <>
            <CheckIcon size={13} />
            <span>Suivi</span>
          </>
        ) : (
          "Suivre"
        )}
      </button>
    </li>
  );
}
