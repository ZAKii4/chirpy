import { useState } from "react";
import type { Post } from "../types";

interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState("");
  // Valeur dérivée : calculée à chaque rendu, jamais stockée
  const results = posts.filter((p) =>
    p.content.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <ul>
        {results.map((p) => <li key={p.id}>{p.content}</li>)}
      </ul>
    </>
  );
}
