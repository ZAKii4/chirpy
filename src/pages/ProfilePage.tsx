import { Link, useParams } from "react-router";
import { Avatar } from "../components/Avatar";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import { sortPosts } from "../utils/feed";
import "./ProfilePage.css";

export function ProfilePage() {
  const { username } = useParams();
  const { user: me } = useAuth();
  const { data: posts = [], isPending, error, refetch } = usePosts();

  const normalizedUsername = (username ?? "").toLowerCase();

  // Valeurs dérivées : posts de cet auteur, compteur et total de likes reçus
  const userPosts = sortPosts(
    posts.filter((p) => p.author.username.toLowerCase() === normalizedUsername),
    "recent",
  );
  const postCount = userPosts.length;
  const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);

  const profileUser =
    userPosts[0]?.author ??
    (me && me.username.toLowerCase() === normalizedUsername ? me : null);

  return (
    <Layout header={<Header />}>
      <Link to="/feed" className="profile-back">
        ← Retour au fil
      </Link>

      <section className="profile-card" aria-labelledby="profile-title">
        <div className="profile-card__identity">
          {profileUser && <Avatar user={profileUser} size={64} />}
          <div>
            <h2 id="profile-title" className="profile-card__title">
              {profileUser ? profileUser.displayName : `@${username ?? ""}`}
            </h2>
            <p className="profile-card__handle">@{profileUser?.username ?? username ?? ""}</p>
          </div>
        </div>

        {profileUser && profileUser.bio !== "" && (
          <p className="profile-card__bio">{profileUser.bio}</p>
        )}

        <div className="profile-card__stats">
          <span>
            <strong>{postCount}</strong> {postCount <= 1 ? "post" : "posts"}
          </span>
          <span>
            <strong>{totalLikes}</strong> {totalLikes <= 1 ? "like reçu" : "likes reçus"}
          </span>
        </div>
      </section>

      {isPending ? (
        <p className="feed-status" aria-live="polite">Chargement…</p>
      ) : error ? (
        <div className="feed-status feed-status--error" role="alert">
          <p>Impossible de charger les posts : {error.message}</p>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => refetch()}>
            Réessayer
          </button>
        </div>
      ) : (
        <Feed
          posts={userPosts}
          query=""
          sortMode="recent"
          currentUserId={me?.id}
        />
      )}
    </Layout>
  );
}
