// 새 프로젝트를 시작하면 가장 먼저 이 파일을 바꿔 주세요.

// 배포 주소 (끝의 / 는 제거합니다)
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const siteConfig = {
  name: "스타터 킷",
  description: "어떤 웹페이지든 빠르게 시작할 수 있는 Next.js 스타터 킷",
  url: siteUrl,
  // 헤더와 모바일 메뉴에 함께 표시됩니다
  nav: [
    { label: "홈", href: "/" },
    { label: "부품", href: "/components" },
  ],
  // 푸터에 표시됩니다
  footerLinks: [
    { label: "홈", href: "/" },
    { label: "부품 모음", href: "/components" },
  ],
};
