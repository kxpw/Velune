import { createRecipe } from "../shared/recipe";

/** Style recipe for the Card root element. */
export const cardClasses = createRecipe({
  base: "gs-card",
  variants: {
    size: {
      sm: "gs-card-size-sm",
    },
    variant: {
      outlined: "gs-card-variant-outlined",
      filled: "gs-card-variant-filled",
      elevated: "gs-card-variant-elevated",
    },
    interactive: {
      true: "gs-card-interactive",
    },
  },
  defaultVariants: {
    variant: "elevated",
  },
});

/** Classes for the Card.Header grid. */
export const cardHeaderClasses = "gs-card-header";

/** Classes for the Card.Title element. */
export const cardTitleClasses = "gs-card-title";

/** Classes for the Card.Description element. */
export const cardDescriptionClasses = "gs-card-description";

/** Classes for the Card.Action slot. */
export const cardActionClasses = "gs-card-action";

/** Classes for the Card.Body element. */
export const cardBodyClasses = "gs-card-body";

/** Style recipe for the Card.Footer element. */
export const cardFooterClasses = createRecipe({
  base: "gs-card-footer",
  variants: {
    align: {
      start: "gs-card-footer-align-start",
      center: "gs-card-footer-align-center",
      end: "gs-card-footer-align-end",
      between: "gs-card-footer-align-between",
    },
  },
  defaultVariants: {
    align: "end",
  },
});
