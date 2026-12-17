import { HeartIcon, TrashIcon } from "./icons";
import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  busy?: boolean;
  onToggleLike: () => void;
  onDelete?: () => void; // absent = pas de bouton Supprimer
}

export function PostActions({
  likes,
  liked,
  busy = false,
  onToggleLike,
  onDelete,
}: PostActionsProps) {
  return (
    <div className="post-actions">
      <button
        type="button"
        className="post-actions__btn"
        aria-label={`${likes} j'aime`}
        aria-pressed={liked}
        disabled={busy}
        onClick={onToggleLike}
      >
        <HeartIcon />
        <span>{likes}</span>
      </button>
      {onDelete && (
        <span className="post-actions__owner">
          <button
            type="button"
            className="post-actions__btn post-actions__btn--danger"
            disabled={busy}
            onClick={onDelete}
          >
            <TrashIcon size={16} />
            <span>Supprimer</span>
          </button>
        </span>
      )}
    </div>
  );
}
