import preview from "#.storybook/preview";

import {
  type TypographyToken,
  TypographyTokenList,
} from "./typography-token-list";

const responsiveTokens: TypographyToken[] = [
  { className: "text-display", usage: "메인 화면 대표 문구, 태그 목록 5단계" },
  {
    className: "text-title-1",
    usage: "글 제목, 목록 화면 제목, 태그 목록 4단계",
  },
  { className: "text-title-2", usage: "본문 h2, 태그 목록 3단계" },
  { className: "text-title-3", usage: "본문 h3, 홈 영역 제목" },
  {
    className: "text-title-4",
    usage: "본문 h4, 글 목록 항목 제목, 사이드바 블로그 이름, 태그 목록 2단계",
  },
  { className: "text-subtitle", usage: "글 부제목, 요약" },
];

const fixedTokens: TypographyToken[] = [
  { className: "text-title-5", usage: "카드 제목, 검색 결과 제목" },
  { className: "text-body-lg", usage: "글 본문, 태그 목록 1단계" },
  {
    className: "text-body",
    usage: "기본 글자, 입력창, 목록 화면 설명, 글 목록 요약, 댓글 내용",
  },
  {
    className: "text-body-strong",
    usage: "빈 상태 제목",
  },
  {
    className: "text-body-sm",
    usage:
      "검색 결과 요약, 시리즈 카드 설명, 빈 상태 설명, 사이드바 소개와 목록",
  },
  {
    className: "text-label",
    usage: "버튼, 메뉴, 탭 이름, 카테고리, 페이지 번호, 댓글 닉네임",
  },
  { className: "text-label-strong", usage: "현재 메뉴, 고른 카테고리" },
  {
    className: "text-caption",
    usage: "날짜, 태그 등 보조 정보, 글 수, 사이드바 블록 이름",
  },
  {
    className: "text-caption-strong",
    usage: "툴팁, 토스트 제목, 태그 목록 글 수",
  },
  { className: "text-logo", usage: "헤더 로고", sample: "Sulog" },
  { className: "text-numeral", usage: "404 숫자", sample: "404" },
  {
    className: "text-footer-title",
    usage: "푸터 블로그 이름",
    sample: "Sulog",
  },
  {
    className: "font-mono text-code",
    usage: "코드 블록",
    sample: "const sum = (a, b) => a + b;",
  },
  {
    className: "font-mono text-code-inline",
    usage: "본문 속 인라인 코드 (주변 글자 크기의 0.9배)",
    sample: "useState()",
  },
];

const meta = preview.meta({
  title: "Foundations/Typography",
  component: TypographyTokenList,
  parameters: {
    controls: { disable: true },
  },
});

export const Responsive = meta.story({
  args: { tokens: responsiveTokens },
});

export const ResponsiveOnMobile = meta.story({
  args: { tokens: responsiveTokens },
  globals: {
    viewport: { value: "mobile2", isRotated: false },
  },
});

export const Fixed = meta.story({
  args: { tokens: fixedTokens },
});
