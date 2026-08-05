import { clsx } from "clsx";
import type { SwitchSize } from "./Switch.types";

/** Class for the visually hidden native checkbox. */
export const switchNativeClasses = "gs-switch-native";

export type SwitchClassesOptions = {
  /** Default: `"md"`. */
  size?: SwitchSize;
  disabled?: boolean;
  loading?: boolean;
};

/** Style recipe for the Switch root button. */
export function switchClasses({
  size = "md",
  disabled = false,
  loading = false,
}: SwitchClassesOptions = {}): string {
  return clsx(
    "gs-switch",
    `gs-switch-size-${size}`,
    disabled && "gs-switch-disabled",
    loading && "gs-switch-loading",
  );
}

export type SwitchTrackClassesOptions = {
  /** Default: `"md"`. */
  size?: SwitchSize;
  checked?: boolean;
  disabled?: boolean;
};

/** Style recipe for the switch track. */
export function switchTrackClasses({
  size = "md",
  checked = false,
  disabled = false,
}: SwitchTrackClassesOptions = {}): string {
  return clsx(
    "gs-switch-track",
    `gs-switch-track-size-${size}`,
    checked && "gs-switch-track-checked",
    disabled && "gs-switch-track-disabled",
  );
}

/** Style recipe for the switch thumb. */
export function switchThumbClasses(checked: boolean): string {
  return clsx("gs-switch-thumb", checked && "gs-switch-thumb-checked");
}

/** Style recipe for the loading spinner inside the thumb. */
export function switchSpinnerClasses(checked: boolean): string {
  return clsx("gs-switch-spinner", checked && "gs-switch-spinner-checked");
}

/** Class for the label/description copy container. */
export const switchCopyClasses = "gs-switch-copy";

/** Style recipe for the switch label. */
export function switchLabelClasses(disabled: boolean): string {
  return clsx("gs-switch-label", disabled && "gs-switch-label-disabled");
}

/** Style recipe for the Switch.Description slot. */
export function switchDescriptionClasses(disabled: boolean): string {
  return clsx(
    "gs-switch-description",
    disabled && "gs-switch-description-disabled",
  );
}

/** Class for the Switch.ErrorMessage slot. */
export const switchErrorClasses = "gs-switch-error";
