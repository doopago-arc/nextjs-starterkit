"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import { cn } from "@/lib/utils";

type NavLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: string;
};

function ActiveLink({ href, className, ...props }: NavLinkProps) {
  const pathname = usePathname();
  // 하위 경로(/blog/1)에서도 상위 메뉴(/blog)를 강조합니다
  const active =
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        className,
        "aria-[current=page]:font-semibold aria-[current=page]:text-foreground",
      )}
      {...props}
    />
  );
}

// 동적 경로에서는 주소를 빌드 때 알 수 없으므로, 그동안 일반 링크를 보여줍니다
export function NavLink(props: NavLinkProps) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <ActiveLink {...props} />
    </Suspense>
  );
}
