import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SulogMark } from "./sulog-mark";

const meta = {
  title: "Layout/SulogMark",
  component: SulogMark,
  tags: ["autodocs"],
  args: { className: "size-6 text-brand" },
} satisfies Meta<typeof SulogMark>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
