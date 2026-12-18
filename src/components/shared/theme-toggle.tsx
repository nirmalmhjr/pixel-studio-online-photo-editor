"use client";
import { useTheme } from "next-themes";
import { Icons } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      size="icon"
      variant="outline"
    >
      {/* CSS picks the icon, so the server and browser render the same HTML */}
      <Icons.moon className="dark:hidden" />
      <Icons.sun className="hidden dark:block" />
    </Button>
  );
}
