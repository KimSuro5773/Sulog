import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { type RadiusToken, RadiusTokenList } from "./radius-token-list";

const radiusTokens: RadiusToken[] = [
  { className: "rounded-sm", usage: "툴팁, 단축키 표시, 스켈레톤" },
  { className: "rounded-md", usage: "버튼, 입력창, 코드 블록, 토스트" },
  { className: "rounded-lg", usage: "썸네일, 시리즈 카드, 빈 상태 상자" },
];

const meta = {
  title: "Foundations/Radius",
  component: RadiusTokenList,
  parameters: {
    controls: { disable: true },
  },
} satisfies Meta<typeof RadiusTokenList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Radius: Story = {
  args: { tokens: radiusTokens },
};
