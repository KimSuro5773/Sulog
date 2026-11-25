import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { type HomeSeries, SeriesSection } from "./series-section";

const sampleImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsl4ba0_ar_r8Iwt0W_e2hbGDpjS_KwjxiEmCGtxz6VA&s";

const series: HomeSeries[] = [
  {
    id: "deploy-automation",
    href: "/series",
    title: "배포 자동화 입문",
    description:
      "CI부터 무중단 배포, 롤백까지 개인 서비스에 맞는 배포 파이프라인을 처음부터 만들어 봅니다.",
    postCount: 5,
    updatedAt: "2026-09-17",
    thumbnailSrc: sampleImage,
  },
  {
    id: "react-performance",
    href: "/series",
    title: "React 성능 최적화 노트",
    description:
      "렌더링 우선순위, 메모이제이션, 번들 크기까지 실제로 측정하면서 개선한 기록입니다.",
    postCount: 4,
    updatedAt: "2026-09-24",
    thumbnailSrc: sampleImage,
  },
  {
    id: "spring-boot-troubleshooting",
    href: "/series",
    title: "Spring Boot 실전 트러블슈팅",
    description:
      "운영 중에 만난 N+1, 커넥션 풀 고갈, 트랜잭션 전파 문제를 사례 중심으로 정리합니다.",
    postCount: 6,
    updatedAt: "2026-09-09",
    thumbnailSrc: sampleImage,
  },
];

const meta = {
  title: "Home/SeriesSection",
  component: SeriesSection,
  tags: ["autodocs"],
  args: { series },
  argTypes: {
    series: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-263">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SeriesSection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithSeries: Story = {};

export const Empty: Story = {
  args: { series: [] },
};
