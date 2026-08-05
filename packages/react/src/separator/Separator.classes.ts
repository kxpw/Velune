import { clsx } from "clsx";
import type {
  SeparatorAlign,
  SeparatorOrientation,
  SeparatorVariant,
} from "./Separator.types";

export const variantClasses: Record<SeparatorVariant, string> = {
  default: "gs-divider-variant-default",
  muted: "gs-divider-variant-muted",
  subtle: "gs-divider-variant-subtle",
};

export type SeparatorClassesOptions = {
  /** Default: `"horizontal"`. */
  orientation?: SeparatorOrientation;
  /** Default: `"center"`. */
  align?: SeparatorAlign;
  /** Default: `"default"`. */
  variant?: SeparatorVariant;
  dashed?: boolean;
  /** Whether the divider renders label content between its rules. */
  hasContent?: boolean;
};

/** Style recipe for the Separator component. */
export function dividerClasses({
  orientation = "horizontal",
  align = "center",
  variant = "default",
  dashed = false,
  hasContent = false,
}: SeparatorClassesOptions = {}): string {
  return clsx(
    "gs-divider",
    variantClasses[variant],
    `gs-divider-orientation-${orientation}`,
    dashed && "gs-divider-dashed",
    hasContent ? "gs-divider-with-content" : "gs-divider-without-content",
    hasContent && `gs-divider-align-${align}`,
  );
}

/** Classes for the inline label rendered between the divider rules. */
export const dividerContentClasses = "gs-divider-content";
