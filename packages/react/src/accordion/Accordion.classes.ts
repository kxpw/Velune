import { clsx } from "clsx";
import type { AccordionOrientation, AccordionVariant } from "./Accordion.types";

/** Style recipe for the trigger chevron icon. */
export function collapseIconClasses(open: boolean): string {
  return clsx("gs-collapse-icon", open && "gs-collapse-icon-open");
}

/** Style recipe for the Accordion root element. */
export function collapseClasses(orientation: AccordionOrientation): string {
  return clsx("gs-collapse", `gs-collapse-orientation-${orientation}`);
}

export type AccordionItemClassesOptions = {
  variant?: AccordionVariant;
  orientation?: AccordionOrientation;
  disabled?: boolean;
};

/** Style recipe for a Accordion.Item container. */
export function collapseItemClasses({
  variant = "filled",
  orientation = "vertical",
  disabled = false,
}: AccordionItemClassesOptions = {}): string {
  return clsx(
    "gs-collapse-item",
    `gs-collapse-item-variant-${variant}`,
    `gs-collapse-item-orientation-${orientation}`,
    disabled && "gs-collapse-item-disabled",
  );
}

/** Style recipe for a Accordion.Trigger button. */
export function collapseTriggerClasses(variant: AccordionVariant): string {
  return clsx("gs-collapse-trigger", `gs-collapse-trigger-variant-${variant}`);
}

/** Classes for the trigger label. */
export const collapseTriggerLabelClasses = "gs-collapse-trigger-label";

/** Style recipe for the animated content grid. */
export function collapseContentClasses(open: boolean): string {
  return clsx(
    "gs-collapse-content",
    open ? "gs-collapse-content-open" : "gs-collapse-content-closed",
  );
}

/** Style recipe for the inner content wrapper. */
export function collapseContentInnerClasses(open: boolean): string {
  return clsx(
    "gs-collapse-content-inner",
    open && "gs-collapse-content-inner-open",
  );
}
