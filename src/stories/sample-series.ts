import type { SeriesSummary } from "@/features/series/components/series-list";

import { sampleThumbnail } from "./sample-thumbnail";

export const sampleSeries: SeriesSummary[] = [
  {
    id: "react-rendering-performance",
    href: "/series",
    title: "React 렌더링 성능 개선",
    description:
      "Profiler로 측정하는 방법부터 메모이제이션, 렌더링 우선순위, 가상화까지 화면 반응 속도를 높인 과정을 정리합니다.",
    postCount: 5,
    updatedAt: "2026-09-30",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "design-system",
    href: "/series",
    title: "디자인 시스템 직접 만들기",
    description:
      "토큰 정리부터 컴포넌트 설계, 다크 모드, 문서화까지 블로그에 쓸 디자인 시스템을 직접 만들어 봅니다.",
    postCount: 4,
    updatedAt: "2026-09-24",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "nextjs-data-fetching",
    href: "/series",
    title: "Next.js 데이터 패칭 트러블슈팅",
    description:
      "운영 중에 만난 캐시 불일치, 요청 워터폴, 하이드레이션 오류를 사례 중심으로 정리합니다.",
    postCount: 6,
    updatedAt: "2026-09-09",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "typescript-type-design",
    href: "/series",
    title: "TypeScript 타입 설계 깊게 이해하기",
    description:
      "제네릭부터 조건부 타입, 타입 좁히기까지 컴포넌트 props 타입을 설계하며 배운 내용을 정리합니다.",
    postCount: 3,
    updatedAt: "2026-06-03",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "nextjs-blog",
    href: "/series",
    title: "Next.js로 블로그 만들기",
    description:
      "App Router, Notion API, 정적 생성을 이용해 개인 블로그를 직접 만들고 배포하는 과정을 기록합니다.",
    postCount: 4,
    updatedAt: "2026-08-30",
    thumbnailSrc: sampleThumbnail,
  },
  {
    id: "frontend-retrospective",
    href: "/series",
    title: "프론트엔드 개발 회고",
    description:
      "프로젝트를 마치거나 한 해를 보낸 뒤, 화면을 만들며 배운 것을 회고 형식으로 정리합니다.",
    postCount: 3,
    updatedAt: "2026-08-21",
    thumbnailSrc: sampleThumbnail,
  },
];
