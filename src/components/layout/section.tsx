import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  /** muted: 흐린 배경으로 구역을 구분합니다 */
  tone?: "default" | "muted";
};

// 배경은 화면 전체 폭, 내용은 Container 폭을 따르는 구역
export function Section({
  tone = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("py-12 sm:py-16", tone === "muted" && "bg-muted/50")}
      {...props}
    >
      <Container className={className}>{children}</Container>
    </section>
  );
}
