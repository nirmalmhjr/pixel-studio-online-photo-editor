"use client";
import Image from "next/image";
import { useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Icons } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CURRENT_USER, getUser } from "@/lib/users";
import { useSocialStore } from "@/store/socialStore";
import type { Post } from "@/types/social";

export function PostCard({ post }: { post: Post }) {
  const toggleLike = useSocialStore((s) => s.toggleLike);
  const addComment = useSocialStore((s) => s.addComment);
  const removePost = useSocialStore((s) => s.removePost);

  const [showComments, setShowComments] = useState(false);
  const [text, setText] = useState("");
  const [shareMsg, setShareMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const author = getUser(post.userId);
  const liked = post.likedBy.includes(CURRENT_USER.id);

  const handleShare = async () => {
    const url = `${window.location.origin}/feed#${post.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "PixelStudio",
          text: post.caption,
          url,
        });
        return;
      } catch {
        // user cancelled: fall through to copy
      }
    }
    await navigator.clipboard.writeText(url);
    setShareMsg("Link copied");
    setTimeout(() => setShareMsg(""), 2000);
  };

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) {
      return;
    }
    addComment(post.id, value);
    setText("");
  };

  return (
    <article
      className="bg-card overflow-hidden rounded-xl border shadow-lg"
      id={post.id}
    >
      <header className="flex items-center gap-3 p-3">
        <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-full text-sm font-medium overflow-hidden">
          <Image src={author.avatar} alt={author.name} width={32} height={32} />
        </div>
        <span className="text-sm font-medium">{author.name}</span>
        <span className="text-muted-foreground ml-auto text-xs">
          {new Date(post.createdAt).toLocaleDateString(undefined, {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
      </header>

      <Image
        alt={post.caption || "Published photo"}
        className="h-auto w-full"
        height={1080}
        src={post.imageSrc}
        width={1080}
      />

      <div className="space-y-2 p-3">
        <div className="flex items-center gap-1">
          <Button onClick={() => toggleLike(post.id)} size="sm" variant="ghost">
            <Icons.heart
              className={liked ? "size-5 fill-red-500 text-red-500" : "size-5"}
            />
            {post.likedBy.length}
          </Button>
          <Button
            onClick={() => setShowComments((v) => !v)}
            size="sm"
            variant="ghost"
          >
            <Icons.messageCircle className="size-5" />
            {post.comments.length}
          </Button>
          <Button onClick={handleShare} size="sm" variant="ghost">
            <Icons.share2 className="size-5" />
          </Button>
          {shareMsg && (
            <span className="text-muted-foreground text-xs">{shareMsg}</span>
          )}
          {post.userId === CURRENT_USER.id && (
            <Button
              aria-label="Delete post"
              className="ml-auto"
              onClick={() => setConfirmDelete(true)}
              size="sm"
              variant="ghost"
            >
              <Icons.trash2 className="size-5" />
            </Button>
          )}
        </div>

        {post.caption && (
          <p className="text-sm">
            <span className="font-medium">{author.name}</span> {post.caption}
          </p>
        )}

        {showComments && (
          <div className="space-y-2 border-t pt-2">
            {post.comments.length === 0 && (
              <p className="text-muted-foreground text-sm">No comments yet</p>
            )}
            {post.comments.map((c) => (
              <p className="text-sm" key={c.id}>
                <span className="font-medium">{getUser(c.userId).name}</span>{" "}
                {c.text}
              </p>
            ))}
            <form className="flex gap-2" onSubmit={submitComment}>
              <Input
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a comment..."
                value={text}
              />
              <Button disabled={!text.trim()} type="submit">
                Post
              </Button>
            </form>
          </div>
        )}
      </div>

      <ConfirmDialog
        confirmLabel="Delete"
        description="Are you sure you want to delete this photo? This action cannot be undone."
        onConfirm={() => removePost(post.id)}
        onOpenChange={setConfirmDelete}
        open={confirmDelete}
        title="Delete this post?"
      />
    </article>
  );
}
