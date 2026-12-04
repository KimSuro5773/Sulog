import type { PostListEntry } from "@/features/post/components/post-list";

import { sampleThumbnail } from "./sample-thumbnail";

export const samplePosts: PostListEntry[] = [
  {
    id: "react-18-use-transition",
    href: "/articles",
    category: "프론트엔드",
    publishedAt: "2026-09-24",
    title: "React 18 useTransition으로 검색 입력 지연 없애기",
    summary:
      "타이핑할 때마다 목록이 버벅이던 문제를, 렌더링 우선순위를 나누는 방식으로 해결한 과정을 정리했습니다.",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "storybook-preview-with-github-actions",
    href: "/articles",
    category: "인프라",
    publishedAt: "2026-09-17",
    title: "GitHub Actions로 PR마다 Storybook 미리보기 자동 배포하기",
    summary:
      "PR을 올리면 Storybook을 빌드하고, 바뀐 화면을 바로 볼 수 있는 주소를 코멘트로 남기는 과정을 설명합니다.",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "bff-with-route-handlers",
    href: "/articles",
    category: "백엔드",
    publishedAt: "2026-09-09",
    title: "Route Handler로 화면에 맞는 API 만들기",
    summary:
      "여러 API를 서버에서 한 번에 호출하고, 화면에 필요한 값만 골라 브라우저로 보내는 구조를 설명합니다.",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "nextjs-app-router-migration",
    href: "/articles",
    category: "프론트엔드",
    publishedAt: "2026-08-30",
    title: "Next.js App Router로 블로그를 옮기며 배운 것들",
    summary:
      "Pages Router에서 App Router로 옮기면서 데이터 패칭, 메타데이터, 정적 생성 방식이 어떻게 달라졌는지 기록했습니다.",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "design-system-one-year-retrospective",
    href: "/articles",
    category: "회고",
    publishedAt: "2026-08-21",
    title: "디자인 시스템 1년 회고: 혼자 만들고 관리하며 배운 것",
    summary:
      "토큰부터 컴포넌트, Storybook 문서까지 혼자 맡으면서 잘한 점과 다시 한다면 바꿀 점을 솔직하게 적었습니다.",
  },
  {
    id: "cache-control-for-static-files",
    href: "/articles",
    category: "인프라",
    publishedAt: "2026-08-12",
    title: "Cache-Control 설정으로 재방문 속도 높이기",
    summary:
      "이름에 해시가 붙은 JS와 CSS는 오래 저장하고, HTML은 매번 새로 확인하도록 캐시 정책을 나누었습니다.",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "bundle-size-check-in-ci",
    href: "/articles",
    category: "인프라",
    publishedAt: "2026-07-28",
    title: "번들 크기 검사를 CI에 붙여 성능 저하 막기",
    summary:
      "PR마다 번들 크기를 비교해서, 기준보다 커지면 리뷰 코멘트로 알리도록 검사 단계를 추가했습니다.",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "server-actions-form-submit",
    href: "/articles",
    category: "백엔드",
    publishedAt: "2026-06-03",
    title: "Server Actions로 폼 제출 처리를 서버로 옮기기",
    summary:
      "검증, 저장, 캐시 재검증이 서버에서 어떤 순서로 일어나는지 그림으로 정리했습니다.",
    thumbnailSrc: sampleThumbnail,
  },
];
