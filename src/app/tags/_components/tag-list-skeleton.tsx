import { Skeleton } from "@/shared/ui/skeleton";

type TagListSkeletonProps = {
  className?: string;
};

export function TagListSkeleton({ className }: TagListSkeletonProps) {
  return (
    <div className={className}>
      <p role="status" className="sr-only">
        태그를 불러오는 중입니다.
      </p>
      <div
        aria-busy="true"
        className="flex flex-wrap gap-x-6 gap-y-4 tablet:gap-x-10 tablet:gap-y-6"
      >
        {Array.from({ length: 12 }, (_, index) => (
          <Skeleton key={index} className="h-8 w-28" />
        ))}
      </div>
    </div>
  );
}
