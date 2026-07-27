import type { CSSProperties, ForwardedRef } from "react";
import { forwardRef } from "react";
import { clsx } from "clsx";
import { scrollAreaClasses } from "./ScrollArea.classes";
import type { ScrollAreaProps } from "./ScrollArea.types";
import { isDev } from "../shared/is-dev";

function hasAccessibleName(
  ariaLabel: string | undefined,
  ariaLabelledBy: string | undefined,
): boolean {
  return (
    (typeof ariaLabel === "string" && ariaLabel.trim() !== "") ||
    (typeof ariaLabelledBy === "string" && ariaLabelledBy.trim() !== "")
  );
}

function ScrollAreaImpl(
  {
    orientation = "vertical",
    maxHeight,
    className,
    style,
    children,
    tabIndex,
    role,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...props
  }: ScrollAreaProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const named = hasAccessibleName(ariaLabel, ariaLabelledBy);
  // Only enter the tab order by default when the scrollport has a name
  // (WCAG 4.1.2). Unnamed scroll areas stay mouse/touch scrollable.
  const resolvedTabIndex =
    tabIndex !== undefined ? tabIndex : named ? 0 : undefined;
  const isFocusStop = resolvedTabIndex !== undefined && resolvedTabIndex >= 0;
  // Landmark regions must be named; only default role when we have a name.
  const resolvedRole = role ?? (named ? "region" : undefined);

  if (isDev && isFocusStop && !named) {
    console.warn(
      "[velune] ScrollArea: a focusable scrollport needs an accessible name. " +
        "Pass `aria-label` or `aria-labelledby`, or set `tabIndex={-1}` to remove it from the tab order.",
    );
  }

  const resolvedStyle: CSSProperties | undefined =
    maxHeight == null
      ? style
      : {
          ...style,
          maxHeight:
            typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
        };

  return (
    <div
      ref={ref}
      className={clsx(scrollAreaClasses({ orientation }), className)}
      data-orientation={orientation}
      style={resolvedStyle}
      {...props}
      role={resolvedRole}
      tabIndex={resolvedTabIndex}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      {children}
    </div>
  );
}

export const ScrollArea = forwardRef(ScrollAreaImpl);
ScrollArea.displayName = "ScrollArea";
