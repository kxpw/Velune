/**
 * Canonical size scale shared by every sized control. Component packages
 * re-export their own alias (e.g. `ButtonSize`) so public API names stay
 * stable while the underlying union is defined once.
 */
export type ControlSize = "sm" | "md" | "lg";
