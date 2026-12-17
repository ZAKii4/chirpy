import { EditIcon, HeartIcon, TrashIcon } from "./icons";
import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  busy?: boolean;
  onToggleLike: () => void;
  onEdit?: () => void; // absent = pas de bouton Modifier
  onDelete?: () => void; // absent = pas de bouton Supprimer
}

export function PostActions({
  likes,
  liked,
  busy = false,
  onToggleLike,
  onEdit,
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
      {(onEdit || onDelete) && (
        <span className="post-actions__owner">
          {onEdit && (
            <button
              type="button"
              className="post-actions__btn"
              disabled={busy}
              onClick={onEdit}
            >
              <EditIcon size={16} />
              <span>Modifier</span>
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              className="post-actions__btn post-actions__btn--danger"
              disabled={busy}
              onClick={onDelete}
            >
              <TrashIcon size={16} />
              <span>Supprimer</span>
            </button>
          )}
        </span>
      )}
    </div>
  );
}
