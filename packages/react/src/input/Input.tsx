import type {
  ChangeEvent,
  ForwardedRef,
  MouseEvent as ReactMouseEvent,
  ReactNode,
} from "react";
import { forwardRef, useCallback, useId, useRef, useState } from "react";
import { clsx } from "clsx";
import { useControllableState } from "@velune/hooks";
import {
  iconToggleLayerClasses,
  iconToggleStateClasses,
} from "../shared/icon-toggle-classes";
import {
  createCompoundSlot,
  dispatchCompoundSlots,
} from "../shared/compound-slot";
import {
  inputFieldClasses,
  inputLabelSizeClasses,
} from "../shared/input-classes";
import { FieldChrome, getFieldDescribedBy } from "../shared/field-chrome";
import { useNativeFormReset } from "../shared/native-form-control";
import {
  inputActionClasses,
  inputActionIconClasses,
  inputActionIconStackClasses,
  inputActionsClasses,
  inputAffixClasses,
  inputClearActionClasses,
  inputControlClasses,
  inputDisabledTextClasses,
  inputFieldFullWidthClasses,
  inputShellClasses,
  inputShellTrailingActionsClasses,
} from "./Input.classes";
import type {
  InputDescriptionProps,
  InputErrorMessageProps,
  InputLabelProps,
  InputPrefixProps,
  InputProps,
  InputSuffixProps,
} from "./Input.types";

type InputComposition = {
  label?: InputLabelProps;
  prefix?: InputPrefixProps;
  suffix?: InputSuffixProps;
  description?: InputDescriptionProps;
  errorMessage?: InputErrorMessageProps;
};

function collectInputComposition(children: ReactNode): InputComposition {
  const composition: InputComposition = {};

  dispatchCompoundSlots(children, {
    "Input.Label": (child) => {
      composition.label = child.props as InputLabelProps;
    },
    "Input.Prefix": (child) => {
      composition.prefix = child.props as InputPrefixProps;
    },
    "Input.Suffix": (child) => {
      composition.suffix = child.props as InputSuffixProps;
    },
    "Input.Description": (child) => {
      composition.description = child.props as InputDescriptionProps;
    },
    "Input.ErrorMessage": (child) => {
      composition.errorMessage = child.props as InputErrorMessageProps;
    },
  });

  return composition;
}

function CloseIcon() {
  return (
    <svg
      className={inputActionIconClasses}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7 7L17 17M17 7L7 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EyeIcon({ className }: { className?: string | undefined }) {
  return (
    <svg
      className={clsx(inputActionIconClasses, className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EyeOffIcon({ className }: { className?: string | undefined }) {
  return (
    <svg
      className={clsx(inputActionIconClasses, className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 4L20 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10.1 10.2A3 3 0 0 0 12 15a3 3 0 0 0 2.2-.9M7.2 7.4C5.1 8.6 3.5 10.4 2.5 12c0 0 3.5 5.5 9.5 5.5 1.4 0 2.7-.3 3.8-.7M14 6.8C13.4 6.6 12.7 6.5 12 6.5 6 6.5 2.5 12 2.5 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function wrapAffix(
  slot: InputPrefixProps | InputSuffixProps | undefined,
  side: "start" | "end",
) {
  if (slot == null || slot.children == null || slot.children === false) {
    return null;
  }
  const { className, children, ...props } = slot;
  return (
    <span
      {...props}
      className={clsx(inputAffixClasses, className)}
      data-side={side}
    >
      {children}
    </span>
  );
}

function InputImpl(
  {
    children,
    className,
    style,
    id,
    type = "text",
    size = "md",
    clearable = false,
    clearLabel = "Clear input",
    showPasswordLabel = "Show password",
    hidePasswordLabel = "Hide password",
    invalid = false,
    fullWidth = false,
    disabled,
    readOnly,
    required,
    value,
    defaultValue,
    onChange,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
    ...props
  }: InputProps & { onValueChange?: unknown },
  ref: ForwardedRef<HTMLInputElement>,
) {
  const inputDomProps = { ...props };
  delete inputDomProps.onValueChange;
  const { label, prefix, suffix, description, errorMessage } =
    collectInputComposition(children);
  const generatedId = useId();
  const {
    controlId: inputId,
    labelId,
    descriptionId,
    errorId,
    describedBy,
  } = getFieldDescribedBy({
    id: id ?? generatedId,
    reactId: generatedId,
    ariaDescribedBy,
    hasDescription: Boolean(description?.children),
    hasError: Boolean(errorMessage?.children),
  });

  const isControlled = value !== undefined;
  const initialValueRef = useRef(
    defaultValue == null ? "" : String(defaultValue),
  );
  const [currentValue, setCurrentValue] = useControllableState({
    value: isControlled ? String(value ?? "") : undefined,
    defaultValue: initialValueRef.current,
  });
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const setRefs = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const isPassword = type === "password";
  const inputType = isPassword && passwordVisible ? "text" : type;
  const isInvalid =
    invalid ||
    ariaInvalid === true ||
    ariaInvalid === "true" ||
    Boolean(errorMessage?.children);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCurrentValue(event.currentTarget.value);
    onChange?.(event);
  };

  useNativeFormReset(inputRef, {
    enabled: !isControlled,
    form: inputDomProps.form,
    onReset: () => setCurrentValue(initialValueRef.current),
  });

  const clearInput = (input: HTMLInputElement) => {
    Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(input) as object,
      "value",
    )!.set!.call(input, "");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };

  const canClear =
    clearable && currentValue.length > 0 && !disabled && !readOnly;
  const hasTrailingActions = canClear || isPassword;

  const preventBlur = (event: ReactMouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const hasFieldChrome =
    label?.children != null ||
    description?.children != null ||
    errorMessage?.children != null ||
    fullWidth;

  const shell = (
    <span
      className={clsx(
        inputShellClasses({
          size,
          invalid: isInvalid,
          disabled: Boolean(disabled),
          readOnly: Boolean(readOnly),
          fullWidth: Boolean(fullWidth),
        }),
        hasTrailingActions && inputShellTrailingActionsClasses,
        !hasFieldChrome && className,
      )}
      style={!hasFieldChrome ? style : undefined}
      data-size={size}
      data-invalid={isInvalid ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-readonly={readOnly ? "true" : undefined}
      data-full-width={fullWidth && !hasFieldChrome ? "true" : undefined}
      data-has-prefix={prefix?.children != null ? "true" : undefined}
      data-has-suffix={suffix?.children != null ? "true" : undefined}
      data-has-actions={hasTrailingActions ? "true" : undefined}
    >
      {wrapAffix(prefix, "start")}
      <input
        ref={setRefs}
        id={inputId}
        type={inputType}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        value={currentValue}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy || undefined}
        className={inputControlClasses}
        onChange={handleChange}
        {...inputDomProps}
      />
      {hasTrailingActions ? (
        <span className={inputActionsClasses}>
          {canClear ? (
            <button
              type="button"
              className={inputClearActionClasses()}
              data-action="clear"
              aria-label={clearLabel}
              disabled={disabled}
              onMouseDown={preventBlur}
              onClick={(event) =>
                clearInput(
                  event.currentTarget.parentElement!
                    .previousElementSibling as HTMLInputElement,
                )
              }
            >
              <CloseIcon />
            </button>
          ) : null}
          {isPassword ? (
            <button
              type="button"
              className={inputActionClasses}
              data-action="password"
              data-visible={passwordVisible ? "true" : "false"}
              aria-label={
                passwordVisible ? hidePasswordLabel : showPasswordLabel
              }
              aria-pressed={passwordVisible}
              disabled={disabled}
              onMouseDown={preventBlur}
              onClick={() => setPasswordVisible((next) => !next)}
            >
              <span className={inputActionIconStackClasses} aria-hidden="true">
                <EyeIcon
                  className={clsx(
                    iconToggleLayerClasses,
                    iconToggleStateClasses(!passwordVisible),
                  )}
                />
                <EyeOffIcon
                  className={clsx(
                    iconToggleLayerClasses,
                    iconToggleStateClasses(passwordVisible),
                  )}
                />
              </span>
            </button>
          ) : null}
        </span>
      ) : null}
      {wrapAffix(suffix, "end")}
    </span>
  );

  if (!hasFieldChrome) {
    return shell;
  }

  return (
    <FieldChrome
      className={className}
      style={style}
      fieldClassName={inputFieldClasses}
      fullWidth={fullWidth}
      fullWidthClassName={inputFieldFullWidthClasses}
      size={size}
      disabled={Boolean(disabled)}
      invalid={isInvalid}
      label={
        label
          ? {
              ...label,
              id: labelId,
              htmlFor: inputId,
              required,
              sizeClassName: inputLabelSizeClasses[size],
              disabledClassName: inputDisabledTextClasses,
            }
          : undefined
      }
      description={
        description
          ? {
              ...description,
              id: descriptionId,
              disabledClassName: inputDisabledTextClasses,
            }
          : undefined
      }
      errorMessage={
        errorMessage
          ? {
              ...errorMessage,
              id: errorId,
            }
          : undefined
      }
    >
      {shell}
    </FieldChrome>
  );
}

const InputRoot = forwardRef(InputImpl);
InputRoot.displayName = "Input";

const InputLabel = createCompoundSlot<InputLabelProps>("Input.Label");
const InputPrefix = createCompoundSlot<InputPrefixProps>("Input.Prefix");
const InputSuffix = createCompoundSlot<InputSuffixProps>("Input.Suffix");
const InputDescription =
  createCompoundSlot<InputDescriptionProps>("Input.Description");
const InputErrorMessage =
  createCompoundSlot<InputErrorMessageProps>("Input.ErrorMessage");

export const Input = Object.assign(InputRoot, {
  Label: InputLabel,
  Prefix: InputPrefix,
  Suffix: InputSuffix,
  Description: InputDescription,
  ErrorMessage: InputErrorMessage,
});
