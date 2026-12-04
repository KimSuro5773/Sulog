import { FileText, SearchX } from "lucide-react";
import Link from "next/link";

import preview from "#.storybook/preview";

import { buttonVariants } from "./button";
import { EmptyState } from "./empty-state";

const meta = preview.meta({
  title: "Components/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: {
    icon: <SearchX />,
    title: "‘프론트엔드’와 일치하는 글이 없습니다",
    description: "검색어를 변경하거나 다른 키워드로 검색해 보세요.",
  },
  argTypes: {
    icon: { control: false },
    title: { control: "text" },
    description: { control: "text" },
    action: { control: false },
  },
});

export const Default = meta.story();

export const WithoutDescription = meta.story({
  args: { description: undefined },
});

export const WithoutIcon = meta.story({
  args: {
    icon: undefined,
    title: "아직 카테고리가 없습니다",
    description: undefined,
    className: "rounded-lg bg-neutral-subtle py-8",
  },
  parameters: {
    docs: {
      description: {
        story:
          "아이콘과 설명 없이 제목만 보여 줍니다. 홈 사이드바에서 카테고리가 없을 때 씁니다.",
      },
    },
  },
});

export const WithAction = meta.story({
  args: {
    icon: <FileText />,
    title: "아직 이 카테고리에 아티클이 없습니다",
    description: "첫 글을 준비하고 있습니다. 조금만 기다려 주세요.",
    action: (
      <Link
        href="/articles"
        className={buttonVariants({ variant: "secondary" })}
      >
        아티클 전체 보기
      </Link>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: "설명 아래에 버튼이나 링크를 보여 줍니다.",
      },
    },
  },
});

export const LongTitle = meta.story({
  args: {
    title: `‘${"kubernetes".repeat(8)}’와 일치하는 글이 없습니다`,
  },
  parameters: {
    docs: {
      description: {
        story: "끊을 곳이 없는 긴 검색어도 줄바꿈합니다.",
      },
    },
  },
});
