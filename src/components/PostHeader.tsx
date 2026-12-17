import { Link } from "react-router";
import type { User } from "../types";
import { Avatar } from "./Avatar";
import { formatRelativeTime } from "../utils/date";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  return (
    <div className="post-card__header">
      <Avatar user={author} />
      <div className="post-card__meta">
        <Link to={`/profile/${author.username}`} className="post-card__name">
          {author.displayName}
        </Link>
        <span className="post-card__sub">
          @{author.username} ·{" "}
          <time dateTime={createdAt}>{formatRelativeTime(createdAt)}</time>
        </span>
      </div>
    </div>
  );
}
