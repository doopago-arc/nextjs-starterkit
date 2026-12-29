import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// 예시 묶음 하나를 감싸는 틀
export function DemoBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  );
}
