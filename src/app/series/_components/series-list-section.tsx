import { FileStack } from "lucide-react";

import { SeriesList } from "@/features/series/components/series-list";
import { getSeriesList } from "@/features/series/queries";
import { EmptyState } from "@/shared/ui/empty-state";

export async function SeriesListSection() {
  const series = await getSeriesList();

  return (
    <>
      <p className="mt-2 text-caption text-neutral-subtle">
        시리즈 {series.length}개
      </p>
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
    </>
  );
}
