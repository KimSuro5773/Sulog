import preview from "#.storybook/preview";
import { sampleSeries } from "@/stories/sample-series";

import { SeriesListScreen } from "./series-list-screen";

const meta = preview.meta({
  title: "Series/SeriesListScreen",
  component: SeriesListScreen,
  tags: ["autodocs"],
  args: { series: sampleSeries },
  argTypes: {
    series: { control: false },
  },
  parameters: {
    layout: "fullscreen",
  },
});

export const Default = meta.story();

export const Empty = meta.story({
  args: { series: [] },
});

export const LongContent = meta.story({
  args: {
    series: sampleSeries.map((item, index) =>
      index === 0
        ? { ...item, title: `${"Observability".repeat(5)} 실전 정리` }
        : item,
    ),
  },
  parameters: {
    docs: {
      description: {
        story: "끊을 곳이 없는 긴 시리즈 제목은 카드 안에서 줄바꿈합니다.",
      },
    },
  },
});

export const OnMobile = meta.story({
  globals: {
    viewport: { value: "mobile2", isRotated: false },
  },
});
