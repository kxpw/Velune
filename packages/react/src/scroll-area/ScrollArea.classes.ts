import { createRecipe } from "../shared/recipe";

/** Style recipe for the ScrollArea viewport. */
export const scrollAreaClasses = createRecipe({
  base: "gs-scroll-area",
  variants: {
    orientation: {
      vertical: "gs-scroll-area-orientation-vertical",
      horizontal: "gs-scroll-area-orientation-horizontal",
      both: "gs-scroll-area-orientation-both",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});
