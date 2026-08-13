import { clsx } from "clsx";
import { pressInteractionClasses } from "../shared/interaction-classes";

/** Shared calendar month header row. */
export const calendarHeaderClasses = "gs-datepicker-header";

/** Shared month/year label in the calendar header. */
export const calendarMonthLabelClasses = "gs-datepicker-month-label";

/** Shared weekday header row. */
export const calendarWeekdaysClasses = "gs-datepicker-weekdays";

/** Shared single weekday label. */
export const calendarWeekdayClasses = "gs-datepicker-weekday";

/** Shared base classes for calendar icon / nav buttons. */
export const calendarNavButtonClasses = clsx(
  "gs-calendar-nav-button",
  pressInteractionClasses,
);

/** Extra motion/disabled styling for range calendar nav buttons. */
export const calendarNavButtonMotionClasses =
  "gs-date-range-picker-calendar-nav";

/** Extra padding on the range calendar header. */
export const calendarRangeHeaderPaddingClasses =
  "gs-date-range-picker-calendar-header";

/** Gap override for the range calendar weekday row. */
export const calendarRangeWeekdaysGapClasses =
  "gs-date-range-picker-calendar-weekdays";
