import { useState } from "react";
import { Link } from "react-router";
import { Avatar } from "../components/Avatar";
import { Feed } from "../components/Feed";
import { FeedToolbar } from "../components/FeedToolbar";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { WhoToFollow } from "../components/WhoToFollow";
import { useAuth } from "../context/AuthContext";
import { useCreatePost } from "../hooks/useCreatePost";
import { usePosts } from "../hooks/usePosts";
import type { SortMode, User } from "../types";
import { filterPosts, sortPosts } from "../utils/feed";
import "./FeedPage.css";

export function FeedPage() {
  const { user: me } = useAuth();
  // Données du serveur : gérées par le cache TanStack Query, jamais dans un useState
  const { data: posts = [], isPending, error, refetch } = usePosts();
  const createPost = useCreatePost();

  // États d'interface purement locaux
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followingIds, setFollowingIds] = useState<string[]>([]);

  // Valeurs dérivées : recalculées à chaque rendu, jamais stockées
  const visiblePosts = sortPosts(filterPosts(posts, query, sortMode), sortMode);
  const myPostCount = posts.filter((p) => p.author.id === me?.id).length;
  const myFavoriteCount = posts.filter((p) => p.favoritedByMe).length;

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
      header={<Header />}
      sidebar={
        <>
          {me && (
            <section className="me-card" aria-label="Votre résumé">
              <div className="me-card__banner" aria-hidden="true" />
              <div className="me-card__body">
                <div className="me-card__identity">
                  <span className="me-card__avatar-ring">
                    <Avatar user={me} size={50} />
                  </span>
                  <div className="me-card__names">
                    <Link to={`/profile/${me.username}`} className="me-card__name">
                      {me.displayName}
                    </Link>
                    <span className="me-card__handle">@{me.username}</span>
                  </div>
                </div>
                {me.bio !== "" && <p className="me-card__bio">{me.bio}</p>}
                <div className="me-card__stats">
                  <div>
                    <strong>{myPostCount}</strong>
                    <span>{myPostCount <= 1 ? "Mon post" : "Mes posts"}</span>
                  </div>
                  <div>
                    <strong>{myFavoriteCount}</strong>
                    <span>{myFavoriteCount <= 1 ? "Favori" : "Favoris"}</span>
                  </div>
                </div>
              </div>
            </section>
          )}
          <WhoToFollow
            users={suggestions}
            followingIds={followingIds}
            onToggleFollow={toggleFollow}
          />
        </>
      }
    >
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
