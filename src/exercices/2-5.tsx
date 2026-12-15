import type { FormEvent } from "react";

// Formulaire non contrôlé : la valeur est lue une seule fois, à l'envoi
export function Form() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const content = String(data.get("content") ?? "");
    console.log(content);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="content" />
      <button type="submit">OK</button>
    </form>
  );
}
