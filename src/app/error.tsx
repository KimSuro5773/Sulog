"use client";

import { ErrorState } from "@/shared/ui/error-state";

type ErrorPageProps = {
  retry: () => void;
};

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <div className="mx-auto flex min-h-full max-w-list flex-col items-center justify-center px-gutter">
      <ErrorState title="화면을 불러오지 못했습니다" retry={retry} />
    </div>
  );
}
