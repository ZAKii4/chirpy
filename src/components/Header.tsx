import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Avatar } from "./Avatar";
import { ChirpyLogoIcon } from "./icons";
import "./Header.css";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <div className="header">
      <Link to="/feed" className="header__brand" aria-label="Chirpy, accueil">
        <span className="header__logo">
          <ChirpyLogoIcon size={20} />
        </span>
        <div className="header__titles">
          <h1 className="header__title">Chirpy</h1>
          <p className="header__tagline">Le réseau qui gazouille en React.</p>
        </div>
      </Link>

      <nav className="header__nav" aria-label="Navigation principale">
        {user ? (
          <>
            <NavLink to="/feed" className="header__nav-link">
              Fil
            </NavLink>
            <NavLink to={`/profile/${user.username}`} className="header__profile-chip">
              <Avatar user={user} size={26} />
              <span className="header__username">@{user.username}</span>
            </NavLink>
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="header__nav-link">
              Connexion
            </NavLink>
            <NavLink to="/register" className="btn btn--primary btn--sm">
              Créer un compte
            </NavLink>
          </>
        )}
      </nav>
    </div>
  );
}
