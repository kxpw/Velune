import { useCallback, useState } from "react";
import { useIsomorphicLayoutEffect } from "./use-isomorphic-layout-effect";

export type Direction = "ltr" | "rtl";

/**
 * Resolves the effective text direction for a component. An explicit `dir`
 * prop always wins; otherwise the direction is read from the rendered node's
 * computed style after mount, so components inherit `dir="rtl"` set anywhere
 * above them. SSR and the first client render fall back to `"ltr"`.
 *
 * Attach the returned ref callback to the component's root node (compose it
 * with other refs where needed).
 */
export function useDirection(
  dir?: Direction,
): [Direction, (node: Element | null) => void] {
  const [node, setNode] = useState<Element | null>(null);
  const [detected, setDetected] = useState<Direction>("ltr");
  const detect = useCallback((next: Element | null) => {
    setNode(next);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (dir !== undefined || node === null) {
      return;
    }
    setDetected(getComputedStyle(node).direction === "rtl" ? "rtl" : "ltr");
  }, [dir, node]);

  return [dir ?? detected, detect];
}
