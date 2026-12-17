"use client";
import Image from "next/image";
import { useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Icons } from "@/components/shared/icons";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";
import { CURRENT_USER, getUser } from "@/lib/users";
import { useSocialStore } from "@/store/socialStore";
import type { Post } from "@/types/social";
import { CommentSection } from "./comment-section";

export function PostCard({ post }: { post: Post }) {
  const toggleLike = useSocialStore((s) => s.toggleLike);
  const removePost = useSocialStore((s) => s.removePost);

  const [showComments, setShowComments] = useState(false);
  const [shareMsg, setShareMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const author = getUser(post.userId);
  const [latest] = post.comments;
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

  return (
    <article
      className="bg-card overflow-hidden rounded-xl border shadow-lg"
      id={post.id}
    >
      <header className="flex items-center gap-3 p-3">
        <UserAvatar user={author} />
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

        {/* closed: show the latest comment so the post does not look empty */}
        {!showComments && latest && (
          <button
            className="block w-full cursor-pointer space-y-1 text-left text-sm"
            onClick={() => setShowComments(true)}
            type="button"
          >
            {post.comments.length > 1 && (
              <span className="text-muted-foreground block">
                View all {post.comments.length} comments
              </span>
            )}
            <span className="line-clamp-2">
              <span className="font-medium">{getUser(latest.userId).name}</span>{" "}
              {latest.text}
            </span>
          </button>
        )}

        {showComments && <CommentSection post={post} />}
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
