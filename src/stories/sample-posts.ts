import type { PostSummary } from "@/features/post/components/post-list";

import { sampleThumbnail } from "./sample-thumbnail";

export const samplePosts: PostSummary[] = [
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
    id: "nextjs-preview-and-lighthouse-ci",
    href: "/articles",
    category: "인프라",
    publishedAt: "2026-09-17",
    title: "GitHub Actions로 Next.js 프리뷰 배포와 Lighthouse 검사 자동화하기",
    summary:
      "PR마다 프리뷰 주소를 만들고, Lighthouse 점수가 기준을 넘을 때만 병합되도록 검사 단계를 붙인 과정을 설명합니다.",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "bff-with-route-handlers",
    href: "/articles",
    category: "백엔드",
    publishedAt: "2026-09-09",
    title: "Next.js Route Handler로 BFF 계층 만들기",
    summary:
      "여러 API 응답을 화면 단위로 묶어 주는 BFF를 Route Handler로 만들고, 캐시와 에러 처리를 어떻게 나눴는지 비교합니다.",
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
    id: "frontend-one-year-retrospective",
    href: "/articles",
    category: "회고",
    publishedAt: "2026-08-21",
    title: "프론트엔드 개발자 1년 회고: 디자인 시스템을 혼자 만들며 배운 것",
    summary:
      "토큰 정리부터 컴포넌트 설계, 문서화까지 혼자 맡으면서 잘한 점과 다시 한다면 바꿀 점을 솔직하게 적었습니다.",
  },
  {
    id: "cdn-cache-first-screen-loading",
    href: "/articles",
    category: "인프라",
    publishedAt: "2026-08-12",
    title: "CDN 캐시 설정 하나로 첫 화면 로딩 시간을 절반으로 줄인 이야기",
    summary:
      "정적 자원과 페이지 응답에 캐시 정책을 나누어 적용하고, 캐시 무효화 시점을 배포 파이프라인에 연결했습니다.",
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
