import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLink } from "@/components/layout/nav-link";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <Container className="flex h-14 items-center justify-between">
        <Link href="/" className="font-semibold">
          {siteConfig.name}
        </Link>
        <div className="flex items-center gap-1">
          <nav aria-label="주 메뉴" className="hidden gap-1 sm:flex">
            {siteConfig.nav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
