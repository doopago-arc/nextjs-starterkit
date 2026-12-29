# Next.js 스타터 킷

웹페이지를 새로 만들 때 복사해서 시작하는 기본 틀입니다.

## 기술 스택

Next.js 16 (App Router), React 19, TypeScript 6.0, Tailwind CSS 4, shadcn/ui, next-themes, ESLint, Prettier

Node.js 22 이상이 필요합니다.

## 새 프로젝트 시작하기

1. `node_modules`, `.next`, `.env.local` 을 **빼고** 이 폴더를 복사합니다.
2. 복사한 폴더에서 `npm ci` 로 패키지를 설치합니다.
3. `.env.example` 을 `.env.local` 로 복사하고 사이트 주소를 넣습니다.
4. `npm run dev` 를 실행하고 http://localhost:3000 을 엽니다.

## 가장 먼저 바꿀 곳

| 파일                  | 내용                             |
| --------------------- | -------------------------------- |
| `src/config/site.ts`  | 사이트 이름, 설명, 메뉴          |
| `package.json`        | `name`                           |
| `src/app/page.tsx`    | 시작 화면                        |
| `src/app/globals.css` | 색상, 모서리 둥글기              |
| `src/app/favicon.ico` | 아이콘                           |
| `src/app/sitemap.ts`  | 페이지를 추가할 때마다 주소 추가 |

배포할 때는 호스팅 서비스에도 `NEXT_PUBLIC_SITE_URL` 을 설정해야 합니다.
이 값은 빌드할 때 반영되고 브라우저에 공개되므로 비밀 키를 넣으면 안 됩니다.

## 명령어

| 명령                   | 하는 일        |
| ---------------------- | -------------- |
| `npm run dev`          | 개발 서버 실행 |
| `npm run build`        | 배포용 빌드    |
| `npm start`            | 빌드 결과 실행 |
| `npm run lint`         | 코드 문제 검사 |
| `npm run typecheck`    | 타입 검사      |
| `npm run format`       | 코드 모양 정리 |
| `npm run format:check` | 코드 모양 검사 |

## 컴포넌트 계층

아래 계층은 위 계층을 불러오지 않습니다. (`app → layout → common → ui`)

| 폴더                     | 역할        | 내용                                                                  |
| ------------------------ | ----------- | --------------------------------------------------------------------- |
| `src/app/`               | 화면        | 부품을 조립해 페이지를 만듭니다                                       |
| `src/components/layout/` | 화면의 틀   | header, footer, mobile-nav, nav-link, container, section, page-header |
| `src/components/common/` | 재사용 조각 | confirm-dialog, theme-provider, theme-toggle                          |
| `src/components/ui/`     | 기본 부품   | shadcn/ui                                                             |

## 새 페이지 만들기

`src/app/about/page.tsx` 파일을 만들면 `/about` 주소가 생깁니다.

```tsx
import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";

export const metadata: Metadata = { title: "소개" };

export default function AboutPage() {
  return (
    <Section>
      <PageHeader title="소개" description="우리를 소개합니다." />
    </Section>
  );
}
```

메뉴에 넣으려면 `src/config/site.ts`, 검색에 알리려면 `src/app/sitemap.ts` 도 수정합니다.

## UI 부품

`/components` 에서 설치된 부품의 사용 예시를 볼 수 있습니다.
필요 없으면 `src/app/components` 폴더를 지우고, `src/config/site.ts` 의 메뉴와 푸터,
`src/app/page.tsx` 의 버튼에서 `/components` 링크를 없애 주세요.

부품은 명령 한 줄로 추가합니다. (예: 달력)

```bash
npx shadcn@latest add calendar
```

- 이 부품들은 Base UI 기반입니다. 다른 태그로 바꿀 때 `asChild` 대신 `render` 를 씁니다.
- `ui/` 의 화면 문구는 한국어로 바꿨고, `pagination` 은 Next.js `Link` 를 쓰도록 고쳤습니다.
  `add --overwrite` 를 쓰면 이 수정이 사라집니다.
- 새 부품을 추가하면 영어 문구가 있는지 확인해 주세요.

## 알아둘 점

- `next.config.ts` 의 `cacheComponents` 가 켜져 있습니다. 서버 컴포넌트에서 `new Date()` 처럼
  매번 달라지는 값이나 요청 데이터를 쓰면 `<Suspense>` 또는 `"use cache"` 가 필요합니다.
- ESLint 는 9, TypeScript 는 6.0 에 고정했습니다. `eslint-config-next` 의 플러그인이
  더 높은 버전을 아직 지원하지 않기 때문입니다. ESLint 9 는 지원 종료 경고가 나오므로,
  Next.js 가 10 을 지원하면 올려 주세요.
