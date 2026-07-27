import type {
  ForwardedRef,
  KeyboardEvent as ReactKeyboardEvent,
  ReactNode,
} from "react";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { clsx } from "clsx";
import { useControllableState } from "@velune/hooks";
import { useComposedRefs } from "../shared/compose-refs";
import {
  getLinearNavigationIndex,
  resolveLinearNavigation,
} from "../shared/keyboard-navigation";
import { useDirection } from "../shared/use-direction";
import type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionMultipleProps,
  AccordionProps,
  AccordionSingleProps,
  AccordionTriggerProps,
  AccordionType,
  AccordionValue,
  AccordionVariant,
  AccordionOrientation,
} from "./Accordion.types";
import {
  collapseClasses,
  collapseContentClasses,
  collapseContentInnerClasses,
  collapseIconClasses,
  collapseItemClasses,
  collapseTriggerClasses,
  collapseTriggerLabelClasses,
} from "./Accordion.classes";

type RootContextValue = {
  type: AccordionType;
  openValues: AccordionValue[];
  toggle: (value: AccordionValue) => void;
  collapsible: boolean;
  baseId: string;
  registerTrigger: (
    value: AccordionValue,
    node: HTMLButtonElement | null,
  ) => void;
  getOrderedTriggers: () => HTMLButtonElement[];
  disabled: boolean;
  variant: AccordionVariant;
  orientation: AccordionOrientation;
};

type ItemContextValue = {
  value: AccordionValue;
  open: boolean;
  disabled: boolean;
  triggerId: string;
  contentId: string;
};

const RootContext = createContext<RootContextValue | null>(null);
const ItemContext = createContext<ItemContextValue | null>(null);

function useRoot(component: string): RootContextValue {
  const ctx = useContext(RootContext);
  if (!ctx) {
    throw new Error(`${component} must be used within <Accordion>`);
  }
  return ctx;
}

function useItem(component: string): ItemContextValue {
  const ctx = useContext(ItemContext);
  if (!ctx) {
    throw new Error(`${component} must be used within <Accordion.Item>`);
  }
  return ctx;
}

type AccordionChangeHandler =
  | AccordionSingleProps["onValueChange"]
  | AccordionMultipleProps["onValueChange"];

type AccordionStrategy = {
  normalize: (
    source: AccordionValue | AccordionValue[] | undefined,
  ) => AccordionValue[];
  toggle: (
    current: AccordionValue[],
    value: AccordionValue,
    collapsible: boolean,
  ) => AccordionValue[];
  notify: (handler: AccordionChangeHandler, values: AccordionValue[]) => void;
};

const collapseStrategies: Record<AccordionType, AccordionStrategy> = {
  single: {
    normalize: (source) => {
      if (source == null) return [];
      return Array.isArray(source) ? source.slice(0, 1) : [source];
    },
    toggle: (current, value, collapsible) =>
      current.includes(value) ? (collapsible ? [] : current) : [value],
    notify: (handler, values) =>
      (handler as AccordionSingleProps["onValueChange"])?.(values[0] ?? ""),
  },
  multiple: {
    normalize: (source) => {
      if (source == null) return [];
      return Array.isArray(source) ? source : [source];
    },
    toggle: (current, value) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    notify: (handler, values) =>
      (handler as AccordionMultipleProps["onValueChange"])?.(values),
  },
};

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={collapseIconClasses(open)}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccordionImpl(
  {
    type = "single",
    variant = "filled",
    value,
    defaultValue,
    onValueChange,
    collapsible = true,
    orientation = "vertical",
    dir: dirProp,
    disabled = false,
    className,
    children,
    onKeyDown,
    ...props
  }: AccordionProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const [dir, dirRef] = useDirection(dirProp);
  const rootRef = useComposedRefs(ref, dirRef);
  const strategy = collapseStrategies[type];
  const [storedValues, setOpenValues] = useControllableState<AccordionValue[]>({
    value: value !== undefined ? strategy.normalize(value) : undefined,
    defaultValue: strategy.normalize(defaultValue),
  });
  // Re-normalize at read time so a `type` change reshapes carried-over state.
  const openValues = strategy.normalize(storedValues);
  const baseId = useId();
  const triggersRef = useRef(new Map<AccordionValue, HTMLButtonElement>());

  const registerTrigger = useCallback(
    (triggerValue: AccordionValue, node: HTMLButtonElement | null) => {
      if (node) {
        triggersRef.current.set(triggerValue, node);
      } else {
        triggersRef.current.delete(triggerValue);
      }
    },
    [],
  );

  const getOrderedTriggers = useCallback(
    () =>
      Array.from(triggersRef.current.values())
        .filter((node) => !node.disabled)
        .sort((a, b) => {
          if (a === b) {
            return 0;
          }
          return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
            ? -1
            : 1;
        }),
    [],
  );

  const emit = useCallback(
    (next: AccordionValue[]) => {
      setOpenValues(next);
      strategy.notify(onValueChange, next);
    },
    [onValueChange, setOpenValues, strategy],
  );

  const toggle = useCallback(
    (itemValue: AccordionValue) => {
      emit(strategy.toggle(openValues, itemValue, collapsible));
    },
    [collapsible, emit, openValues, strategy],
  );

  const ctx = useMemo(
    () => ({
      type,
      openValues,
      toggle,
      collapsible,
      baseId,
      registerTrigger,
      getOrderedTriggers,
      disabled,
      variant,
      orientation,
    }),
    [
      baseId,
      collapsible,
      getOrderedTriggers,
      disabled,
      orientation,
      openValues,
      registerTrigger,
      toggle,
      type,
      variant,
    ],
  );

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || disabled) {
      return;
    }
    const intent = resolveLinearNavigation(event.key, orientation, dir);
    if (!intent) return;
    const triggers = getOrderedTriggers();
    const currentIndex = triggers.findIndex(
      (trigger) => trigger === event.target,
    );
    if (currentIndex < 0) {
      return;
    }
    const nextIndex = getLinearNavigationIndex(
      currentIndex,
      triggers.length,
      intent,
    );
    if (nextIndex === null) return;
    event.preventDefault();
    triggers[nextIndex]?.focus();
  };

  return (
    <RootContext.Provider value={ctx}>
      <div
        {...props}
        ref={rootRef}
        className={clsx(collapseClasses(orientation), className)}
        data-type={type}
        data-variant={variant}
        data-orientation={orientation}
        data-disabled={disabled ? "true" : undefined}
        dir={dirProp}
        onKeyDown={handleKeyDown}
      >
        {children}
      </div>
    </RootContext.Provider>
  );
}

const AccordionRoot = forwardRef(AccordionImpl);
AccordionRoot.displayName = "Accordion";

function AccordionItemImpl(
  {
    value,
    disabled = false,
    className,
    children,
    ...props
  }: AccordionItemProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    openValues,
    baseId,
    disabled: rootDisabled,
    variant,
    orientation,
  } = useRoot("Accordion.Item");
  const resolvedDisabled = disabled || rootDisabled;
  const open = openValues.includes(value);
  const itemCtx = useMemo(
    () => ({
      value,
      open,
      disabled: resolvedDisabled,
      triggerId: `${baseId}-trigger-${encodeURIComponent(value)}`,
      contentId: `${baseId}-content-${encodeURIComponent(value)}`,
    }),
    [baseId, open, resolvedDisabled, value],
  );

  return (
    <ItemContext.Provider value={itemCtx}>
      <div
        {...props}
        ref={ref}
        className={clsx(
          collapseItemClasses({
            variant,
            orientation,
            disabled: resolvedDisabled,
          }),
          className,
        )}
        data-state={open ? "open" : "closed"}
        data-disabled={resolvedDisabled ? "true" : undefined}
      >
        {children}
      </div>
    </ItemContext.Provider>
  );
}

const AccordionItem = forwardRef(AccordionItemImpl);
AccordionItem.displayName = "Accordion.Item";

function AccordionTriggerImpl(
  { className, children, onClick, ...props }: AccordionTriggerProps,
  ref: ForwardedRef<HTMLButtonElement>,
) {
  const { toggle, registerTrigger, variant } = useRoot("Accordion.Trigger");
  const { value, open, disabled, triggerId, contentId } =
    useItem("Accordion.Trigger");

  const setRefs = useCallback(
    (node: HTMLButtonElement | null) => {
      registerTrigger(value, node);
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref, registerTrigger, value],
  );

  return (
    <button
      {...props}
      ref={setRefs}
      id={triggerId}
      type="button"
      className={clsx(collapseTriggerClasses(variant), className)}
      aria-expanded={open}
      aria-controls={contentId}
      data-state={open ? "open" : "closed"}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || disabled) {
          return;
        }
        toggle(value);
      }}
    >
      <span className={collapseTriggerLabelClasses}>{children}</span>
      <Chevron open={open} />
    </button>
  );
}

const AccordionTrigger = forwardRef(AccordionTriggerImpl);
AccordionTrigger.displayName = "Accordion.Trigger";

function AccordionContentImpl(
  { className, children, forceMount = false, ...props }: AccordionContentProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { open, triggerId, contentId } = useItem("Accordion.Content");
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const [hasOpened, setHasOpened] = useState(open);

  useEffect(() => {
    if (open) {
      setHasOpened(true);
    }
  }, [open]);

  // Once mounted, content stays present for the CSS grid animation.
  // `aria-hidden` alone leaves collapsed children keyboard-focusable, so mark
  // the subtree inert while closed (attribute form works in React 18 and 19).
  useEffect(() => {
    const node = nodeRef.current;
    if (!node) {
      return;
    }
    if (open) {
      node.removeAttribute("inert");
    } else {
      node.setAttribute("inert", "");
    }
  }, [open]);

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      nodeRef.current = node;
      if (node?.dataset.state === "closed") node.setAttribute("inert", "");
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  if (!forceMount && !open && !hasOpened) {
    return null;
  }

  return (
    <div
      {...props}
      ref={setRefs}
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      className={clsx(collapseContentClasses(open), className)}
      data-state={open ? "open" : "closed"}
      aria-hidden={!open || undefined}
    >
      <div className={collapseContentInnerClasses(open)}>
        {children as ReactNode}
      </div>
    </div>
  );
}

const AccordionContent = forwardRef(AccordionContentImpl);
AccordionContent.displayName = "Accordion.Content";

export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});
