import { FileText } from "lucide-react";
import Link from "next/link";

import { HomeSection } from "@/components/home/home-section";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import {
  PostListItem,
  type PostListItemProps,
} from "@/features/post/components/post-list-item";
import { mergeClassNames } from "@/lib/merge-class-names";

export type LatestPost = PostListItemProps & { id: string };

type LatestPostsProps = {
  posts: LatestPost[];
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
        <ul className="flex flex-col gap-8 tablet:gap-10">
          {posts.map(({ id, ...post }) => (
            <li key={id}>
              <PostListItem {...post} />
            </li>
          ))}
        </ul>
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
