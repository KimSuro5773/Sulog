import { fn } from "storybook/test";

import preview from "#.storybook/preview";

import { ErrorState } from "./error-state";

const meta = preview.meta({
  title: "Components/ErrorState",
  component: ErrorState,
  tags: ["autodocs"],
  args: {
    title: "태그를 불러오지 못했습니다",
    retry: fn(),
  },
  argTypes: {
    title: { control: "text" },
  },
});

export const Default = meta.story();
