"use client"; // 주소를 읽는 useSearchParams는 브라우저용 부품에서만 쓸 수 있습니다

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";

const pages = [1, 2, 3];

// 번호 목록. currentPage가 없으면 아무 번호도 강조하지 않습니다
function PageLinks({ currentPage }: { currentPage?: number }) {
  return (
    <Pagination>
      <PaginationContent>
        {pages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={page === 1 ? "/components" : `/components?page=${page}`}
              isActive={page === currentPage}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  );
}

// 주소의 ?page= 값을 읽어 현재 페이지를 정합니다
function CurrentPageLinks() {
  const value = Number(useSearchParams().get("page"));
  // 주소는 누구나 바꿀 수 있으므로, 목록에 없는 값은 1페이지로 처리합니다
  const currentPage = pages.includes(value) ? value : 1;

  return <PageLinks currentPage={currentPage} />;
}

// 주소를 읽기 전까지는 강조 없는 번호 목록을 보여줍니다
export function PaginationDemo() {
  return (
    <Suspense fallback={<PageLinks />}>
      <CurrentPageLinks />
    </Suspense>
  );
}
