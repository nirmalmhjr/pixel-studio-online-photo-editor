import Image from "next/image";
import type { User } from "@/types/social";

// small round picture of a user, or their initial if they have no picture
export function UserAvatar({ user }: { user: User }) {
  return (
    <span className="bg-primary text-primary-foreground flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-medium">
      {user.avatar.startsWith("/") ? (
        <Image alt={user.name} height={32} src={user.avatar} width={32} />
      ) : (
        user.name.charAt(0).toUpperCase()
      )}
    </span>
  );
}
