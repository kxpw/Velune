import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useCallback, useEffect, useId, useMemo, useRef } from "react";
import { clsx } from "clsx";
import { useControllableState } from "@velune/hooks";
import {
  collectCompoundSlotProps,
  dispatchCompoundSlots,
} from "../shared/compound-slot";
import {
  dropdownItemClasses,
  dropdownItemContentClasses,
  dropdownItemDescriptionClasses,
  dropdownItemEndClasses,
  dropdownItemIndicatorClasses,
  dropdownItemLabelClasses,
  dropdownItemLeadingClasses,
  dropdownItemTrailingClasses,
  dropdownMenuClasses,
  dropdownSectionClasses,
  dropdownSectionTitleClasses,
  dropdownSeparatorClasses,
} from "./DropdownMenu.classes";
import type {
  DropdownMenuItemDescriptionProps,
  DropdownMenuItemLeadingProps,
  DropdownMenuItemProps,
  DropdownMenuItemTrailingProps,
  DropdownMenuKey,
  DropdownMenuContentProps,
  DropdownMenuSectionProps,
  DropdownMenuSectionTitleProps,
  DropdownMenuSelection,
  DropdownMenuSeparatorProps,
} from "./DropdownMenu.types";

type ItemComposition = {
  leading?: DropdownMenuItemLeadingProps;
  description?: DropdownMenuItemDescriptionProps;
  trailing?: DropdownMenuItemTrailingProps;
};

const itemSlotSchema = {
  "DropdownMenu.Item.Leading": "leading",
  "DropdownMenu.Item.Description": "description",
  "DropdownMenu.Item.Trailing": "trailing",
} as const satisfies Readonly<Record<string, keyof ItemComposition>>;

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8.25L6.25 11.5L13 4.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function itemSlotSchemaToHandlers() {
  return {
    "DropdownMenu.Item.Leading": () => {},
    "DropdownMenu.Item.Description": () => {},
    "DropdownMenu.Item.Trailing": () => {},
  };
}

const itemRoleForMode = {
  none: "menuitem",
  single: "menuitemradio",
  multiple: "menuitemcheckbox",
} as const;

type MenuBehavior = {
  selectionMode: "none" | "single" | "multiple";
  isSelected: (key: DropdownMenuKey) => boolean;
  activate: (key: DropdownMenuKey, item: DropdownMenuItemProps) => void;
};

function renderItem(props: DropdownMenuItemProps, behavior: MenuBehavior) {
  const {
    value: itemKey,
    children,
    textValue,
    disabled = false,
    tone = "default",
    href,
    target,
    onAction: _onAction,
    closeOnSelect: _closeOnSelect,
    onClick,
    onMouseEnter,
    className,
    ...itemProps
  } = props;
  void _onAction;
  void _closeOnSelect;
  const { leading, description, trailing } =
    collectCompoundSlotProps<ItemComposition>(children, itemSlotSchema);
  const label: ReactNode[] = [];
  dispatchCompoundSlots(children, itemSlotSchemaToHandlers(), (child) =>
    label.push(child),
  );
  const selected = behavior.isSelected(itemKey);
  const role = itemRoleForMode[behavior.selectionMode];
  const searchText = (textValue ?? labelNodesToText(label))
    .trim()
    .toLowerCase();

  const sharedProps = {
    ...itemProps,
    role,
    tabIndex: -1,
    "data-tone": tone,
    "data-has-leading": leading?.children != null ? "true" : "false",
    "data-text-value": searchText || undefined,
    ...(behavior.selectionMode !== "none" ? { "aria-checked": selected } : {}),
    ...(disabled ? { "aria-disabled": true as const } : {}),
    className: clsx(
      dropdownItemClasses({
        hasLeading: leading?.children != null,
        tone,
        disabled,
      }),
      className,
    ),
    "data-selected": selected ? "true" : undefined,
    onClick: (event: MouseEvent<HTMLElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) {
        return;
      }
      if (disabled) {
        event.preventDefault();
        return;
      }
      behavior.activate(itemKey, props);
    },
    // Menus use "hover moves focus" semantics so focus and hover styling
    // stay unified, matching the previous library behavior.
    onMouseEnter: (event: MouseEvent<HTMLElement>) => {
      onMouseEnter?.(event);
      if (!event.defaultPrevented && !disabled) event.currentTarget.focus();
    },
    children: (
      <>
        {leading?.children != null ? (
          <span
            {...leading}
            className={clsx(
              dropdownItemLeadingClasses({ tone }),
              leading.className,
            )}
          >
            {leading.children}
          </span>
        ) : null}
        <span className={dropdownItemContentClasses}>
          <span className={dropdownItemLabelClasses}>{label}</span>
          {description?.children != null ? (
            <span
              {...description}
              className={clsx(
                dropdownItemDescriptionClasses,
                description.className,
              )}
            >
              {description.children}
            </span>
          ) : null}
        </span>
        {trailing?.children != null || selected ? (
          <span className={dropdownItemEndClasses}>
            {trailing?.children != null ? (
              <span
                {...trailing}
                className={clsx(
                  dropdownItemTrailingClasses,
                  trailing.className,
                )}
              >
                {trailing.children}
              </span>
            ) : null}
            {selected ? (
              <span className={dropdownItemIndicatorClasses} aria-hidden="true">
                <CheckIcon />
              </span>
            ) : null}
          </span>
        ) : null}
      </>
    ),
  };

  if (href !== undefined && !disabled) {
    return (
      <a
        key={String(itemKey)}
        {...sharedProps}
        href={href}
        {...(target !== undefined ? { target } : {})}
      />
    );
  }
  return <div key={String(itemKey)} {...sharedProps} />;
}

function renderMenuChildren(
  children: ReactNode,
  behavior: MenuBehavior,
  baseId: string,
): ReactNode[] {
  const result: ReactNode[] = [];
  dispatchCompoundSlots(
    children,
    {
      "DropdownMenu.Item": (child) => {
        result.push(renderItem(child.props as DropdownMenuItemProps, behavior));
      },
      "DropdownMenu.Section": (child) => {
        const section = child.props as DropdownMenuSectionProps;
        let title: DropdownMenuSectionTitleProps | undefined;
        const items: DropdownMenuItemProps[] = [];
        dispatchCompoundSlots(section.children, {
          "DropdownMenu.SectionTitle": (sectionChild) => {
            title = sectionChild.props as DropdownMenuSectionTitleProps;
          },
          "DropdownMenu.Item": (sectionChild) => {
            items.push(sectionChild.props as DropdownMenuItemProps);
          },
        });
        const { children: _sectionChildren, ...sectionProps } = section;
        void _sectionChildren;
        const sectionIndex = result.length;
        const sectionTitleId =
          title?.children != null
            ? (title.id ?? `${baseId}-section-${sectionIndex}-title`)
            : undefined;
        result.push(
          <div
            {...sectionProps}
            key={`section-${sectionIndex}`}
            role="group"
            aria-labelledby={sectionTitleId}
            className={clsx(dropdownSectionClasses, section.className)}
          >
            {title?.children != null ? (
              <span
                {...title}
                id={sectionTitleId}
                className={clsx(dropdownSectionTitleClasses, title.className)}
              >
                {title.children}
              </span>
            ) : null}
            {items.map((item) => renderItem(item, behavior))}
          </div>,
        );
      },
      "DropdownMenu.Separator": (child) => {
        const separator = child.props as DropdownMenuSeparatorProps;
        result.push(
          <div
            {...separator}
            key={`separator-${result.length}`}
            role="separator"
            className={clsx(dropdownSeparatorClasses, separator.className)}
          />,
        );
      },
    },
    () => {},
  );
  return result;
}

function normalizeSelection(
  keys: Iterable<DropdownMenuKey> | "all" | undefined,
): DropdownMenuSelection | undefined {
  if (keys === undefined) return undefined;
  return keys === "all" ? "all" : new Set(keys);
}

function collectAllKeys(children: ReactNode): DropdownMenuKey[] {
  const keys: DropdownMenuKey[] = [];
  const pushItemKey = (props: DropdownMenuItemProps) => {
    keys.push(props.value);
  };
  dispatchCompoundSlots(
    children,
    {
      "DropdownMenu.Item": (child) =>
        pushItemKey(child.props as DropdownMenuItemProps),
      "DropdownMenu.Section": (child) => {
        dispatchCompoundSlots(
          (child.props as DropdownMenuSectionProps).children,
          {
            "DropdownMenu.Item": (sectionChild) =>
              pushItemKey(sectionChild.props as DropdownMenuItemProps),
          },
          () => {},
        );
      },
      "DropdownMenu.Separator": () => {},
    },
    () => {},
  );
  return keys;
}

export type DropdownMenuPanelComponentProps = {
  menu: DropdownMenuContentProps;
  labelledBy?: string;
  closeMenu: (options?: { restoreFocus?: boolean }) => void;
  closeOnSelect: boolean;
  autoFocus: "first" | "last";
};

const TYPEAHEAD_RESET_MS = 700;

function getEnabledItems(menu: HTMLElement | null): HTMLElement[] {
  if (!menu) return [];
  return Array.from(
    menu.querySelectorAll<HTMLElement>(
      '[role^="menuitem"]:not([aria-disabled="true"])',
    ),
  );
}

function labelNodesToText(nodes: ReactNode[]): string {
  return nodes
    .map((node) =>
      typeof node === "string" || typeof node === "number" ? String(node) : "",
    )
    .join("");
}

function itemSearchText(item: HTMLElement): string {
  return (item.getAttribute("data-text-value") ?? item.textContent ?? "")
    .trim()
    .toLowerCase();
}

export default function DropdownMenuPanel({
  menu,
  labelledBy,
  closeMenu,
  closeOnSelect,
  autoFocus,
}: DropdownMenuPanelComponentProps) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const typeaheadRef = useRef({ query: "", timestamp: 0 });
  const sectionBaseId = useId();
  const {
    children,
    selectionMode = "none",
    selectedKeys,
    defaultSelectedKeys,
    onSelectionChange,
    onAction,
    "aria-label": ariaLabel,
    closeOnSelect: _closeOnSelect,
    className,
    style: _style,
    ...menuProps
  } = menu;
  void _closeOnSelect;
  void _style;

  const [selection, setSelection] = useControllableState<DropdownMenuSelection>(
    {
      value: normalizeSelection(selectedKeys),
      defaultValue: normalizeSelection(defaultSelectedKeys) ?? new Set(),
      onChange: onSelectionChange,
    },
  );

  const behavior = useMemo<MenuBehavior>(
    () => ({
      selectionMode,
      isSelected: (key) =>
        selectionMode !== "none" &&
        (selection === "all" ? true : selection.has(key)),
      activate: (key, item) => {
        if (selectionMode === "single") {
          setSelection(new Set([key]));
        } else if (selectionMode === "multiple") {
          const next =
            selection === "all"
              ? new Set(collectAllKeys(children))
              : new Set(selection);
          if (next.has(key)) next.delete(key);
          else next.add(key);
          setSelection(next);
        }
        item.onAction?.(key);
        onAction?.(key);
        if (item.closeOnSelect ?? closeOnSelect) closeMenu();
      },
    }),
    [
      children,
      closeMenu,
      closeOnSelect,
      onAction,
      selection,
      selectionMode,
      setSelection,
    ],
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const items = getEnabledItems(menuRef.current);
      const target = autoFocus === "last" ? items[items.length - 1] : items[0];
      target?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [autoFocus]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const items = getEnabledItems(menuRef.current);
      if (items.length === 0) return;
      const currentIndex = items.findIndex(
        (item) => item === document.activeElement,
      );

      const focusAt = (index: number) => {
        event.preventDefault();
        items[(index + items.length) % items.length]?.focus();
      };

      switch (event.key) {
        case "ArrowDown":
          focusAt(currentIndex + 1);
          return;
        case "ArrowUp":
          focusAt(currentIndex - 1);
          return;
        case "Home":
          focusAt(0);
          return;
        case "End":
          focusAt(items.length - 1);
          return;
        case "Enter":
        case " ":
          if (currentIndex >= 0) {
            event.preventDefault();
            items[currentIndex]?.click();
          }
          return;
        case "Tab":
          // APG Menu: Tab / Shift+Tab closes the menu and continues the tab
          // sequence. Skip restoring focus to the trigger so the browser can
          // move to the next (or previous) page control.
          closeMenu({ restoreFocus: false });
          return;
        default:
          break;
      }

      if (
        event.key.length !== 1 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      const now = Date.now();
      const previous = typeaheadRef.current;
      const query =
        now - previous.timestamp > TYPEAHEAD_RESET_MS
          ? event.key.toLowerCase()
          : `${previous.query}${event.key.toLowerCase()}`;
      typeaheadRef.current = { query, timestamp: now };
      const searchQuery =
        query.length > 1 && Array.from(query).every((char) => char === query[0])
          ? query[0]!
          : query;
      const ordered = [
        ...items.slice(currentIndex + 1),
        ...items.slice(0, currentIndex + 1),
      ];
      const match = ordered.find((item) =>
        itemSearchText(item).startsWith(searchQuery),
      );
      if (match) {
        event.preventDefault();
        match.focus();
      }
    },
    [closeMenu],
  );

  return (
    <div
      ref={menuRef}
      {...menuProps}
      role="menu"
      {...(ariaLabel !== undefined ? { "aria-label": ariaLabel } : {})}
      {...(labelledBy !== undefined ? { "aria-labelledby": labelledBy } : {})}
      className={clsx(dropdownMenuClasses, className)}
      onKeyDown={handleKeyDown}
    >
      {renderMenuChildren(children, behavior, sectionBaseId)}
    </div>
  );
}
