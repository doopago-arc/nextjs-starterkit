import Link from "next/link";

import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteConfig } from "@/config/site";

// 시작 화면: 부품 사용 예시입니다. 새 프로젝트에서는 자유롭게 바꾸세요.
const features = [
  {
    title: "공통 레이아웃",
    description: "헤더, 푸터, 모바일 메뉴",
    content: "src/components/layout 폴더에서 수정합니다.",
  },
  {
    title: "UI 부품",
    description: "shadcn/ui 입력, 팝업, 알림, 표",
    content: "필요한 부품은 명령 한 줄로 추가할 수 있습니다.",
  },
  {
    title: "다크 모드",
    description: "시스템 설정 자동 반영",
    content: "헤더의 버튼으로 직접 바꿀 수도 있습니다.",
  },
];

export default function Home() {
  return (
    <>
      <Section className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-bold break-keep sm:text-4xl">
          {siteConfig.name}
        </h1>
        <p className="break-keep text-muted-foreground">
          {siteConfig.description}
        </p>
        <Link href="/components" className={buttonVariants({ size: "lg" })}>
          부품 살펴보기
        </Link>
      </Section>

      <Section
        tone="muted"
        aria-label="구성"
        className="grid gap-4 sm:grid-cols-3"
      >
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
            <CardContent className="break-keep">{feature.content}</CardContent>
          </Card>
        ))}
      </Section>
    </>
  );
}
