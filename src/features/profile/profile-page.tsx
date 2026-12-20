"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PostCard } from "@/features/feeds/post-card";
import { useHydrated } from "@/hooks/use-hydrated";
import { CURRENT_USER } from "@/lib/users";
import { useEditorStore } from "@/store/editorStore";
import { useSocialStore } from "@/store/socialStore";
import { PostGrid } from "./post-grid";

export function ProfilePage() {
  const hydrated = useHydrated();
  const allPosts = useSocialStore((s) => s.posts);
  const resetEditor = useEditorStore((s) => s.reset);
  // the post shown in the popup
  const [openId, setOpenId] = useState<string | null>(null);

  // biome-ignore lint/suspicious/noUnnecessaryConditions: false during server render and hydration
  if (!hydrated) {
    return null;
  }

  const posts = allPosts.filter((p) => p.userId === CURRENT_USER.id);
  const liked = allPosts.filter((p) => p.likedBy.includes(CURRENT_USER.id));
  // looked up on every render, so the popup closes when its post is deleted
  const openPost = allPosts.find((p) => p.id === openId);

  const stats = [
    { word: "Post", value: posts.length },
    { word: "Like", value: posts.reduce((n, p) => n + p.likedBy.length, 0) },
    {
      word: "Comment",
      value: posts.reduce((n, p) => n + p.comments.length, 0),
    },
  ];

  return (
    <main className="mx-auto w-full max-w-3xl space-y-4 p-3 sm:space-y-6 sm:p-4">
      <header className="bg-card overflow-hidden rounded-xl border">
        <div className="from-primary h-20 bg-linear-to-r via-violet-600 to-pink-500 sm:h-28" />
        <div className="flex flex-wrap items-end gap-x-4 gap-y-3 px-4 pb-4 sm:px-5 sm:pb-5">
          <div className="bg-primary text-primary-foreground border-card relative -mt-8 flex size-20 items-center justify-center overflow-hidden rounded-full border-4 text-3xl font-semibold sm:-mt-10 sm:size-24">
            <Image
              alt={CURRENT_USER.name}
              height={96}
              src={CURRENT_USER.avatar}
              width={96}
            />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold">{CURRENT_USER.name}</h1>
            <dl className="flex flex-wrap gap-x-4 text-sm">
              {stats.map((s) => (
                <div className="flex flex-row-reverse gap-1" key={s.word}>
                  <dt className="text-muted-foreground">
                    {s.value === 1 ? s.word : `${s.word}s`}
                  </dt>
                  <dd className="font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Link
            className={buttonVariants({
              className: "w-full sm:ml-auto sm:w-auto",
            })}
            href="/editor"
            onClick={resetEditor}
          >
            New post
          </Link>
        </div>
      </header>

      {allPosts.length === 0 ? (
        <EmptyState
          text="Photos you publish will show up on your profile."
          title="Nothing published yet"
        />
      ) : (
        <Tabs className="gap-4" defaultValue="mine">
          <TabsList className="self-center">
            <TabsTrigger className="px-4" value="mine">
              My posts
            </TabsTrigger>
            <TabsTrigger className="px-4" value="liked">
              Liked
            </TabsTrigger>
          </TabsList>
          <TabsContent value="mine">
            <PostGrid
              emptyText="You have not published anything yet."
              onOpen={setOpenId}
              posts={posts}
            />
          </TabsContent>
          <TabsContent value="liked">
            <PostGrid
              emptyText="Posts you like will show up here."
              onOpen={setOpenId}
              posts={liked}
            />
          </TabsContent>
        </Tabs>
      )}

      <Dialog
        onOpenChange={() => setOpenId(null)}
        open={openPost !== undefined}
      >
        {/* pt-10 leaves room for the close button above the post */}
        <DialogContent className="max-h-[90dvh] overflow-y-auto pt-10 sm:max-w-md">
          <DialogTitle className="sr-only">Post</DialogTitle>
          {openPost && <PostCard post={openPost} />}
        </DialogContent>
      </Dialog>
    </main>
  );
}
