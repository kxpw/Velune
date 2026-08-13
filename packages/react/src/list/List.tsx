import type {
  ForwardedRef,
  KeyboardEvent,
  MouseEventHandler,
  ReactElement,
  ReactNode,
} from "react";
import { createContext, forwardRef, useContext, useMemo } from "react";
import { clsx } from "clsx";
import {
  createCompoundSlot,
  dispatchCompoundSlots,
} from "../shared/compound-slot";
import { Spinner } from "../spinner";
import {
  listClasses,
  listContentClasses,
  listDescriptionClasses,
  listEmptyClasses,
  listItemActionClasses,
  listItemClasses,
  listLeadingClasses,
  listLoadingClasses,
  listStatusClasses,
  listTitleClasses,
  listTrailingClasses,
} from "./List.classes";
import type {
  ListContentProps,
  ListDescriptionProps,
  ListEmptyProps,
  ListItemProps,
  ListLeadingProps,
  ListLoadingProps,
  ListProps,
  ListSize,
  ListTitleProps,
  ListTrailingProps,
} from "./List.types";

function collectListContent(children: ReactNode): {
  items: ReactNode[];
  empty?: ListEmptyProps;
  loading?: ListLoadingProps;
} {
  const composition: {
    items: ReactNode[];
    empty?: ListEmptyProps;
    loading?: ListLoadingProps;
  } = { items: [] };
  dispatchCompoundSlots(
    children,
    {
      "List.Empty": (child) => {
        composition.empty = child.props as ListEmptyProps;
      },
      "List.Loading": (child) => {
        composition.loading = child.props as ListLoadingProps;
      },
    },
    (child) => composition.items.push(child),
  );
  return composition;
}

type ListContextValue = {
  size: ListSize;
  hoverable: boolean;
  divided: boolean;
};

const ListContext = createContext<ListContextValue>({
  size: "md",
  hoverable: false,
  divided: true,
});

function ListImpl(
  {
    size = "md",
    divided = true,
    hoverable = false,
    loading = false,
    loadingLabel = "Loading…",
    emptyLabel = "No items",
    "aria-busy": ariaBusy,
    className,
    children,
    ...props
  }: ListProps,
  ref: ForwardedRef<HTMLUListElement>,
) {
  const {
    items,
    empty,
    loading: loadingContent,
  } = collectListContent(children);
  const ctx = useMemo(
    () => ({ size, hoverable, divided }),
    [divided, hoverable, size],
  );

  const isLoading = loading;
  const isEmpty = !isLoading && items.length === 0;

  return (
    <ListContext.Provider value={ctx}>
      <ul
        ref={ref}
        {...props}
        className={clsx(listClasses, className)}
        data-size={size}
        data-divided={divided ? "true" : undefined}
        data-hoverable={hoverable ? "true" : undefined}
        data-loading={isLoading ? "true" : undefined}
        data-empty={isEmpty ? "true" : undefined}
        aria-busy={isLoading || ariaBusy || undefined}
      >
        {isLoading ? (
          <li
            {...loadingContent}
            className={clsx(listStatusClasses, loadingContent?.className)}
            aria-busy="true"
          >
            {loadingContent?.children == null ? (
              <span
                className={listLoadingClasses}
                role="status"
                aria-live="polite"
              >
                <Spinner
                  size="sm"
                  tone="muted"
                  role="presentation"
                  aria-hidden="true"
                />
                <span>{loadingLabel}</span>
              </span>
            ) : (
              loadingContent.children
            )}
          </li>
        ) : isEmpty ? (
          <li {...empty} className={clsx(listStatusClasses, empty?.className)}>
            {empty?.children ?? (
              <span className={listEmptyClasses}>{emptyLabel}</span>
            )}
          </li>
        ) : (
          items
        )}
      </ul>
    </ListContext.Provider>
  );
}

const ListRoot = forwardRef(ListImpl);
ListRoot.displayName = "List";

function ListItemImpl(
  {
    interactive,
    disabled,
    className,
    children,
    onClick,
    onKeyDown,
    role,
    tabIndex,
    "aria-disabled": ariaDisabled,
    ...props
  }: ListItemProps,
  ref: ForwardedRef<HTMLLIElement>,
) {
  const { size, hoverable, divided } = useContext(ListContext);
  const hasInteraction = !!(interactive ?? onClick);
  const isInteractive = hasInteraction && !disabled;
  const hasHoverFeedback = hoverable || hasInteraction;

  const handleActionKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event as unknown as KeyboardEvent<HTMLLIElement>);
    if (
      !event.defaultPrevented &&
      !disabled &&
      event.target === event.currentTarget &&
      (event.key === "Enter" || event.key === " ")
    ) {
      event.preventDefault();
      event.currentTarget.click();
    }
  };

  return (
    <li
      ref={ref}
      {...props}
      className={clsx(
        listItemClasses({
          size,
          divided,
          hoverable: hasHoverFeedback,
          interactive: hasInteraction,
          disabled,
        }),
        className,
      )}
      data-size={size}
      data-divided={divided ? "true" : undefined}
      data-interactive={hasInteraction ? "true" : undefined}
      data-hoverable={hasHoverFeedback ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      // Keep listitem semantics on the <li>. Actionable affordances live on an
      // inner control so the parent <ul> is not broken for assistive tech.
      {...(hasInteraction
        ? {}
        : {
            role,
            tabIndex,
            "aria-disabled": disabled || ariaDisabled,
            onClick,
            onKeyDown,
          })}
    >
      {hasInteraction ? (
        <div
          role={role ?? "button"}
          tabIndex={disabled ? -1 : (tabIndex ?? 0)}
          aria-disabled={disabled || ariaDisabled ? true : undefined}
          className={listItemActionClasses({ size, disabled })}
          data-size={size}
          data-disabled={disabled ? "true" : undefined}
          onClick={
            isInteractive
              ? (onClick as unknown as MouseEventHandler<HTMLDivElement>)
              : undefined
          }
          onKeyDown={handleActionKeyDown}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </li>
  );
}

const ListItem = forwardRef(ListItemImpl);
ListItem.displayName = "List.Item";

const ListContent = forwardRef<HTMLSpanElement, ListContentProps>(
  ({ className, children, ...props }, ref) => (
    <span ref={ref} className={clsx(listContentClasses, className)} {...props}>
      {children}
    </span>
  ),
);
ListContent.displayName = "List.Content";

const ListTitle = forwardRef<HTMLSpanElement, ListTitleProps>(
  ({ className, children, ...props }, ref) => (
    <span ref={ref} className={clsx(listTitleClasses, className)} {...props}>
      {children}
    </span>
  ),
);
ListTitle.displayName = "List.Title";

const ListDescription = forwardRef<HTMLSpanElement, ListDescriptionProps>(
  ({ className, children, ...props }, ref) => (
    <span
      ref={ref}
      className={clsx(listDescriptionClasses, className)}
      {...props}
    >
      {children}
    </span>
  ),
);
ListDescription.displayName = "List.Description";

function createListSlot(displayName: string, baseClassName: string) {
  const Slot = forwardRef<
    HTMLSpanElement,
    ListLeadingProps | ListTrailingProps
  >(({ className, children, ...props }, ref) => (
    <span ref={ref} className={clsx(baseClassName, className)} {...props}>
      {children}
    </span>
  ));
  Slot.displayName = displayName;
  return Slot;
}

const ListLeading = createListSlot("List.Leading", listLeadingClasses);
const ListTrailing = createListSlot("List.Trailing", listTrailingClasses);

const ListEmpty = createCompoundSlot<ListEmptyProps>("List.Empty");
const ListLoading = createCompoundSlot<ListLoadingProps>("List.Loading");

export const List = Object.assign(ListRoot, {
  Item: ListItem,
  Content: ListContent,
  Title: ListTitle,
  Description: ListDescription,
  Leading: ListLeading,
  Trailing: ListTrailing,
  Empty: ListEmpty,
  Loading: ListLoading,
});

// Keep ReactElement typing available for consumers composing List.Item.
export type ListItemElement = ReactElement<ListItemProps>;
