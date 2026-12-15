import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";

import { mergeClassNames } from "@/shared/lib/style/merge-class-names";

type SeparatorProps = Omit<SeparatorPrimitive.Props, "className"> & {
  className?: string;
};

export function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorProps) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={mergeClassNames(
        "border-neutral-subtle data-[orientation=horizontal]:w-full data-[orientation=horizontal]:border-t data-[orientation=vertical]:self-stretch data-[orientation=vertical]:border-l",
        className,
      )}
      {...props}
      aria-hidden="true"
    />
  );
}
