import { Tags } from "lucide-react";
import Link from "next/link";

import { getTags } from "@/features/post/queries";
import { buttonVariants } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";

import { TagList } from "./tag-list";

export async function TagListSection() {
  const tags = await getTags();

  if (tags.length === 0) {
    return (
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
        className="mt-12 py-16"
      />
    );
  }

  return (
    <>
      <p className="mt-2 text-caption text-neutral-subtle">
        태그 {tags.length}개
      </p>
      <div className="mt-12">
        <TagList tags={tags} />
      </div>
    </>
  );
}
