import type { Post, SortMode } from "../types";
import { BookmarkIcon, SearchIcon, SparklesIcon } from "./icons";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  query: string;
  sortMode: SortMode;
  currentUserId: string | undefined;
}

export function Feed({ posts, query, sortMode, currentUserId }: FeedProps) {
  const search = query.trim();

  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        <span className="feed-empty__icon" aria-hidden="true">
          {search !== "" ? (
            <SearchIcon size={22} />
          ) : sortMode === "favorites" ? (
            <BookmarkIcon size={22} />
          ) : (
            <SparklesIcon size={22} />
          )}
        </span>
        {search !== "" ? (
          <>
            <p className="feed-empty__title">Aucun post ne contient « {search} »</p>
            <p className="feed-empty__subtitle">Essayez avec un autre mot-clé ou effacez le filtre.</p>
          </>
        ) : sortMode === "favorites" ? (
          <>
            <p className="feed-empty__title">Aucun favori pour l'instant</p>
            <p className="feed-empty__subtitle">Cliquez sur « Favori » sous un post pour le retrouver ici.</p>
          </>
        ) : (
          <>
            <p className="feed-empty__title">Aucun post pour l'instant</p>
            <p className="feed-empty__subtitle">Les nouveaux posts apparaîtront ici dès leur publication.</p>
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
          isMine={post.author.id === currentUserId}
        />
      ))}
    </section>
  );
}
