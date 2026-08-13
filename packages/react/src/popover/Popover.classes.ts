import { floatingPanelTransitionClasses } from "../shared/floating-panel-classes";
import { createRecipe } from "../shared/recipe";

/** Classes for the wrapper span around the popover trigger. */
export const popoverTriggerClasses = "gs-popover-trigger";

/** Style recipe for the floating popover panel. */
export const popoverClasses = createRecipe({
  base: `gs-popover ${floatingPanelTransitionClasses}`,
});
