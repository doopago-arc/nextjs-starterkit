import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { DemoBlock } from "./demo-block";

export function DisplayDemo() {
  return (
    <DemoBlock title="내용 표시와 이동">
      <div className="flex items-center gap-2">
        <Avatar>
          <AvatarFallback>홍</AvatarFallback>
        </Avatar>
        <span>홍길동</span>
        <Badge>새 글</Badge>
        <Badge variant="secondary">공지</Badge>
      </div>
      <Separator />
      <Tabs defaultValue="table">
        <TabsList>
          <TabsTrigger value="table">표</TabsTrigger>
          <TabsTrigger value="faq">자주 묻는 질문</TabsTrigger>
        </TabsList>
        <TabsContent value="table">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>항목</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>디자인</TableCell>
                <TableCell>완료</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>개발</TableCell>
                <TableCell>진행 중</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TabsContent>
        <TabsContent value="faq">
          <Accordion>
            <AccordionItem value="1">
              <AccordionTrigger>부품은 어디에 있나요?</AccordionTrigger>
              <AccordionContent>
                src/components 폴더에 있습니다.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>
      </Tabs>
      <Pagination>
        <PaginationContent>
          {[1, 2, 3].map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                href={page === 1 ? "/components" : `/components?page=${page}`}
                isActive={page === 1}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
        </PaginationContent>
      </Pagination>
    </DemoBlock>
  );
}
