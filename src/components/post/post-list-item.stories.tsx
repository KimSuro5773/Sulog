import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PostListItem } from "./post-list-item";

const sampleImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsl4ba0_ar_r8Iwt0W_e2hbGDpjS_KwjxiEmCGtxz6VA&s";

const meta = {
  title: "Post/PostListItem",
  component: PostListItem,
  tags: ["autodocs"],
  args: {
    href: "/articles",
    title: "React 18 useTransition으로 검색 입력 지연 없애기",
    summary:
      "타이핑할 때마다 목록이 버벅이던 문제를, 렌더링 우선순위를 나누는 방식으로 해결한 과정을 정리했습니다.",
    category: "프론트엔드",
    publishedAt: "2026-09-24",
    thumbnailSrc: sampleImage,
  },
  argTypes: {
    href: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-176">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PostListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutThumbnail: Story = {
  args: { thumbnailSrc: undefined },
};

export const LongContent: Story = {
  args: {
    title: `${"useTransition".repeat(6)}으로 검색 입력 지연 없애기`,
    summary:
      "타이핑할 때마다 목록이 버벅이던 문제를, 렌더링 우선순위를 나누는 방식으로 해결한 과정을 정리했습니다. 처음에는 디바운스로 요청 횟수를 줄였지만 입력창 자체가 느려지는 문제는 그대로였고, 프로파일러로 확인해 보니 목록 전체를 다시 그리는 데 시간이 대부분 쓰이고 있었습니다. 그래서 입력값 갱신은 바로 반영하고 목록 갱신만 뒤로 미루도록 나눴습니다.",
  },
  parameters: {
    docs: {
      description: {
        story: "끊을 곳이 없는 긴 제목은 줄바꿈하고, 요약은 2줄에서 자릅니다.",
      },
    },
  },
};

export const Hovered: Story = {
  parameters: {
    pseudo: { hover: true },
  },
};

export const OnMobile: Story = {
  globals: {
    viewport: { value: "mobile2", isRotated: false },
  },
};
