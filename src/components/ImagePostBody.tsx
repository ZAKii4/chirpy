import { PostBody } from "./PostBody";

interface ImagePostBodyProps {
  content: string;
  imageUrl: string;
  imageAlt: string;
}

export function ImagePostBody({ content, imageUrl, imageAlt }: ImagePostBodyProps) {
  return (
    <>
      <PostBody content={content} />
      <img className="post-card__image" src={imageUrl} alt={imageAlt} />
    </>
  );
}
