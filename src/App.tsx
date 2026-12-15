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

  // Valeur dérivée : la liste affichée est calculée, jamais stockée
  const visiblePosts = sortPosts(filterPosts(posts, query), sortMode);

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, likedByMe: !p.likedByMe, likes: p.likes + (p.likedByMe ? -1 : 1) }
          : p,
      ),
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
    <Layout header={<Header />} sidebar={<WhoToFollow users={users} />}>
      <NewPostForm onCreate={handleCreate} />
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
      />
      <Feed posts={visiblePosts} query={query} onToggleLike={toggleLike} />
    </Layout>
  );
}

export default App;
