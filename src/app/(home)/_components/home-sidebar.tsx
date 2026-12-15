import { ArrowRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { mergeClassNames } from "@/shared/lib/style/merge-class-names";
import { EmptyState } from "@/shared/ui/empty-state";

export type SidebarCategory = {
  name: string;
  postCount: number;
  href: Route;
};

export type SidebarSeries = {
  id: string;
  title: string;
  postCount: number;
  href: Route;
};

type HomeSidebarProps = {
  categories: SidebarCategory[];
  series: SidebarSeries[];
  className?: string;
};

export function HomeSidebar({
  categories,
  series,
  className,
}: HomeSidebarProps) {
  return (
    <aside className={mergeClassNames("flex flex-col gap-10", className)}>
      <div className="flex flex-col gap-2">
        <h2 className="text-title-4 text-neutral">Sulog</h2>
        <p className="text-body-sm text-neutral-muted">
          배운 것을 기록하는 개인 기술 블로그입니다.
        </p>
      </div>
      <CategoryBlock categories={categories} />
      <SeriesBlock series={series} />
    </aside>
  );
}

type SidebarBlockProps = {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

function SidebarBlock({ title, action, children }: SidebarBlockProps) {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-caption text-neutral-subtle">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function CategoryBlock({ categories }: { categories: SidebarCategory[] }) {
  if (categories.length === 0) {
    return (
      <SidebarBlock title="카테고리">
        <EmptyState
          title="아직 카테고리가 없습니다"
          className="rounded-lg bg-neutral-subtle py-8"
        />
      </SidebarBlock>
    );
  }

  return (
    <SidebarBlock title="카테고리">
      <ul>
        {categories.map(({ name, postCount, href }) => (
          <li key={name}>
            <Link
              href={href}
              className="flex items-center justify-between gap-4 py-2 text-body-sm text-neutral transition-colors duration-fast hover:text-brand"
            >
              <span className="min-w-0">{name}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-caption text-neutral-subtle"
              >
                {postCount}
              </span>
              <span className="sr-only">아티클 {postCount}개</span>
            </Link>
          </li>
        ))}
      </ul>
    </SidebarBlock>
  );
}

function SeriesBlock({ series }: { series: SidebarSeries[] }) {
  if (series.length === 0) {
    return null;
  }

  return (
    <SidebarBlock
      title="시리즈"
      action={
        <Link
          href="/series"
          className="flex items-center gap-1 text-caption text-neutral-muted transition-colors duration-fast hover:text-neutral"
        >
          시리즈 전체 보기
          <ArrowRight className="size-4" />
        </Link>
      }
    >
      <ul>
        {series.map(({ id, title, postCount, href }) => (
          <li key={id}>
            <Link
              href={href}
              className="flex flex-col py-1 text-body-sm text-neutral transition-colors duration-fast hover:text-brand"
            >
              <span>{title}</span>
              <span className="text-caption text-neutral-subtle">
                아티클 {postCount}개
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </SidebarBlock>
  );
}
