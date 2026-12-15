import type { Post, SortMode } from "../types";

// Fonction pure : garde les posts dont le texte contient la recherche
// (sans tenir compte de la casse ni des espaces autour).
export function filterPosts(posts: Post[], query: string): Post[] {
  const q = query.trim().toLowerCase();
  if (q === "") return posts;
  return posts.filter((p) => p.content.toLowerCase().includes(q));
}

// Tri sans muter le tableau reçu : toSorted() renvoie une copie triée.
export function sortPosts(posts: Post[], mode: SortMode): Post[] {
  const byDate = (a: Post, b: Post) => b.createdAt.localeCompare(a.createdAt);
  if (mode === "popular") {
    return posts.toSorted((a, b) => b.likes - a.likes || byDate(a, b));
  }
  return posts.toSorted(byDate);
}
