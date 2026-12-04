import { SeriesCard, type SeriesCardProps } from "./series-card";

export type SeriesSummary = SeriesCardProps & { id: string };

type SeriesListProps = {
  series: SeriesSummary[];
};

export function SeriesList({ series }: SeriesListProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 tablet:grid-cols-3">
      {series.map(({ id, ...item }) => (
        <li key={id}>
          <SeriesCard {...item} />
        </li>
      ))}
    </ul>
  );
}
