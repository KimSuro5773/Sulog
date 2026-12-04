"use client";

import { cva } from "class-variance-authority";
import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { mergeClassNames } from "@/shared/lib/merge-class-names";

const FIXED_SIZES = "(min-width: 48rem) 200px, 96px";

const thumbnailVariants = cva(
  "relative isolate shrink-0 overflow-hidden rounded-lg bg-neutral-weak",
  {
    variants: {
      fullWidth: {
        true: "aspect-video w-full",
        false: "size-24 tablet:h-33.5 tablet:w-50",
      },
    },
    defaultVariants: {
      fullWidth: false,
    },
  },
);

type ThumbnailProps = {
  src?: string;
  className?: string;
} & ({ fullWidth?: false; sizes?: never } | { fullWidth: true; sizes: string });

export function Thumbnail({
  src,
  className,
  fullWidth = false,
  sizes,
}: ThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || src === failedSrc) {
    return (
      <ThumbnailFrame fullWidth={fullWidth} className={className}>
        <ThumbnailFallback />
      </ThumbnailFrame>
    );
  }

  return (
    <ThumbnailFrame fullWidth={fullWidth} className={className}>
      <Image
        src={src}
        alt=""
        fill
        sizes={fullWidth ? `auto, ${sizes}` : FIXED_SIZES}
        className="object-cover dark:brightness-92"
        onError={() => setFailedSrc(src)}
      />
    </ThumbnailFrame>
  );
}

type ThumbnailFrameProps = {
  fullWidth: boolean;
  className?: string;
  children: React.ReactNode;
};

function ThumbnailFrame({
  fullWidth,
  className,
  children,
}: ThumbnailFrameProps) {
  return (
    <div
      data-slot="thumbnail"
      className={mergeClassNames(thumbnailVariants({ fullWidth }), className)}
    >
      <div className="relative size-full transition-transform duration-base ease-standard motion-safe:will-change-transform motion-safe:group-hover/post:scale-103">
        {children}
      </div>
    </div>
  );
}

function ThumbnailFallback() {
  return (
    <span className="flex size-full items-center justify-center text-neutral-subtle">
      <ImageIcon className="size-8" />
    </span>
  );
}
