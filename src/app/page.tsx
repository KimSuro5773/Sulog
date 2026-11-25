import { HomeSidebar } from "@/components/home/home-sidebar";
import { LatestPosts } from "@/components/home/latest-posts";
import { SeriesSection } from "@/components/home/series-section";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-list flex-col gap-16 px-gutter pt-8 pb-16 tablet:pt-12 desktop:gap-20 desktop:pb-20">
      <div className="grid grid-cols-1 desktop:grid-cols-[minmax(0,1fr)_var(--spacing-sidebar)] desktop:gap-12">
        <LatestPosts posts={[]} />
        <HomeSidebar
          categories={[]}
          series={[]}
          className="hidden desktop:flex"
        />
      </div>
      <SeriesSection series={[]} />
    </div>
  );
}
