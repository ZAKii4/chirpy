import { useContext, useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { AuthContext } from "../context/AuthContext";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Avatar } from "./Avatar";
import { Field } from "./Field";
import { SendIcon } from "./icons";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => Promise<unknown>;
  pending?: boolean;
  serverError?: string | null;
}

const RING_RADIUS = 10;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function NewPostForm({ onCreate, pending = false, serverError = null }: NewPostFormProps) {
  const auth = useContext(AuthContext);
  const currentUser = auth?.user ?? null;

  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Valeurs dérivées : pas d'état pour elles
  const remaining = MAX_POST_LENGTH - content.length;
  const progress = Math.min(1, Math.max(0, content.length / MAX_POST_LENGTH));
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress);

  const statusTone =
    remaining < 0 ? " is-over" : remaining < 20 ? " is-warning" : "";

  const shownError = error ?? serverError;

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    if (error) setError(null);
  }

  // Logique de publication partagée par le bouton et le raccourci clavier
  function submit() {
    if (pending) return;
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }
    setError(null);
    onCreate(res.data.content)
      .then(() => setContent(""))
      .catch(() => {});
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submit();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <div className="post-form__body">
        {currentUser && (
          <div className="post-form__avatar">
            <Avatar user={currentUser} size={44} />
          </div>
        )}
        <div className="post-form__field">
          <Field
            label="Nouveau post"
            htmlFor="new-post"
            hint={`${MAX_POST_LENGTH} caractères maximum`}
            error={shownError}
          >
            <textarea
              id="new-post"
              className="post-form__input"
              placeholder="Quoi de neuf aujourd'hui ?"
              rows={3}
              value={content}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              aria-invalid={shownError !== null}
              aria-describedby={shownError ? "new-post-error" : "new-post-hint"}
            />
          </Field>
        </div>
      </div>

      <div className="post-form__footer">
        <span className="post-form__shortcut">
          Astuce : <kbd className="post-form__kbd">⌘/Ctrl</kbd> + <kbd className="post-form__kbd">Entrée</kbd>
        </span>

        <div className="post-form__actions">
          <div className={`post-form__meter${statusTone}`} aria-live="polite">
            <svg width="24" height="24" viewBox="0 0 24 24" className="post-form__ring" aria-hidden="true">
              <circle
                className="post-form__ring-track"
                cx="12"
                cy="12"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="2.5"
              />
              <circle
                className="post-form__ring-fill"
                cx="12"
                cy="12"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="2.5"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            <span className={`post-form__counter${statusTone}`}>
              {remaining}
              <span className="sr-only"> caractères restants</span>
            </span>
          </div>

          <button
            type="submit"
            className="btn btn--primary"
            disabled={pending || content.trim() === ""}
          >
            <SendIcon size={14} />
            <span>{pending ? "Envoi…" : "Publier"}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
