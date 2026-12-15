import { Skeleton } from "@/shared/ui/skeleton";

type PostListSkeletonProps = {
  className?: string;
};

export function PostListSkeleton({ className }: PostListSkeletonProps) {
  return (
    <div className={className}>
      <p role="status" className="sr-only">
        아티클을 불러오는 중입니다.
      </p>
      <div aria-busy="true" className="flex flex-col gap-10">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 tablet:flex-row tablet:items-start tablet:gap-6"
          >
            <Skeleton className="aspect-3/2 w-full shrink-0 rounded-lg tablet:h-33.5 tablet:w-50" />
            <div className="flex flex-1 flex-col gap-2 tablet:pt-1">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-8 w-3/5" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
