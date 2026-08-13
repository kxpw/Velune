import type { ForwardedRef, MouseEvent, ReactNode } from "react";
import { Children, forwardRef, useId, useRef } from "react";
import { useControllableState } from "@velune/hooks";
import { clsx } from "clsx";
import { useComposedRefs } from "../shared/compose-refs";
import {
  createCompoundSlot,
  dispatchCompoundSlots,
} from "../shared/compound-slot";
import {
  dispatchNativeChangeWhenCommitted,
  useNativeFormReset,
} from "../shared/native-form-control";
import type {
  SwitchDescriptionProps,
  SwitchErrorMessageProps,
  SwitchProps,
} from "./Switch.types";
import {
  switchClasses,
  switchCopyClasses,
  switchDescriptionClasses,
  switchErrorClasses,
  switchLabelClasses,
  switchNativeClasses,
  switchSpinnerClasses,
  switchThumbClasses,
  switchTrackClasses,
} from "./Switch.classes";

function collectSwitchContent(children: ReactNode): {
  label: ReactNode;
  description?: SwitchDescriptionProps | undefined;
  errorMessage?: SwitchErrorMessageProps | undefined;
} {
  const label: ReactNode[] = [];
  let description: SwitchDescriptionProps | undefined;
  let errorMessage: SwitchErrorMessageProps | undefined;
  dispatchCompoundSlots(
    children,
    {
      "Switch.Description": (child) => {
        description = child.props as SwitchDescriptionProps;
      },
      "Switch.ErrorMessage": (child) => {
        errorMessage = child.props as SwitchErrorMessageProps;
      },
    },
    (child) => label.push(child),
  );
  return { label, description, errorMessage };
}

function SwitchImpl(
  {
    checked,
    defaultChecked = false,
    onValueChange,
    onClick,
    name,
    value = "on",
    required,
    form,
    size = "md",
    loading = false,
    invalid = false,
    disabled,
    className,
    children,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    ...props
  }: SwitchProps,
  ref: ForwardedRef<HTMLButtonElement>,
) {
  const {
    label: labelContent,
    description,
    errorMessage,
  } = collectSwitchContent(children);
  const generatedLabelId = useId();
  const generatedDescriptionId = useId();
  const generatedErrorId = useId();
  const isControlled = checked !== undefined;
  const [currentChecked, setCheckedState] = useControllableState({
    value: checked,
    defaultValue: defaultChecked,
  });
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const nativeInputRef = useRef<HTMLInputElement | null>(null);
  const initialCheckedRef = useRef(defaultChecked);
  const isDisabled = Boolean(disabled || loading);
  const hasNativeControl = Boolean(name || required);

  useNativeFormReset(nativeInputRef, {
    enabled: hasNativeControl && !isControlled,
    form,
    onReset: () => setCheckedState(initialCheckedRef.current),
  });

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) {
      return;
    }
    if (isDisabled) {
      return;
    }
    const nextChecked = !currentChecked;
    setCheckedState(nextChecked);
    onValueChange?.(nextChecked);
    dispatchNativeChangeWhenCommitted(
      nativeInputRef.current,
      (nativeInput) => nativeInput.checked === nextChecked,
    );
  };

  const hasCopy = Children.count(labelContent) > 0;
  const hasDescription =
    description?.children != null && description.children !== false;
  const hasError =
    errorMessage?.children != null && errorMessage.children !== false;
  const isInvalid = invalid || hasError;
  const labelId = hasCopy ? generatedLabelId : undefined;
  const descriptionId = hasDescription
    ? description.id || generatedDescriptionId
    : undefined;
  const errorId = hasError ? errorMessage.id || generatedErrorId : undefined;
  const describedBy = [ariaDescribedBy, errorId, descriptionId]
    .filter(Boolean)
    .join(" ");
  const resolvedLabelledBy =
    ariaLabelledBy ?? (ariaLabel === undefined ? labelId : undefined);

  const composedRef = useComposedRefs(buttonRef, ref);

  return (
    <>
      {hasNativeControl ? (
        <input
          ref={nativeInputRef}
          className={switchNativeClasses}
          type="checkbox"
          name={name}
          value={value}
          checked={currentChecked}
          required={required}
          disabled={isDisabled}
          form={form}
          tabIndex={-1}
          aria-hidden="true"
          readOnly
          onInvalid={() => buttonRef.current?.focus()}
        />
      ) : null}
      <button
        {...props}
        ref={composedRef}
        id={id}
        type="button"
        role="switch"
        aria-checked={currentChecked}
        aria-label={ariaLabel}
        aria-labelledby={resolvedLabelledBy}
        aria-describedby={describedBy || undefined}
        aria-busy={loading || undefined}
        aria-required={required || undefined}
        aria-invalid={isInvalid || undefined}
        disabled={isDisabled}
        className={clsx(
          switchClasses({ size, disabled: isDisabled, loading }),
          className,
        )}
        data-size={size}
        data-checked={currentChecked ? "true" : undefined}
        data-loading={loading ? "true" : undefined}
        data-disabled={isDisabled ? "true" : undefined}
        data-invalid={isInvalid ? "true" : undefined}
        onClick={handleClick}
      >
        <span
          className={switchTrackClasses({
            size,
            checked: currentChecked,
            disabled: isDisabled,
          })}
          data-size={size}
          data-checked={currentChecked ? "true" : undefined}
          data-disabled={isDisabled ? "true" : undefined}
          aria-hidden="true"
        >
          <span
            className={switchThumbClasses(currentChecked)}
            data-checked={currentChecked ? "true" : undefined}
          >
            {loading ? (
              <span
                className={switchSpinnerClasses(currentChecked)}
                data-checked={currentChecked ? "true" : undefined}
              />
            ) : null}
          </span>
        </span>
        {hasCopy || hasDescription || hasError ? (
          <span className={switchCopyClasses}>
            {hasCopy ? (
              <span id={labelId} className={switchLabelClasses(isDisabled)}>
                {labelContent}
              </span>
            ) : null}
            {hasError ? (
              <span
                {...errorMessage}
                id={errorId}
                role="alert"
                className={clsx(switchErrorClasses, errorMessage?.className)}
              >
                {errorMessage?.children}
              </span>
            ) : null}
            {hasDescription ? (
              <span
                {...description}
                id={descriptionId}
                className={clsx(
                  switchDescriptionClasses(isDisabled),
                  description?.className,
                )}
              >
                {description?.children}
              </span>
            ) : null}
          </span>
        ) : null}
      </button>
    </>
  );
}

const SwitchRoot = forwardRef(SwitchImpl);
SwitchRoot.displayName = "Switch";

const SwitchDescription =
  createCompoundSlot<SwitchDescriptionProps>("Switch.Description");
const SwitchErrorMessage = createCompoundSlot<SwitchErrorMessageProps>(
  "Switch.ErrorMessage",
);

export const Switch = Object.assign(SwitchRoot, {
  Description: SwitchDescription,
  ErrorMessage: SwitchErrorMessage,
});
