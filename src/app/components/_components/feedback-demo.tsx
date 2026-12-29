"use client";

import { InboxIcon, InfoIcon } from "lucide-react";
import { toast } from "sonner";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

import { DemoBlock } from "./demo-block";

export function FeedbackDemo() {
  return (
    <DemoBlock title="상태 안내">
      <Alert>
        <InfoIcon />
        <AlertTitle>알림</AlertTitle>
        <AlertDescription>화면에 계속 남는 안내문입니다.</AlertDescription>
      </Alert>
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="outline" onClick={() => toast("저장했습니다.")}>
          토스트 알림
        </Button>
        <Spinner />
        <div aria-hidden className="flex flex-col gap-2">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>아직 내용이 없습니다</EmptyTitle>
          <EmptyDescription>목록이 비었을 때 보여줍니다.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </DemoBlock>
  );
}
