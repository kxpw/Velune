import { clsx } from "clsx";
import type { InputSize } from "../input";
import { pressInteractionClasses } from "../shared/interaction-classes";
import { createRecipe } from "../shared/recipe";
import {
  calendarNavButtonClasses,
  calendarNavButtonMotionClasses,
  calendarRangeWeekdaysGapClasses,
  calendarWeekdayClasses,
  calendarWeekdaysClasses,
} from "../date-picker/calendar-classes";

const dateRangePickerFieldSizeClasses = createRecipe({
  variants: {
    size: {
      sm: "gs-date-range-picker-group-size-sm",
      md: "gs-date-range-picker-group-size-md",
      lg: "gs-date-range-picker-group-size-lg",
    },
  },
  defaultVariants: { size: "md" },
});

/** Icon button used in the field actions (clear / open calendar). */
export const dateRangePickerIconButtonClasses = clsx(
  "gs-date-range-picker-icon-button",
  pressInteractionClasses,
);

/** Visually hidden native date inputs. */
export const dateRangePickerNativeClasses = "gs-date-range-picker-native";

export type DateRangePickerClassesOptions = {
  fullWidth?: boolean | undefined;
};

/** Style recipe for the DateRangePicker root (with field chrome). */
export function dateRangePickerClasses({
  fullWidth = false,
}: DateRangePickerClassesOptions = {}): string {
  return clsx(
    "gs-date-range-picker",
    fullWidth
      ? "gs-date-range-picker-full-width"
      : "gs-date-range-picker-auto-width",
  );
}

/** Extra classes for a disabled field label. */
export const dateRangePickerDisabledLabelClasses =
  "gs-date-range-picker-label-disabled";

/** Extra classes for disabled description text. */
export const dateRangePickerDisabledTextClasses =
  "gs-date-range-picker-text-disabled";

/** Keeps description and error messages constrained to the field width. */
export const dateRangePickerMessageWidthClasses =
  "gs-date-range-picker-message";

export type DateRangePickerGroupClassesOptions = {
  size?: InputSize | undefined;
  fullWidth?: boolean | undefined;
  invalid?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the bordered start/end group. */
export function dateRangePickerGroupClasses({
  size = "md",
  fullWidth = false,
  invalid = false,
  disabled = false,
}: DateRangePickerGroupClassesOptions = {}): string {
  return clsx(
    "gs-date-range-picker-group",
    dateRangePickerFieldSizeClasses({ size }),
    fullWidth && "gs-date-range-picker-group-full-width",
    invalid && "gs-date-range-picker-group-invalid",
    disabled && "gs-date-range-picker-group-disabled",
  );
}

/** Classes for the en-dash separator between start and end. */
export const dateRangePickerSeparatorClasses = "gs-date-range-picker-separator";

/** Classes for the trailing clear / calendar action cluster. */
export const dateRangePickerActionsClasses = "gs-date-range-picker-actions";

/** Keeps the clear slot reserved while empty. */
export const dateRangePickerClearInvisibleClasses =
  "gs-date-range-picker-clear-invisible";

/** Classes for a segmented date field (start or end). */
export const dateRangePickerInputClasses = "gs-date-range-picker-input";

/** Classes for literal separators inside a segmented field. */
export const dateRangePickerLiteralClasses = "gs-date-range-picker-literal";

export type DateRangePickerSegmentClassesOptions = {
  empty?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for a spinbutton segment inside a date field. */
export function dateRangePickerSegmentClasses({
  empty = false,
  disabled = false,
}: DateRangePickerSegmentClassesOptions = {}): string {
  return clsx(
    "gs-date-range-picker-segment",
    empty && "gs-date-range-picker-segment-empty",
    disabled
      ? "gs-date-range-picker-segment-disabled"
      : "gs-date-range-picker-segment-enabled",
  );
}

/** Month navigation button inside the calendar popover. */
export const dateRangeCalendarNavButtonClasses = clsx(
  calendarNavButtonClasses,
  calendarNavButtonMotionClasses,
);

/** Classes for the floating calendar popover. */
export const dateRangeCalendarPopoverClasses = "gs-date-range-picker-popover";

/** Classes for the weekday header row. */
export const dateRangeCalendarWeekdaysClasses = clsx(
  calendarWeekdaysClasses,
  calendarRangeWeekdaysGapClasses,
);

/** Classes for a single weekday label. */
export const dateRangeCalendarWeekdayClasses = calendarWeekdayClasses;

/** Classes for the calendar day grid. */
export const dateRangeCalendarGridClasses = "gs-date-range-picker-grid";

/** Classes for a calendar week row. */
export const dateRangeCalendarRowClasses = "gs-date-range-picker-row";

/** Classes for a range calendar day cell. */
export const dateRangeCalendarDayClasses = clsx(
  "gs-date-range-picker-day",
  pressInteractionClasses,
);
