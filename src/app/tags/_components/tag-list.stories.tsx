import preview from "#.storybook/preview";
import { sampleTags } from "@/stories/sample-tags";

import { TagList } from "./tag-list";
import { TagListSkeleton } from "./tag-list-skeleton";

const meta = preview.meta({
  title: "Tag/TagList",
  component: TagList,
  tags: ["autodocs"],
  args: { tags: sampleTags },
  argTypes: {
    tags: { control: false },
  },
});

export const Default = meta.story({
  parameters: {
    docs: {
      description: {
        story:
          "아티클이 많은 태그일수록 글자가 큽니다. 크기는 다섯 단계입니다.",
      },
    },
  },
});

export const FewPosts = meta.story({
  args: {
    tags: sampleTags.map((tag, index) => ({
      ...tag,
      postCount: index === 0 ? 2 : 1,
    })),
  },
  parameters: {
    docs: {
      description: {
        story:
          "아티클이 가장 많은 태그도 5개보다 적으면 작은 글자부터 시작합니다.",
      },
    },
  },
});

export const Hovered = meta.story({
  args: { tags: sampleTags.slice(0, 1) },
  parameters: {
    pseudo: { hover: true },
  },
});

export const LongContent = meta.story({
  args: {
    tags: [
      { name: "Observability".repeat(5), postCount: 12, href: "/tags" },
      ...sampleTags,
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "끊을 곳이 없는 긴 태그 이름은 화면 안에서 줄바꿈합니다.",
      },
    },
  },
});

export const Loading = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <TagListSkeleton />,
});
