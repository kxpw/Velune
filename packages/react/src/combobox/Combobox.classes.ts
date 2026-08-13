import { clsx } from "clsx";
import {
  listboxControlClasses,
  listboxEmptyClasses,
  listboxIndicatorClasses,
  listboxNativeControlClasses,
  listboxOptionClasses,
  listboxPanelClasses,
} from "../shared/listbox-classes";
import type { InputSize } from "../input";

/** Classes for the floating options panel. */
export const comboboxPanelClasses = clsx(
  "gs-combobox-panel",
  listboxPanelClasses,
);

/** Classes for the listbox scroll region. */
export function comboboxListboxClasses({
  virtualized = false,
}: {
  virtualized?: boolean | undefined;
} = {}): string {
  return clsx(
    "gs-combobox-listbox",
    virtualized
      ? "gs-combobox-listbox-virtualized"
      : "gs-combobox-listbox-static",
  );
}

/** Classes for the virtualization loading fallback. */
export const comboboxVirtualFallbackClasses = "gs-combobox-virtual-fallback";

/** Classes for the virtualized list content wrapper. */
export const comboboxVirtualContentClasses = "gs-combobox-virtual-content";

/** Classes for a virtualized option row wrapper. */
export const comboboxVirtualRowClasses = "gs-combobox-virtual-row";

/** Classes for an option row. */
export const comboboxOptionClasses = clsx(
  "gs-combobox-option",
  listboxOptionClasses,
);

/** Classes for the option label. */
export const comboboxOptionLabelClasses = "gs-combobox-option-label";

/** Classes for the selected check mark. */
export const comboboxCheckClasses = "gs-combobox-check";

/** Classes for listbox SVG icons inside Combobox. */
export const comboboxIconSvgClasses = "gs-combobox-icon";

/** Classes for the empty / no-matches row. */
export const comboboxEmptyClasses = clsx(
  "gs-combobox-empty",
  listboxEmptyClasses,
);

/** Classes for the visually hidden native control backing form submission. */
export const comboboxNativeClasses = clsx(
  "gs-combobox-native",
  listboxNativeControlClasses,
);

export type ComboboxClassesOptions = {
  size?: InputSize | undefined;
  fullWidth?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the Combobox root control wrapper. */
export function comboboxClasses({
  fullWidth = false,
  disabled = false,
}: ComboboxClassesOptions = {}): string {
  return clsx(
    "gs-combobox",
    fullWidth && "gs-combobox-full-width",
    disabled && "gs-combobox-disabled",
  );
}

export type ComboboxControlClassesOptions = {
  size?: InputSize | undefined;
  invalid?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the bordered control shell. */
export function comboboxControlClasses({
  size = "md",
  invalid = false,
  disabled = false,
}: ComboboxControlClassesOptions = {}): string {
  return clsx(
    "gs-combobox-control",
    listboxControlClasses({
      size,
      invalid,
      disabled,
      groupName: "combobox",
      sizeClassName: `gs-combobox-control-size-${size}`,
    }),
  );
}

export type ComboboxInputClassesOptions = {
  disabled?: boolean | undefined;
};

/** Style recipe for the text input. */
export function comboboxInputClasses({
  disabled = false,
}: ComboboxInputClassesOptions = {}): string {
  return clsx("gs-combobox-input", disabled && "gs-combobox-input-disabled");
}

export type ComboboxIndicatorClassesOptions = {
  size?: InputSize | undefined;
  open?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the chevron indicator button. */
export function comboboxIndicatorClasses({
  size = "md",
  open = false,
  disabled = false,
}: ComboboxIndicatorClassesOptions = {}): string {
  return clsx(
    "gs-combobox-indicator",
    listboxIndicatorClasses({ size, open, disabled, interactive: true }),
  );
}

/** Extra classes for the field wrapper when `fullWidth` is set. */
export const comboboxFieldFullWidthClasses = "gs-combobox-field-full-width";

/** Extra classes for disabled label / description text. */
export const comboboxDisabledTextClasses = "gs-combobox-disabled-text";
