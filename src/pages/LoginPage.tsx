import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import type { Location } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "./AuthForm.css";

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
      <section className="auth-card" aria-labelledby="login-title">
        <div>
          <h2 id="login-title" className="auth-card__title">Connexion</h2>
          <p className="auth-card__subtitle">Connectez-vous pour publier et réagir aux posts.</p>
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
            className="btn btn--primary"
            disabled={pending || username.trim() === "" || password === ""}
          >
            {pending ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <p className="auth-card__footer">
          Pas encore de compte ? <Link to="/register">Créer un compte</Link>
        </p>
      </section>
    </Layout>
  );
}
