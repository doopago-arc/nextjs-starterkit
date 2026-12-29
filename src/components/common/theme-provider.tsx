"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// <html> 태그에 dark 클래스를 붙였다 떼며 다크 모드를 적용합니다.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
