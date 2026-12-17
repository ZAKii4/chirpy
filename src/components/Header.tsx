import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <div className="header">
      <Link to="/feed" className="header__logo" aria-label="Chirpy, accueil">
        C
      </Link>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Le réseau qui gazouille en React.</p>
      </div>
      <nav className="header__nav" aria-label="Navigation principale">
        {user ? (
          <>
            <Link to={`/profile/${user.username}`} className="header__user">
              @{user.username}
            </Link>
            <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <Link to="/login" className="header__link">
            Connexion
          </Link>
        )}
      </nav>
    </div>
  );
}
