import { FileText } from "lucide-react";
import Link from "next/link";

import {
  PostList,
  type PostSummary,
} from "@/features/post/components/post-list";
import { mergeClassNames } from "@/shared/lib/style/merge-class-names";
import { buttonVariants } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";

import { HomeSection } from "./home-section";

type LatestPostsProps = {
  posts: PostSummary[];
};

export function LatestPosts({ posts }: LatestPostsProps) {
  if (posts.length === 0) {
    return (
      <HomeSection title="최신 아티클">
        <EmptyState
          icon={<FileText />}
          title="아직 발행한 아티클이 없습니다"
          description="첫 글을 준비하고 있습니다. 조금만 기다려 주세요."
          className="rounded-lg bg-neutral-subtle py-16"
        />
      </HomeSection>
    );
  }

  return (
    <HomeSection title="최신 아티클">
      <div className="flex flex-col gap-12">
        <PostList posts={posts} />
        <Link
          href="/articles"
          className={mergeClassNames(
            buttonVariants({ variant: "secondary" }),
            "self-center",
          )}
        >
          아티클 전체 보기
        </Link>
      </div>
    </HomeSection>
  );
}
