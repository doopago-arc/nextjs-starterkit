"use client";

import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Spinner } from "@/components/ui/spinner";

type ConfirmDialogProps = {
  /** 창을 여는 버튼 */
  trigger: React.ReactElement;
  title: string;
  description: string;
  confirmLabel?: string;
  /** 실패하면 오류를 던져 주세요. 창이 닫히지 않고 안내가 나옵니다. */
  onConfirm: () => void | Promise<void>;
};

// 되돌리기 어려운 동작을 실행하기 전에 한 번 더 확인받습니다.
// 화면에서의 확인일 뿐이므로, 권한 검사는 반드시 서버에서 해야 합니다.
export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel = "확인",
  onConfirm,
}: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  function handleOpenChange(nextOpen: boolean) {
    if (pending) return; // 처리 중에는 닫지 않습니다
    setOpen(nextOpen);
    setFailed(false);
  }

  async function handleConfirm() {
    setPending(true);
    setFailed(false);
    try {
      await onConfirm();
      setOpen(false);
    } catch (error) {
      console.error(error); // 내부 오류 내용은 화면에 보여주지 않습니다
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger render={trigger} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        {failed && (
          <p role="alert" className="text-sm text-destructive">
            처리하지 못했습니다. 다시 시도해 주세요.
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>취소</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={pending}
            onClick={handleConfirm}
          >
            {pending && <Spinner />}
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
