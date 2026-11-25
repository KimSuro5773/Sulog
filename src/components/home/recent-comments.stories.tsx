import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { type RecentComment, RecentComments } from "./recent-comments";

const comments: RecentComment[] = [
  {
    id: "comment-1",
    nickname: "민지",
    content:
      "헬스 체크 재시도 간격을 3초로 잡으신 이유가 궁금합니다. 저희는 콜드 스타트가 길어서 10초로 늘렸는데, 3초로도 문제가 없었는지 알고 싶습니다.",
    postTitle: "GitHub Actions와 Docker로 Spring Boot 무중단 배포 구성하기",
    postHref: "/articles",
  },
  {
    id: "comment-2",
    nickname: "dev_han",
    content:
      "useDeferredValue와 비교한 부분이 특히 도움이 되었습니다. 바로 적용해 보겠습니다.",
    postTitle: "React 18 useTransition으로 검색 입력 지연 없애기",
    postHref: "/articles",
  },
  {
    id: "comment-3",
    nickname: "정우",
    content:
      "테스트에서 쿼리 수를 검증하는 방법은 처음 알았네요. 좋은 글 감사합니다.",
    postTitle: "Spring Boot 3에서 N+1 문제를 찾아내는 세 가지 방법",
    postHref: "/articles",
  },
  {
    id: "comment-4",
    nickname: "서연",
    content:
      "혼자 운영하면서 알림 피로를 어떻게 줄이셨는지도 다음 글에서 다뤄 주시면 좋겠습니다.",
    postTitle: "사이드 프로젝트 1년 회고: 혼자 운영하는 서비스의 현실",
    postHref: "/articles",
  },
];

const meta = {
  title: "Home/RecentComments",
  component: RecentComments,
  tags: ["autodocs"],
  args: { comments },
  argTypes: {
    comments: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sidebar">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RecentComments>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithComments: Story = {};

export const SingleComment: Story = {
  args: { comments: comments.slice(0, 1) },
  parameters: {
    docs: {
      description: {
        story: "댓글 내용이 길면 2줄에서 자릅니다.",
      },
    },
  },
};

export const Empty: Story = {
  args: { comments: [] },
};
