import { createRecipe } from "../shared/recipe";

/**
 * Style recipe for the Text component. Pass fully resolved values; the
 * component derives `weight` and `family` defaults from `size` before calling
 * the recipe.
 */
export const textClasses = createRecipe({
  base: "gs-text",
  variants: {
    size: {
      "2xs": "gs-text-size-2xs",
      xs: "gs-text-size-xs",
      sm: "gs-text-size-sm",
      md: "gs-text-size-md",
      lg: "gs-text-size-lg",
      xl: "gs-text-size-xl",
      "2xl": "gs-text-size-2xl",
      "3xl": "gs-text-size-3xl",
      "4xl": "gs-text-size-4xl",
    },
    weight: {
      light: "gs-text-weight-light",
      regular: "gs-text-weight-regular",
      medium: "gs-text-weight-medium",
      semibold: "gs-text-weight-semibold",
    },
    tone: {
      default: "gs-text-tone-default",
      muted: "gs-text-tone-muted",
      accent: "gs-text-tone-accent",
      success: "gs-text-tone-success",
      warning: "gs-text-tone-warning",
      error: "gs-text-tone-error",
    },
    align: {
      start: "gs-text-align-start",
      center: "gs-text-align-center",
      end: "gs-text-align-end",
      justify: "gs-text-align-justify",
    },
    family: {
      sans: "gs-text-family-sans",
      serif: "gs-text-family-serif",
      mono: "gs-text-family-mono",
    },
    truncate: {
      true: "gs-text-truncate",
    },
    lines: {
      1: "gs-text-lines-1",
      2: "gs-text-lines-2",
      3: "gs-text-lines-3",
      4: "gs-text-lines-4",
      5: "gs-text-lines-5",
    },
    fluid: {
      true: "gs-text-fluid",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "default",
  },
});
