import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Thumbnail } from "./thumbnail";

const sampleImage = `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsl4ba0_ar_r8Iwt0W_e2hbGDpjS_KwjxiEmCGtxz6VA&s'`;

const fullWidthClassName =
  "aspect-video size-auto w-full tablet:size-auto tablet:w-full";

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
          "시리즈 카드처럼 부모 너비를 채우고 16:9 비율로 씁니다. `sizes`로 실제 표시 너비를 알려 줍니다.",
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-4">
      <div className="w-84">
        <Thumbnail
          src={sampleImage}
          sizes="336px"
          className={fullWidthClassName}
        />
      </div>
      <div className="w-84">
        <Thumbnail sizes="336px" className={fullWidthClassName} />
      </div>
    </div>
  ),
};

export const InPostItem: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <a href="#" className="group/post flex max-w-2xl items-center gap-6">
      <Thumbnail src={sampleImage} />
      <div className="flex flex-col gap-1">
        <span className="text-caption text-neutral-subtle">
          인프라 · 2026년 9월 17일
        </span>
        <span className="text-title-5 text-neutral">
          GitHub Actions와 Docker로 Spring Boot 무중단 배포 구성하기
        </span>
      </div>
    </a>
  ),
};
