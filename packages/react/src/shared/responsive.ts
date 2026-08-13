export type Breakpoint = "base" | "sm" | "md" | "lg" | "xl" | "2xl";

/** A value that can change at the design-system breakpoints. */
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

const breakpoints: ReadonlyArray<Exclude<Breakpoint, "base">> = [
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
];

export function responsiveModifierClasses<T>(
  value: Responsive<T> | undefined,
  prefix: string,
  defaultValue?: T,
): string[] {
  if (value == null) return [];
  if (typeof value !== "object" || Array.isArray(value)) {
    return [`${prefix}-${String(value)}`];
  }

  const values = value as Partial<Record<Breakpoint, T>>;
  const result: string[] = [];
  const base = values.base ?? defaultValue;
  if (base != null) result.push(`${prefix}-${String(base)}`);
  for (const breakpoint of breakpoints) {
    const item = values[breakpoint];
    if (item != null) result.push(`${prefix}-${breakpoint}-${String(item)}`);
  }
  return result;
}
