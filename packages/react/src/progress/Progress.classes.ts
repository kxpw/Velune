import { createRecipe } from "../shared/recipe";

/** Style recipe for the Progress root element. */
export const progressClasses = createRecipe({
  base: "gs-progress",
});

/** Style recipe for the progress track. */
export const progressTrackClasses = createRecipe({
  base: "gs-progress-track",
  variants: {
    size: {
      sm: "gs-progress-track-size-sm",
      md: "gs-progress-track-size-md",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

/** Style recipe for the progress fill bar. */
export const progressFillClasses = createRecipe({
  base: "gs-progress-fill",
  variants: {
    indeterminate: {
      true: "gs-progress-fill-indeterminate",
      false: "gs-progress-fill-determinate",
    },
  },
  defaultVariants: {
    indeterminate: false,
  },
});

/** Classes for the numeric value label. */
export const progressValueClasses = "gs-progress-value";
