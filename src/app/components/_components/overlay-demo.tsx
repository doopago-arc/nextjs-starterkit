"use client";

import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { DemoBlock } from "./demo-block";

// 처리 시간이 걸리는 작업을 흉내 냅니다
const wait = () => new Promise((resolve) => setTimeout(resolve, 800));

export function OverlayDemo() {
  return (
    <DemoBlock title="팝업">
      <div className="flex flex-wrap gap-2">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            대화 상자
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>안내</DialogTitle>
              <DialogDescription>
                Esc 키나 바깥을 누르면 닫힙니다.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            드롭다운
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>작업</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => toast("복사를 선택했습니다.")}>
                복사
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast("공유를 선택했습니다.")}>
                공유
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            툴팁
          </TooltipTrigger>
          <TooltipContent>마우스를 올리면 보이는 설명</TooltipContent>
        </Tooltip>

        <ConfirmDialog
          trigger={<Button variant="destructive">삭제 (성공)</Button>}
          title="삭제할까요?"
          description="삭제하면 되돌릴 수 없습니다. (예시라서 실제로 지워지지 않습니다)"
          confirmLabel="삭제"
          onConfirm={async () => {
            await wait();
            toast.success("삭제했습니다.");
          }}
        />
        <ConfirmDialog
          trigger={<Button variant="destructive">삭제 (실패)</Button>}
          title="삭제할까요?"
          description="실패했을 때의 화면을 보여주는 예시입니다."
          confirmLabel="삭제"
          onConfirm={async () => {
            await wait();
            throw new Error("예시 오류");
          }}
        />
      </div>
    </DemoBlock>
  );
}
