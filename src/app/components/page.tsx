import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";

import { DisplayDemo } from "./_components/display-demo";
import { FeedbackDemo } from "./_components/feedback-demo";
import { FormDemo } from "./_components/form-demo";
import { OverlayDemo } from "./_components/overlay-demo";

// 개발용 부품 모음입니다. 필요 없으면 app/components 폴더를 통째로 지우세요.
export const metadata: Metadata = {
  title: "부품 모음",
  robots: { index: false, follow: false },
};

export default function ComponentsPage() {
  return (
    <Section className="flex flex-col gap-10">
      <PageHeader
        title="부품 모음"
        description="복사해서 쓸 수 있는 사용 예시입니다."
        breadcrumbs={[{ label: "홈", href: "/" }, { label: "부품 모음" }]}
      />
      <FormDemo />
      <OverlayDemo />
      <FeedbackDemo />
      <DisplayDemo />
    </Section>
  );
}
