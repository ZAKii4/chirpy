import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { RegisterSchema } from "../schemas/auth";
import type { RegisterInput } from "../schemas/auth";
import "./AuthForm.css";

type FieldErrors = Partial<Record<keyof RegisterInput, string>>;

export function RegisterPage() {
  const { status, register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function clearFieldError(field: keyof RegisterInput) {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const res = RegisterSchema.safeParse({ username, displayName, password });
    if (!res.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of res.error.issues) {
        const key = issue.path[0];
        if (
          (key === "username" || key === "displayName" || key === "password") &&
          !nextErrors[key]
        ) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setPending(true);
    try {
      await register(res.data.username, res.data.password, res.data.displayName);
      navigate("/feed", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur lors de l'inscription");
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
    return <Navigate to="/feed" replace />;
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-card" aria-labelledby="register-title">
        <div>
          <h2 id="register-title" className="auth-card__title">Créer un compte</h2>
          <p className="auth-card__subtitle">Rejoignez Chirpy en quelques secondes.</p>
        </div>

        <form className="auth-card__form" onSubmit={handleSubmit} noValidate>
          {serverError && (
            <p className="auth-card__error" role="alert">
              {serverError}
            </p>
          )}

          <Field
            label="Identifiant"
            htmlFor="register-username"
            hint="3 à 20 caractères (lettres, chiffres, _)"
            error={fieldErrors.username ?? null}
          >
            <input
              id="register-username"
              type="text"
              className="auth-card__input"
              autoComplete="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                clearFieldError("username");
              }}
              aria-invalid={Boolean(fieldErrors.username)}
              aria-describedby={
                fieldErrors.username ? "register-username-error" : "register-username-hint"
              }
            />
          </Field>

          <Field
            label="Nom affiché"
            htmlFor="register-display-name"
            hint="1 à 40 caractères"
            error={fieldErrors.displayName ?? null}
          >
            <input
              id="register-display-name"
              type="text"
              className="auth-card__input"
              autoComplete="name"
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                clearFieldError("displayName");
              }}
              aria-invalid={Boolean(fieldErrors.displayName)}
              aria-describedby={
                fieldErrors.displayName
                  ? "register-display-name-error"
                  : "register-display-name-hint"
              }
            />
          </Field>

          <Field
            label="Mot de passe"
            htmlFor="register-password"
            hint="Au moins 6 caractères"
            error={fieldErrors.password ?? null}
          >
            <input
              id="register-password"
              type="password"
              className="auth-card__input"
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearFieldError("password");
              }}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password ? "register-password-error" : "register-password-hint"
              }
            />
          </Field>

          <button type="submit" className="btn btn--primary" disabled={pending}>
            {pending ? "Inscription…" : "S'inscrire"}
          </button>
        </form>

        <p className="auth-card__footer">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}
