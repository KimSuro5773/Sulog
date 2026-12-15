"use client";

import { catchError, type ErrorInfo } from "next/error";

import { ErrorState } from "@/shared/ui/error-state";

type ErrorFallbackProps = {
  title: string;
};

function ErrorFallback({ title }: ErrorFallbackProps, { retry }: ErrorInfo) {
  return <ErrorState title={title} retry={retry} />;
}

export const ErrorBoundary = catchError(ErrorFallback);
