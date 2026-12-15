import { Tags } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";

import { TagList, type TagSummary } from "./tag-list";
import { TagListFrame } from "./tag-list-frame";

type TagListScreenProps = {
  tags: TagSummary[];
};

export function TagListScreen({ tags }: TagListScreenProps) {
  if (tags.length === 0) {
    return (
      <TagListFrame>
        <EmptyState
          icon={<Tags />}
          title="아직 태그가 없습니다"
          description="아티클에 태그가 붙으면 이곳에 주제별로 모아서 보여 드립니다."
          action={
            <Link
              href="/articles"
              className={buttonVariants({ variant: "secondary" })}
            >
              아티클 전체 보기
            </Link>
          }
          className="py-16"
        />
      </TagListFrame>
    );
  }

  return (
    <TagListFrame tagCount={tags.length}>
      <TagList tags={tags} />
    </TagListFrame>
  );
}
