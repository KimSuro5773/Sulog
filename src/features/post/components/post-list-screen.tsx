import type { Route } from "next";

import { mergeClassNames } from "@/shared/lib/merge-class-names";
import { Pagination } from "@/shared/ui/pagination";

import { CategoryNav, type CategoryNavItem } from "./category-nav";
import { PostList, type PostSummary } from "./post-list";
import { TagList, type TagListItem } from "./tag-list";

type PostListScreenProps = {
  title: string;
  description: string;
  countLabel: string;
  categories?: CategoryNavItem[];
  tags: TagListItem[];
  posts: PostSummary[];
  emptyState: React.ReactNode;
  pagination?: {
    page: number;
    totalPages: number;
    getPageHref: (page: number) => Route;
  };
};

export function PostListScreen({
  title,
  description,
  countLabel,
  categories = [],
  tags,
  posts,
  emptyState,
  pagination,
}: PostListScreenProps) {
  const hasCategories = categories.length > 0;
  const hasTags = tags.length > 0;

  return (
    <div className="mx-auto max-w-list px-gutter pt-8 pb-16 tablet:pt-12 desktop:pb-20">
      <header className="flex flex-col gap-2">
        <h1 className="text-title-1 text-neutral">{title}</h1>
        <p className="text-body text-neutral-muted">{description}</p>
        <p className="text-caption text-neutral-subtle">{countLabel}</p>
      </header>
      {hasCategories && (
        <CategoryNav categories={categories} className="mt-10" />
      )}
      <div
        className={mergeClassNames(
          "grid grid-cols-1",
          hasCategories ? "mt-8" : "mt-10",
          hasTags &&
            "desktop:grid-cols-[minmax(0,1fr)_var(--spacing-sidebar)] desktop:gap-12",
        )}
      >
        <section>
          <h2 className="sr-only">아티클 목록</h2>
          {posts.length > 0 ? <PostList posts={posts} /> : emptyState}
          {pagination && <Pagination {...pagination} className="mt-16" />}
        </section>
        {hasTags && (
          <aside
            aria-label="태그"
            className="hidden flex-col gap-6 desktop:flex"
          >
            <h2 className="text-title-3 text-neutral">태그</h2>
            <TagList tags={tags} />
          </aside>
        )}
      </div>
    </div>
  );
}
