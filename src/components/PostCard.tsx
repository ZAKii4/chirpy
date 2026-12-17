import type { Post } from "../types";
import { useToggleLike } from "../hooks/useToggleLike";
import { useDeletePost } from "../hooks/useDeletePost";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { PostActions } from "./PostActions";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  isMine: boolean;
}

// Chaque carte porte ses propres mutations : l'état occupé et l'erreur restent locaux à ce post
export function PostCard({ post, isMine }: PostCardProps) {
  const toggleLike = useToggleLike();
  const deletePost = useDeletePost();

  const serverError = deletePost.error ?? toggleLike.error ?? null;

  return (
    <article className="post-card" aria-busy={deletePost.isPending}>
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      {serverError && (
        <p className="post-card__error" role="alert">
          {serverError.message}
        </p>
      )}
      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        busy={toggleLike.isPending || deletePost.isPending}
        onToggleLike={() => toggleLike.mutate(post.id)}
        onDelete={isMine ? () => deletePost.mutate(post.id) : undefined}
      />
    </article>
  );
}
