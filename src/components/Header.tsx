import "./Header.css";

interface HeaderProps {
  followingCount: number;
}

export function Header({ followingCount }: HeaderProps) {
  return (
    <div className="header">
      <span className="header__logo" aria-hidden="true">C</span>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Le réseau qui gazouille en React.</p>
      </div>
      <p className="header__following">
        Vous suivez {followingCount} {followingCount <= 1 ? "compte" : "comptes"}
      </p>
    </div>
  );
}
