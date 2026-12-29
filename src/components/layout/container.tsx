import { cn } from "@/lib/utils";

// 본문의 최대 폭과 좌우 여백. 폭을 바꾸려면 여기만 고치면 됩니다.
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-5xl px-4", className)}
      {...props}
    />
  );
}
