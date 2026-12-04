import { FileStack } from "lucide-react";

import { HomeSection } from "@/components/home/home-section";
import { EmptyState } from "@/components/ui/empty-state";
import {
  SeriesCard,
  type SeriesCardProps,
} from "@/features/series/components/series-card";

export type HomeSeries = SeriesCardProps & { id: string };

type SeriesSectionProps = {
  series: HomeSeries[];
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
      <ul className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
        {series.map(({ id, ...item }) => (
          <li key={id}>
            <SeriesCard {...item} />
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
