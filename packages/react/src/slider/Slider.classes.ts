import { clsx } from "clsx";

export type SliderClassesOptions = {
  horizontal?: boolean;
  disabled?: boolean;
};

/** Style recipe for the Slider root element. */
export function sliderClasses({
  horizontal = true,
  disabled = false,
}: SliderClassesOptions = {}): string {
  return clsx(
    "gs-slider",
    horizontal
      ? "gs-slider-orientation-horizontal"
      : "gs-slider-orientation-vertical",
    disabled && "gs-slider-disabled",
  );
}

/** Class for the label/output header row. */
export const sliderHeaderClasses = "gs-slider-header";

/** Class for the Slider.Label slot. */
export const sliderLabelClasses = "gs-slider-label";

/** Class for the Slider.Output slot. */
export const sliderOutputClasses = "gs-slider-output";

/** Style recipe for the track container. */
export function sliderTrackClasses(horizontal: boolean): string {
  return clsx(
    "gs-slider-track",
    horizontal ? "gs-slider-track-horizontal" : "gs-slider-track-vertical",
  );
}

/** Style recipe for the background rail. */
export function sliderRailClasses(horizontal: boolean): string {
  return clsx(
    "gs-slider-rail",
    horizontal ? "gs-slider-rail-horizontal" : "gs-slider-rail-vertical",
  );
}

/** Style recipe for the filled range segment. */
export function sliderFillClasses(horizontal: boolean): string {
  return clsx(
    "gs-slider-fill",
    horizontal ? "gs-slider-fill-horizontal" : "gs-slider-fill-vertical",
  );
}

export type SliderInputClassesOptions = {
  horizontal?: boolean;
  /** More than one thumb rendered. */
  multiThumb?: boolean;
  disabled?: boolean;
};

/** Style recipe for each native range input. */
export function sliderInputClasses({
  horizontal = true,
  multiThumb = false,
  disabled = false,
}: SliderInputClassesOptions = {}): string {
  return clsx(
    "gs-slider-input",
    horizontal ? "gs-slider-input-horizontal" : "gs-slider-input-vertical",
    multiThumb && "gs-slider-input-multiple",
    disabled && "gs-slider-input-disabled",
  );
}
