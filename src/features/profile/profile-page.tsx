"use client";

import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Icons } from "@/components/shared/icons";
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
      <header className="bg-card flex items-center gap-4 rounded-xl border p-5">
        <div className="bg-primary text-primary-foreground flex size-16 items-center justify-center rounded-full text-2xl font-medium">
          {CURRENT_USER.avatar}
        </div>
        <div>
          <h1 className="text-xl font-semibold">{CURRENT_USER.name}</h1>
          <p className="text-muted-foreground text-sm">
            {posts.length} {posts.length === 1 ? "post" : "posts"} ·{" "}
            {totalLikes} {totalLikes === 1 ? "like" : "likes"}
          </p>
        </div>
      </header>

      {posts.length === 0 ? (
        <EmptyState
          text="Photos you publish will show up on your profile."
          title="Nothing published yet"
        />
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {posts.map((p) => (
            <Link
              className="group relative overflow-hidden rounded-lg"
              href={`/feed#${p.id}`}
              key={p.id}
            >
              <Image
                alt={p.caption || "Published photo"}
                className="aspect-square w-full object-cover"
                height={1080}
                src={p.imageSrc}
                width={1080}
              />
              {/* likes and comments, shown on hover or keyboard focus */}
              <span className="absolute inset-0 flex items-center justify-center gap-4 bg-black/60 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="flex items-center gap-1">
                  <Icons.heart className="size-4" />
                  {p.likedBy.length}
                </span>
                <span className="flex items-center gap-1">
                  <Icons.messageCircle className="size-4" />
                  {p.comments.length}
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
