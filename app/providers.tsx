// app/providers.tsx
"use client";

import { ThemeProvider } from "next-themes";

// Thin wrapper around next-themes so there is a single place where the
// theme mechanics (class on <html>, persistence, system preference) are
// configured. Components keep importing { useTheme } from here.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}

export { useTheme } from "next-themes";
