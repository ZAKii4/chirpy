import type { Post } from "../types";
import { PostHeader } from "./PostHeader";
import { PostBody } from "./PostBody";
import { ImagePostBody } from "./ImagePostBody";
import { PostActions } from "./PostActions";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  currentUserId: string;
  onToggleLike: () => void;
  onDelete: () => void;
}

// Le bouton Supprimer n'existe que sur les posts de l'utilisateur connecté
export function PostCard({ post, currentUserId, onToggleLike, onDelete }: PostCardProps) {
  const isMine = post.author.id === currentUserId;

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {post.kind === "image" ? (
        <ImagePostBody content={post.content} imageUrl={post.imageUrl} imageAlt={post.imageAlt} />
      ) : (
        <PostBody content={post.content} />
      )}
      <PostActions
        likes={post.likes}
        comments={post.comments}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        onDelete={isMine ? onDelete : undefined}
      />
    </article>
  );
}