import preview from "#.storybook/preview";

import { TagList, type TagListItem } from "./tag-list";

const tags: TagListItem[] = [
  { name: "React", href: "/articles", current: false },
  { name: "Next.js", href: "/articles", current: false },
  { name: "TypeScript", href: "/articles", current: false },
  { name: "GitHub Actions", href: "/articles", current: false },
  { name: "성능 최적화", href: "/articles", current: false },
  { name: "상태 관리", href: "/articles", current: false },
  { name: "디자인 시스템", href: "/articles", current: false },
  { name: "접근성", href: "/articles", current: false },
  { name: "테스트", href: "/articles", current: false },
  { name: "회고", href: "/articles", current: false },
];

const meta = preview.meta({
  title: "Post/TagList",
  component: TagList,
  tags: ["autodocs"],
  args: { tags },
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
    tags: tags.map((tag) => ({
      ...tag,
      current: tag.name === "GitHub Actions",
    })),
  },
});
