import type { Metadata } from "next";

import { SeriesListSkeleton } from "@/features/series/components/series-list-skeleton";
import { AsyncBoundary } from "@/shared/lib/error/async-boundary";

import { SeriesListSection } from "./_components/series-list-section";

export const metadata: Metadata = {
  title: "시리즈",
};

export default function SeriesPage() {
  return (
    <div className="mx-auto max-w-list px-gutter pt-8 pb-16 tablet:pt-12 desktop:pb-20">
      <header className="flex flex-col gap-2">
        <h1 className="text-title-1 text-neutral">시리즈</h1>
        <p className="text-body text-neutral-muted">
          하나의 주제를 여러 편에 걸쳐 차례대로 정리한 글 묶음입니다.
        </p>
      </header>
      <AsyncBoundary
        loadingFallback={<SeriesListSkeleton className="mt-10" />}
        errorTitle="시리즈를 불러오지 못했습니다"
      >
        <SeriesListSection />
      </AsyncBoundary>
    </div>
  );
}
