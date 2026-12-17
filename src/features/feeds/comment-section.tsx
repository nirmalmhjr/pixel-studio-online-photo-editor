"use client";

import { useEffect, useRef, useState } from "react";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { timeAgo } from "@/lib/time";
import { CURRENT_USER, getUser } from "@/lib/users";
import { useSocialStore } from "@/store/socialStore";
import type { Post } from "@/types/social";

export function CommentSection({ post }: { post: Post }) {
  const addComment = useSocialStore((s) => s.addComment);
  const [text, setText] = useState("");
  const listRef = useRef<HTMLUListElement>(null);

  // the store keeps the newest first, a conversation reads oldest first
  const comments = [...post.comments].reverse();

  // keep the newest comment in view
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll again when a comment is added
  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, [comments.length]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) {
      return;
    }
    addComment(post.id, value);
    setText("");
  };

  return (
    <div className="space-y-3 border-t pt-3">
      {comments.length === 0 ? (
        <p className="text-muted-foreground py-2 text-center text-sm">
          No comments yet. Start the conversation.
        </p>
      ) : (
        <ul className="max-h-64 space-y-3 overflow-y-auto" ref={listRef}>
          {comments.map((c) => {
            const author = getUser(c.userId);
            return (
              <li className="flex gap-2" key={c.id}>
                <UserAvatar user={author} />
                <div className="min-w-0">
                  <div className="bg-muted w-fit rounded-2xl rounded-tl-sm px-3 py-2 text-sm">
                    <p className="font-medium">{author.name}</p>
                    <p className="wrap-anywhere">{c.text}</p>
                  </div>
                  <span className="text-muted-foreground pl-3 text-xs">
                    {timeAgo(c.createdAt)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <form className="flex items-center gap-2" onSubmit={submit}>
        <UserAvatar user={CURRENT_USER} />
        <Input
          aria-label="Add a comment"
          className="rounded-full"
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a comment..."
          value={text}
        />
        <Button className="rounded-full" disabled={!text.trim()} type="submit">
          Post
        </Button>
      </form>
    </div>
  );
}
