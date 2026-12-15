import type { Post } from "../types";

// Fonction pure : garde les posts dont le texte contient la recherche
// (sans tenir compte de la casse ni des espaces autour).
export function filterPosts(posts: Post[], query: string): Post[] {
  const q = query.trim().toLowerCase();
  if (q === "") return posts;
  return posts.filter((p) => p.content.toLowerCase().includes(q));
}
