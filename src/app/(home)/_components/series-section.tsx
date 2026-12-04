import { FileStack } from "lucide-react";

import {
  SeriesList,
  type SeriesSummary,
} from "@/features/series/components/series-list";
import { EmptyState } from "@/shared/ui/empty-state";

import { HomeSection } from "./home-section";

type SeriesSectionProps = {
  series: SeriesSummary[];
};

export function SeriesSection({ series }: SeriesSectionProps) {
  if (series.length === 0) {
    return (
      <HomeSection title="시리즈">
        <EmptyState
          icon={<FileStack />}
          title="아직 시리즈가 없습니다"
          description="첫 시리즈를 준비하고 있습니다. 조금만 기다려 주세요."
          className="rounded-lg bg-neutral-subtle py-12"
        />
      </HomeSection>
    );
  }

  return (
    <HomeSection title="시리즈">
      <SeriesList series={series} />
    </HomeSection>
  );
}
