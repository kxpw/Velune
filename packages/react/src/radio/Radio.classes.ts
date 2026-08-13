import { clsx } from "clsx";
import type { RadioSize } from "./Radio.types";

export const radioSizeClasses: Record<RadioSize, string> = {
  sm: "gs-radio-size-sm",
  md: "gs-radio-size-md",
  lg: "gs-radio-size-lg",
};

export const radioBoxSizeClasses: Record<RadioSize, string> = {
  sm: "gs-radio-control-size-sm",
  md: "gs-radio-control-size-md",
  lg: "gs-radio-control-size-lg",
};

export type RadioClassesOptions = {
  /** Default: `"md"`. */
  size?: RadioSize | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the Radio root label. */
export function radioClasses({
  size = "md",
  disabled = false,
}: RadioClassesOptions = {}): string {
  return clsx(
    "gs-radio",
    radioSizeClasses[size],
    disabled && "gs-radio-disabled",
  );
}

/** Class for the visually hidden native radio input. */
export const radioInputClasses = "gs-radio-input";

export type RadioControlClassesOptions = {
  /** Default: `"md"`. */
  size?: RadioSize | undefined;
  invalid?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the drawn radio control. */
export function radioControlClasses({
  size = "md",
  invalid = false,
  disabled = false,
}: RadioControlClassesOptions = {}): string {
  return clsx(
    "gs-radio-control",
    radioBoxSizeClasses[size],
    invalid && "gs-radio-control-invalid",
    disabled && "gs-radio-control-disabled",
  );
}

/** Class for the radio selection dot. */
export const radioDotClasses = "gs-radio-dot";

/** Class for the label/description copy column. */
export const radioCopyClasses = "gs-radio-copy";

/** Style recipe for the radio label text. */
export function radioLabelClasses(disabled: boolean): string {
  return clsx("gs-radio-label", disabled && "gs-radio-label-disabled");
}

/** Style recipe for the radio description text. */
export function radioDescriptionClasses(disabled: boolean): string {
  return clsx(
    "gs-radio-description",
    disabled && "gs-radio-description-disabled",
  );
}

/** Class for the Radio.Group options container. */
export const radioGroupClasses = "gs-radio-group";

/** Class for the group field wrapper (label + options + messages). */
export const radioGroupFieldClasses = "gs-radio-group-field";

/** Class for the group label. */
export const radioGroupLabelClasses = "gs-radio-group-label";

/** Class for the required asterisk. */
export const radioGroupRequiredClasses = "gs-radio-group-required";

/** Class for the group error message. */
export const radioGroupErrorClasses = "gs-radio-group-error";

/** Class for the group description. */
export const radioGroupDescriptionClasses = "gs-radio-group-description";
