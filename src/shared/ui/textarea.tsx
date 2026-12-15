import { Field as FieldPrimitive } from "@base-ui/react/field";

import { mergeClassNames } from "@/shared/lib/style/merge-class-names";

import { fieldControlClassName } from "./field";

type TextareaProps = Omit<
  FieldPrimitive.Control.Props,
  "className" | "render"
> & {
  className?: string;
};

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <FieldPrimitive.Control
      data-slot="textarea"
      render={<textarea />}
      className={mergeClassNames(
        fieldControlClassName,
        "max-h-45 min-h-24 resize-y py-3",
        className,
      )}
      {...props}
    />
  );
}
