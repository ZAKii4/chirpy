import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { Post } from "../types";

interface EditPostParams {
  postId: string;
  content: string;
}

export function useEditPost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ postId, content }: EditPostParams): Promise<Post> => {
      const res = await apiFetch(`/posts/${postId}`, {
        method: "PATCH",
        body: JSON.stringify({ content }),
      });
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["posts"] }),
  });
}
