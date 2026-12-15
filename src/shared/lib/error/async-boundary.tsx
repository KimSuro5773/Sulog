import { Suspense } from "react";

import { ErrorBoundary } from "./error-boundary";

type AsyncBoundaryProps = {
  loadingFallback: React.ReactNode;
  errorTitle: string;
  children: React.ReactNode;
};

export function AsyncBoundary({
  loadingFallback,
  errorTitle,
  children,
}: AsyncBoundaryProps) {
  return (
    <ErrorBoundary title={errorTitle}>
      <Suspense fallback={loadingFallback}>{children}</Suspense>
    </ErrorBoundary>
  );
}
