import { useState } from "react";
import { Layout } from "./components/Layout";
import { Header } from "./components/Header";
import { NewPostForm } from "./components/NewPostForm";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { WhoToFollow } from "./components/WhoToFollow";
import { usePosts } from "./hooks/usePosts";
import { useMe } from "./hooks/useMe";
import { useCreatePost } from "./hooks/useCreatePost";
import { filterPosts, sortPosts } from "./utils/feed";
import type { SortMode, User } from "./types";

function App() {
  // Données du serveur : gérées par le cache TanStack Query, jamais dans un useState
  const { data: posts = [], isPending, error, refetch } = usePosts();
  const { data: me, error: meError } = useMe();
  const createPost = useCreatePost();

  // États d'interface purement locaux
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  // Valeurs dérivées : recalculées à chaque rendu, jamais stockées
  const visiblePosts = sortPosts(filterPosts(posts, query, sortMode), sortMode);

  const authors = new Map<string, User>();
  for (const post of posts) {
    if (post.author.id !== me?.id) {
      authors.set(post.author.id, post.author);
    }
  }
  const suggestions = [...authors.values()];

  function toggleFollow(userId: string) {
    setFollowingIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  return (
    <Layout
      header={<Header followingCount={followingIds.length} />}
      sidebar={
        <WhoToFollow
          users={suggestions}
          followingIds={followingIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      {meError && !isPending && !error && (
        <p className="feed-status feed-status--error" role="alert">
          Token de développement invalide ({meError.message}). Régénérez VITE_DEV_TOKEN et relancez npm run dev.
        </p>
      )}
      <NewPostForm
        onCreate={(content) => createPost.mutateAsync(content)}
        pending={createPost.isPending}
        serverError={createPost.error?.message ?? null}
      />
      {isPending ? (
        <p className="feed-status" aria-live="polite">Chargement…</p>
      ) : error ? (
        <div className="feed-status feed-status--error" role="alert">
          <p>Impossible de charger le fil : {error.message}</p>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => refetch()}>
            Réessayer
          </button>
        </div>
      ) : (
        <>
          <FeedToolbar
            query={query}
            onQueryChange={setQuery}
            sortMode={sortMode}
            onSortChange={setSortMode}
          />
          <Feed
            posts={visiblePosts}
            query={query}
            sortMode={sortMode}
            currentUserId={me?.id}
          />
        </>
      )}
    </Layout>
  );
}

export default App;
