import preview from "#.storybook/preview";

import { CategoryNav, type CategoryNavItem } from "./category-nav";

const categories: CategoryNavItem[] = [
  { name: "전체", href: "/articles", current: true },
  { name: "프론트엔드", href: "/articles", current: false },
  { name: "백엔드", href: "/articles", current: false },
  { name: "인프라", href: "/articles", current: false },
  { name: "회고", href: "/articles", current: false },
];

const meta = preview.meta({
  title: "Post/CategoryNav",
  component: CategoryNav,
  tags: ["autodocs"],
  args: { categories },
  argTypes: {
    categories: { control: false },
  },
});

export const Default = meta.story();

export const Selected = meta.story({
  args: {
    categories: categories.map((category) => ({
      ...category,
      current: category.name === "회고",
    })),
  },
});

export const OnMobile = meta.story({
  args: {
    categories: [
      ...categories,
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
