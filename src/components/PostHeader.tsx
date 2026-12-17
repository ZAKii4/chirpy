import { Link } from "react-router";
import type { User } from "../types";
import { Avatar } from "./Avatar";
import { formatRelativeTime } from "../utils/date";

interface PostHeaderProps {
  author: User;
  createdAt: string;
  isMine?: boolean;
}

export function PostHeader({ author, createdAt, isMine = false }: PostHeaderProps) {
  return (
    <div className="post-card__header">
      <Link to={`/profile/${author.username}`} className="post-card__avatar-link" tabIndex={-1} aria-hidden="true">
        <Avatar user={author} size={44} />
      </Link>
      <div className="post-card__meta">
        <div className="post-card__author-row">
          <Link to={`/profile/${author.username}`} className="post-card__name">
            {author.displayName}
          </Link>
          {isMine && <span className="post-card__badge">Vous</span>}
        </div>
        <span className="post-card__sub">
          @{author.username} <span aria-hidden="true">·</span>{" "}
          <time dateTime={createdAt}>{formatRelativeTime(createdAt)}</time>
        </span>
      </div>
    </div>
  );
}
