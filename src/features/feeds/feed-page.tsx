"use client";

import Link from "next/link";
import { useHydrated } from "@/hooks/use-hydrated";
import { useSocialStore } from "@/store/socialStore";
import { PostCard } from "./post-card";

export function FeedPage() {
  const hydrated = useHydrated();
  const posts = useSocialStore((s) => s.posts);

  // biome-ignore lint/suspicious/noUnnecessaryConditions: false during server render and hydration
  if (!hydrated) {
    return null;
  }

  return (
    <main className="mx-auto w-full max-w-xl space-y-6 p-4">
      <h1 className="text-xl font-semibold">Feed</h1>

      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <p className="mb-2">No posts yet.</p>
          <Link className="text-sm underline" href="/">
            Edit a photo and publish it
          </Link>
        </div>
      ) : (
        posts.map((p) => <PostCard key={p.id} post={p} />)
      )}
    </main>
  );
}
