import { CircleAlert } from "lucide-react";
import { useTransition } from "react";

import { Button } from "./button";
import { EmptyState } from "./empty-state";

type ErrorStateProps = {
  title: string;
  retry: () => void;
};

export function ErrorState({ title, retry }: ErrorStateProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <EmptyState
      role="alert"
      icon={<CircleAlert />}
      title={title}
      description="일시적인 문제로 내용을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
      action={
        <Button
          loading={isPending}
          onClick={() => startTransition(() => retry())}
        >
          다시 시도
        </Button>
      }
      className="py-16"
    />
  );
}
