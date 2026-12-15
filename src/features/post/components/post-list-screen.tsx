import type { Route } from "next";

import { Pagination } from "@/shared/ui/pagination";

import { CategoryNav, type CategoryNavItem } from "./category-nav";
import { PostList, type PostSummary } from "./post-list";

type PostListScreenProps = {
  title: string;
  description: string;
  countLabel: string;
  categories?: CategoryNavItem[];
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
  posts,
  emptyState,
  pagination,
}: PostListScreenProps) {
  const hasCategories = categories.length > 0;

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
      <section className={hasCategories ? "mt-8" : "mt-10"}>
        <h2 className="sr-only">아티클 목록</h2>
        {posts.length > 0 ? <PostList posts={posts} /> : emptyState}
        {pagination && <Pagination {...pagination} className="mt-16" />}
      </section>
    </div>
  );
}
