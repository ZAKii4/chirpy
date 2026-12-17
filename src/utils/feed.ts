import type { Post, SortMode } from "../types";

// Fonction pure : garde les posts correspondant à la recherche et au filtre Favoris.
export function filterPosts(posts: Post[], query: string, mode: SortMode = "recent"): Post[] {
  const q = query.trim().toLowerCase();
  return posts.filter((p) => {
    if (mode === "favorites" && !p.favoritedByMe) return false;
    if (q !== "" && !p.content.toLowerCase().includes(q)) return false;
    return true;
  });
}

// Tri sans muter le tableau reçu : toSorted() renvoie une copie triée.
export function sortPosts(posts: Post[], mode: SortMode): Post[] {
  const byDate = (a: Post, b: Post) => b.createdAt.localeCompare(a.createdAt);
  if (mode === "popular") {
    return posts.toSorted((a, b) => b.likes - a.likes || byDate(a, b));
  }
  return posts.toSorted(byDate);
}
