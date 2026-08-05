import { clsx } from "clsx";
import { createRecipe } from "../shared/recipe";
import type { TagSize, TagTone } from "./Tag.types";

const baseClasses = createRecipe({
  base: "gs-tag",
  variants: {
    size: {
      sm: "gs-tag-size-sm",
      md: "gs-tag-size-md",
    },
    tone: {
      default: "gs-tag-tone-default",
      primary: "gs-tag-tone-primary",
      success: "gs-tag-tone-success",
      warning: "gs-tag-tone-warning",
      error: "gs-tag-tone-error",
      info: "gs-tag-tone-info",
      muted: "gs-tag-tone-muted",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "default",
  },
});

export type TagClassesOptions = {
  /** Default: `"md"`. */
  size?: TagSize;
  /** Default: `"default"`. */
  tone?: TagTone;
  /** Adds hit-target sizing, hover, and focus treatment for clickable tags. */
  interactive?: boolean;
  disabled?: boolean;
};

/**
 * Style recipe for the Tag component. Use it to give any element the Tag
 * appearance without rendering a `<Tag>`:
 *
 * ```tsx
 * <span className={tagClasses({ tone: "success", size: "sm" })}>Done</span>
 * ```
 */
export function tagClasses({
  size = "md",
  tone = "default",
  interactive = false,
  disabled = false,
}: TagClassesOptions = {}): string {
  return clsx(
    baseClasses({ size, tone }),
    interactive && !disabled && "gs-tag-interactive",
    disabled && "gs-tag-disabled",
  );
}

const iconSizeClasses: Record<TagSize, string> = {
  sm: "gs-tag-icon-size-sm",
  md: "gs-tag-icon-size-md",
};

/** Classes for the Tag.Icon slot. */
export function tagIconClasses(size: TagSize): string {
  return clsx("gs-tag-icon", iconSizeClasses[size]);
}

/** Class for the tag label wrapper. */
export const tagLabelClasses = "gs-tag-label";

/** Class for the tag dismiss control. */
export const tagCloseClasses = "gs-tag-close";
