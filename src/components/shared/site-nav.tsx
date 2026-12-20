"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/shared/theme-toggle";

const LINKS = [
  { href: "/editor", label: "Editor" },
  { href: "/feed", label: "Feed" },
  { href: "/profile", label: "Profile" },
];

// children are page specific actions: on the right of a wide screen, on a row
// of their own below the links on a narrow one
export function SiteNav({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <nav className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b px-3 py-2 sm:px-4 min-[52rem]:min-h-12 min-[52rem]:flex-nowrap min-[52rem]:gap-x-6 min-[52rem]:py-0">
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
      {children && (
        <div className="order-last w-full min-[52rem]:order-none min-[52rem]:ml-auto min-[52rem]:w-auto">
          {children}
        </div>
      )}
      <ThemeToggle
        className={children ? "ml-auto min-[52rem]:ml-0" : "ml-auto"}
      />
    </nav>
  );
}
