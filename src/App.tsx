import { useState } from "react";
import { Layout } from "./components/Layout";
import { Header } from "./components/Header";
import { NewPostForm } from "./components/NewPostForm";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { WhoToFollow } from "./components/WhoToFollow";
import { usePosts } from "./hooks/usePosts";
import { filterPosts, sortPosts } from "./utils/feed";
import type { SortMode, User } from "./types";

function App() {
  const { posts, loading, error } = usePosts();
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  // Identifiants des comptes suivis : lu par le Header, modifié par les suggestions
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  // Valeurs dérivées des données du serveur : recalculées à chaque rendu, jamais stockées
  const visiblePosts = sortPosts(filterPosts(posts, query), sortMode);

  // Suggestions dérivées des auteurs du fil (sans doublon et sans alice)
  const authors = new Map<string, User>();
  for (const post of posts) {
    if (post.author.username !== "alice") {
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
      <NewPostForm onCreate={() => {}} />
      {loading ? (
        <p className="feed-status" aria-live="polite">Chargement…</p>
      ) : error ? (
        <p className="feed-status feed-status--error" role="alert">
          Erreur : {error.message}
        </p>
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
            currentUserId=""
            onToggleLike={() => {}}
            onDelete={() => {}}
          />
        </>
      )}
    </Layout>
  );
}

export default App;
