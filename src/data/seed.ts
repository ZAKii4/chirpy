import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const chloe: User = {
  id: "u-3",
  username: "chloe",
  displayName: "Chloé Nguyen",
  avatarUrl: "",
  bio: "Designeuse UI, fan de grilles CSS.",
};

export const users: User[] = [alice, bob, chloe];

// Utilisateur connecté (en dur jusqu'au jour 4)
export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: true,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-3",
    kind: "image",
    author: chloe,
    content: "Nouvelle palette pour Chirpy.",
    imageUrl: "/images/palette.svg",
    imageAlt: "Quatre bandes de couleur, du violet à l'orange",
    createdAt: "2026-12-13T17:45:00Z",
    likes: 18,
    comments: 5,
    likedByMe: true,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "Un composant, une responsabilité.",
    createdAt: "2026-12-11T12:00:00Z",
    likes: 23,
    comments: 2,
    likedByMe: false,
  },
  {
    id: "p-5",
    kind: "image",
    author: bob,
    content: "Vue depuis le bureau ce matin.",
    imageUrl: "/images/montagnes.svg",
    imageAlt: "Dessin de montagnes sous un soleil levant",
    createdAt: "2026-12-07T07:20:00Z",
    likes: 31,
    comments: 4,
    likedByMe: false,
  },
];