import Link from "next/link";
import { Icons } from "@/components/shared/icons";
import { buttonVariants } from "@/components/ui/button";

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-card flex flex-col items-center gap-3 rounded-xl border px-6 py-12 text-center">
      <div className="bg-primary/15 rounded-full p-4">
        <Icons.image className="size-6" />
      </div>
      <h2 className="font-semibold">{title}</h2>
      <p className="text-muted-foreground text-sm">{text}</p>
      <Link className={buttonVariants()} href="/editor">
        Open the editor
      </Link>
    </div>
  );
}
