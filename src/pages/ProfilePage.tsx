import { Link, useParams } from "react-router";
import { Avatar } from "../components/Avatar";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { ArrowLeftIcon } from "../components/icons";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import { sortPosts } from "../utils/feed";
import "./ProfilePage.css";

function formatMemberSince(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(date);
}

export function ProfilePage() {
  const { username } = useParams();
  const { user: me } = useAuth();
  const { data: posts = [], isPending, error, refetch } = usePosts();

  const normalizedUsername = (username ?? "").toLowerCase();

  // Valeurs dérivées : posts de cet auteur, compteur, likes reçus et favoris
  const userPosts = sortPosts(
    posts.filter((p) => p.author.username.toLowerCase() === normalizedUsername),
    "recent",
  );
  const postCount = userPosts.length;
  const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);
  const savedCount = userPosts.filter((p) => p.favoritedByMe).length;

  const isOwnProfile = Boolean(me && me.username.toLowerCase() === normalizedUsername);
  const profileUser = userPosts[0]?.author ?? (isOwnProfile ? me : null);
  const memberSince = profileUser ? formatMemberSince(profileUser.createdAt) : "";

  return (
    <Layout header={<Header />}>
      <div className="profile-page">
        <Link to="/feed" className="profile-back">
          <ArrowLeftIcon size={16} />
          <span>Retour au fil</span>
        </Link>

        <section className="profile-card" aria-labelledby="profile-title">
          <div className="profile-card__cover" aria-hidden="true" />

          <div className="profile-card__content">
            <div className="profile-card__top-row">
              {profileUser ? (
                <span className="profile-card__avatar-ring">
                  <Avatar user={profileUser} size={76} />
                </span>
              ) : (
                <span className="profile-card__avatar-ring">
                  <Avatar
                    user={{
                      id: normalizedUsername,
                      username: username ?? "inconnu",
                      displayName: username ?? "?",
                      bio: "",
                      createdAt: "",
                    }}
                    size={76}
                  />
                </span>
              )}
              {isOwnProfile && <span className="profile-card__own-badge">Votre profil</span>}
            </div>

            <div>
              <h2 id="profile-title" className="profile-card__title">
                {profileUser ? profileUser.displayName : `@${username ?? ""}`}
              </h2>
              <div className="profile-card__meta-line">
                <span>@{profileUser?.username ?? username ?? ""}</span>
                {memberSince !== "" && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Membre depuis {memberSince}</span>
                  </>
                )}
              </div>
            </div>

            {profileUser && profileUser.bio !== "" && (
              <p className="profile-card__bio">{profileUser.bio}</p>
            )}

            <div className="profile-card__stats">
              <div className="profile-stat">
                <strong className="profile-stat__value">{postCount}</strong>
                <span className="profile-stat__label">{postCount <= 1 ? "Post publié" : "Posts publiés"}</span>
              </div>
              <div className="profile-stat">
                <strong className="profile-stat__value">{totalLikes}</strong>
                <span className="profile-stat__label">{totalLikes <= 1 ? "Like reçu" : "Likes reçus"}</span>
              </div>
              <div className="profile-stat">
                <strong className="profile-stat__value">{savedCount}</strong>
                <span className="profile-stat__label">{savedCount <= 1 ? "Dans vos favoris" : "Dans vos favoris"}</span>
              </div>
            </div>
          </div>
        </section>

        <h3 className="profile-section-title">
          Publications de @{profileUser?.username ?? username ?? ""}
        </h3>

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
      </div>
    </Layout>
  );
}
