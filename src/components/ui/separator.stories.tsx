import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Separator } from "./separator";

const metaRowClassName =
  "flex items-center gap-2 text-caption text-neutral-subtle";

const meta = {
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"],
  args: {
    orientation: "horizontal",
  },
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: (args) => (
    <div className="flex w-90 flex-col gap-4 text-caption text-neutral-subtle">
      <p>위 영역</p>
      <Separator {...args} />
      <p>아래 영역 · 부모 너비 360px를 채웁니다</p>
    </div>
  ),
};

export const InPostList: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className={metaRowClassName}>
      <span>프론트엔드</span>
      <Separator {...args} />
      <time dateTime="2026-09-24">2026년 9월 24일</time>
    </div>
  ),
};

export const InPostDetail: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className={metaRowClassName}>
      <time dateTime="2026-09-17">2026년 9월 17일</time>
      <Separator {...args} />
      <span>12분</span>
    </div>
  ),
};

export const InSeriesDetail: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className={metaRowClassName}>
      <span>아티클 5개</span>
      <Separator {...args} />
      <span>수로</span>
      <Separator {...args} />
      <span>마지막 업데이트 2026년 9월 17일</span>
    </div>
  ),
};
