export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string; // vide = initiales
  bio: string;
}

// Champs communs à tous les posts
interface BasePost {
  id: string;
  author: User;
  content: string;
  createdAt: string; // date ISO
  likes: number;
  comments: number;
  likedByMe: boolean;
}

export interface TextPost extends BasePost {
  kind: "text";
}

export interface ImagePost extends BasePost {
  kind: "image";
  imageUrl: string;
  imageAlt: string;
}

// Union discriminée : le champ `kind` indique de quel type de post il s'agit
export type Post = TextPost | ImagePost;


export type SortMode = "recent" | "popular";
