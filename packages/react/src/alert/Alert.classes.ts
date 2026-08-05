import { createRecipe } from "../shared/recipe";
import {
  dismissControlClasses,
  feedbackToneAccentClasses,
  feedbackToneBadgeClasses,
} from "../shared/feedback-classes";

/** Style recipe for the Alert root element. */
export const alertClasses = createRecipe({
  base: "gs-alert",
  variants: {
    tone: {
      default: `gs-alert-tone-default ${feedbackToneAccentClasses.default}`,
      info: `gs-alert-tone-info ${feedbackToneAccentClasses.info}`,
      success: `gs-alert-tone-success ${feedbackToneAccentClasses.success}`,
      warning: `gs-alert-tone-warning ${feedbackToneAccentClasses.warning}`,
      error: `gs-alert-tone-error ${feedbackToneAccentClasses.error}`,
    },
  },
  defaultVariants: {
    tone: "info",
  },
});

/** Classes for the alert tone icon badge. */
export const alertIconClasses = feedbackToneBadgeClasses("gs-alert-icon");

/** Classes for the alert content container. */
export const alertContentClasses = "gs-alert-content";

/** Classes for the alert close button. */
export const alertCloseClasses = dismissControlClasses(
  "inline",
  "gs-alert-close",
);

/** Classes for the Alert.Title element. */
export const alertTitleClasses = "gs-alert-title";

/** Classes for the Alert.Description element. */
export const alertDescriptionClasses = "gs-alert-description";

/** Classes for the Alert.Action slot. */
export const alertActionClasses = "gs-alert-action";
