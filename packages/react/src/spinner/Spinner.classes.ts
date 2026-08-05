import { createRecipe } from "../shared/recipe";

/** Style recipe for the Spinner root element. */
export const spinnerClasses = createRecipe({
  base: "gs-spinner",
  variants: {
    size: {
      sm: "gs-spinner-size-sm",
      md: "gs-spinner-size-md",
      lg: "gs-spinner-size-lg",
    },
    tone: {
      primary: "gs-spinner-tone-primary",
      current: "gs-spinner-tone-current",
      muted: "gs-spinner-tone-muted",
      success: "gs-spinner-tone-success",
      warning: "gs-spinner-tone-warning",
      error: "gs-spinner-tone-error",
      info: "gs-spinner-tone-info",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "primary",
  },
});

/** Classes for the spinning SVG element. */
export const spinnerSvgClasses = "gs-spinner-svg";

/** Classes for the faded circular track. */
export const spinnerTrackClasses = "gs-spinner-track";

/** Classes for the highlighted spinner arc. */
export const spinnerArcClasses = "gs-spinner-arc";
