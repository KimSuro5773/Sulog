import { Skeleton } from "@/shared/ui/skeleton";

type SeriesListSkeletonProps = {
  className?: string;
};

export function SeriesListSkeleton({ className }: SeriesListSkeletonProps) {
  return (
    <div className={className}>
      <p role="status" className="sr-only">
        시리즈를 불러오는 중입니다.
      </p>
      <div
        aria-busy="true"
        className="grid grid-cols-1 gap-6 tablet:grid-cols-3"
      >
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="rounded-lg bg-neutral-subtle p-6">
            <Skeleton className="aspect-video w-full rounded-lg" />
            <div className="mt-4 flex flex-col gap-2">
              <Skeleton className="h-7 w-3/5" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-5 w-32" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
