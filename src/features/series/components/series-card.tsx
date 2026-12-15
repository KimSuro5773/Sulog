import type { Route } from "next";
import Link from "next/link";

import { formatDate } from "@/shared/lib/date/format-date";
import { Separator } from "@/shared/ui/separator";
import { Thumbnail } from "@/shared/ui/thumbnail";

const THUMBNAIL_SIZES =
  "(min-width: 64rem) 288px, (min-width: 48rem) 33vw, 100vw";

export type SeriesCardProps = {
  href: Route;
  title: string;
  description: string;
  postCount: number;
  updatedAt: string;
  thumbnailSrc?: string;
};

export function SeriesCard({
  href,
  title,
  description,
  postCount,
  updatedAt,
  thumbnailSrc,
}: SeriesCardProps) {
  return (
    <article
      data-slot="series-card"
      className="group/series relative flex h-full flex-col rounded-lg bg-neutral-subtle p-6 transition-colors duration-fast hover:bg-neutral-weak has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-focus-ring"
    >
      <Thumbnail
        src={thumbnailSrc}
        fullWidth
        sizes={THUMBNAIL_SIZES}
        className="transition-colors duration-fast group-hover/series:bg-neutral-weak-pressed"
      />
      <div className="mt-4 flex flex-col gap-2">
        <h3 className="text-title-5 text-neutral">
          <Link
            href={href}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-body-sm text-neutral-muted">
          {description}
        </p>
        <div className="flex items-center gap-2 text-caption text-neutral-subtle">
          <span>아티클 {postCount}개</span>
          <Separator orientation="vertical" />
          <span>
            <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
            <span className="tablet:hidden desktop:inline"> 업데이트</span>
          </span>
        </div>
      </div>
    </article>
  );
}
