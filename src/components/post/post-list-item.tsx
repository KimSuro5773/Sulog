import type { Route } from "next";
import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import { Thumbnail } from "@/components/ui/thumbnail";
import { formatDate } from "@/lib/format-date";

export type PostListItemProps = {
  href: Route;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  thumbnailSrc?: string;
};

export function PostListItem({
  href,
  title,
  summary,
  category,
  publishedAt,
  thumbnailSrc,
}: PostListItemProps) {
  return (
    <article
      data-slot="post-list-item"
      className="group/post relative flex items-start gap-4 rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-focus-ring tablet:items-center tablet:gap-6"
    >
      <Thumbnail src={thumbnailSrc} />
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex items-center gap-2 text-caption text-neutral-subtle">
          <span>{category}</span>
          <Separator orientation="vertical" />
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
        </div>
        <h3 className="text-title-4 text-neutral transition-colors duration-fast group-hover/post:text-brand">
          <Link
            href={href}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-body text-neutral-muted">{summary}</p>
      </div>
    </article>
  );
}
