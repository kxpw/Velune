import { clsx } from "clsx";
import { pressInteractionClasses } from "../shared/interaction-classes";
import { createRecipe } from "../shared/recipe";

/** Style recipe for the Pagination nav root. */
export const paginationClasses = createRecipe({
  base: "gs-pagination",
  variants: {
    variant: {
      outlined: "gs-pagination-variant-outlined",
      filled: "gs-pagination-variant-filled",
    },
    disabled: {
      true: "gs-pagination-disabled",
    },
  },
  defaultVariants: {
    variant: "outlined",
  },
});

/** Classes for page number buttons. */
export const paginationItemClasses = clsx(
  "gs-pagination-item",
  pressInteractionClasses,
);

/** Classes for the previous/next chevron buttons. */
export function paginationNavClasses(): string {
  return clsx(paginationItemClasses, "gs-pagination-nav");
}

/** Classes for the direction-aware chevron icon. */
export const paginationChevronClasses = "gs-pagination-chevron";

/** Classes for the "page / total" indicator in simple mode. */
export const paginationSimpleClasses = "gs-pagination-simple";

/** Classes for the ellipsis token. */
export const paginationEllipsisClasses = "gs-pagination-ellipsis";

/** Classes for the page-size changer container. */
export const paginationSizeClasses = "gs-pagination-size";

/** Classes for the page-size label. */
export const paginationSizeLabelClasses = "gs-pagination-size-label";

/** Classes for the page-size Select control. */
export const paginationSelectClasses = "gs-pagination-select";

/** Classes for the quick jumper label. */
export const paginationJumperClasses = "gs-pagination-jumper";

/** Classes for the quick jumper input. */
export const paginationInputClasses = "gs-pagination-input";
