import { clsx } from "clsx";
import { pressInteractionClasses } from "./interaction-classes";

/** Shared feedback accent CSS variable used by Alert and Toast. */
export const feedbackAccentVar = "--gs-feedback-accent";

export type FeedbackTone = "default" | "info" | "success" | "warning" | "error";

/** Sets `--gs-feedback-accent` for a tone. */
export const feedbackToneAccentClasses: Record<FeedbackTone, string> = {
  default: "gs-feedback-tone-default",
  info: "gs-feedback-tone-info",
  success: "gs-feedback-tone-success",
  warning: "gs-feedback-tone-warning",
  error: "gs-feedback-tone-error",
};

/** Circular tone badge around a feedback icon. */
export function feedbackToneBadgeClasses(className?: string): string {
  return clsx("gs-feedback-tone-badge", className);
}

export type DismissControlVariant = "inline" | "reveal" | "onTone" | "chrome";

const dismissControlVariantClasses: Record<DismissControlVariant, string> = {
  inline: "gs-dismiss-control-inline",
  reveal: "gs-dismiss-control-reveal",
  onTone: "gs-dismiss-control-on-tone",
  chrome: "gs-dismiss-control-chrome",
};

/**
 * Shared dismiss/close control recipe.
 * - `inline`: always visible (Alert)
 * - `reveal`: hover-reveal on desktop (Toast)
 * - `onTone`: inherits currentColor with subtle hover (Tag)
 * - `chrome`: overlay chrome (Dialog / Sheet), no opacity fade
 */
export function dismissControlClasses(
  variant: DismissControlVariant = "inline",
  className?: string,
): string {
  return clsx(
    "gs-dismiss-control",
    dismissControlVariantClasses[variant],
    variant === "chrome" && pressInteractionClasses,
    className,
  );
}
