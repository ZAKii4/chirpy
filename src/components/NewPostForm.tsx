import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string) => Promise<unknown>;
  pending?: boolean;
  serverError?: string | null;
}

export function NewPostForm({ onCreate, pending = false, serverError = null }: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Valeurs dérivées : pas d'état pour elles
  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass =
    remaining < 0
      ? "post-form__counter is-over"
      : remaining < 20
        ? "post-form__counter is-warning"
        : "post-form__counter";

  const shownError = error ?? serverError;

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    if (error) setError(null); // l'utilisateur recommence à taper
  }

  // Logique de publication partagée par le bouton et le raccourci clavier
  function submit() {
    if (pending) return; // évite un double envoi via Ctrl/Cmd + Entrée
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }
    setError(null);
    onCreate(res.data.content)
      .then(() => setContent("")) // on ne vide le champ qu'en cas de succès serveur
      .catch(() => {}); // l'erreur serveur est remontée via serverError
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submit();
  }

  // Ctrl + Entrée (Cmd + Entrée sur Mac) publie ; Entrée seul va à la ligne
  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        label="Votre message"
        htmlFor="new-post"
        hint={`${MAX_POST_LENGTH} caractères maximum`}
        error={shownError}
      >
        <textarea
          id="new-post"
          className="post-form__input"
          placeholder="Quoi de neuf ?"
          rows={3}
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={shownError !== null}
          aria-describedby={shownError ? "new-post-error" : "new-post-hint"}
        />
      </Field>
      <div className="post-form__footer">
        <span className={counterClass}>{remaining}</span>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={pending || content.trim() === ""}
        >
          {pending ? "Envoi…" : "Poster"}
        </button>
      </div>
    </form>
  );
}
