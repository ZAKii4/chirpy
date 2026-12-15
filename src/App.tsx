import { useState } from "react";
import { Layout } from "./components/Layout";
import { Header } from "./components/Header";
import { NewPostForm } from "./components/NewPostForm";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { WhoToFollow } from "./components/WhoToFollow";
import { currentUser, posts as initialPosts, users } from "./data/seed";
import { filterPosts, sortPosts } from "./utils/feed";
import type { Post, SortMode } from "./types";

function App() {
  // L'état des posts vit ici : App est l'ancêtre commun du formulaire et du fil
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  // Identifiants des comptes suivis : lu par le Header, modifié par les suggestions
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  // Valeur dérivée : la liste affichée est calculée, jamais stockée
  const visiblePosts = sortPosts(filterPosts(posts, query), sortMode);
  // On ne se propose pas de se suivre soi-même
  const suggestions = users.filter((u) => u.id !== currentUser.id);

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, likedByMe: !p.likedByMe, likes: p.likes + (p.likedByMe ? -1 : 1) }
          : p,
      ),
    );
  }

  function deletePost(postId: string) {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  }

  function toggleFollow(userId: string) {
    setFollowingIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId],
    );
  }

  function handleCreate(content: string) {
    const newPost: Post = {
      id: crypto.randomUUID(),
      kind: "text",
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    };
    setPosts((prev) => [newPost, ...prev]);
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
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
      />
      <Feed
        posts={visiblePosts}
        query={query}
        currentUserId={currentUser.id}
        onToggleLike={toggleLike}
        onDelete={deletePost}
      />
    </Layout>
  );
}

export default App;
