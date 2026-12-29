import Link from "next/link";

import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t">
      <Container className="flex flex-col gap-3 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>© {siteConfig.name}</p>
        <nav aria-label="하단 메뉴" className="flex flex-wrap gap-4">
          {siteConfig.footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
