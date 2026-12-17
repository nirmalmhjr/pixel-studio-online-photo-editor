import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CURRENT_USER } from "@/lib/users";
import type { Post } from "@/types/social";

interface SocialStore {
  addComment: (postId: string, text: string) => void;
  posts: Post[];
  publish: (imageSrc: string, caption: string) => void;
  removePost: (postId: string) => void;
  toggleLike: (postId: string) => void;
}

export const useSocialStore = create<SocialStore>()(
  persist(
    (set) => ({
      posts: [],
      publish: (imageSrc, caption) => {
        set((s) => ({
          posts: [
            {
              id: crypto.randomUUID(),
              userId: CURRENT_USER.id,
              imageSrc,
              caption,
              likedBy: [],
              comments: [],
              createdAt: Date.now(),
            },
            ...s.posts,
          ],
        }));
      },
      toggleLike: (postId) => {
        set((s) => ({
          posts: s.posts.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  likedBy: p.likedBy.includes(CURRENT_USER.id)
                    ? p.likedBy.filter((id) => id !== CURRENT_USER.id)
                    : [...p.likedBy, CURRENT_USER.id],
                }
              : p
          ),
        }));
      },
      addComment: (postId, text) =>
        set((s) => ({
          posts: s.posts.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  comments: [
                    {
                      id: crypto.randomUUID(),
                      userId: CURRENT_USER.id,
                      text,
                      createdAt: Date.now(),
                    },
                    ...p.comments,
                  ],
                }
              : p
          ),
        })),
      removePost: (postId) =>
        set((s) => ({
          posts: s.posts.filter((p) => p.id !== postId),
        })),
    }),
    { name: "pixelstudio-social-store" }
  )
);
