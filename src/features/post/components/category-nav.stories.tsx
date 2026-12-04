import preview from "#.storybook/preview";
import { sampleCategories } from "@/stories/sample-categories";

import { CategoryNav } from "./category-nav";

const meta = preview.meta({
  title: "Post/CategoryNav",
  component: CategoryNav,
  tags: ["autodocs"],
  args: { categories: sampleCategories },
  argTypes: {
    categories: { control: false },
  },
});

export const Default = meta.story();

export const Selected = meta.story({
  args: {
    categories: sampleCategories.map((category) => ({
      ...category,
      current: category.name === "회고",
    })),
  },
});

export const OnMobile = meta.story({
  args: {
    categories: [
      ...sampleCategories,
      { name: "데이터베이스", href: "/articles", current: false },
      { name: "네트워크", href: "/articles", current: false },
      { name: "디자인 시스템", href: "/articles", current: false },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "카테고리가 화면보다 길면 카테고리 줄만 가로로 스크롤합니다.",
      },
    },
  },
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
});
