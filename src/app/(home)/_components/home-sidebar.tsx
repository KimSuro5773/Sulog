import { AsyncBoundary } from "@/shared/lib/error/async-boundary";
import { mergeClassNames } from "@/shared/lib/style/merge-class-names";

import { SidebarBlock } from "./sidebar-block";
import { SidebarCategoryListSection } from "./sidebar-category-list-section";
import { SidebarListSkeleton } from "./sidebar-list-skeleton";
import { SidebarSeriesListSection } from "./sidebar-series-list-section";

type HomeSidebarProps = {
  className?: string;
};

export function HomeSidebar({ className }: HomeSidebarProps) {
  return (
    <aside className={mergeClassNames("flex flex-col gap-10", className)}>
      <div className="flex flex-col gap-2">
        <h2 className="text-title-4 text-neutral">Sulog</h2>
        <p className="text-body-sm text-neutral-muted">
          배운 것을 기록하는 개인 기술 블로그입니다.
        </p>
      </div>
      <SidebarBlock title="카테고리">
        <AsyncBoundary
          loadingFallback={<SidebarListSkeleton />}
          errorTitle="카테고리를 불러오지 못했습니다"
        >
          <SidebarCategoryListSection />
        </AsyncBoundary>
      </SidebarBlock>
      <AsyncBoundary
        loadingFallback={<SidebarListSkeleton />}
        errorTitle="시리즈를 불러오지 못했습니다"
      >
        <SidebarSeriesListSection />
      </AsyncBoundary>
    </aside>
  );
}
