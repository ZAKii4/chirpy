import type { Post } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
}

export function Feed({ posts }: FeedProps) {
    if (posts.length === 0) {
       return <p className="feed--empty">Aucun post pour l'instant</p>;
    }
  return (
    <section className="feed">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}