import { fn } from "storybook/test";

import preview from "#.storybook/preview";
import { sampleTags } from "@/stories/sample-tags";

import TagsError from "../error";
import TagsLoading from "../loading";
import { TagListScreen } from "./tag-list-screen";

const meta = preview.meta({
  title: "Tag/TagListScreen",
  component: TagListScreen,
  tags: ["autodocs"],
  args: { tags: sampleTags },
  argTypes: {
    tags: { control: false },
  },
  parameters: {
    layout: "fullscreen",
  },
});

export const Default = meta.story();

export const Empty = meta.story({
  args: { tags: [] },
});

export const Loading = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <TagsLoading />,
});

export const LoadFailed = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <TagsError retry={fn()} />,
});

export const OnMobile = meta.story({
  globals: {
    viewport: { value: "mobile2", isRotated: false },
  },
});
