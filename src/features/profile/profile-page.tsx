"use client";

import Image from "next/image";
import Link from "next/link";
import { useHydrated } from "@/hooks/use-hydrated";
import { CURRENT_USER } from "@/lib/users";
import { useSocialStore } from "@/store/socialStore";

export function ProfilePage() {
  const hydrated = useHydrated();
  const allPosts = useSocialStore((s) => s.posts);

  // biome-ignore lint/suspicious/noUnnecessaryConditions: false during server render and hydration
  if (!hydrated) {
    return null;
  }

  const posts = allPosts.filter((p) => p.userId === CURRENT_USER.id);
  const totalLikes = posts.reduce((acc, p) => acc + p.likedBy.length, 0);

  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 p-4">
      <header className="flex items-center gap-4">
        <div className="bg-muted flex size-16 items-center justify-center rounded-full text-2xl font-medium">
          {CURRENT_USER.avatar}
        </div>
        <div>
          <h1 className="text-xl font-semibold">{CURRENT_USER.name}</h1>
          <p className="text-muted-foreground text-sm">
            {posts.length} posts · {totalLikes} likes
          </p>
        </div>
      </header>

      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <p className="mb-2">You have not published anything yet.</p>
          <Link className="text-sm underline" href="/">
            Go to the editor
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {posts.map((p) => (
            <Link href={`/feed#${p.id}`} key={p.id}>
              <Image
                alt={p.caption || "Published photo"}
                className="aspect-square w-full rounded-md object-cover"
                height={1080}
                src={p.imageSrc}
                width={1080}
              />
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
