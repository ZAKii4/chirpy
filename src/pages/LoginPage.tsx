import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import type { Location } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { CheckIcon, ChirpyLogoIcon } from "../components/icons";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "./AuthForm.css";

const DEMO_ACCOUNTS = [
  { username: "alice", password: "alice123" },
  { username: "bob", password: "bob123" },
  { username: "charlie", password: "charlie123" },
];

export function LoginPage() {
  const { status, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from?.pathname ?? "/feed";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de connexion");
    } finally {
      setPending(false);
    }
  }

  function fillDemoAccount(demoUser: string, demoPass: string) {
    setUsername(demoUser);
    setPassword(demoPass);
    setError(null);
  }

  if (status === "loading") {
    return (
      <Layout header={<Header />}>
        <p className="feed-status" aria-live="polite">Vérification de la session…</p>
      </Layout>
    );
  }

  if (status === "authed") {
    return <Navigate to={from} replace />;
  }

  return (
    <Layout header={<Header />}>
      <div className="auth-layout">
        <aside className="auth-showcase" aria-label="Présentation de Chirpy">
          <span className="auth-showcase__badge">
            <ChirpyLogoIcon size={16} />
            <span>Chirpy · Micro-blogging React</span>
          </span>

          <div>
            <h2 className="auth-showcase__headline">
              Partagez vos idées, suivez vos sujets favoris.
            </h2>
            <p className="auth-showcase__lead">
              Un fil clair, rapide et sans algorithme opaque : publiez en 280 caractères, réagissez et retrouvez vos favoris à tout moment.
            </p>
          </div>

          <ul className="auth-showcase__features">
            <li className="auth-showcase__feature">
              <span className="auth-showcase__check"><CheckIcon size={13} /></span>
              <span>Publication instantanée et raccourci clavier</span>
            </li>
            <li className="auth-showcase__feature">
              <span className="auth-showcase__check"><CheckIcon size={13} /></span>
              <span>Likes, favoris et édition directe de vos posts</span>
            </li>
            <li className="auth-showcase__feature">
              <span className="auth-showcase__check"><CheckIcon size={13} /></span>
              <span>Données sauvegardées dans une base SQLite locale</span>
            </li>
          </ul>
        </aside>

        <section className="auth-card" aria-labelledby="login-title">
          <div>
            <h2 id="login-title" className="auth-card__title">Bon retour</h2>
            <p className="auth-card__subtitle">Connectez-vous pour accéder au fil et publier.</p>
          </div>

          <div className="auth-card__demo">
            <span className="auth-card__demo-label">Accès rapide :</span>
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.username}
                type="button"
                className="auth-card__demo-chip"
                onClick={() => fillDemoAccount(acc.username, acc.password)}
              >
                @{acc.username}
              </button>
            ))}
          </div>

          <form className="auth-card__form" onSubmit={handleSubmit} noValidate>
            {error && (
              <p className="auth-card__error" role="alert">
                {error}
              </p>
            )}

            <Field label="Identifiant" htmlFor="login-username">
              <input
                id="login-username"
                type="text"
                className="auth-card__input"
                placeholder="ex. alice"
                autoComplete="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError(null);
                }}
              />
            </Field>

            <Field label="Mot de passe" htmlFor="login-password">
              <input
                id="login-password"
                type="password"
                className="auth-card__input"
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
              />
            </Field>

            <button
              type="submit"
              className="btn btn--primary auth-card__submit"
              disabled={pending || username.trim() === "" || password === ""}
            >
              {pending ? "Connexion…" : "Se connecter"}
            </button>
          </form>

          <p className="auth-card__footer">
            Pas encore de compte ? <Link to="/register">Créer un compte</Link>
          </p>
        </section>
      </div>
    </Layout>
  );
}
