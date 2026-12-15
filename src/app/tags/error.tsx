"use client";

import { CircleAlert } from "lucide-react";
import Link from "next/link";

import { Button, buttonVariants } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";

import { TagListFrame } from "./_components/tag-list-frame";

export default function TagsError({ retry }: { retry: () => void }) {
  return (
    <TagListFrame>
      <EmptyState
        role="alert"
        icon={<CircleAlert />}
        title="태그를 불러오지 못했습니다"
        description="일시적인 문제로 내용을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
        action={
          <div className="flex gap-2">
            <Button onClick={() => retry()}>다시 시도</Button>
            <Link href="/" className={buttonVariants({ variant: "secondary" })}>
              홈으로
            </Link>
          </div>
        }
        className="py-16"
      />
    </TagListFrame>
  );
}
