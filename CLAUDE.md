# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령어

Node.js 22 이상, npm을 사용합니다.

```bash
npm ci               # 패키지 설치
npm run dev          # 개발 서버 (http://localhost:3000)
npm run build        # 배포용 빌드
npm run lint         # ESLint (파일 하나만: npx eslint src/app/page.tsx)
npm run typecheck    # next typegen 후 tsc (LayoutProps 같은 전역 타입을 먼저 생성)
npm run format       # Prettier 적용 (검사만: npm run format:check)
```

테스트 도구는 설치되어 있지 않습니다. 변경은 `lint`, `typecheck`, `build`로 확인하고, 화면은 `.mcp.json`에 설정된 Playwright MCP로 확인합니다.

## 구조

복사해서 새 사이트를 시작하는 Next.js 16 App Router 스타터 킷입니다.

의존 방향은 `app → components/layout → components/common → components/ui` 이며, 아래 계층은 위 계층을 불러오지 않습니다.

- `src/config/site.ts`: 사이트 이름, 설명, 주소, 메뉴의 단일 출처. 헤더, 모바일 메뉴, 푸터, 메타데이터, sitemap, robots가 모두 여기서 읽습니다.
- `src/app/layout.tsx`: `ThemeProvider`, `TooltipProvider`, `Header`, `<main>`, `Footer`, `Toaster`를 이미 감쌉니다. 페이지에서 `<main>`이나 `Toaster`를 다시 넣지 않습니다.
- 페이지는 `Section`(배경은 전체 폭, 내용은 `Container` 폭)과 `PageHeader`로 조립합니다. `Section`의 `className`은 바깥 `<section>`이 아니라 안쪽 `Container`에 적용됩니다.
- `src/app/components/`: `/components` 주소의 부품 예시 페이지입니다. 공용 부품은 `src/components/`에 있으니 혼동하지 마세요.

페이지를 추가하면 `src/app/sitemap.ts`에 주소를, 메뉴에 보이려면 `site.ts`의 `nav`와 `footerLinks`에 항목을 추가합니다.

## 주의할 점

- **Cache Components**: `next.config.ts`에 `cacheComponents`와 `partialPrefetching`이 켜져 있습니다. 서버 컴포넌트에서 요청 데이터나 `new Date()`처럼 매번 달라지는 값을 쓰면 `<Suspense>` 또는 `"use cache"`가 필요합니다. `usePathname`, `useSearchParams`를 쓰는 부품도 `<Suspense>`로 감쌉니다. 예: `nav-link.tsx`, `pagination-demo.tsx`
- **Base UI**: `ui/`는 Radix가 아닌 Base UI 기반 shadcn/ui입니다. `asChild` 대신 `render={<Link href="..." />}`를 씁니다. 버튼 모양 링크는 `<Link className={buttonVariants()}>`로 만듭니다.
- **`ui/` 수정본 보호**: 화면 문구를 한국어로 바꾸고 `pagination`이 `next/link`를 쓰도록 고쳐 두었습니다. `npx shadcn@latest add <이름>`으로 추가하되 `--overwrite`는 이 수정을 지우므로 쓰지 않습니다. 새 부품의 영어 문구는 한국어로 바꿉니다.
- **코드 모양**: `src/components/ui`는 Prettier 대상이 아니며 세미콜론 없는 shadcn 원본 형식을 유지합니다.
- **스타일**: Tailwind CSS 4라서 `tailwind.config`가 없습니다. 색상과 모서리 값은 `src/app/globals.css`의 CSS 변수로 바꾸고, 색은 `:root`와 `.dark`를 함께 수정합니다.
- **버전 고정**: `eslint-config-next`의 플러그인 호환성 때문에 ESLint 9, TypeScript 6.0을 유지합니다.
- **환경 변수**: `NEXT_PUBLIC_SITE_URL`은 빌드할 때 반영되고 브라우저에 공개됩니다.
- **커밋 메시지**: `수정: ...`, `설정: ...`처럼 한국어 종류를 앞에 붙입니다.
