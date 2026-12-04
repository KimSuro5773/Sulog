import preview from "#.storybook/preview";
import { sampleSeries } from "@/stories/sample-series";

import { SeriesSection } from "./series-section";

const meta = preview.meta({
  title: "Home/SeriesSection",
  component: SeriesSection,
  tags: ["autodocs"],
  args: { series: sampleSeries.slice(0, 3) },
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

export const WithSeries = meta.story();

export const Empty = meta.story({
  args: { series: [] },
});
