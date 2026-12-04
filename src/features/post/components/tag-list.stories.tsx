import preview from "#.storybook/preview";
import { sampleTags } from "@/stories/sample-tags";

import { TagList } from "./tag-list";

const meta = preview.meta({
  title: "Post/TagList",
  component: TagList,
  tags: ["autodocs"],
  args: { tags: sampleTags },
  argTypes: {
    tags: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sidebar">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story();

export const Selected = meta.story({
  args: {
    tags: sampleTags.map((tag) => ({
      ...tag,
      current: tag.name === "GitHub Actions",
    })),
  },
});
