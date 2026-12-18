"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/shared/theme-toggle";

const LINKS = [
  { href: "/editor", label: "Editor" },
  { href: "/feed", label: "Feed" },
  { href: "/profile", label: "Profile" },
];

// children are page specific actions, shown on the right side
export function SiteNav({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <nav className="flex h-12 shrink-0 items-center gap-6 border-b px-4">
      <Link className="font-semibold" href="/editor">
        PixelStudio
      </Link>
      {LINKS.map((l) => (
        <Link
          className={
            pathname === l.href
              ? "text-foreground text-sm font-medium"
              : "text-muted-foreground hover:text-foreground text-sm"
          }
          href={l.href}
          key={l.href}
        >
          {l.label}
        </Link>
      ))}
      <div className="ml-auto flex items-center gap-2">
        {children}
        <ThemeToggle />
      </div>
    </nav>
  );
}
