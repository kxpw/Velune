import type { ChangeEvent, ForwardedRef } from "react";
import { Fragment, forwardRef, useId, useMemo } from "react";
import { clsx } from "clsx";
import { useControllableState } from "@velune/hooks";
import {
  collectCompoundSlotProps,
  createCompoundSlot,
  omitCompoundSlotProps,
} from "../shared/compound-slot";
import type {
  SliderLabelProps,
  SliderOutputProps,
  SliderProps,
  SliderValue,
} from "./Slider.types";
import {
  sliderClasses,
  sliderFillClasses,
  sliderHeaderClasses,
  sliderInputClasses,
  sliderLabelClasses,
  sliderOutputClasses,
  sliderRailClasses,
  sliderTrackClasses,
} from "./Slider.classes";

type SliderComposition = {
  label?: SliderLabelProps;
  output?: SliderOutputProps;
};

const slotSchema = {
  "Slider.Label": "label",
  "Slider.Output": "output",
} as const satisfies Readonly<Record<string, keyof SliderComposition>>;

function toArray(value: SliderValue | undefined): number[] | undefined {
  if (value === undefined) return undefined;
  return Array.isArray(value) ? value : [value];
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function defaultThumbQualifier(index: number, count: number): string {
  if (index === 0) return "minimum";
  if (index === count - 1) return "maximum";
  return `thumb ${index + 1}`;
}

type ThumbNameProps = {
  "aria-label"?: string;
  "aria-labelledby"?: string;
  description?: string;
};

function resolveThumbName({
  index,
  count,
  ariaLabel,
  ariaLabelledBy,
  labelId,
  thumbLabels,
  thumbDescriptionId,
}: {
  index: number;
  count: number;
  ariaLabel: string | undefined;
  ariaLabelledBy: string | undefined;
  labelId: string | undefined;
  thumbLabels: string[] | undefined;
  thumbDescriptionId: string;
}): ThumbNameProps {
  if (count === 1) {
    const labelledBy = ariaLabelledBy ?? labelId;
    return {
      ...(ariaLabel !== undefined ? { "aria-label": ariaLabel } : {}),
      ...(labelledBy !== undefined ? { "aria-labelledby": labelledBy } : {}),
    };
  }

  const qualifier =
    thumbLabels?.[index]?.trim() || defaultThumbQualifier(index, count);
  const groupLabelledBy = ariaLabelledBy ?? labelId;

  // Prefer labelled-by composition so a visible Slider.Label stays the group name.
  if (groupLabelledBy !== undefined) {
    return {
      "aria-labelledby": `${groupLabelledBy} ${thumbDescriptionId}`,
      description: qualifier,
    };
  }

  if (ariaLabel !== undefined) {
    return { "aria-label": `${ariaLabel} ${qualifier}` };
  }

  return { "aria-label": qualifier };
}

function SliderImpl(
  {
    value,
    defaultValue,
    onValueChange,
    onValueChangeEnd,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    orientation = "horizontal",
    formatOptions,
    id,
    className,
    children,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    thumbLabels,
    ...props
  }: SliderProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { label, output } = collectCompoundSlotProps<SliderComposition>(
    children,
    slotSchema,
  );
  const horizontal = orientation === "horizontal";
  const generatedId = useId();
  const labelId = label != null ? `${generatedId}-label` : undefined;
  const multiThumb =
    (toArray(value) ?? toArray(defaultValue) ?? [0]).length > 1;

  const [values, setValues] = useControllableState<number[]>({
    value: toArray(value),
    defaultValue: toArray(defaultValue) ?? [min],
  });

  const emit = (next: number[]) =>
    multiThumb || Array.isArray(value) || Array.isArray(defaultValue)
      ? next
      : (next[0] ?? min);

  const handleChange = (
    index: number,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const raw = Number(event.target.value);
    // Thumbs may not cross: clamp against the neighbouring values.
    const lower = index > 0 ? (values[index - 1] ?? min) : min;
    const upper = index < values.length - 1 ? (values[index + 1] ?? max) : max;
    const nextValue = clamp(raw, lower, upper);
    if (nextValue === values[index]) {
      if (raw !== nextValue) event.target.value = String(nextValue);
      return;
    }
    const next = values.slice();
    next[index] = nextValue;
    setValues(next);
    onValueChange?.(emit(next));
  };

  const handleChangeEnd = () => {
    onValueChangeEnd?.(emit(values));
  };

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(
        typeof navigator !== "undefined" ? navigator.language : "en",
        formatOptions,
      ),
    [formatOptions],
  );

  const percents = values.map((current) =>
    max === min ? 0 : ((clamp(current, min, max) - min) / (max - min)) * 100,
  );
  const startPercent = values.length > 1 ? (percents[0] ?? 0) : 0;
  const endPercent = percents[percents.length - 1] ?? 0;
  const formattedValue = values.map((v) => formatter.format(v)).join(" – ");

  return (
    <div
      {...props}
      ref={ref}
      id={id}
      className={clsx(sliderClasses({ horizontal, disabled }), className)}
      data-orientation={orientation}
      data-disabled={disabled ? "true" : undefined}
    >
      {label != null || output != null ? (
        <div className={sliderHeaderClasses}>
          {label != null ? (
            <span
              {...omitCompoundSlotProps(label, ["children", "className"])}
              id={labelId}
              className={clsx(sliderLabelClasses, label.className)}
            >
              {label.children}
            </span>
          ) : (
            <span aria-hidden="true" />
          )}
          {output != null ? (
            <output
              {...omitCompoundSlotProps(output, ["children", "className"])}
              aria-live="off"
              className={clsx(sliderOutputClasses, output.className)}
            >
              {output.children ?? formattedValue}
            </output>
          ) : null}
        </div>
      ) : null}
      <div
        className={sliderTrackClasses(horizontal)}
        data-orientation={orientation}
      >
        <span
          aria-hidden="true"
          className={sliderRailClasses(horizontal)}
          data-orientation={orientation}
        />
        <span
          aria-hidden="true"
          className={sliderFillClasses(horizontal)}
          data-orientation={orientation}
          style={
            horizontal
              ? {
                  insetInlineStart: `${startPercent}%`,
                  inlineSize: `${endPercent - startPercent}%`,
                }
              : {
                  insetBlockEnd: `${startPercent}%`,
                  blockSize: `${endPercent - startPercent}%`,
                }
          }
        />
        {values.map((current, index) => {
          const thumbDescriptionId = `${generatedId}-thumb-${index}-desc`;
          const thumbName = resolveThumbName({
            index,
            count: values.length,
            ariaLabel,
            ariaLabelledBy,
            labelId,
            thumbLabels,
            thumbDescriptionId,
          });

          return (
            <Fragment key={index}>
              {thumbName.description != null ? (
                <span
                  id={thumbDescriptionId}
                  className="gs-slider-thumb-description"
                >
                  {thumbName.description}
                </span>
              ) : null}
              <input
                type="range"
                className={sliderInputClasses({
                  horizontal,
                  multiThumb: values.length > 1,
                  disabled,
                })}
                data-orientation={orientation}
                data-multiple={values.length > 1 ? "true" : undefined}
                min={min}
                max={max}
                step={step}
                value={current}
                disabled={disabled}
                aria-orientation={orientation}
                {...(thumbName["aria-label"] !== undefined
                  ? { "aria-label": thumbName["aria-label"] }
                  : {})}
                {...(thumbName["aria-labelledby"] !== undefined
                  ? { "aria-labelledby": thumbName["aria-labelledby"] }
                  : {})}
                aria-valuetext={formatter.format(current)}
                onChange={(event) => handleChange(index, event)}
                onPointerUp={handleChangeEnd}
                onKeyUp={handleChangeEnd}
              />
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

const SliderRoot = forwardRef(SliderImpl);
SliderRoot.displayName = "Slider";

const SliderLabel = createCompoundSlot<SliderLabelProps>("Slider.Label");
const SliderOutput = createCompoundSlot<SliderOutputProps>("Slider.Output");

export const Slider = Object.assign(SliderRoot, {
  Label: SliderLabel,
  Output: SliderOutput,
});
