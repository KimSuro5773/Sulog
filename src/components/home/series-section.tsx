import { HomeSection } from "@/components/home/home-section";
import {
  SeriesCard,
  type SeriesCardProps,
} from "@/components/series/series-card";
import { EmptyState } from "@/components/ui/empty-state";

export type HomeSeries = SeriesCardProps & { id: string };

type SeriesSectionProps = {
  series: HomeSeries[];
};

export function SeriesSection({ series }: SeriesSectionProps) {
  if (series.length === 0) {
    return (
      <HomeSection title="시리즈">
        <EmptyState
          title="아직 시리즈가 없습니다"
          description="같은 주제로 이어지는 글을 묶으면 여기에 시리즈로 모아 보여 드립니다."
          className="py-12"
        />
      </HomeSection>
    );
  }

  return (
    <HomeSection title="시리즈">
      <ul className="grid gap-6 tablet:grid-cols-3">
        {series.map(({ id, ...item }) => (
          <li key={id}>
            <SeriesCard {...item} />
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
