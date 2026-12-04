import preview from "#.storybook/preview";

import { SulogMark } from "./sulog-mark";

const meta = preview.meta({
  title: "Layout/SulogMark",
  component: SulogMark,
  tags: ["autodocs"],
  args: { className: "size-6 text-brand" },
});

export const Default = meta.story();
