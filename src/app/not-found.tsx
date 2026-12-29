import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
};

export default function NotFound() {
  return (
    <Section className="flex flex-col items-center gap-4 text-center">
      <p className="text-5xl font-bold">404</p>
      <h1 className="text-lg">페이지를 찾을 수 없습니다.</h1>
      <Link href="/" className={buttonVariants()}>
        홈으로 가기
      </Link>
    </Section>
  );
}
