import { Skeleton } from "@/shared/ui/skeleton";

export function SidebarListSkeleton() {
  return (
    <div>
      <p role="status" className="sr-only">
        목록을 불러오는 중입니다.
      </p>
      <div aria-busy="true" className="flex flex-col gap-4 py-2">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-6 w-full" />
        ))}
      </div>
    </div>
  );
}
