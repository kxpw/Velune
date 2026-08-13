import { floatingPanelTransitionClasses } from "../shared/floating-panel-classes";
import { createRecipe } from "../shared/recipe";

/** Classes for the wrapper span around the tooltip trigger. */
export const tooltipTriggerClasses = "gs-tooltip-trigger";

/** Style recipe for the floating tooltip bubble. */
export const tooltipClasses = createRecipe({
  base: `gs-tooltip ${floatingPanelTransitionClasses}`,
});
