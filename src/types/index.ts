export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string; // vide = initiales
  bio: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  createdAt: string; // date ISO
  likes: number;
  comments: number;
}