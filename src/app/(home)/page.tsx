import { PostListSkeleton } from "@/features/post/components/post-list-skeleton";
import { SeriesListSkeleton } from "@/features/series/components/series-list-skeleton";
import { AsyncBoundary } from "@/shared/lib/error/async-boundary";

import { HomeSection } from "./_components/home-section";
import { HomeSeriesListSection } from "./_components/home-series-list-section";
import { HomeSidebar } from "./_components/home-sidebar";
import { LatestPostListSection } from "./_components/latest-post-list-section";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-list flex-col gap-16 px-gutter pt-8 pb-16 tablet:pt-12 desktop:gap-20 desktop:pb-20">
      <div className="grid grid-cols-1 desktop:grid-cols-[minmax(0,1fr)_var(--spacing-sidebar)] desktop:gap-12">
        <HomeSection title="최신 아티클">
          <AsyncBoundary
            loadingFallback={<PostListSkeleton />}
            errorTitle="아티클을 불러오지 못했습니다"
          >
            <LatestPostListSection />
          </AsyncBoundary>
        </HomeSection>
        <HomeSidebar className="hidden desktop:flex" />
      </div>
      <HomeSection title="시리즈">
        <AsyncBoundary
          loadingFallback={<SeriesListSkeleton />}
          errorTitle="시리즈를 불러오지 못했습니다"
        >
          <HomeSeriesListSection />
        </AsyncBoundary>
      </HomeSection>
    </div>
  );
}
