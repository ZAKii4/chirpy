import { useState } from "react";
import type { FormEvent } from "react";
import type { Post } from "../types";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { useToggleLike } from "../hooks/useToggleLike";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useDeletePost } from "../hooks/useDeletePost";
import { useEditPost } from "../hooks/useEditPost";
import { Field } from "./Field";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostActions } from "./PostActions";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  isMine: boolean;
}

// Chaque carte porte ses propres mutations et son propre état d'édition
export function PostCard({ post, isMine }: PostCardProps) {
  const toggleLike = useToggleLike();
  const toggleFavorite = useToggleFavorite();
  const deletePost = useDeletePost();
  const editPost = useEditPost();

  // État d'édition local à la carte : il n'intéresse aucun autre composant
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(post.content);
  const [validationError, setValidationError] = useState<string | null>(null);

  function startEdit() {
    setDraft(post.content); // repart du texte actuel du serveur
    setValidationError(null);
    editPost.reset();
    setIsEditing(true);
  }

  function cancelEdit() {
    // Aucun appel réseau : on quitte l'édition et post.content réapparaît tel quel
    setIsEditing(false);
  }

  function handleEditSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = PostSchema.safeParse({ content: draft });
    if (!res.success) {
      setValidationError(res.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }
    editPost.mutate(
      { postId: post.id, content: res.data.content },
      { onSuccess: () => setIsEditing(false) },
    );
  }

  const serverError =
    deletePost.error ?? toggleLike.error ?? toggleFavorite.error ?? null;
  const editError = validationError ?? editPost.error?.message ?? null;
  const editId = `edit-post-${post.id}`;

  return (
    <article className="post-card" aria-busy={deletePost.isPending}>
      <PostHeader author={post.author} createdAt={post.createdAt} isMine={isMine} />

      {isEditing ? (
        <form className="post-edit" onSubmit={handleEditSubmit} noValidate>
          <Field
            label="Modifier le post"
            htmlFor={editId}
            hint={`${MAX_POST_LENGTH - draft.length} caractères restants`}
            error={editError}
          >
            <textarea
              id={editId}
              className="post-edit__input"
              rows={3}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (validationError) setValidationError(null);
              }}
              aria-invalid={editError !== null}
              aria-describedby={editError ? `${editId}-error` : `${editId}-hint`}
              autoFocus
            />
          </Field>
          <div className="post-edit__footer">
            <button
              type="button"
              className="btn btn--outline btn--sm"
              disabled={editPost.isPending}
              onClick={cancelEdit}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="btn btn--primary btn--sm"
              disabled={editPost.isPending || draft.trim() === ""}
            >
              {editPost.isPending ? "Enregistrement…" : "Enregistrer"}
            </button>
          </div>
        </form>
      ) : (
        <PostBody content={post.content} />
      )}

      {serverError && (
        <p className="post-card__error" role="alert">
          {serverError.message}
        </p>
      )}

      {!isEditing && (
        <PostActions
          likes={post.likes}
          liked={post.likedByMe}
          favorited={post.favoritedByMe}
          busy={toggleLike.isPending || toggleFavorite.isPending || deletePost.isPending}
          onToggleLike={() => toggleLike.mutate(post.id)}
          onToggleFavorite={() => toggleFavorite.mutate(post.id)}
          onEdit={isMine ? startEdit : undefined}
          onDelete={isMine ? () => deletePost.mutate(post.id) : undefined}
        />
      )}
    </article>
  );
}
