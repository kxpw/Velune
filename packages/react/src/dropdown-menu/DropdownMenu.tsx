import type {
  FocusEvent,
  ForwardedRef,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactElement,
} from "react";
import { forwardRef, lazy, Suspense, useId, useRef, useState } from "react";
import { useControllableState } from "@velune/hooks";
import { clsx } from "clsx";
import { Popover } from "../popover";
import {
  collectCompoundSlotProps,
  createCompoundSlot,
} from "../shared/compound-slot";
import { isDev } from "../shared/is-dev";
import { Slot } from "../shared/slot";
import {
  dropdownClasses,
  dropdownTriggerClasses,
} from "./DropdownMenu.classes";
import type {
  DropdownMenuItemDescriptionProps,
  DropdownMenuItemLeadingProps,
  DropdownMenuItemProps,
  DropdownMenuItemTrailingProps,
  DropdownMenuContentProps,
  DropdownMenuProps,
  DropdownMenuSectionProps,
  DropdownMenuSectionTitleProps,
  DropdownMenuSeparatorProps,
  DropdownMenuTriggerProps,
} from "./DropdownMenu.types";

type DropdownMenuComposition = {
  trigger?: DropdownMenuTriggerProps;
  menu?: DropdownMenuContentProps;
};

const rootSlotSchema = {
  "DropdownMenu.Trigger": "trigger",
  "DropdownMenu.Content": "menu",
} as const satisfies Readonly<Record<string, keyof DropdownMenuComposition>>;

const nativeDisabledElements = new Set([
  "button",
  "input",
  "select",
  "textarea",
]);

function supportsDisabledProp(element: ReactElement): boolean {
  if (typeof element.type === "string") {
    return nativeDisabledElements.has(element.type);
  }
  const type = element.type as { displayName?: string };
  return (
    type.displayName === "Button" ||
    Object.prototype.hasOwnProperty.call(element.props, "disabled")
  );
}

const loadDropdownMenuPanel = () => import("./DropdownMenuPanel");
const DropdownMenuPanel = lazy(loadDropdownMenuPanel);

function DropdownMenuImpl(
  {
    children,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    placement = "bottom-start",
    offset = 6,
    disabled = false,
    portal = true,
    fullWidth = false,
    className,
    ...props
  }: DropdownMenuProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { trigger, menu } = collectCompoundSlotProps<DropdownMenuComposition>(
    children,
    rootSlotSchema,
  );
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const [focusStrategy, setFocusStrategy] = useState<"first" | "last">("first");
  const skipRestoreFocusOnCloseRef = useRef(false);
  const generatedTriggerId = useId();
  const selectionMode = menu?.selectionMode ?? "none";
  const closeOnSelect = menu?.closeOnSelect ?? selectionMode !== "multiple";
  const triggerElement = trigger?.children;
  if (!triggerElement || !menu) {
    if (isDev) {
      console.warn(
        "[velune] DropdownMenu: both DropdownMenu.Trigger (with a single " +
          "element child) and DropdownMenu.Content are required; nothing " +
          "was rendered.",
      );
    }
    return null;
  }
  const triggerProps = triggerElement.props as {
    id?: string;
    disabled?: boolean;
    tabIndex?: number;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
    onFocus?: (event: FocusEvent<HTMLElement>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
    onPointerEnter?: (event: PointerEvent<HTMLElement>) => void;
    "aria-disabled"?: boolean | "true" | "false";
    "data-disabled"?: string;
  };
  const triggerId = triggerProps.id ?? `${generatedTriggerId}-trigger`;
  const triggerDisabled = Boolean(
    disabled ||
    triggerProps.disabled ||
    triggerProps["aria-disabled"] === true ||
    triggerProps["aria-disabled"] === "true",
  );
  const triggerSupportsDisabled = supportsDisabledProp(triggerElement);

  const {
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    style: menuStyle,
  } = menu;
  const menuLabelledBy =
    ariaLabelledBy ?? (ariaLabel === undefined ? triggerId : undefined);

  const closeMenu = (options?: { restoreFocus?: boolean }) => {
    if (options?.restoreFocus === false) {
      skipRestoreFocusOnCloseRef.current = true;
    }
    setOpen(false);
  };

  return (
    <Popover
      {...props}
      ref={ref}
      open={open}
      onOpenChange={setOpen}
      placement={placement}
      offset={offset}
      disabled={triggerDisabled}
      portal={portal}
      className={clsx(dropdownClasses({ fullWidth }), className)}
      onCloseAutoFocus={(event) => {
        if (!skipRestoreFocusOnCloseRef.current) {
          return;
        }
        skipRestoreFocusOnCloseRef.current = false;
        event.preventDefault();
      }}
    >
      <Popover.Trigger
        className={clsx(
          dropdownTriggerClasses({
            fullWidth,
            disabled: triggerDisabled,
          }),
          trigger.className,
        )}
        {...(trigger.style !== undefined ? { style: trigger.style } : {})}
      >
        <Slot
          id={triggerId}
          {...(triggerSupportsDisabled ? { disabled: triggerDisabled } : {})}
          {...(triggerDisabled && !triggerSupportsDisabled
            ? { tabIndex: -1 }
            : {})}
          aria-haspopup="menu"
          {...(triggerDisabled ? { "aria-disabled": true } : {})}
          {...(triggerDisabled ? { "data-disabled": "" } : {})}
          // Capture-phase guards keep a disabled trigger inert even when the
          // child element cannot take a native `disabled` attribute.
          onClickCapture={(event: MouseEvent<HTMLElement>) => {
            if (triggerDisabled) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
          onKeyDownCapture={(event: KeyboardEvent<HTMLElement>) => {
            if (triggerDisabled) {
              if (
                event.key === "Enter" ||
                event.key === " " ||
                event.key === "ArrowDown" ||
                event.key === "ArrowUp"
              ) {
                event.preventDefault();
              }
              event.stopPropagation();
            }
          }}
          onFocus={() => {
            void loadDropdownMenuPanel();
          }}
          onPointerEnter={() => {
            void loadDropdownMenuPanel();
          }}
          onClick={(event: MouseEvent<HTMLElement>) => {
            if (triggerDisabled || event.defaultPrevented) {
              return;
            }
            void loadDropdownMenuPanel();
            setFocusStrategy("first");
          }}
          onKeyDown={(event: KeyboardEvent<HTMLElement>) => {
            if (
              triggerDisabled ||
              event.defaultPrevented ||
              (event.key !== "ArrowDown" && event.key !== "ArrowUp")
            ) {
              return;
            }
            event.preventDefault();
            void loadDropdownMenuPanel();
            setFocusStrategy(event.key === "ArrowUp" ? "last" : "first");
            setOpen(true);
          }}
        >
          {triggerElement as ReactElement}
        </Slot>
      </Popover.Trigger>
      <Popover.Content
        role="presentation"
        style={{
          width: fullWidth
            ? "var(--gs-popover-trigger-width, 100%)"
            : "clamp(13rem, var(--gs-popover-trigger-width, 13rem), 22rem)",
          ...menuStyle,
        }}
      >
        {open ? (
          <Suspense fallback={null}>
            <DropdownMenuPanel
              menu={menu}
              {...(menuLabelledBy !== undefined
                ? { labelledBy: menuLabelledBy }
                : {})}
              closeMenu={closeMenu}
              closeOnSelect={closeOnSelect}
              autoFocus={focusStrategy}
            />
          </Suspense>
        ) : null}
      </Popover.Content>
    </Popover>
  );
}

const DropdownMenuRoot = forwardRef(DropdownMenuImpl);
DropdownMenuRoot.displayName = "DropdownMenu";

const DropdownMenuTrigger = createCompoundSlot<DropdownMenuTriggerProps>(
  "DropdownMenu.Trigger",
);
const DropdownMenuContentSlot = createCompoundSlot<DropdownMenuContentProps>(
  "DropdownMenu.Content",
);
const DropdownMenuItemRoot =
  createCompoundSlot<DropdownMenuItemProps>("DropdownMenu.Item");
const DropdownMenuItemLeading =
  createCompoundSlot<DropdownMenuItemLeadingProps>("DropdownMenu.Item.Leading");
const DropdownMenuItemDescription =
  createCompoundSlot<DropdownMenuItemDescriptionProps>(
    "DropdownMenu.Item.Description",
  );
const DropdownMenuItemTrailing =
  createCompoundSlot<DropdownMenuItemTrailingProps>(
    "DropdownMenu.Item.Trailing",
  );
const DropdownMenuItem = Object.assign(DropdownMenuItemRoot, {
  Leading: DropdownMenuItemLeading,
  Description: DropdownMenuItemDescription,
  Trailing: DropdownMenuItemTrailing,
});
const DropdownMenuSection = createCompoundSlot<DropdownMenuSectionProps>(
  "DropdownMenu.Section",
);
const DropdownMenuSectionTitle =
  createCompoundSlot<DropdownMenuSectionTitleProps>(
    "DropdownMenu.SectionTitle",
  );
const DropdownMenuSeparatorSlot =
  createCompoundSlot<DropdownMenuSeparatorProps>("DropdownMenu.Separator");

export const DropdownMenu = Object.assign(DropdownMenuRoot, {
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContentSlot,
  Item: DropdownMenuItem,
  Section: DropdownMenuSection,
  SectionTitle: DropdownMenuSectionTitle,
  Separator: DropdownMenuSeparatorSlot,
});
