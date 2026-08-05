import { clsx } from "clsx";
import type { ReliefCardAnimationPreset } from "./ReliefCard.types";

/** Classes for the ReliefCard section root. */
export const reliefCardClasses = "gs-relief-card";

export type ReliefCardTextureClassesOptions = {
  /** Whether a mask-based texture source is configured. */
  hasTextureOptions?: boolean;
  /** Whether the texture is a custom React element. */
  hasTextureElement?: boolean;
  preset?: ReliefCardAnimationPreset;
};

/** Style recipe for the decorative texture layer. */
export function reliefCardTextureClasses({
  hasTextureOptions = false,
  hasTextureElement = false,
  preset = "reveal",
}: ReliefCardTextureClassesOptions = {}): string {
  return clsx(
    "gs-relief-card-texture",
    hasTextureOptions && "gs-relief-card-texture-mask",
    hasTextureElement && "gs-relief-card-texture-element",
    `gs-relief-card-texture-${preset}`,
  );
}

/** Classes for the content grid inside the card. */
export const reliefCardContentClasses = "gs-relief-card-content";

/** Classes for the ReliefCard.Title element. */
export const reliefCardTitleClasses = "gs-relief-card-title";

/** Classes for the ReliefCard.Description element. */
export const reliefCardDescriptionClasses = "gs-relief-card-description";

/** Classes for the ReliefCard.Action slot. */
export const reliefCardActionClasses = "gs-relief-card-action";
