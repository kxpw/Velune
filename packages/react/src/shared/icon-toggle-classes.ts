/** Shared stacking wrapper for contextual icon toggles. */
export const iconToggleStackClasses = "gs-icon-toggle-stack";

/** Shared transition recipe for overlapping icon states. */
export const iconToggleLayerClasses = "gs-icon-toggle-layer";

/** State classes for the active/inactive icon within a contextual toggle. */
export function iconToggleStateClasses(active: boolean): string {
  return active ? "gs-icon-toggle-active" : "gs-icon-toggle-inactive";
}
