import Link from "next/link";

import { getCategories } from "@/features/post/queries";
import { EmptyState } from "@/shared/ui/empty-state";

export async function SidebarCategoryListSection() {
  const categories = await getCategories();

  if (categories.length === 0) {
    return (
      <EmptyState
        title="아직 카테고리가 없습니다"
        className="rounded-lg bg-neutral-subtle py-8"
      />
    );
  }

  return (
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
  );
}
