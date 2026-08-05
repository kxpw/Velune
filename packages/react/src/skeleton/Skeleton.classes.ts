import { createRecipe } from "../shared/recipe";

/** Style recipe for the Skeleton component. */
export const skeletonClasses = createRecipe({
  base: "gs-skeleton",
  variants: {
    variant: {
      text: "gs-skeleton-variant-text",
      rectangular: "gs-skeleton-variant-rectangular",
      rounded: "gs-skeleton-variant-rounded",
      circular: "gs-skeleton-variant-circular",
    },
    animation: {
      pulse: "gs-skeleton-animation-pulse",
      wave: "gs-skeleton-animation-wave",
      none: "gs-skeleton-animation-none",
    },
  },
  defaultVariants: {
    variant: "text",
    animation: "pulse",
  },
});
