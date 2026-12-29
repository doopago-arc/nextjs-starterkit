"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import { DemoBlock } from "./demo-block";

const topics = [
  { value: "general", label: "일반 문의" },
  { value: "bug", label: "오류 신고" },
];

type Errors = { name?: string; email?: string; agree?: string };

export function FormDemo() {
  const [errors, setErrors] = useState<Errors>({});

  // 화면에서의 검사는 사용 편의용입니다. 실제로 저장할 때는 서버에서도 검사해야 합니다.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Errors = {};

    if (!String(data.get("name") ?? "").trim()) {
      next.name = "이름을 입력해 주세요.";
    }
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") ?? ""))) {
      next.email = "이메일 형식이 올바르지 않습니다.";
    }
    if (!data.get("agree")) {
      next.agree = "동의가 필요합니다.";
    }

    setErrors(next);
    if (Object.keys(next).length === 0) {
      toast.success("입력값 검사를 통과했습니다. (전송하지 않습니다)");
    }
  }

  return (
    <DemoBlock title="입력">
      <form noValidate onSubmit={handleSubmit}>
        <FieldGroup>
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">이름</FieldLabel>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              maxLength={50}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            <FieldError id="name-error">{errors.name}</FieldError>
          </Field>

          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">이메일</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            <FieldError id="email-error">{errors.email}</FieldError>
          </Field>

          <Field>
            <FieldLabel htmlFor="topic">문의 종류</FieldLabel>
            <Select name="topic" items={topics} defaultValue="general">
              <SelectTrigger id="topic">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {topics.map((topic) => (
                  <SelectItem key={topic.value} value={topic.value}>
                    {topic.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field>
            <FieldLabel htmlFor="message">내용</FieldLabel>
            <Textarea id="message" name="message" maxLength={1000} />
          </Field>

          <FieldSet>
            <FieldLegend variant="label">답변 방법</FieldLegend>
            <RadioGroup name="reply" defaultValue="email">
              <Label>
                <RadioGroupItem value="email" /> 이메일
              </Label>
              <Label>
                <RadioGroupItem value="none" /> 답변 필요 없음
              </Label>
            </RadioGroup>
          </FieldSet>

          <Label>
            <Switch name="news" /> 소식 받기
          </Label>

          <Field data-invalid={!!errors.agree}>
            <Label>
              <Checkbox name="agree" aria-invalid={!!errors.agree} /> 개인정보
              수집에 동의합니다
            </Label>
            <FieldError>{errors.agree}</FieldError>
          </Field>

          <Button type="submit" className="self-start">
            보내기
          </Button>
        </FieldGroup>
      </form>
    </DemoBlock>
  );
}
