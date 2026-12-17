"use client";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// next-themes renders a script that only has to run on the server. React warns
// about script tags it renders in the browser, so there it gets a data type.
const scriptProps =
  typeof window === "undefined" ? undefined : { type: "application/json" };

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      disableTransitionOnChange
      enableSystem={false}
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}
