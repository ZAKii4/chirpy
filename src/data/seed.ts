import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  bio: "Dev front-end.",
  createdAt: "2026-01-15T10:00:00Z",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  bio: "Data engineer, café serré.",
  createdAt: "2026-01-15T10:00:00Z",
};

const chloe: User = {
  id: "u-3",
  username: "chloe",
  displayName: "Chloé Nguyen",
  bio: "Designeuse UI, fan de grilles CSS.",
  createdAt: "2026-01-15T10:00:00Z",
};

export const users: User[] = [alice, bob, chloe];

// Utilisateur connecté (en dur jusqu'au branchement complet)
export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    likedByMe: true,
    favoritedByMe: false,
  },
  {
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    likedByMe: false,
    favoritedByMe: false,
  },
  {
    id: "p-3",
    author: chloe,
    content: "Nouvelle palette pour Chirpy.",
    createdAt: "2026-12-13T17:45:00Z",
    likes: 18,
    likedByMe: true,
    favoritedByMe: false,
  },
  {
    id: "p-4",
    author: alice,
    content: "Un composant, une responsabilité.",
    createdAt: "2026-12-11T12:00:00Z",
    likes: 23,
    likedByMe: false,
    favoritedByMe: false,
  },
  {
    id: "p-5",
    author: bob,
    content: "Vue depuis le bureau ce matin.",
    createdAt: "2026-12-07T07:20:00Z",
    likes: 31,
    likedByMe: false,
    favoritedByMe: false,
  },
];
