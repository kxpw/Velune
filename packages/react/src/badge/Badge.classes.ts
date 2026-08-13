import { createRecipe } from "../shared/recipe";

/** Style recipe for the Badge root element. */
export const badgeRootClasses = createRecipe({
  base: "gs-badge",
  variants: {
    attached: {
      true: "gs-badge-attached",
      false: "gs-badge-standalone",
    },
    tone: {
      default: "gs-badge-tone-default",
      primary: "gs-badge-tone-primary",
      accent: "gs-badge-tone-accent",
      success: "gs-badge-tone-success",
      warning: "gs-badge-tone-warning",
      error: "gs-badge-tone-error",
      info: "gs-badge-tone-info",
    },
  },
  defaultVariants: {
    attached: false,
    tone: "error",
  },
});

/** Style recipe for the badge pill (count or dot indicator). */
export const badgePillClasses = createRecipe({
  base: "gs-badge-pill",
  variants: {
    dot: {
      true: "gs-badge-pill-dot",
      false: "gs-badge-pill-count",
    },
    attached: {
      true: "gs-badge-pill-attached",
      false: "gs-badge-pill-standalone",
    },
  },
  defaultVariants: {
    dot: false,
    attached: false,
  },
});

/** Class for the wrapper around badge target content. */
export const badgeTargetClasses = "gs-badge-target";
