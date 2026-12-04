import type { Metadata } from "next";

import { SeriesListScreen } from "./_components/series-list-screen";

export const metadata: Metadata = {
  title: "시리즈",
};

export default function SeriesPage() {
  return <SeriesListScreen series={[]} />;
}
