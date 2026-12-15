import type { Route } from "next";
import Link from "next/link";

import { mergeClassNames } from "@/shared/lib/style/merge-class-names";

import { getLevelClassName } from "../_lib/get-level-class-name";

export type TagSummary = {
  name: string;
  postCount: number;
  href: Route;
};

type TagListProps = {
  tags: TagSummary[];
};

export function TagList({ tags }: TagListProps) {
  const maxPostCount = Math.max(...tags.map(({ postCount }) => postCount));

  return (
    <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-4 tablet:gap-x-10 tablet:gap-y-6">
      {tags.map(({ name, postCount, href }) => (
        <li key={name} className="min-w-0">
          <Link
            href={href}
            className="group/tag flex items-baseline gap-1.5 focus-visible:rounded-sm"
          >
            <span
              className={mergeClassNames(
                "min-w-0 transition-colors duration-fast group-hover/tag:text-brand",
                getLevelClassName(postCount, maxPostCount),
              )}
            >
              {name}
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 text-caption-strong text-neutral-subtle tabular-nums"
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
