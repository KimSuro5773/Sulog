import type { Metadata } from "next";

import { PostListSkeleton } from "@/features/post/components/post-list-skeleton";
import { AsyncBoundary } from "@/shared/lib/error/async-boundary";

import { PostListSection } from "./_components/post-list-section";

export const metadata: Metadata = {
  title: "아티클",
};

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-list px-gutter pt-8 pb-16 tablet:pt-12 desktop:pb-20">
      <header className="flex flex-col gap-2">
        <h1 className="text-title-1 text-neutral">아티클</h1>
        <p className="text-body text-neutral-muted">
          지금까지 쓴 모든 아티클을 카테고리별로 모아 볼 수 있습니다.
        </p>
      </header>
      <AsyncBoundary
        loadingFallback={<PostListSkeleton className="mt-10" />}
        errorTitle="아티클을 불러오지 못했습니다"
      >
        <PostListSection />
      </AsyncBoundary>
    </div>
  );
}
