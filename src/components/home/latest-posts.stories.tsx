import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { type LatestPost, LatestPosts } from "./latest-posts";

const sampleImage =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsl4ba0_ar_r8Iwt0W_e2hbGDpjS_KwjxiEmCGtxz6VA&s";

const posts: LatestPost[] = [
  {
    id: "react-18-use-transition",
    href: "/articles",
    category: "프론트엔드",
    publishedAt: "2026-09-24",
    title: "React 18 useTransition으로 검색 입력 지연 없애기",
    summary:
      "타이핑할 때마다 목록이 버벅이던 문제를, 렌더링 우선순위를 나누는 방식으로 해결한 과정을 정리했습니다.",
    thumbnailSrc: sampleImage,
  },
  {
    id: "github-actions-docker-zero-downtime-deploy",
    href: "/articles",
    category: "인프라",
    publishedAt: "2026-09-17",
    title: "GitHub Actions와 Docker로 Spring Boot 무중단 배포 구성하기",
    summary:
      "블루그린 방식으로 전환하면서 헬스 체크, 롤백, 환경 변수 관리를 어떻게 처리했는지 단계별로 설명합니다.",
    thumbnailSrc: sampleImage,
  },
  {
    id: "spring-boot-3-n-plus-one",
    href: "/articles",
    category: "백엔드",
    publishedAt: "2026-09-09",
    title: "Spring Boot 3에서 N+1 문제를 찾아내는 세 가지 방법",
    summary:
      "Hibernate 통계, 쿼리 로그, 테스트 단계의 쿼리 수 검증으로 N+1 문제를 조기에 발견하는 방법을 비교합니다.",
    thumbnailSrc: sampleImage,
  },
  {
    id: "nextjs-app-router-migration",
    href: "/articles",
    category: "프론트엔드",
    publishedAt: "2026-08-30",
    title: "Next.js App Router로 블로그를 옮기며 배운 것들",
    summary:
      "Pages Router에서 App Router로 옮기면서 데이터 패칭, 메타데이터, 정적 생성 방식이 어떻게 달라졌는지 기록했습니다.",
    thumbnailSrc: sampleImage,
  },
  {
    id: "side-project-one-year-retrospective",
    href: "/articles",
    category: "회고",
    publishedAt: "2026-08-21",
    title: "사이드 프로젝트 1년 회고: 혼자 운영하는 서비스의 현실",
    summary:
      "기획부터 배포, 장애 대응까지 혼자 맡으면서 잘한 점과 다시 한다면 바꿀 점을 솔직하게 적었습니다.",
  },
  {
    id: "nginx-cache-response-time",
    href: "/articles",
    category: "인프라",
    publishedAt: "2026-08-12",
    title: "Nginx 캐시 설정 하나로 응답 시간을 절반으로 줄인 이야기",
    summary:
      "정적 자원과 API 응답에 캐시 정책을 나누어 적용하고, 캐시 무효화 시점을 배포 파이프라인에 연결했습니다.",
    thumbnailSrc: sampleImage,
  },
];

const meta = {
  title: "Home/LatestPosts",
  component: LatestPosts,
  tags: ["autodocs"],
  args: { posts },
  argTypes: {
    posts: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-176">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LatestPosts>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithPosts: Story = {};

export const SinglePost: Story = {
  args: { posts: posts.slice(0, 1) },
};

export const Empty: Story = {
  args: { posts: [] },
};
