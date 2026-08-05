import type {
  ChangeEvent,
  FormEvent,
  ForwardedRef,
  ReactElement,
  ReactNode,
} from "react";
import {
  Children,
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { clsx } from "clsx";
import { getValueByName, setValueByName, type FormValues } from "./form-utils";
import type {
  FieldMeta,
  FormContextValue,
  FormErrors,
  FormItemProps,
  FormProps,
  FormRule,
} from "./Form.types";
import { runStandardSchema } from "./standard-schema";
import { runRules, validateFields } from "./validate";
import {
  formClasses,
  formControlClasses,
  formErrorClasses,
  formItemClasses,
} from "./Form.classes";

const FormContext = createContext<FormContextValue | null>(null);
const EMPTY_RULES: FormRule[] = [];

function useFormContext(component: string): FormContextValue {
  const ctx = useContext(FormContext);
  if (!ctx) {
    throw new Error(`${component} must be used within <Form>`);
  }
  return ctx;
}

function FormImpl(
  {
    initialValues = {},
    values: valuesProp,
    schema,
    onValueChange,
    onSubmit,
    onSubmitFailed,
    onReset,
    validateOnChange = true,
    className,
    children,
    ...props
  }: FormProps,
  ref: ForwardedRef<HTMLFormElement>,
) {
  const isControlled = valuesProp !== undefined;
  const [innerValues, setInnerValues] = useState<FormValues>(initialValues);
  const values = isControlled ? (valuesProp as FormValues) : innerValues;
  const valuesRef = useRef(values);
  valuesRef.current = values;
  const initialValuesRef = useRef(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [metas, setMetas] = useState<Record<string, FieldMeta | undefined>>({});
  const rulesRef = useRef(new Map<string, FormRule[]>());
  const validationRunsRef = useRef(new Map<string, number>());
  const submitRunRef = useRef(0);
  const mountedRef = useRef(true);
  const schemaRef = useRef(schema);
  schemaRef.current = schema;
  const formId = useId();

  useEffect(() => {
    const validationRuns = validationRunsRef.current;
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      submitRunRef.current += 1;
      validationRuns.clear();
    };
  }, []);

  const registerField = useCallback((name: string, rules: FormRule[]) => {
    rulesRef.current.set(name, rules);
  }, []);

  const unregisterField = useCallback((name: string) => {
    rulesRef.current.delete(name);
    validationRunsRef.current.delete(name);
    if (!mountedRef.current) {
      return;
    }
    setErrors((prev) => {
      if (!(name in prev)) {
        return prev;
      }
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const setFieldValue = useCallback(
    (name: string, value: unknown) => {
      const next = setValueByName(valuesRef.current, name, value);
      if (!isControlled) {
        valuesRef.current = next;
        setInnerValues((prev) => setValueByName(prev, name, value));
      }
      onValueChange?.({ [name]: value }, next);
      return next;
    },
    [isControlled, onValueChange],
  );

  const setFieldTouched = useCallback((name: string, touched = true) => {
    setMetas((prev) => ({
      ...prev,
      [name]: {
        error: prev[name]?.error,
        validating: prev[name]?.validating ?? false,
        touched,
      },
    }));
  }, []);

  const validateField = useCallback(
    async (name: string, nextValues?: FormValues) => {
      // `nextValues` lets change handlers validate the value they just
      // committed instead of the not-yet-rendered state snapshot.
      const current = nextValues ?? values;
      const run = (validationRunsRef.current.get(name) ?? 0) + 1;
      validationRunsRef.current.set(name, run);
      setMetas((prev) => ({
        ...prev,
        [name]: {
          error: prev[name]?.error,
          touched: prev[name]?.touched ?? false,
          validating: true,
        },
      }));
      let error = await runRules(
        getValueByName(current, name),
        current,
        rulesRef.current.get(name) ?? [],
      );
      if (error === undefined && schemaRef.current) {
        const result = await runStandardSchema(schemaRef.current, current);
        if (!result.success) {
          error = result.errors[name];
        }
      }
      if (!mountedRef.current || validationRunsRef.current.get(name) !== run) {
        return error;
      }
      setErrors((prev) => ({ ...prev, [name]: error }));
      setMetas((prev) => ({
        ...prev,
        [name]: {
          error,
          touched: prev[name]?.touched ?? true,
          validating: false,
        },
      }));
      return error;
    },
    [values],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitRunRef.current += 1;
    const submitRun = submitRunRef.current;
    rulesRef.current.forEach((_, name) => {
      validationRunsRef.current.set(
        name,
        (validationRunsRef.current.get(name) ?? 0) + 1,
      );
    });
    const nextErrors = await validateFields(values, rulesRef.current);
    let submitValues = values;
    if (schemaRef.current) {
      const result = await runStandardSchema(schemaRef.current, values);
      if (result.success) {
        submitValues = result.value as FormValues;
      } else {
        for (const [name, message] of Object.entries(result.errors)) {
          // Field rules take precedence over schema issues on the same path.
          if (nextErrors[name] === undefined) {
            nextErrors[name] = message;
          }
        }
      }
    }
    if (!mountedRef.current || submitRunRef.current !== submitRun) {
      return;
    }
    setErrors(nextErrors);
    setMetas((prev) => {
      const next = { ...prev };
      Object.keys(nextErrors).forEach((name) => {
        next[name] = {
          error: nextErrors[name],
          touched: true,
          validating: false,
        };
      });
      return next;
    });

    const failed = Object.values(nextErrors).some(Boolean);
    if (failed) {
      onSubmitFailed?.(nextErrors, values);
      const first = Object.entries(nextErrors).find(([, error]) =>
        Boolean(error),
      );
      if (first) {
        const field = document.getElementById(`${formId}-${first[0]}`);
        field?.focus?.();
      }
      return;
    }

    await onSubmit?.(submitValues);
  };

  const handleReset = (event: FormEvent<HTMLFormElement>) => {
    onReset?.(event);
    if (event.defaultPrevented) {
      return;
    }

    submitRunRef.current += 1;
    validationRunsRef.current.clear();
    setErrors({});
    setMetas({});
    if (!isControlled) {
      valuesRef.current = initialValuesRef.current;
      setInnerValues(initialValuesRef.current);
    }
  };

  const ctx = useMemo<FormContextValue>(
    () => ({
      values,
      errors,
      metas,
      setFieldValue,
      setFieldTouched,
      validateField,
      registerField,
      unregisterField,
      getFieldValue: (name) => getValueByName(values, name),
      validateOnChange,
      formId,
    }),
    [
      errors,
      formId,
      metas,
      registerField,
      setFieldTouched,
      setFieldValue,
      unregisterField,
      validateField,
      validateOnChange,
      values,
    ],
  );

  return (
    <FormContext.Provider value={ctx}>
      <form
        ref={ref}
        className={clsx(formClasses(), className)}
        noValidate
        onSubmit={handleSubmit}
        onReset={handleReset}
        {...props}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}

const FormRoot = forwardRef(FormImpl);
FormRoot.displayName = "Form";

function FormItemImpl(
  {
    name,
    rules = EMPTY_RULES,
    required,
    noStyle = false,
    className,
    children,
    ...props
  }: FormItemProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    values,
    errors,
    metas,
    setFieldValue,
    setFieldTouched,
    validateField,
    registerField,
    unregisterField,
    validateOnChange,
    formId,
  } = useFormContext("Form.Item");

  const mergedRules = useMemo(() => {
    if (required && !rules.some((rule) => rule.required)) {
      return [{ required: true }, ...rules];
    }
    return rules;
  }, [required, rules]);

  // Registration must survive re-renders: inline `rules` arrays change
  // identity every render, so unregistering in the same effect would wipe
  // the field's error state right after it is set.
  useEffect(() => {
    registerField(name, mergedRules);
  }, [mergedRules, name, registerField]);

  useEffect(() => {
    return () => unregisterField(name);
  }, [name, unregisterField]);

  const value = getValueByName(values, name);
  const committedValueRef = useRef(value);
  committedValueRef.current = value;
  const error = errors[name];
  const meta = metas[name];
  const fieldId = `${formId}-${name}`;
  const errorId = `${fieldId}-error`;
  const isRequired =
    required || mergedRules.some((rule) => Boolean(rule.required));

  const control = (() => {
    const child = Children.only(children);
    if (!isValidElement(child)) {
      return children;
    }

    const childProps = child.props as {
      value?: unknown;
      defaultValue?: unknown;
      onChange?: (event: unknown) => void;
      onValueChange?: (...args: unknown[]) => void;
      onBlur?: (event: unknown) => void;
      id?: string;
      name?: string;
      invalid?: boolean;
      errorMessage?: ReactNode;
      "aria-invalid"?: boolean;
      "aria-describedby"?: string;
      checked?: boolean;
    };

    const describedBy = [childProps["aria-describedby"], error ? errorId : null]
      .filter(Boolean)
      .join(" ");

    const commitValue = (nextValue: unknown) => {
      if (Object.is(committedValueRef.current, nextValue)) {
        return;
      }
      committedValueRef.current = nextValue;
      const nextValues = setFieldValue(name, nextValue);
      if (validateOnChange && meta?.touched) {
        void validateField(name, nextValues);
      }
    };

    const handleChange = (event: unknown) => {
      childProps.onChange?.(event);
      let nextValue: unknown = event;
      if (event != null && typeof event === "object" && "target" in event) {
        const target = (event as ChangeEvent<HTMLInputElement>).target;
        if (target.type === "checkbox" || target.type === "radio") {
          nextValue = target.checked;
        } else {
          nextValue = target.value;
        }
      }
      commitValue(nextValue);
    };

    const handleValueChange = (...args: unknown[]) => {
      childProps.onValueChange?.(...args);
      commitValue(args[0]);
    };

    const handleBlur = (event: unknown) => {
      childProps.onBlur?.(event);
      setFieldTouched(name, true);
      void validateField(name);
    };

    const injected: Record<string, unknown> = {
      id: childProps.id ?? fieldId,
      name: childProps.name ?? name,
      onChange: handleChange,
      onBlur: handleBlur,
      "aria-invalid": Boolean(error) || undefined,
      "aria-describedby": describedBy || undefined,
      required: isRequired || undefined,
    };

    // `invalid` / `onValueChange` are library props; native DOM elements only
    // get aria-invalid and the event-based onChange path.
    if (typeof child.type !== "string") {
      injected.invalid = Boolean(error) || childProps.invalid;
      injected.onValueChange = handleValueChange;
    }

    // Boolean values bind to checked (Switch / checkbox); otherwise value.
    if (typeof value === "boolean" || childProps.checked !== undefined) {
      injected.checked = Boolean(value);
    } else {
      injected.value = value ?? "";
    }

    return cloneElement(child as ReactElement, injected);
  })();

  if (noStyle) {
    return <>{control}</>;
  }

  return (
    <div
      ref={ref}
      {...props}
      className={clsx(formItemClasses(), className)}
      data-invalid={error ? "true" : undefined}
      data-required={isRequired ? "true" : undefined}
    >
      <div className={formControlClasses}>{control}</div>
      {error ? (
        <div id={errorId} className={formErrorClasses} role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
}

const FormItem = forwardRef(FormItemImpl);
FormItem.displayName = "Form.Item";

export const Form = Object.assign(FormRoot, {
  Item: FormItem,
});
