import { createRecipe } from "../shared/recipe";

/** Style recipe for the Link component. */
export const linkClasses = createRecipe({
  base: "gs-link",
  variants: {
    variant: {
      default: "gs-link-variant-default",
      muted: "gs-link-variant-muted",
      accent: "gs-link-variant-accent",
    },
    underline: {
      always: "gs-link-underline-always",
      hover: "gs-link-underline-hover",
      none: "gs-link-underline-none",
    },
    external: {
      true: "gs-link-external",
    },
  },
  defaultVariants: {
    variant: "default",
    underline: "hover",
  },
});
