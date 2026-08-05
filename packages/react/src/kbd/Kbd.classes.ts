import { createRecipe } from "../shared/recipe";

/** Style recipe for the Kbd component. */
export const kbdClasses = createRecipe({
  base: "gs-kbd",
  variants: {
    size: {
      sm: "gs-kbd-size-sm",
      md: "gs-kbd-size-md",
    },
  },
  defaultVariants: {
    size: "md",
  },
});
