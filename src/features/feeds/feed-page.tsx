"use client";

import { useEffect } from "react";

import { EmptyState } from "@/components/shared/empty-state";
import { useHydrated } from "@/hooks/use-hydrated";
import { useSocialStore } from "@/store/socialStore";
import { PostCard } from "./post-card";

export function FeedPage() {
  const hydrated = useHydrated();
  const posts = useSocialStore((s) => s.posts);

  // a shared link like /feed#id: the posts only exist after hydration, which is
  // too late for the browser to scroll there by itself
  useEffect(() => {
    const id = window.location.hash.slice(1);
    // biome-ignore lint/suspicious/noUnnecessaryConditions: false during server render and hydration
    if (hydrated && id) {
      document.querySelector(`#${CSS.escape(id)}`)?.scrollIntoView();
    }
  }, [hydrated]);

  // biome-ignore lint/suspicious/noUnnecessaryConditions: false during server render and hydration
  if (!hydrated) {
    return null;
  }

  return (
    <main className="mx-auto w-full max-w-xl space-y-4 p-3 sm:space-y-6 sm:p-4">
      <h1 className="text-xl font-semibold">Feed</h1>

      {posts.length === 0 ? (
        <EmptyState
          text="Edit a photo and publish it to see it here."
          title="No posts yet"
        />
      ) : (
        posts.map((p) => <PostCard key={p.id} post={p} />)
      )}
    </main>
  );
}
