import { createRecipe } from "../shared/recipe";

/** Style recipe for the Form root element. */
export const formClasses = createRecipe({
  base: "gs-form",
});

/** Style recipe for the Form.Item wrapper. */
export const formItemClasses = createRecipe({
  base: "gs-form-item",
});

/** Classes for the Form.Item control container. */
export const formControlClasses = "gs-form-control";

/** Classes for the Form.Item error message. */
export const formErrorClasses = "gs-form-error";
