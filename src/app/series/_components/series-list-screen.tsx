import { FileStack } from "lucide-react";

import {
  SeriesList,
  type SeriesSummary,
} from "@/features/series/components/series-list";
import { EmptyState } from "@/shared/ui/empty-state";

type SeriesListScreenProps = {
  series: SeriesSummary[];
};

export function SeriesListScreen({ series }: SeriesListScreenProps) {
  return (
    <div className="mx-auto max-w-list px-gutter pt-8 pb-16 tablet:pt-12 desktop:pb-20">
      <header className="flex flex-col gap-2">
        <h1 className="text-title-1 text-neutral">시리즈</h1>
        <p className="text-body text-neutral-muted">
          하나의 주제를 여러 편에 걸쳐 차례대로 정리한 글 묶음입니다.
        </p>
        <p className="text-caption text-neutral-subtle">
          시리즈 {series.length}개
        </p>
      </header>
      <section className="mt-10">
        <h2 className="sr-only">시리즈 목록</h2>
        {series.length > 0 ? (
          <SeriesList series={series} />
        ) : (
          <EmptyState
            icon={<FileStack />}
            title="아직 시리즈가 없습니다"
            description="첫 시리즈를 준비하고 있습니다. 조금만 기다려 주세요."
            className="py-16"
          />
        )}
      </section>
    </div>
  );
}
