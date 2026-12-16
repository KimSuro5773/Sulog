import type { Metadata } from "next";

import { AsyncBoundary } from "@/shared/lib/error/async-boundary";

import { TagListSection } from "./_components/tag-list-section";
import { TagListSkeleton } from "./_components/tag-list-skeleton";

export const metadata: Metadata = {
  title: "태그",
};

export default function TagsPage() {
  return (
    <div className="mx-auto max-w-list px-gutter pt-8 pb-16 tablet:pt-12 desktop:pb-20">
      <h1 className="text-title-1 text-neutral">태그</h1>
      <AsyncBoundary
        loadingFallback={<TagListSkeleton className="mt-12" />}
        errorTitle="태그를 불러오지 못했습니다"
      >
        <TagListSection />
      </AsyncBoundary>
    </div>
  );
}
