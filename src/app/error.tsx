"use client"; // 오류 화면은 브라우저에서 동작해야 합니다

import { useEffect } from "react";

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // 원인은 콘솔에만 남기고 화면에는 내부 내용을 보여주지 않습니다
    console.error(error);
  }, [error]);

  return (
    <Section
      className="flex flex-col items-center gap-4 text-center"
      role="alert"
    >
      <h1 className="text-lg font-semibold">문제가 발생했습니다.</h1>
      <p className="text-muted-foreground">잠시 후 다시 시도해 주세요.</p>
      <Button onClick={() => retry()}>다시 시도</Button>
    </Section>
  );
}
