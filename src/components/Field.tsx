import type { ReactNode } from "react";
import "./Field.css";

interface FieldProps {
  label: string;
  htmlFor: string; // id du champ passé en children
  hint?: string;
  error?: string | null;
  children: ReactNode;
}

// Convention : le champ peut pointer vers `${htmlFor}-hint` et `${htmlFor}-error`
// avec aria-describedby pour que les lecteurs d'écran lisent l'aide et l'erreur.
export function Field({ label, htmlFor, hint, error, children }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={htmlFor} className="field__label">{label}</label>
      {children}
      {hint && <p id={`${htmlFor}-hint`} className="field__hint">{hint}</p>}
      {error && (
        <p id={`${htmlFor}-error`} className="field__error" role="alert">{error}</p>
      )}
    </div>
  );
}
