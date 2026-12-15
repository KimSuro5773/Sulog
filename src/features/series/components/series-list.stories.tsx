import preview from "#.storybook/preview";
import { sampleSeries } from "@/stories/sample-series";

import { SeriesList } from "./series-list";
import { SeriesListSkeleton } from "./series-list-skeleton";

const meta = preview.meta({
  title: "Series/SeriesList",
  component: SeriesList,
  tags: ["autodocs"],
  args: { series: sampleSeries },
  argTypes: {
    series: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-263">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story();

export const Loading = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <SeriesListSkeleton />,
});
