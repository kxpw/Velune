import { clsx } from "clsx";
import type { InputSize } from "../input";
import { pressInteractionClasses } from "../shared/interaction-classes";
import { createRecipe } from "../shared/recipe";

/** Classes for a calendar day cell button. */
export const datePickerDayClasses = clsx(
  "gs-datepicker-day",
  pressInteractionClasses,
);

/** Classes for a calendar week row. */
export const datePickerRowClasses = "gs-datepicker-row";

/** Extra class for month navigation buttons. */
export const datePickerNavClasses = "gs-datepicker-nav";

/** Classes for the calendar footer. */
export const datePickerFooterClasses = "gs-datepicker-footer";

/** Classes for the Today shortcut button. */
export const datePickerTodayClasses = clsx(
  "gs-datepicker-today",
  pressInteractionClasses,
);

export type DatePickerClassesOptions = {
  fullWidth?: boolean | undefined;
};

/** Style recipe for the DatePicker root. */
export function datePickerClasses({
  fullWidth = false,
}: DatePickerClassesOptions = {}): string {
  return clsx("gs-datepicker", fullWidth && "gs-datepicker-full-width");
}

/** Extra classes for a disabled field label. */
export const datePickerDisabledLabelClasses = "gs-datepicker-label-disabled";

/** Extra classes for disabled description text. */
export const datePickerDisabledTextClasses = "gs-datepicker-text-disabled";

const datePickerTriggerSizeClasses = createRecipe({
  variants: {
    size: {
      sm: "gs-datepicker-trigger-size-sm",
      md: "gs-datepicker-trigger-size-md",
      lg: "gs-datepicker-trigger-size-lg",
    },
  },
  defaultVariants: { size: "md" },
});

export type DatePickerTriggerClassesOptions = {
  size?: InputSize | undefined;
  fullWidth?: boolean | undefined;
  invalid?: boolean | undefined;
};

/** Style recipe for the trigger shell. */
export function datePickerTriggerClasses({
  size = "md",
  fullWidth = false,
  invalid = false,
}: DatePickerTriggerClassesOptions = {}): string {
  return clsx(
    "gs-datepicker-trigger",
    datePickerTriggerSizeClasses({ size }),
    fullWidth && "gs-datepicker-trigger-full-width",
    invalid && "gs-datepicker-trigger-invalid",
  );
}

const datePickerButtonSizeClasses = createRecipe({
  variants: {
    size: {
      sm: "gs-datepicker-button-size-sm",
      md: "gs-datepicker-button-size-md",
      lg: "gs-datepicker-button-size-lg",
    },
  },
  defaultVariants: { size: "md" },
});

export type DatePickerButtonClassesOptions = {
  size?: InputSize | undefined;
  invalid?: boolean | undefined;
};

/** Style recipe for the trigger button. */
export function datePickerButtonClasses({
  size = "md",
  invalid = false,
}: DatePickerButtonClassesOptions = {}): string {
  return clsx(
    "gs-datepicker-button",
    datePickerButtonSizeClasses({ size }),
    invalid && "gs-datepicker-button-invalid",
  );
}

/** Classes for the displayed value text. */
export const datePickerValueClasses = "gs-datepicker-value";

/** Classes for the calendar icon in the trigger. */
export const datePickerIconClasses = "gs-datepicker-icon";

/** Classes for the clear button. */
export const datePickerClearClasses = clsx(
  "gs-datepicker-clear",
  pressInteractionClasses,
);

/** Classes for the visually hidden native date input. */
export const datePickerNativeClasses = "gs-datepicker-native";

/** Classes for the floating calendar panel. */
export const datePickerPanelClasses = "gs-datepicker-panel";

/** Classes for the calendar grid. */
export const datePickerGridClasses = "gs-datepicker-grid";
