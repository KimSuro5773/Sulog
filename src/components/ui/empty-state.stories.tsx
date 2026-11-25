import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SearchX } from "lucide-react";

import { EmptyState } from "./empty-state";

const meta = {
  title: "Components/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: {
    icon: <SearchX />,
    title: "‘프론트엔드’와 일치하는 글이 없습니다",
    description: "검색어를 변경하거나 다른 키워드로 검색해 보세요.",
  },
  argTypes: {
    icon: { control: false },
    title: { control: "text" },
    description: { control: "text" },
  },
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutDescription: Story = {
  args: { description: undefined },
};

export const WithoutIcon: Story = {
  args: {
    icon: undefined,
    title: "아직 시리즈가 없습니다",
    description:
      "같은 주제로 이어지는 글을 묶으면 여기에 시리즈로 모아 보여 드립니다.",
  },
  parameters: {
    docs: {
      description: {
        story: "아이콘 없이 제목과 설명만 보여 줍니다.",
      },
    },
  },
};

export const LongTitle: Story = {
  args: {
    title: `‘${"kubernetes".repeat(8)}’와 일치하는 글이 없습니다`,
  },
  parameters: {
    docs: {
      description: {
        story: "끊을 곳이 없는 긴 검색어도 줄바꿈합니다.",
      },
    },
  },
};
