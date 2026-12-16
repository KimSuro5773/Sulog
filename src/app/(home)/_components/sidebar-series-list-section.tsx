import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { getSeriesList } from "@/features/series/queries";

import { SidebarBlock } from "./sidebar-block";

export async function SidebarSeriesListSection() {
  const series = await getSeriesList();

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
