import type { ForwardedRef } from "react";
import { forwardRef } from "react";
import { clsx } from "clsx";
import type { SeparatorProps } from "./Separator.types";
import { dividerClasses, dividerContentClasses } from "./Separator.classes";

function SeparatorImpl(
  {
    orientation = "horizontal",
    align = "center",
    variant = "default",
    dashed = false,
    className,
    children,
    ...props
  }: SeparatorProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const hasContent = children != null && children !== false;

  return (
    <div
      ref={ref}
      {...props}
      role="separator"
      aria-orientation={orientation}
      className={clsx(
        dividerClasses({ orientation, align, variant, dashed, hasContent }),
        className,
      )}
      data-orientation={orientation}
      data-align={hasContent ? align : undefined}
      data-variant={variant === "default" ? undefined : variant}
      data-dashed={dashed ? "true" : undefined}
      data-with-content={hasContent ? "true" : undefined}
    >
      {hasContent ? (
        <span className={dividerContentClasses}>{children}</span>
      ) : null}
    </div>
  );
}

export const Separator = forwardRef(SeparatorImpl);
Separator.displayName = "Separator";
