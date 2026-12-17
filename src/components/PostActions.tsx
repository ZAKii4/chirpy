import { HeartIcon } from "./icons";
import "./PostActions.css";

interface PostActionsProps {
  likes: number;
  liked: boolean;
  onToggleLike: () => void;
  onDelete?: () => void; // absent = pas de bouton Supprimer
}

export function PostActions({ likes, liked, onToggleLike, onDelete }: PostActionsProps) {
  return (
    <div className="post-actions">
      <button
        type="button"
        className="post-actions__btn"
        aria-label={`${likes} j'aime`}
        aria-pressed={liked}
        onClick={onToggleLike}
      >
        <HeartIcon />
        <span>{likes}</span>
      </button>
      {onDelete && (
        <button type="button" className="btn btn--ghost btn--sm post-actions__delete" onClick={onDelete}>
          Supprimer
        </button>
      )}
    </div>
  );
}
