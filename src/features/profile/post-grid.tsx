import Image from "next/image";
import { Icons } from "@/components/shared/icons";
import type { Post } from "@/types/social";

interface PostGridProps {
  emptyText: string;
  onOpen: (postId: string) => void;
  posts: Post[];
}

export function PostGrid({ emptyText, onOpen, posts }: PostGridProps) {
  if (posts.length === 0) {
    return (
      <p className="text-muted-foreground py-10 text-center">{emptyText}</p>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1 sm:gap-2">
      {posts.map((p) => (
        <button
          className="group relative cursor-pointer overflow-hidden rounded-lg"
          key={p.id}
          onClick={() => onOpen(p.id)}
          type="button"
        >
          <Image
            alt={p.caption || "Published photo"}
            className="aspect-square w-full object-cover"
            height={1080}
            src={p.imageSrc}
            width={1080}
          />
          {/* likes and comments, shown on hover or keyboard focus */}
          {/* touch screens have no hover, so the counts always show along the bottom */}
          <span className="absolute inset-0 flex items-center justify-center gap-4 bg-black/60 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:text-sm pointer-coarse:items-end pointer-coarse:justify-start pointer-coarse:bg-transparent pointer-coarse:bg-linear-to-t pointer-coarse:from-black/70 pointer-coarse:to-transparent pointer-coarse:p-1.5 pointer-coarse:opacity-100">
            <span className="flex items-center gap-1">
              <Icons.heart className="size-4" />
              {p.likedBy.length}
            </span>
            <span className="flex items-center gap-1">
              <Icons.messageCircle className="size-4" />
              {p.comments.length}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
