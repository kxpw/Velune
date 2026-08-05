import { createRecipe } from "../shared/recipe";

/** Style recipe for the Icon wrapper. */
export const iconClasses = createRecipe({
  base: "gs-icon",
  variants: {
    size: {
      sm: "gs-icon-size-sm",
      md: "gs-icon-size-md",
      lg: "gs-icon-size-lg",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
