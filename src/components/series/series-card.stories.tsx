import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { sampleThumbnail } from "@/stories/sample-thumbnail";

import { SeriesCard } from "./series-card";

const meta = {
  title: "Series/SeriesCard",
  component: SeriesCard,
  tags: ["autodocs"],
  args: {
    href: "/series",
    title: "배포 자동화 입문",
    description:
      "CI부터 무중단 배포, 롤백까지 개인 서비스에 맞는 배포 파이프라인을 처음부터 만들어 봅니다.",
    postCount: 5,
    updatedAt: "2026-09-17",
    thumbnailSrc: sampleThumbnail,
  },
  argTypes: {
    href: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-84">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SeriesCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutThumbnail: Story = {
  args: { thumbnailSrc: undefined },
};

export const LongContent: Story = {
  args: {
    title:
      "Spring Boot 실전 트러블슈팅: 운영 중에 만난 N+1과 커넥션 풀 고갈 문제 정리",
    description:
      "운영 중에 만난 N+1, 커넥션 풀 고갈, 트랜잭션 전파 문제를 사례 중심으로 정리합니다. 문제를 처음 발견한 지표부터 원인을 좁혀 간 과정, 적용한 해결 방법과 다시 생기지 않게 막은 방법까지 차례로 다룹니다.",
  },
  parameters: {
    docs: {
      description: {
        story: "제목은 줄바꿈하고, 설명은 2줄에서 자릅니다.",
      },
    },
  },
};

export const Hovered: Story = {
  parameters: {
    pseudo: { hover: true },
  },
};
