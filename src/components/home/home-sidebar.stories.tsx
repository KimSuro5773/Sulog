import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  HomeSidebar,
  type SidebarCategory,
  type SidebarSeries,
} from "./home-sidebar";

const categories: SidebarCategory[] = [
  { name: "프론트엔드", postCount: 2, href: "/articles" },
  { name: "인프라", postCount: 3, href: "/articles" },
  { name: "백엔드", postCount: 2, href: "/articles" },
  { name: "회고", postCount: 1, href: "/articles" },
];

const series: SidebarSeries[] = [
  {
    id: "deploy-automation",
    title: "배포 자동화 입문",
    postCount: 5,
    href: "/series",
  },
  {
    id: "react-performance",
    title: "React 성능 최적화 노트",
    postCount: 4,
    href: "/series",
  },
  {
    id: "spring-boot-troubleshooting",
    title: "Spring Boot 실전 트러블슈팅",
    postCount: 6,
    href: "/series",
  },
];

const meta = {
  title: "Home/HomeSidebar",
  component: HomeSidebar,
  tags: ["autodocs"],
  args: { categories, series },
  argTypes: {
    categories: { control: false },
    series: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sidebar">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HomeSidebar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: { categories: [], series: [] },
};

export const WithoutCategories: Story = {
  args: { categories: [] },
  parameters: {
    docs: {
      description: {
        story:
          "글에 분류가 아직 없을 때입니다. 카테고리 빈 상태와 시리즈 목록이 함께 보입니다.",
      },
    },
  },
};

export const WithoutSeries: Story = {
  args: { series: [] },
};

export const LongContent: Story = {
  args: {
    categories: [
      { name: "Observability".repeat(3), postCount: 128, href: "/articles" },
      {
        name: "데이터베이스와 검색 엔진 운영",
        postCount: 12,
        href: "/articles",
      },
    ],
    series: [
      {
        id: "long-title",
        title:
          "Spring Boot 실전 트러블슈팅: 운영 중에 만난 N+1과 커넥션 풀 고갈 문제 정리",
        postCount: 12,
        href: "/series",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "끊을 곳이 없는 긴 이름과 긴 시리즈 제목은 줄바꿈하고, 세 자리 글 수는 행 오른쪽 끝에 한 줄로 둡니다.",
      },
    },
  },
};

export const Hovered: Story = {
  parameters: {
    pseudo: { hover: true },
  },
};
