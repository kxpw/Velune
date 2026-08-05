import { clsx } from "clsx";

export const itemContentClasses = "gs-breadcrumb-item-content";

export const linkClasses = "gs-breadcrumb-link";

/** Classes for a breadcrumb item rendered as a link. */
export function breadcrumbLinkClasses(): string {
  return clsx(itemContentClasses, linkClasses);
}

export type BreadcrumbTextClassesOptions = {
  disabled?: boolean;
  current?: boolean;
};

/** Classes for a breadcrumb item rendered as plain text. */
export function breadcrumbTextClasses({
  disabled = false,
  current = false,
}: BreadcrumbTextClassesOptions = {}): string {
  return clsx(
    itemContentClasses,
    "gs-breadcrumb-text",
    disabled
      ? "gs-breadcrumb-text-disabled"
      : current
        ? "gs-breadcrumb-text-current"
        : "gs-breadcrumb-text-default",
  );
}

/** Classes for the breadcrumb item list element. */
export const breadcrumbItemClasses = "gs-breadcrumb-item";

/** Classes for the separator between breadcrumb items. */
export const breadcrumbSeparatorClasses = "gs-breadcrumb-separator";

/** Classes for the Breadcrumb nav root. */
export const breadcrumbClasses = "gs-breadcrumb";

/** Classes for the ordered list inside the breadcrumb nav. */
export const breadcrumbListClasses = "gs-breadcrumb-list";
