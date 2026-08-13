import { clsx } from "clsx";
import { createRecipe } from "../shared/recipe";
import {
  dismissControlClasses,
  feedbackToneAccentClasses,
  feedbackToneBadgeClasses,
} from "../shared/feedback-classes";
import type { ToastPosition, ToastTone } from "./Toast.types";

export const toastToneClasses: Record<ToastTone, string> =
  feedbackToneAccentClasses;

export const toastActionClasses = "gs-toast-action";

export const toastCloseClasses = dismissControlClasses(
  "reveal",
  "gs-toast-close",
);

export function toastIndicatorClasses(className?: string): string {
  return feedbackToneBadgeClasses(clsx("gs-toast-indicator", className));
}

export const toastRootClasses = "gs-toast";

export const toastTitleClasses = "gs-toast-title";

export const toastDescriptionClasses = "gs-toast-description";

/** Style recipe for the fixed toast viewport. */
export const toastViewportClasses = createRecipe({
  base: "gs-toast-viewport",
  variants: {
    position: {
      "top-right": "gs-toast-viewport-top-right",
      "top-left": "gs-toast-viewport-top-left",
      "top-center": "gs-toast-viewport-top-center",
      "bottom-right": "gs-toast-viewport-bottom-right",
      "bottom-left": "gs-toast-viewport-bottom-left",
      "bottom-center": "gs-toast-viewport-bottom-center",
    },
  },
  defaultVariants: {
    position: "bottom-right" as ToastPosition,
  },
});
