import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Thumbnail } from "./thumbnail";

const sampleImage = `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsl4ba0_ar_r8Iwt0W_e2hbGDpjS_KwjxiEmCGtxz6VA&s'`;

const meta = {
  title: "Components/Thumbnail",
  component: Thumbnail,
  tags: ["autodocs"],
  args: {
    src: sampleImage,
  },
  argTypes: {
    src: { control: "text" },
  },
} satisfies Meta<typeof Thumbnail>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutImage: Story = {
  args: { src: undefined },
};

export const ImageError: Story = {
  args: { src: "/not-found-thumbnail.png" },
};

export const OnMobile: Story = {
  parameters: { controls: { disable: true } },
  globals: {
    viewport: { value: "mobile2", isRotated: false },
  },
  render: () => (
    <div className="flex gap-4">
      <Thumbnail src={sampleImage} />
      <Thumbnail />
    </div>
  ),
};

export const FullWidth: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '부모 너비를 채우고 16:9 비율로 보입니다. `sizes`는 꼭 넘겨야 하며, `sizes="auto"`를 지원하지 않는 브라우저가 이 값으로 이미지 크기를 고릅니다.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-4">
      <div className="w-84">
        <Thumbnail src={sampleImage} fullWidth sizes="336px" />
      </div>
      <div className="w-84">
        <Thumbnail fullWidth sizes="336px" />
      </div>
    </div>
  ),
};
