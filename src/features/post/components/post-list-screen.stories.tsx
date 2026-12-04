import { FileText } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import preview from "#.storybook/preview";
import { buttonVariants } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { sampleCategories } from "@/stories/sample-categories";
import { samplePosts } from "@/stories/sample-posts";
import { sampleTags } from "@/stories/sample-tags";

import { PostListScreen } from "./post-list-screen";

const getPageHref = (page: number): Route => `?page=${page}`;

const meta = preview.meta({
  title: "Post/PostListScreen",
  component: PostListScreen,
  tags: ["autodocs"],
  args: {
    title: "아티클",
    description: "지금까지 쓴 모든 아티클을 카테고리별로 모아 볼 수 있습니다.",
    countLabel: "아티클 24개",
    categories: sampleCategories,
    tags: sampleTags,
    posts: samplePosts,
    emptyState: (
      <EmptyState
        icon={<FileText />}
        title="아직 발행한 아티클이 없습니다"
        description="첫 글을 준비하고 있습니다. 조금만 기다려 주세요."
        className="py-16"
      />
    ),
    pagination: { page: 1, totalPages: 3, getPageHref },
  },
  argTypes: {
    categories: { control: false },
    tags: { control: false },
    posts: { control: false },
    emptyState: { control: false },
    pagination: { control: false },
  },
  parameters: {
    layout: "fullscreen",
  },
});

export const Default = meta.story();

export const TagPage = meta.story({
  args: {
    title: "#GitHub Actions",
    description: "‘GitHub Actions’ 태그가 붙은 아티클을 모았습니다.",
    countLabel: "아티클 3개",
    categories: undefined,
    tags: sampleTags.map((tag) => ({
      ...tag,
      current: tag.name === "GitHub Actions",
    })),
    posts: samplePosts.filter((post) => post.category === "인프라"),
    pagination: { page: 1, totalPages: 1, getPageHref },
  },
  parameters: {
    docs: {
      description: {
        story: "태그별 화면에는 카테고리 링크가 없습니다.",
      },
    },
  },
});

export const EmptyCategory = meta.story({
  args: {
    countLabel: "회고 아티클 0개",
    categories: sampleCategories.map((category) => ({
      ...category,
      current: category.name === "회고",
    })),
    posts: [],
    emptyState: (
      <EmptyState
        icon={<FileText />}
        title="아직 이 카테고리에 아티클이 없습니다"
        description="첫 글을 준비하고 있습니다. 조금만 기다려 주세요."
        action={
          <Link
            href="/articles"
            className={buttonVariants({ variant: "secondary" })}
          >
            아티클 전체 보기
          </Link>
        }
        className="py-16"
      />
    ),
    pagination: undefined,
  },
});

export const Empty = meta.story({
  args: {
    countLabel: "아티클 0개",
    categories: [],
    tags: [],
    posts: [],
    pagination: undefined,
  },
  parameters: {
    docs: {
      description: {
        story:
          "발행한 글이 없으면 카테고리, 태그, 페이지 번호가 보이지 않습니다.",
      },
    },
  },
});

export const LongContent = meta.story({
  args: {
    title: `#${"Observability".repeat(5)}`,
    categories: undefined,
    posts: samplePosts.map((post, index) =>
      index === 0
        ? { ...post, title: `${"useTransition".repeat(8)} 알아보기` }
        : post,
    ),
  },
  parameters: {
    docs: {
      description: {
        story: "끊을 곳이 없는 긴 화면 제목과 글 제목은 줄바꿈합니다.",
      },
    },
  },
});

export const OnMobile = meta.story({
  globals: {
    viewport: { value: "mobile2", isRotated: false },
  },
});
