import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  query: string;
  currentUserId: string;
  onToggleLike: (postId: string) => void;
  onDelete: (postId: string) => void;
}

export function Feed({ posts, query, currentUserId, onToggleLike, onDelete }: FeedProps) {
  const search = query.trim();

  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        {search !== "" ? (
          <p className="feed-empty__title">Aucun post ne contient « {search} »</p>
        ) : (
          <>
            <p className="feed-empty__title">Aucun post pour l'instant</p>
            <p>Les nouveaux posts apparaîtront ici.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          currentUserId={currentUserId}
          onToggleLike={() => onToggleLike(post.id)}
          onDelete={() => onDelete(post.id)}
        />
      ))}
    </section>
  );
}
